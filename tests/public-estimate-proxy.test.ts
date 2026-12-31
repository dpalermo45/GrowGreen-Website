import { afterEach, describe, expect, it, vi } from 'vitest';
import { proxyPublicEstimate } from '../src/lib/estimates/public-proxy';

const origin = 'https://growgreenweedcontrol.com';
const preview = origin + '/e/TestToken123';

function call(url = preview, init?: RequestInit) {
  const request = new Request(url, init);
  return proxyPublicEstimate(request, new URL(url));
}

function crmResponse(body: string, headers?: Record<string, string>) {
  return new Response(body, { headers: { 'X-GGWC-Estimate-Route': 'v1', ...headers } });
}

afterEach(() => vi.unstubAllGlobals());

describe('public estimate proxy', () => {
  it('streams a preview without forwarding unrelated client cookies or authorization', async () => {
    const fetcher = vi.fn(async () => crmResponse('Test proposal'));
    vi.stubGlobal('fetch', fetcher);
    const response = await call(preview, {
      headers: {
        authorization: 'Bearer ignored',
        cookie: '_ga=analytics; sessionid=staff; __Host-ggwc-estimate-sessionid=public',
      },
    });
    expect(await response.text()).toBe('Test proposal');
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(fetcher).toHaveBeenCalledWith(new URL('https://ggwc.app/e/TestToken123'), expect.objectContaining({
      redirect: 'manual',
      headers: expect.any(Headers),
    }));
    const headers = (fetcher.mock.calls as unknown as [URL, RequestInit][])[0][1].headers as Headers;
    expect(headers.get('cookie')).toBe('sessionid=public');
    expect(headers.get('authorization')).toBeNull();
    expect(headers.get('X-GGWC-Estimate-Proxy')).toBe('growgreenweedcontrol.com');
  });

  it('preserves the CRM readiness marker on a successful HEAD request', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, {
      headers: { 'X-GGWC-Estimate-Route': 'v1' },
    })));
    const response = await call(preview, { method: 'HEAD' });
    expect(response.status).toBe(200);
    expect(response.headers.get('X-GGWC-Estimate-Route')).toBe('v1');
    expect(await response.text()).toBe('');
  });

  it('returns only isolated proposal cookies to the browser', async () => {
    const headers = new Headers({ 'X-GGWC-Estimate-Route': 'v1' });
    headers.append('Set-Cookie', 'sessionid=public; Domain=.ggwc.app; Path=/; Max-Age=120');
    headers.append('Set-Cookie', 'other=ignored; Path=/');
    vi.stubGlobal('fetch', vi.fn(async () => new Response('Estimate', { headers })));
    const response = await call();
    expect(response.headers.getSetCookie()).toEqual([
      '__Host-ggwc-estimate-sessionid=public; Max-Age=120; Path=/; Secure; HttpOnly; SameSite=Lax',
    ]);
  });

  it('rejects unknown routes and cross-origin actions before reaching the CRM', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    expect((await call(preview + '/staff/')).status).toBe(404);
    expect((await call(preview + '/approve/', { method: 'POST', headers: { origin: 'https://other.example' } })).status).toBe(403);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('passes same-origin form data and limits request size', async () => {
    const fetcher = vi.fn(async (_url: URL, options: RequestInit) => {
      expect(new TextDecoder().decode(options.body as ArrayBuffer)).toBe('csrfmiddlewaretoken=abc');
      return crmResponse('Approved');
    });
    vi.stubGlobal('fetch', fetcher);
    const headers = { origin, 'content-type': 'application/x-www-form-urlencoded' };
    expect((await call(preview + '/approve/', { method: 'POST', headers, body: 'csrfmiddlewaretoken=abc' })).status).toBe(200);
    expect((await call(preview + '/approve/', { method: 'POST', headers, body: 'x'.repeat(65537) })).status).toBe(413);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it('lets the accept and decline forms send a real Origin without leaking the link off-site', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => crmResponse('Proposal', { 'Referrer-Policy': 'no-referrer' })));
    expect((await call()).headers.get('referrer-policy')).toBe('same-origin');
  });

  it('serves the estimate confirmation as a read-only, same-token route', async () => {
    const fetcher = vi.fn(async () => crmResponse('Thank you'));
    vi.stubGlobal('fetch', fetcher);
    expect(await (await call(preview + '/thanks/')).text()).toBe('Thank you');
    expect((await call(preview + '/thanks/', { method: 'POST', headers: { origin } })).status).toBe(404);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it('keeps same-token redirects local and rejects missing CRM route markers', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    fetcher.mockResolvedValueOnce(new Response(null, {
      status: 302,
      headers: { 'X-GGWC-Estimate-Route': 'v1', Location: '/e/TestToken123/thanks/' },
    }));
    expect((await call()).headers.get('location')).toBe('/e/TestToken123/thanks/');
    fetcher.mockResolvedValueOnce(new Response(null, {
      status: 302,
      headers: { 'X-GGWC-Estimate-Route': 'v1', Location: '/e/OtherToken123/' },
    }));
    expect((await call()).status).toBe(502);
    fetcher.mockResolvedValueOnce(new Response('Unmarked upstream content'));
    expect((await call()).status).toBe(502);
  });
});
