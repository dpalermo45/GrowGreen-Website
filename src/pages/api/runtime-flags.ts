import type { APIRoute } from "astro";
import { isFacebookFunnelEnabled } from "../../lib/facebook/funnelFlag";
import { resolveServerEnv } from "../../lib/loadDotEnv";

export const prerender = false;

export const GET: APIRoute = async () => {
  const env = resolveServerEnv();
  return new Response(
    JSON.stringify({
      facebookFunnelEnabled: isFacebookFunnelEnabled(env),
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    },
  );
};
