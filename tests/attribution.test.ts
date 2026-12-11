import { describe, expect, it } from "vitest";
import {
  ATTRIBUTION_SESSION_KEY,
  BROWSER_EVENT_ID_MAX_LEN,
  attributionHasSignal,
  buildFbcFromFbclid,
  captureAndPersistBrowserAttribution,
  collectBrowserAttribution,
  loadSessionAttribution,
  mergeFirstTouchAttribution,
  normalizeBrowserEventIdForCrm,
  parseStoredAttribution,
  persistSessionAttribution,
  readCookie,
  serializeStoredAttribution,
} from "../src/lib/analytics/attribution";

describe("buildFbcFromFbclid", () => {
  it("builds Meta fb.1.{ts}.{fbclid} when cookie is missing", () => {
    expect(buildFbcFromFbclid("AbC123", 1700000000000)).toBe(
      "fb.1.1700000000000.AbC123",
    );
  });

  it("returns empty when fbclid missing", () => {
    expect(buildFbcFromFbclid("")).toBe("");
    expect(buildFbcFromFbclid(null)).toBe("");
  });
});

describe("normalizeBrowserEventIdForCrm", () => {
  it("matches CRM token rules and 128 max", () => {
    expect(normalizeBrowserEventIdForCrm("lead_abc-123:uuid.")).toBe(
      "lead_abc-123:uuid.",
    );
    expect(normalizeBrowserEventIdForCrm("bad id!")).toBe("badid");
    expect(normalizeBrowserEventIdForCrm("")).toBe("");
    expect(
      normalizeBrowserEventIdForCrm("a".repeat(200)).length,
    ).toBe(BROWSER_EVENT_ID_MAX_LEN);
  });
});

describe("readCookie", () => {
  it("reads named cookies from a header string", () => {
    expect(readCookie("_fbp=fb.1.1.2; _fbc=fb.1.3.4", "_fbp")).toBe("fb.1.1.2");
    expect(readCookie("a=1; _fbc=fb.1.9.clid", "_fbc")).toBe("fb.1.9.clid");
    expect(readCookie("", "_fbp")).toBe("");
  });
});

describe("collectBrowserAttribution", () => {
  it("prefers session first-touch over later URL params", () => {
    const attr = collectBrowserAttribution({
      search:
        "?utm_source=google&utm_medium=cpc&utm_campaign=other&campaign_id=999&ad_id=888&fbclid=later",
      cookieHeader: "_fbp=fb.1.cookie.pixel",
      stored: {
        utm_source: "facebook",
        utm_campaign: "winter",
        campaign_id: "111",
        ad_id: "222",
        fbclid: "click1",
      },
      defaults: { utm_source: "default", utm_medium: "default-med" },
      nowMs: 1000,
    });
    expect(attr.utm_source).toBe("facebook");
    expect(attr.utm_medium).toBe("cpc");
    expect(attr.utm_campaign).toBe("winter");
    expect(attr.campaign_id).toBe("111");
    expect(attr.ad_id).toBe("222");
    expect(attr.fbclid).toBe("click1");
    expect(attr.fbp).toBe("fb.1.cookie.pixel");
    expect(attr.fbc).toBe("fb.1.1000.click1");
  });

  it("reads URL when session is empty", () => {
    const attr = collectBrowserAttribution({
      search:
        "?utm_source=facebook&utm_medium=cpc&utm_campaign=winter&campaign_id=111&ad_id=222&fbclid=click1",
      cookieHeader: "",
      nowMs: 1000,
    });
    expect(attr.utm_source).toBe("facebook");
    expect(attr.campaign_id).toBe("111");
    expect(attr.ad_id).toBe("222");
    expect(attr.fbc).toBe("fb.1.1000.click1");
  });

  it("falls back to session first-touch when URL has no UTMs", () => {
    const attr = collectBrowserAttribution({
      search: "",
      stored: {
        utm_source: "facebook",
        utm_medium: "cpc",
        utm_campaign: "crm_guided",
        fbclid: "from-session",
      },
      cookieHeader: "",
      nowMs: 55,
    });
    expect(attr.utm_source).toBe("facebook");
    expect(attr.utm_campaign).toBe("crm_guided");
    expect(attr.fbclid).toBe("from-session");
    expect(attr.fbc).toBe("fb.1.55.from-session");
  });

  it("accepts campaign.id / ad.id query aliases", () => {
    const attr = collectBrowserAttribution({
      search: "?campaign.id=999&ad.id=888",
    });
    expect(attr.campaign_id).toBe("999");
    expect(attr.ad_id).toBe("888");
  });

  it("prefers real _fbc cookie over synthesized value", () => {
    const attr = collectBrowserAttribution({
      search: "?fbclid=click9",
      cookieHeader: "_fbc=fb.1.cookie.real",
      nowMs: 1,
    });
    expect(attr.fbc).toBe("fb.1.cookie.real");
  });
});

describe("session first-touch persistence", () => {
  it("does not overwrite existing first-touch keys", () => {
    const merged = mergeFirstTouchAttribution(
      { utm_source: "facebook", utm_campaign: "first" },
      { utm_source: "google", utm_campaign: "second", utm_medium: "cpc" },
    );
    expect(merged.utm_source).toBe("facebook");
    expect(merged.utm_campaign).toBe("first");
    expect(merged.utm_medium).toBe("cpc");
  });

  it("round-trips through a Storage-like bag", () => {
    const mem = new Map<string, string>();
    const storage = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => {
        mem.set(k, v);
      },
    };

    const first = captureAndPersistBrowserAttribution({
      search: "?utm_source=facebook&utm_campaign=winter&fbclid=abc",
      cookieHeader: "",
      storage,
      nowMs: 42,
    });
    expect(first.utm_source).toBe("facebook");
    expect(mem.get(ATTRIBUTION_SESSION_KEY)).toContain("facebook");

    const second = captureAndPersistBrowserAttribution({
      search: "?utm_source=google&utm_campaign=other",
      cookieHeader: "_fbp=fb.1.9.9",
      storage,
      nowMs: 99,
    });
    expect(second.utm_source).toBe("facebook");
    expect(second.utm_campaign).toBe("winter");
    expect(second.fbp).toBe("fb.1.9.9");
    expect(loadSessionAttribution(storage).fbclid).toBe("abc");
  });

  it("serializes sparsely", () => {
    const raw = serializeStoredAttribution({
      utm_source: "facebook",
      utm_medium: "",
      ad_id: "55",
    });
    expect(JSON.parse(raw)).toEqual({ utm_source: "facebook", ad_id: "55" });
    expect(parseStoredAttribution(raw).ad_id).toBe("55");
    expect(attributionHasSignal({ utm_source: "x" })).toBe(true);
    expect(attributionHasSignal({})).toBe(false);
  });

  it("persist merges without wiping prior signal", () => {
    const mem = new Map<string, string>();
    const storage = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => {
        mem.set(k, v);
      },
    };
    persistSessionAttribution({ utm_source: "facebook", campaign_id: "1" }, storage);
    persistSessionAttribution({ ad_id: "2" }, storage);
    const loaded = loadSessionAttribution(storage);
    expect(loaded.utm_source).toBe("facebook");
    expect(loaded.campaign_id).toBe("1");
    expect(loaded.ad_id).toBe("2");
  });
});
