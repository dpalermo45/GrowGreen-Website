import { describe, expect, it, vi } from "vitest";
import { FACEBOOK_ESTIMATE_LEAD_SOURCE } from "../src/data/facebook-estimate-seasonal";
import {
  CALL_CLICK_EVENT,
  QUOTE_FORM_START_EVENT,
  SERVICE_PAGE_ENGAGEMENT_EVENT,
  emitFunnelEvent,
  isMeaningfulFormInput,
  isServicePagePath,
  sanitizeFunnelEventParams,
  shouldFireFunnelEvent,
} from "../src/lib/analytics/funnelEvents";
import { isFacebookFunnelEnabled } from "../src/lib/facebook/funnelFlag";
import {
  buildFacebookFunnelCopy,
  resolveFacebookFunnelLanding,
} from "../src/lib/facebook/landing";
import {
  canonicalizeFacebookOfferId,
  parseFacebookFunnelIntent,
} from "../src/lib/facebook/offerId";
import {
  MOCK_FACEBOOK_OFFER_ACTIVE_ID,
  MOCK_FACEBOOK_OFFER_INACTIVE_ID,
  lookupFacebookOffer,
  parseFacebookOfferResponse,
  verifiedFacebookOfferIdForLead,
} from "../src/lib/facebook/offers";
import { mapWebsiteLeadToCrm } from "../src/lib/leads/map";
import { submitWebsiteLead } from "../src/lib/leads/submit";

const enabledMockEnv = {
  GGWC_FACEBOOK_FUNNEL_ENABLED: "true",
  GGWC_CRM_MODE: "mock",
} as NodeJS.ProcessEnv;

const approvedBody = {
  offer_id: MOCK_FACEBOOK_OFFER_ACTIVE_ID,
  headline: "Save on your first lawn treatment",
  detail: "Eligible first lawn treatments only. Final pricing depends on lawn size.",
  cta: "Claim this offer",
  expires_at: "2027-06-01T05:00:00.000Z",
  source: FACEBOOK_ESTIMATE_LEAD_SOURCE,
};

it("keeps all approved disclosures, including the last condition", () => {
  const detail = "Qualifying services. ".repeat(65) + "One per customer.";
  const result = parseFacebookOfferResponse(
    { ...approvedBody, detail },
    MOCK_FACEBOOK_OFFER_ACTIVE_ID,
    new Date("2026-12-21T12:00:00Z"),
  );
  expect(result.status === "approved" && result.offer.detail).toBe(detail);
});

describe("facebook funnel flag", () => {
  it("defaults off unless the runtime env is exactly true", () => {
    expect(isFacebookFunnelEnabled({})).toBe(false);
    expect(isFacebookFunnelEnabled({ GGWC_FACEBOOK_FUNNEL_ENABLED: "false" })).toBe(
      false,
    );
    expect(isFacebookFunnelEnabled({ GGWC_FACEBOOK_FUNNEL_ENABLED: "TRUE" })).toBe(
      false,
    );
    expect(isFacebookFunnelEnabled({ GGWC_FACEBOOK_FUNNEL_ENABLED: "true" })).toBe(
      true,
    );
  });
});

describe("gg_offer UUID", () => {
  it("canonicalizes opaque UUIDs to lowercase and rejects other strings", () => {
    expect(
      canonicalizeFacebookOfferId("AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA"),
    ).toBe(MOCK_FACEBOOK_OFFER_ACTIVE_ID);
    expect(canonicalizeFacebookOfferId("not-a-uuid")).toBe("");
    expect(canonicalizeFacebookOfferId("")).toBe("");
  });

  it("accepts only restart or estimate intents", () => {
    expect(parseFacebookFunnelIntent("restart")).toBe("restart");
    expect(parseFacebookFunnelIntent("ESTIMATE")).toBe("estimate");
    expect(parseFacebookFunnelIntent("promo")).toBeNull();
  });
});

describe("facebook offer lookup", () => {
  it("does not look up offers when the funnel flag is off", async () => {
    const fetchImpl = vi.fn();
    const result = await lookupFacebookOffer(MOCK_FACEBOOK_OFFER_ACTIVE_ID, {
      env: { GGWC_CRM_MODE: "live", GGWC_CRM_BASE_URL: "https://crm.example", GGWC_CRM_API_KEY: "secret" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.status).toBe("skipped");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("returns the mock approved offer without a network call", async () => {
    const fetchImpl = vi.fn();
    const result = await lookupFacebookOffer(MOCK_FACEBOOK_OFFER_ACTIVE_ID, {
      env: enabledMockEnv,
      fetchImpl: fetchImpl as unknown as typeof fetch,
      now: new Date("2026-12-21T12:00:00.000Z"),
    });
    expect(result.status).toBe("approved");
    if (result.status === "approved") {
      expect(result.offer.offer_id).toBe(MOCK_FACEBOOK_OFFER_ACTIVE_ID);
      expect(result.offer.headline).toBeTruthy();
      expect(result.offer.detail).toBeTruthy();
      expect(result.offer.cta).toBeTruthy();
    }
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("marks invalid, inactive, and expired offers unavailable", async () => {
    const invalid = await lookupFacebookOffer("nope", { env: enabledMockEnv });
    expect(invalid.status).toBe("unavailable");

    const inactive = await lookupFacebookOffer(MOCK_FACEBOOK_OFFER_INACTIVE_ID, {
      env: enabledMockEnv,
    });
    expect(inactive.status).toBe("unavailable");

    const expired = parseFacebookOfferResponse(
      { ...approvedBody, expires_at: "2020-01-01T00:00:00.000Z" },
      MOCK_FACEBOOK_OFFER_ACTIVE_ID,
      new Date("2026-12-21T12:00:00.000Z"),
    );
    expect(expired.status).toBe("unavailable");
  });

  it("live lookup uses CRM auth, no-store, and never caches", async () => {
    const calls: Array<{ url: string; init: RequestInit | undefined }> = [];
    const fetchImpl: typeof fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return new Response(JSON.stringify(approvedBody), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    const result = await lookupFacebookOffer(
      "AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA",
      {
        env: {
          GGWC_FACEBOOK_FUNNEL_ENABLED: "true",
          GGWC_CRM_MODE: "live",
          GGWC_CRM_BASE_URL: "https://crm.example",
          GGWC_CRM_API_KEY: "test-key",
        },
        fetchImpl,
        attribution: { campaignId: "123", adId: "456" },
        now: new Date("2026-12-21T12:00:00.000Z"),
      },
    );
    expect(result.status).toBe("approved");
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(
      `https://crm.example/integrations/api/v1/facebook-offers/${MOCK_FACEBOOK_OFFER_ACTIVE_ID}/?campaign_id=123&ad_id=456`,
    );
    const headers = new Headers(calls[0].init?.headers);
    expect(headers.get("Authorization")).toBe("Bearer test-key");
    expect(calls[0].init?.cache).toBe("no-store");
    expect(headers.get("Cache-Control")).toBe("no-store");
  });

  it("treats live 404 as unavailable", async () => {
    const fetchImpl: typeof fetch = async () =>
      new Response(JSON.stringify({ error: "missing" }), { status: 404 });
    const result = await lookupFacebookOffer(MOCK_FACEBOOK_OFFER_ACTIVE_ID, {
      env: {
        GGWC_FACEBOOK_FUNNEL_ENABLED: "true",
        GGWC_CRM_MODE: "live",
        GGWC_CRM_BASE_URL: "https://crm.example",
        GGWC_CRM_API_KEY: "test-key",
      },
      fetchImpl,
    });
    expect(result.status).toBe("unavailable");
  });
});

describe("facebook landing state", () => {
  it("keeps the current seasonal landing when the flag is off", async () => {
    const state = await resolveFacebookFunnelLanding(
      new URLSearchParams(`gg_offer=${MOCK_FACEBOOK_OFFER_ACTIVE_ID}`),
      { env: { GGWC_CRM_MODE: "mock" } },
    );
    expect(state.enabled).toBe(false);
    expect(state.verifiedOfferId).toBe("");
  });

  it("uses evergreen copy without an offer query", async () => {
    const state = await resolveFacebookFunnelLanding(new URLSearchParams(), {
      env: enabledMockEnv,
    });
    const copy = buildFacebookFunnelCopy(state);
    expect(state.offerStatus).toBe("none");
    expect(copy.offerActive).toBe(false);
    expect(copy.headlineBefore).toMatch(/estimate/i);
    expect(copy.headlineBefore).not.toMatch(/winter weeds|November/i);
  });

  it("verifies the Studio campaign and ad before showing approved terms", async () => {
    const get = vi.fn(async () => new Response(JSON.stringify(approvedBody)));
    const state = await resolveFacebookFunnelLanding(
      new URLSearchParams("utm_source=facebook&utm_term=starter&campaign_id=101&ad_id=202&gg_offer=" + MOCK_FACEBOOK_OFFER_ACTIVE_ID),
      { env: enabledMockEnv, config: { mode: "live", baseUrl: "https://crm.example", apiKey: "test" },
        fetchImpl: get as unknown as typeof fetch, now: new Date("2026-12-21T12:00:00Z") },
    );
    expect(state.offerStatus).toBe("approved");
    expect(get).toHaveBeenCalledWith(expect.stringContaining("?campaign_id=101&ad_id=202"), expect.anything());
  });

  it("replaces seasonal copy with the approved offer and keeps lead_source", async () => {
    const state = await resolveFacebookFunnelLanding(
      new URLSearchParams(`gg_offer=${MOCK_FACEBOOK_OFFER_ACTIVE_ID}`),
      { env: enabledMockEnv, now: new Date("2026-12-21T12:00:00.000Z") },
    );
    const copy = buildFacebookFunnelCopy(state);
    expect(state.leadSource).toBe(FACEBOOK_ESTIMATE_LEAD_SOURCE);
    expect(state.verifiedOfferId).toBe(MOCK_FACEBOOK_OFFER_ACTIVE_ID);
    expect(copy.offerActive).toBe(true);
    expect(copy.headlineBefore).toBe("Save on your first lawn treatment");
    expect(copy.ctaPrimary).toBe("Claim this offer");
    expect(copy.stickyCta).toBe("Claim this offer");
    expect(copy.offerDetail.length).toBeGreaterThan(10);
    expect(copy.offerExpiryLabel).toMatch(/Offer ends/);
  });

  it("shows unavailable + evergreen estimate for bad offers", async () => {
    const state = await resolveFacebookFunnelLanding(
      new URLSearchParams("gg_offer=not-a-uuid"),
      { env: enabledMockEnv },
    );
    const copy = buildFacebookFunnelCopy(state);
    expect(state.offerStatus).toBe("unavailable");
    expect(state.verifiedOfferId).toBe("");
    expect(copy.unavailable).toBe(true);
    expect(copy.offerActive).toBe(false);
    expect(copy.ctaPrimary).toBe("Request my estimate");
  });

  it("uses tailored nonpromo CTAs for gg_intent", async () => {
    const restart = await resolveFacebookFunnelLanding(
      new URLSearchParams(
        `gg_intent=restart&gg_offer=${MOCK_FACEBOOK_OFFER_ACTIVE_ID}`,
      ),
      { env: enabledMockEnv },
    );
    const estimate = await resolveFacebookFunnelLanding(
      new URLSearchParams("gg_intent=estimate"),
      { env: enabledMockEnv },
    );
    expect(restart.intent).toBe("restart");
    expect(restart.verifiedOfferId).toBe("");
    expect(buildFacebookFunnelCopy(restart).ctaPrimary).toMatch(/restart/i);
    expect(buildFacebookFunnelCopy(restart).offerActive).toBe(false);
    expect(estimate.intent).toBe("estimate");
    expect(buildFacebookFunnelCopy(estimate).promotion).toBe("");
  });
});

describe("facebook_offer_id on leads", () => {
  it("rejects responses without expiry or with the wrong CRM source", () => {
    for (const terms of [{ expires_at: "" }, { source: "postcard" }]) {
      expect(parseFacebookOfferResponse(
        { ...approvedBody, ...terms }, MOCK_FACEBOOK_OFFER_ACTIVE_ID, new Date("2026-01-01")
      ).status).toBe("unavailable");
    }
  });
  it("maps only a canonical UUID and preserves Facebook lead_source + attribution", () => {
    const payload = mapWebsiteLeadToCrm({
      name: "Jane Q Public",
      email: "jane@example.com",
      phone: "2255550100",
      address: "100 Main St",
      city: "Gonzales",
      zip: "70737",
      lead_source: FACEBOOK_ESTIMATE_LEAD_SOURCE,
      facebook_offer_id: "AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA",
      utm_source: "facebook",
      utm_campaign: "winter",
      campaign_id: "camp-1",
      ad_id: "ad-9",
    });
    expect(payload.lead_source).toBe(FACEBOOK_ESTIMATE_LEAD_SOURCE);
    expect(payload.facebook_offer_id).toBe(MOCK_FACEBOOK_OFFER_ACTIVE_ID);
    expect(payload.utm_source).toBe("facebook");
    expect(payload.campaign_id).toBe("camp-1");
    expect(payload.ad_id).toBe("ad-9");
  });

  it("drops unverified offer ids before CRM POST", async () => {
    const verified = await verifiedFacebookOfferIdForLead("not-a-uuid", {
      env: enabledMockEnv,
    });
    expect(verified).toBe("");

    const bodies: Array<Record<string, unknown>> = [];
    const fetchImpl: typeof fetch = async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body || "{}")));
      return new Response(JSON.stringify({ customer: { id: "c1" } }), {
        status: 201,
      });
    };
    await submitWebsiteLead(
      {
        name: "Jane Q Public",
        email: "jane@example.com",
        phone: "2255550100",
        address: "100 Main St",
        city: "Gonzales",
        zip: "70737",
        lead_source: FACEBOOK_ESTIMATE_LEAD_SOURCE,
        facebook_offer_id: verified || undefined,
        utm_source: "facebook",
        campaign_id: "camp-1",
        ad_id: "ad-9",
      },
      {
        mode: "live",
        baseUrl: "https://crm.example",
        apiKey: "secret",
        fetchImpl,
      },
    );
    expect(bodies[0].facebook_offer_id).toBeUndefined();
    expect(bodies[0].lead_source).toBe(FACEBOOK_ESTIMATE_LEAD_SOURCE);
    expect(bodies[0].campaign_id).toBe("camp-1");
    expect(bodies[0].ad_id).toBe("ad-9");
  });
});

describe("funnel analytics helpers", () => {
  it("is consent-aware, once-only, and free of PII keys", () => {
    expect(
      shouldFireFunnelEvent({
        funnelEnabled: false,
        alreadyFired: false,
      }),
    ).toBe(false);
    expect(
      shouldFireFunnelEvent({
        funnelEnabled: true,
        marketingConsent: false,
        alreadyFired: false,
      }),
    ).toBe(false);
    expect(
      shouldFireFunnelEvent({
        funnelEnabled: true,
        alreadyFired: true,
      }),
    ).toBe(false);
    expect(
      shouldFireFunnelEvent({
        funnelEnabled: true,
        alreadyFired: false,
      }),
    ).toBe(true);

    expect(
      isMeaningfulFormInput({ name: "website", value: "bot" }),
    ).toBe(false);
    expect(isMeaningfulFormInput({ name: "email", value: "  " })).toBe(false);
    expect(isMeaningfulFormInput({ name: "email", value: "a" })).toBe(true);

    const safe = sanitizeFunnelEventParams({
      form: "facebook-estimate",
      email: "jane@example.com",
      phone: "2255550100",
      name: "Jane",
      page: "/facebook-estimate-request/",
    });
    expect(safe).toEqual({
      form: "facebook-estimate",
      page: "/facebook-estimate-request/",
    });
    expect(JSON.stringify(safe)).not.toMatch(/jane@example.com|2255550100|Jane/);
  });

  it("recognizes service pages and emits custom events without PII", () => {
    expect(isServicePagePath("/lawn-fertilization-weed-control")).toBe(true);
    expect(isServicePagePath("/facebook-estimate-request/")).toBe(false);

    const tracked: Array<{ event: string; payload: Record<string, unknown> }> = [];
    const win = {
      ggwcTrack: (event: string, payload: Record<string, unknown>) => {
        tracked.push({ event, payload });
      },
    };
    emitFunnelEvent(QUOTE_FORM_START_EVENT, { form: "quote", page: "/request-a-quote/" }, win);
    emitFunnelEvent(SERVICE_PAGE_ENGAGEMENT_EVENT, { page: "/core-aeration/" }, win);
    emitFunnelEvent(CALL_CLICK_EVENT, { page: "/contact-us/" }, win);
    expect(tracked.map((row) => row.event)).toEqual([
      "QuoteFormStart",
      "ServicePageEngagement",
      "CallClick",
    ]);
    expect(JSON.stringify(tracked)).not.toMatch(/@|phone|address/i);
  });
});
