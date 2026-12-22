import { FACEBOOK_ESTIMATE_LEAD_SOURCE } from "../../../data/facebook-estimate-seasonal";
import type { APIRoute } from "astro";
import { isFacebookFunnelEnabled } from "../../../lib/facebook/funnelFlag";
import { verifiedFacebookOfferIdForLead } from "../../../lib/facebook/offers";
import { checkRateLimit } from "../../../lib/leads/rateLimit";
import { readCrmConfigFromEnv, submitWebsiteLead } from "../../../lib/leads/submit";
import { validateWebsiteLead } from "../../../lib/leads/validate";
import { resolveServerEnv } from "../../../lib/loadDotEnv";

export const prerender = false;

function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return json(
      {
        ok: false,
        code: "validation",
        message: "Invalid JSON body.",
        retryable: false,
      },
      400,
    );
  }

  const limited = checkRateLimit(clientIp(request));
  if (!limited.allowed) {
    return json(
      {
        ok: false,
        code: "rate_limit",
        message: "Too many requests. Please wait and try again, or call us.",
        retryable: true,
      },
      429,
      { "Retry-After": String(limited.retryAfterSec) },
    );
  }

  const validated = validateWebsiteLead(body);
  if (!validated.ok) {
    if (validated.code === "honeypot") {
      // Soft-success for bots; no CRM call.
      return json({ ok: true, customer_id: null, ignored: true }, 200);
    }
    return json(
      {
        ok: false,
        code: validated.code,
        message: validated.message,
        retryable: validated.retryable,
      },
      validated.status,
    );
  }

  const env = resolveServerEnv();
  const config = readCrmConfigFromEnv(env);
  const verifiedOfferId = await verifiedFacebookOfferIdForLead(
    typeof body.facebook_offer_id === "string" ? body.facebook_offer_id : "",
    {
      env, config,
      attribution: {
        campaignId: validated.value.campaign_id || "",
        adId: validated.value.ad_id || "",
      },
    },
  );
  if (body.facebook_offer_id && (!verifiedOfferId ||
      validated.value.lead_source !== FACEBOOK_ESTIMATE_LEAD_SOURCE)) {
    return json({
      ok: false,
      code: "offer_unavailable",
      message: "We couldn’t confirm this offer. Refresh to check current terms or call (225) 461-3199 before submitting.",
      retryable: true,
    }, 409);
  }
  const result = await submitWebsiteLead(
    {
      ...validated.value,
      meta_lead_opt_in: isFacebookFunnelEnabled(env) && body.meta_lead_opt_in === true &&
        request.headers.get("Sec-GPC") !== "1" &&
        validated.value.lead_source === FACEBOOK_ESTIMATE_LEAD_SOURCE,
      facebook_offer_id: verifiedOfferId || undefined,
    },
    config,
  );

  if (!result.ok) {
    return json(
      {
        ok: false,
        code: result.code,
        message: result.message,
        retryable: result.retryable,
      },
      result.status,
    );
  }

  return json(
    {
      ok: true,
      customer_id: result.customer_id,
      mocked: result.mocked === true,
    },
    201,
  );
};

function json(
  data: unknown,
  status: number,
  headers: Record<string, string> = {},
) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}
