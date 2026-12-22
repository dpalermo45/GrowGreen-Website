import { FACEBOOK_ESTIMATE_LEAD_SOURCE } from "../../data/facebook-estimate-seasonal";
import { canonicalizeFacebookOfferId } from "./offerId";
import { isFacebookFunnelEnabled } from "./funnelFlag";
import type { CrmConfig } from "../leads/submit";
import { readCrmConfigFromEnv } from "../leads/submit";

export type FacebookOffer = {
  offer_id: string;
  headline: string;
  detail: string;
  cta: string;
  expires_at: string;
  source: string;
};

export type FacebookOfferLookup =
  | { status: "approved"; offer: FacebookOffer }
  | { status: "unavailable"; reason: string }
  | { status: "skipped"; reason: string };

export const MOCK_FACEBOOK_OFFER_ACTIVE_ID =
  "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
export const MOCK_FACEBOOK_OFFER_INACTIVE_ID =
  "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";

const OFFER_FIELD_MAX = 500;

function asString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function clip(value: string, max = OFFER_FIELD_MAX): string {
  const text = value.trim();
  return text.length > max ? text.slice(0, max) : text;
}

export function parseFacebookOfferResponse(
  body: unknown,
  expectedOfferId: string,
  now: Date = new Date(),
): FacebookOfferLookup {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { status: "unavailable", reason: "malformed" };
  }
  const rec = body as Record<string, unknown>;
  const offerId = asString(rec.offer_id);
  const headline = asString(rec.headline);
  const detail = asString(rec.detail);
  const cta = asString(rec.cta);
  const expiresAt = asString(rec.expires_at);
  const source = asString(rec.source);
  if (
    offerId == null ||
    headline == null ||
    detail == null ||
    cta == null ||
    expiresAt == null ||
    source == null
  ) {
    return { status: "unavailable", reason: "malformed" };
  }

  const canonical = canonicalizeFacebookOfferId(offerId);
  if (!canonical || canonical !== expectedOfferId) {
    return { status: "unavailable", reason: "mismatch" };
  }
  if (!clip(headline) || !clip(detail) || !clip(cta)) {
    return { status: "unavailable", reason: "incomplete" };
  }

  const expires = clip(expiresAt, 80);
  if (!expires || source !== FACEBOOK_ESTIMATE_LEAD_SOURCE) {
    return { status: "unavailable", reason: "invalid_terms" };
  }
  {
    const end = new Date(expires).getTime();
    if (Number.isNaN(end) || end <= now.getTime()) {
      return { status: "unavailable", reason: "expired" };
    }
  }

  return {
    status: "approved",
    offer: {
      offer_id: canonical,
      headline: clip(headline),
      detail: clip(detail, 1200),
      cta: clip(cta, 80),
      expires_at: expires,
      source: clip(source, 80),
    },
  };
}

function mockOfferBody(offerId: string, now: Date): unknown | null {
  if (offerId === MOCK_FACEBOOK_OFFER_ACTIVE_ID) {
    const expires = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    return {
      offer_id: offerId,
      headline: "Save on your first lawn treatment",
      detail:
        "Mock CRM offer for local testing. Terms apply to eligible first lawn treatments. Final pricing depends on lawn size and selected services.",
      cta: "Claim this offer",
      expires_at: expires.toISOString(),
      source: FACEBOOK_ESTIMATE_LEAD_SOURCE,
    };
  }
  if (offerId === MOCK_FACEBOOK_OFFER_INACTIVE_ID) {
    return null;
  }
  return null;
}

export async function lookupFacebookOffer(
  rawOfferId: string | undefined | null,
  opts: {
    attribution?: { campaignId: string; adId: string };
    env?: NodeJS.ProcessEnv;
    config?: CrmConfig;
    fetchImpl?: typeof fetch;
    now?: Date;
  } = {},
): Promise<FacebookOfferLookup> {
  const env = opts.env || process.env;
  if (!isFacebookFunnelEnabled(env)) {
    return { status: "skipped", reason: "disabled" };
  }

  const offerId = canonicalizeFacebookOfferId(rawOfferId);
  if (!String(rawOfferId ?? "").trim()) {
    return { status: "skipped", reason: "absent" };
  }
  if (!offerId) {
    return { status: "unavailable", reason: "invalid_id" };
  }

  const config = opts.config || readCrmConfigFromEnv(env);
  const now = opts.now || new Date();

  if (config.mode === "mock") {
    const body = mockOfferBody(offerId, now);
    if (!body) return { status: "unavailable", reason: "inactive" };
    return parseFacebookOfferResponse(body, offerId, now);
  }

  if (!config.baseUrl || !config.apiKey) {
    return { status: "unavailable", reason: "config" };
  }

  let url = `${config.baseUrl.replace(/\/$/, "")}/integrations/api/v1/facebook-offers/${offerId}/`;
  if (opts.attribution) {
    const { campaignId, adId } = opts.attribution;
    if (!campaignId || !adId || campaignId.length > 64 || adId.length > 64) {
      return { status: "unavailable", reason: "missing_attribution" };
    }
    url += "?" + new URLSearchParams({ campaign_id: campaignId, ad_id: adId });
  }
  const fetchImpl = opts.fetchImpl || config.fetchImpl || fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetchImpl(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        Accept: "application/json",
        "Cache-Control": "no-store",
        Pragma: "no-cache",
      },
      cache: "no-store",
      signal: controller.signal,
    });

    if (response.status === 404 || response.status === 410 || response.status === 409) {
      return { status: "unavailable", reason: "inactive" };
    }
    if (response.status >= 400) {
      return { status: "unavailable", reason: "upstream" };
    }

    const text = await response.text();
    let body: unknown = null;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = null;
    }
    return parseFacebookOfferResponse(body, offerId, now);
  } catch {
    return { status: "unavailable", reason: "unavailable" };
  } finally {
    clearTimeout(timer);
  }
}

export async function verifiedFacebookOfferIdForLead(
  rawOfferId: string | undefined | null,
  opts: {
    attribution?: { campaignId: string; adId: string };
    env?: NodeJS.ProcessEnv;
    config?: CrmConfig;
    fetchImpl?: typeof fetch;
    now?: Date;
  } = {},
): Promise<string> {
  const result = await lookupFacebookOffer(rawOfferId, opts);
  return result.status === "approved" ? result.offer.offer_id : "";
}
