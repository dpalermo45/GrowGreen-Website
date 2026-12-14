/**
 * Lead #986 investigation reproduction:
 * CRM shape A → website bridge → browser Meta Lead (fbq intercepted; nothing leaves).
 *
 * CRM contract (sibling note): normal 201 is `{customer:{id}, property?}` with NO
 * top-level ok/success/id. Website bridge translates to `{ok, customer_id, mocked}`
 * before the browser gates Pixel. Live WP `/wp-json/ggwc/v1/website-lead` is 404.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  attemptBrowserMetaLead,
  isConfirmedWebsiteLeadAcceptance,
  META_LEAD_SESSION_PREFIX,
  shouldFireMetaLead,
} from "../src/lib/analytics/metaPixel";
import {
  parseCrmAcceptance,
  submitWebsiteLead,
  type CrmConfig,
} from "../src/lib/leads/submit";
import { planQuoteSuccessActions } from "../src/lib/quotes/successPresentation";

/** Same UUID shape as CRM MetaCapiEvent #715 / lead #986. */
const BROWSER_EVENT_ID = "e1ed37ec-542c-4afe-be9a-e1232684b022";
const PROD_PIXEL_ID = "1014961828315598";

const baseLeadInput = {
  name: "Test Lead",
  email: "test@example.com",
  phone: "2255550199",
  address: "14464 L Keller Rd",
  city: "St. Amant",
  state: "LA",
  zip: "70774",
  lead_source: "Facebook Ad - Estimate Request",
  browser_event_id: BROWSER_EVENT_ID,
  idempotency_key: BROWSER_EVENT_ID,
  page_url: "https://growgreenweedcontrol.com/facebook-estimate-request/",
  event_source_url: "https://growgreenweedcontrol.com/facebook-estimate-request/",
};

/** CRM success shape A — matches estimate-intake-response-contract.md */
function crmShapeA(customerId: number | string = 986) {
  return {
    customer: {
      id: customerId,
      lifecycle_stage: "lead",
      status: "inactive",
      lead_source: "Facebook Ad - Estimate Request",
      email: baseLeadInput.email,
      phone: baseLeadInput.phone,
    },
    property: {
      id: 1,
      customer_id: customerId,
      address1: baseLeadInput.address,
      city: baseLeadInput.city,
      postal_code: baseLeadInput.zip,
    },
  };
}

function memorySessionStorage() {
  const bag = new Map<string, string>();
  return {
    getItem: (k: string) => (bag.has(k) ? bag.get(k)! : null),
    setItem: (k: string, v: string) => {
      bag.set(k, String(v));
    },
  };
}

describe("CRM → website bridge acceptance (lead #986 contract)", () => {
  it("translates CRM shape A (customer.id, no top-level ok) into browser acceptance", () => {
    const parsed = parseCrmAcceptance(201, crmShapeA(986));
    expect(parsed).toEqual({ ok: true, customer_id: 986 });

    const browserBody = {
      ok: true as const,
      customer_id: 986,
      mocked: false,
    };
    expect(isConfirmedWebsiteLeadAcceptance(browserBody, true)).toBe(true);
  });

  it("rejects CRM ambiguous 201 {ok:true} without customer (no Pixel)", () => {
    const parsed = parseCrmAcceptance(201, { ok: true });
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.code).toBe("malformed_success");
  });

  it("rejects CRM auth/validation failures", () => {
    expect(parseCrmAcceptance(401, { error: "Invalid or missing API key." }).ok).toBe(
      false,
    );
    expect(parseCrmAcceptance(400, { error: "Lead rejected: spam" }).ok).toBe(false);
    expect(parseCrmAcceptance(403, { error: "API key user lacks permission." }).ok).toBe(
      false,
    );
  });

  it("live fetchImpl with CRM shape A yields non-mocked acceptance + browser_event_id upstream", async () => {
    const bodies: Array<Record<string, unknown>> = [];
    const fetchImpl: typeof fetch = async (_url, init) => {
      bodies.push(JSON.parse(String(init?.body || "{}")));
      return new Response(JSON.stringify(crmShapeA(986)), { status: 201 });
    };
    const config: CrmConfig = {
      mode: "live",
      baseUrl: "https://crm.example",
      apiKey: "test-key",
      fetchImpl,
    };
    const res = await submitWebsiteLead(baseLeadInput, config);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.customer_id).toBe(986);
      expect(res.mocked).toBeUndefined();
    }
    expect(bodies[0].browser_event_id).toBe(BROWSER_EVENT_ID);
    expect(bodies[0].lead_source).toBe("Facebook Ad - Estimate Request");
  });
});

describe("Intercepted Pixel Lead (success / fail / duplicate)", () => {
  let fbqCalls: unknown[][];
  let fbq: ReturnType<typeof vi.fn>;
  let storage: ReturnType<typeof memorySessionStorage>;
  let alreadyFired: Record<string, boolean>;

  beforeEach(() => {
    fbqCalls = [];
    fbq = vi.fn((...args: unknown[]) => {
      fbqCalls.push(args);
    });
    storage = memorySessionStorage();
    alreadyFired = Object.create(null);
  });

  function fire(response: {
    ok?: boolean;
    customer_id?: unknown;
    mocked?: boolean;
    ignored?: boolean;
  }, httpOk = true) {
    return attemptBrowserMetaLead(
      {
        response,
        httpOk,
        browserEventId: BROWSER_EVENT_ID,
      },
      {
        fbq,
        marketingConsent: undefined,
        alreadyFired,
        sessionStorage: storage,
      },
    );
  }

  it("one accepted request → exactly one Lead with matching eventID on dataset path", () => {
    const browserResponse = {
      ok: true as const,
      customer_id: 986,
      mocked: false,
    };
    const accepted = isConfirmedWebsiteLeadAcceptance(browserResponse, true);
    const plan = planQuoteSuccessActions({
      accepted,
      browserEventId: BROWSER_EVENT_ID,
      mocked: false,
    });
    expect(plan.shouldAttemptMetaLead).toBe(true);
    expect(
      shouldFireMetaLead({
        accepted,
        mocked: false,
        browserEventId: BROWSER_EVENT_ID,
        pixelAvailable: true,
        alreadyFiredForEventId: false,
      }),
    ).toBe(true);

    const first = fire(browserResponse);
    expect(first).toEqual({ fired: true, eventId: BROWSER_EVENT_ID });
    expect(fbqCalls).toHaveLength(1);
    expect(fbqCalls[0]).toEqual([
      "track",
      "Lead",
      {},
      { eventID: BROWSER_EVENT_ID },
    ]);
    expect(storage.getItem(META_LEAD_SESSION_PREFIX + BROWSER_EVENT_ID)).toBe("1");

    /* Production Pixel ID is install-time only; Lead custom params stay empty. */
    expect(PROD_PIXEL_ID).toMatch(/^\d{5,20}$/);
  });

  it("failed / unconfirmed submissions must not emit Lead", () => {
    expect(fire({ ok: false, customer_id: 986 }).fired).toBe(false);
    expect(fire({ ok: true, customer_id: null }).fired).toBe(false);
    expect(fire({ ok: true, customer_id: 986, ignored: true }).fired).toBe(false);
    expect(fire({ ok: true, customer_id: 986 }, false).fired).toBe(false);
    expect(fire({ ok: true, customer_id: 986, mocked: true }).fired).toBe(false);
    expect(fbqCalls).toHaveLength(0);
  });

  it("duplicate accepted retries → still exactly one Lead", () => {
    const browserResponse = { ok: true as const, customer_id: 986, mocked: false };
    expect(fire(browserResponse).fired).toBe(true);
    expect(fire(browserResponse).fired).toBe(false);
    expect(fire(browserResponse).reason).toBe("duplicate");
    expect(fbqCalls).toHaveLength(1);
  });

  it("CRM ambiguous {ok:true} after bridge rejection never reaches Pixel", () => {
    const parsed = parseCrmAcceptance(201, { ok: true });
    expect(parsed.ok).toBe(false);
    /* Website API would return ok:false / 502 — browser never gets customer_id. */
    expect(
      fire({ ok: true, customer_id: null /* bridge would not celebrate */ }).fired,
    ).toBe(false);
    expect(fbqCalls).toHaveLength(0);
  });

  it("missing fbq (blocked Pixel) skips Lead without throwing", () => {
    const result = attemptBrowserMetaLead(
      {
        response: { ok: true, customer_id: 986, mocked: false },
        httpOk: true,
        browserEventId: BROWSER_EVENT_ID,
      },
      {
        fbq: null,
        alreadyFired,
        sessionStorage: storage,
      },
    );
    expect(result).toEqual({ fired: false, reason: "pixel_unavailable" });
  });
});

describe("Facebook LP client gate vs raw CRM body pitfall", () => {
  /**
   * CRM sibling warning: gating on body.ok against raw CRM shape A skips Pixel.
   * Astro live path does NOT see raw CRM — bridge wraps first. This locks that.
   */
  it("raw CRM shape A is not a valid browser Lead response (must use bridge)", () => {
    const rawCrm = crmShapeA(986) as unknown as {
      ok?: boolean;
      customer_id?: unknown;
    };
    expect(isConfirmedWebsiteLeadAcceptance(rawCrm, true)).toBe(false);
    expect(
      attemptBrowserMetaLead(
        {
          response: rawCrm,
          httpOk: true,
          browserEventId: BROWSER_EVENT_ID,
        },
        { fbq: vi.fn(), alreadyFired: Object.create(null) },
      ).fired,
    ).toBe(false);
  });
});
