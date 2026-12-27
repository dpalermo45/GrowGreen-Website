import type { APIRoute } from 'astro';

export const prerender = false;

const headers = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

export const GET: APIRoute = async ({ params }) => {
  const token = process.env.GGWC_STAFF_ESTIMATE_TEST_TOKEN;
  if (!token || !/^[A-Za-z0-9]{6,16}$/.test(token) || params.token !== token) {
    return new Response('Not found', { status: 404, headers });
  }

  const origin = 'https://ggwc.app';
  const url = new URL('/e/' + token, origin);
  try {
    const upstream = await fetch(url, {
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok || !upstream.headers.get('content-type')?.startsWith('text/html')) {
      return new Response('Test estimate unavailable', { status: 502, headers });
    }

    const html = await upstream.text();
    if (!/<head\b[^>]*>/i.test(html)) {
      return new Response('Test estimate unavailable', { status: 502, headers });
    }
    const preview = html.replace(/<head\b[^>]*>/i, (head) => `${head}<base href="${url}">`);
    return new Response(preview, {
      headers: {
        ...headers,
        'Content-Type': 'text/html; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': [
          'sandbox',
          "default-src 'none'",
          "form-action 'none'",
          "frame-ancestors 'none'",
          `base-uri ${origin}`,
          `style-src 'unsafe-inline' ${origin}`,
          `img-src data: ${origin}`,
          `font-src ${origin}`,
        ].join('; '),
      },
    });
  } catch {
    return new Response('Test estimate unavailable', { status: 502, headers });
  }
};
