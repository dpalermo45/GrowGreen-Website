/**
 * Browser attribution for website → CRM lead intake + Meta Pixel/CAPI dedupe.
 * Matches CRM create_lead on aggressive-architecture-cleanup:
 * utm_*, fbclid, gclid, fbc, fbp, campaign_id, ad_id, browser_event_id, event_source_url.
 */

export const ATTRIBUTION_SESSION_KEY = "ggwc_attr_v1";

/** CRM normalize_browser_event_id allows ≤128 token-safe chars. */
export const BROWSER_EVENT_ID_MAX_LEN = 128;

export type WebsiteAttribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  gclid: string;
  fbp: string;
  fbc: string;
  campaign_id: string;
  ad_id: string;
};

export type AttributionDefaults = Partial<WebsiteAttribution>;

const EMPTY: WebsiteAttribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  fbclid: "",
  gclid: "",
  fbp: "",
  fbc: "",
  campaign_id: "",
  ad_id: "",
};

const FIRST_TOUCH_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "campaign_id",
  "ad_id",
] as const;

export function trimAttr(value: unknown, max = 500): string {
  const text = String(value ?? "").trim();
  if (!text) return "";
  return text.length > max ? text.slice(0, max) : text;
}

/**
 * Align with CRM social.services.capi.normalize_browser_event_id:
 * alnum + -_:. only, max 128. Empty → "".
 */
export function normalizeBrowserEventIdForCrm(
  raw: string | undefined | null,
): string {
  const cleaned = String(raw ?? "").trim();
  if (!cleaned) return "";
  const allowed: string[] = [];
  for (const ch of cleaned) {
    if (/[A-Za-z0-9\-_:.]/.test(ch)) allowed.push(ch);
  }
  return allowed.join("").slice(0, BROWSER_EVENT_ID_MAX_LEN);
}

/** Meta `_fbc` format when Pixel cookie is missing but fbclid is present. */
export function buildFbcFromFbclid(
  fbclid: string | undefined | null,
  timestampMs: number = Date.now(),
): string {
  const id = trimAttr(fbclid, 500);
  if (!id) return "";
  const ts = Math.max(0, Math.floor(Number(timestampMs) || Date.now()));
  return `fb.1.${ts}.${id}`;
}

export function readCookie(
  cookieHeader: string | undefined | null,
  name: string,
): string {
  const raw = String(cookieHeader ?? "");
  if (!raw || !name) return "";
  const match = raw.match(
    new RegExp(
      "(?:^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)",
    ),
  );
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1] || "";
  }
}

function firstNonempty(...values: unknown[]): string {
  for (const value of values) {
    const text = trimAttr(value);
    if (text) return text;
  }
  return "";
}

/**
 * Merge session first-touch + query + form defaults.
 * First-touch keys prefer stored session values so later navigations do not
 * overwrite the landing UTMs. Cookies always win for `_fbp` / `_fbc`; if `_fbc`
 * empty and fbclid present, synthesize Meta `fb.1.{ts}.{fbclid}` for CAPI match.
 */
export function collectBrowserAttribution(opts: {
  search?: string | URLSearchParams | null;
  cookieHeader?: string | null;
  stored?: Partial<WebsiteAttribution> | null;
  defaults?: AttributionDefaults | null;
  nowMs?: number;
}): WebsiteAttribution {
  const q =
    opts.search instanceof URLSearchParams
      ? opts.search
      : new URLSearchParams(String(opts.search || "").replace(/^\?/, ""));
  const stored = opts.stored || {};
  const defaults = opts.defaults || {};
  const cookies = opts.cookieHeader ?? "";

  const fbclid = firstNonempty(
    stored.fbclid,
    q.get("fbclid"),
    defaults.fbclid,
  );
  const cookieFbp = trimAttr(readCookie(cookies, "_fbp"));
  const cookieFbc = trimAttr(readCookie(cookies, "_fbc"));
  const fbc =
    cookieFbc ||
    firstNonempty(stored.fbc, defaults.fbc) ||
    buildFbcFromFbclid(fbclid, opts.nowMs);

  return {
    utm_source: firstNonempty(
      stored.utm_source,
      q.get("utm_source"),
      defaults.utm_source,
    ),
    utm_medium: firstNonempty(
      stored.utm_medium,
      q.get("utm_medium"),
      defaults.utm_medium,
    ),
    utm_campaign: firstNonempty(
      stored.utm_campaign,
      q.get("utm_campaign"),
      defaults.utm_campaign,
    ),
    utm_content: firstNonempty(
      stored.utm_content,
      q.get("utm_content"),
      defaults.utm_content,
    ),
    utm_term: firstNonempty(stored.utm_term, q.get("utm_term"), defaults.utm_term),
    fbclid,
    gclid: firstNonempty(stored.gclid, q.get("gclid"), defaults.gclid),
    fbp: cookieFbp || firstNonempty(stored.fbp, defaults.fbp),
    fbc,
    campaign_id: firstNonempty(
      stored.campaign_id,
      q.get("campaign_id"),
      q.get("campaign.id"),
      defaults.campaign_id,
    ),
    ad_id: firstNonempty(
      stored.ad_id,
      q.get("ad_id"),
      q.get("ad.id"),
      defaults.ad_id,
    ),
  };
}

export function attributionHasSignal(attr: Partial<WebsiteAttribution> | null | undefined): boolean {
  if (!attr) return false;
  return Object.values(attr).some((v) => Boolean(String(v || "").trim()));
}

/** Persist first-touch only — do not overwrite keys already stored. */
export function mergeFirstTouchAttribution(
  existing: Partial<WebsiteAttribution> | null | undefined,
  incoming: Partial<WebsiteAttribution>,
): WebsiteAttribution {
  const base: WebsiteAttribution = { ...EMPTY, ...(existing || {}) };
  for (const key of FIRST_TOUCH_KEYS) {
    if (!trimAttr(base[key]) && trimAttr(incoming[key])) {
      base[key] = trimAttr(incoming[key]);
    }
  }
  // Refresh cookie-derived match keys when newer values arrive.
  if (trimAttr(incoming.fbp)) base.fbp = trimAttr(incoming.fbp);
  if (trimAttr(incoming.fbc)) base.fbc = trimAttr(incoming.fbc);
  return base;
}

export function parseStoredAttribution(raw: string | null | undefined): Partial<WebsiteAttribution> {
  if (!raw) return {};
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!data || typeof data !== "object") return {};
    const out: Partial<WebsiteAttribution> = {};
    for (const key of Object.keys(EMPTY) as (keyof WebsiteAttribution)[]) {
      const value = trimAttr(data[key]);
      if (value) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}

export function serializeStoredAttribution(attr: Partial<WebsiteAttribution>): string {
  const slim: Record<string, string> = {};
  for (const key of Object.keys(EMPTY) as (keyof WebsiteAttribution)[]) {
    const value = trimAttr(attr[key]);
    if (value) slim[key] = value;
  }
  return JSON.stringify(slim);
}

/** Browser helper: read session first-touch bag (safe when storage blocked). */
export function loadSessionAttribution(
  storage: Pick<Storage, "getItem"> | null | undefined = undefined,
): Partial<WebsiteAttribution> {
  try {
    const store = storage ?? (typeof sessionStorage !== "undefined" ? sessionStorage : null);
    if (!store) return {};
    return parseStoredAttribution(store.getItem(ATTRIBUTION_SESSION_KEY));
  } catch {
    return {};
  }
}

/** Browser helper: merge + write first-touch bag. */
export function persistSessionAttribution(
  incoming: Partial<WebsiteAttribution>,
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = undefined,
): WebsiteAttribution {
  const store = storage ?? (typeof sessionStorage !== "undefined" ? sessionStorage : null);
  const existing = loadSessionAttribution(store);
  const merged = mergeFirstTouchAttribution(existing, incoming);
  if (!store || !attributionHasSignal(merged)) return merged;
  try {
    store.setItem(ATTRIBUTION_SESSION_KEY, serializeStoredAttribution(merged));
  } catch {
    /* sessionStorage may be blocked */
  }
  return merged;
}

/**
 * Capture from current location + cookies, persist first-touch, return payload
 * ready for CRM lead JSON.
 */
export function captureAndPersistBrowserAttribution(opts?: {
  search?: string | URLSearchParams | null;
  cookieHeader?: string | null;
  defaults?: AttributionDefaults | null;
  storage?: Pick<Storage, "getItem" | "setItem"> | null;
  nowMs?: number;
}): WebsiteAttribution {
  const cookieHeader =
    opts?.cookieHeader ??
    (typeof document !== "undefined" ? document.cookie : "");
  const search =
    opts?.search ??
    (typeof location !== "undefined" ? location.search : "");
  const stored = loadSessionAttribution(opts?.storage ?? undefined);
  const collected = collectBrowserAttribution({
    search,
    cookieHeader,
    stored,
    defaults: opts?.defaults,
    nowMs: opts?.nowMs,
  });
  persistSessionAttribution(collected, opts?.storage ?? undefined);
  return collected;
}
