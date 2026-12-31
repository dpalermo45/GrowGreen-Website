const apexOrigin = 'https://growgreenweedcontrol.com';
const crmOrigin = 'https://ggwc.app';
const assetPrefix = '/_ggwc-estimate-static/';
const tokenPattern = '[A-Za-z0-9]{6,16}';
const readPath = new RegExp(
  '^/e/(' + tokenPattern + ')(?:/|/(?:visit-photos/[0-9]+|proposal-default-image|turf-snapshot|thanks)/)?$'
);
const writePath = new RegExp(
  '^/e/(' + tokenPattern + ')/(?:lines/[0-9]+/select|approve|billing-choice|reject|payment-setup|acceptance-events)/$'
);
const photoPath = new RegExp('^/e/' + tokenPattern + '/visit-photos/[0-9]+/$');
const assetPath = /^\/_ggwc-estimate-static\/(?:[A-Za-z0-9_@+~.-]+\/)*[A-Za-z0-9_@+~.-]+$/;
const cookieNames = ['sessionid', 'csrftoken'];
const cookiePrefix = '__Host-ggwc-estimate-';
const maxBodyBytes = 64 * 1024;

function failure(status: number): Response {
  return new Response(status === 404 ? 'Not found' : 'Estimate request unavailable', {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function upstreamCookies(cookie: string): string {
  return cookie.split(';').map((item) => item.trim()).flatMap((item) => {
    const name = cookieNames.find((candidate) => item.startsWith(cookiePrefix + candidate + '='));
    return name ? [item.slice(cookiePrefix.length)] : [];
  }).join('; ');
}

function websiteCookie(cookie: string): string | undefined {
  const [value, ...attributes] = cookie.split(';');
  const name = value?.split('=', 1)[0];
  if (!name || !cookieNames.includes(name)) return;
  const expiration = attributes.map((attribute) => attribute.trim()).filter((attribute) => /^\s*(expires|max-age)=/i.test(attribute));
  return [cookiePrefix + value, ...expiration, 'Path=/', 'Secure', 'HttpOnly', 'SameSite=Lax'].join('; ');
}

async function requestBody(request: Request): Promise<ArrayBuffer | undefined> {
  if (!request.body) return;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBodyBytes);
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) return buffer.buffer.slice(0, size);
    if (size + value.byteLength > maxBodyBytes) {
      void reader.cancel();
      return;
    }
    buffer.set(value, size);
    size += value.byteLength;
  }
}

export async function proxyPublicEstimate(request: Request, url: URL): Promise<Response> {
  const path = url.pathname;
  const asset = path.startsWith(assetPrefix);
  const read = request.method === 'GET' || request.method === 'HEAD';
  const write = request.method === 'POST';
  const route = (write ? writePath : readPath).exec(path);
  if (url.origin !== apexOrigin || (!read && !write)) return failure(404);
  if (asset ? (!read || !assetPath.test(path) || path.split('/').some((part) => part === '.' || part === '..')) : !route) {
    return failure(404);
  }
  if (write && request.headers.get('origin') !== apexOrigin) return failure(403);

  const headers = new Headers({ 'X-GGWC-Estimate-Proxy': new URL(apexOrigin).host });
  const forwarded = ['accept', 'accept-language', 'range'];
  if (write) forwarded.push('content-type', 'origin', 'x-csrftoken', 'x-requested-with');
  for (const name of forwarded) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (!asset) {
    const cookie = upstreamCookies(request.headers.get('cookie') || '');
    if (cookie) headers.set('Cookie', cookie);
  }

  try {
    const body = write ? await requestBody(request) : undefined;
    if (write && request.body && !body) return failure(413);
    const target = new URL(path + url.search, crmOrigin);
    const upstream = await fetch(target, {
      method: request.method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(12000),
    });
    if (!asset && upstream.headers.get('x-ggwc-estimate-route') !== 'v1') return failure(502);

    const outgoing = new Headers();
    const responseHeaders = [
      'content-type', 'content-disposition', 'content-range', 'accept-ranges',
      'content-security-policy', 'x-content-type-options', 'x-frame-options',
      'etag', 'last-modified',
    ];
    for (const name of responseHeaders) {
      const value = upstream.headers.get(name);
      if (value) outgoing.set(name, value);
    }
    const location = upstream.headers.get('location');
    if (location) {
      const redirect = new URL(location, apexOrigin);
      const redirectRoute = readPath.exec(redirect.pathname);
      if (redirect.origin === apexOrigin && route && redirectRoute?.[1] === route[1]) {
        outgoing.set('Location', redirect.pathname + redirect.search + redirect.hash);
      } else if (photoPath.test(path) && redirect.protocol === 'https:' && !redirect.username && !redirect.password) {
        outgoing.set('Location', redirect.href);
      } else {
        return failure(502);
      }
    }
    outgoing.set('Cache-Control', asset ? (upstream.headers.get('cache-control') || 'no-cache') : 'private, no-store');
    // Not no-referrer: browsers then post forms with Origin: null, which the origin check above rejects.
    outgoing.set('Referrer-Policy', 'same-origin');
    outgoing.set('X-Robots-Tag', 'noindex, nofollow');
    if (!asset) {
      outgoing.set('X-GGWC-Estimate-Route', 'v1');
      for (const cookie of upstream.headers.getSetCookie()) {
        const scoped = websiteCookie(cookie);
        if (scoped) outgoing.append('Set-Cookie', scoped);
      }
    }
    return new Response(upstream.body, { status: upstream.status, headers: outgoing });
  } catch {
    return failure(502);
  }
}
