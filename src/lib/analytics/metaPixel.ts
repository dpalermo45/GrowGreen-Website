/**
 * Meta Pixel helpers for the marketing site.
 * PageView install: BaseLayout. Lead: post-acceptance quote forms via ggwcTrackMetaLead.
 */

import { normalizeBrowserEventIdForCrm } from "./attribution";

/** Digits-only Meta Pixel IDs (reject placeholders / accidental tokens). */
export function normalizeMetaPixelId(raw: string | undefined | null): string {
  const id = String(raw ?? "").trim();
  if (!/^\d{5,20}$/.test(id)) return "";
  return id;
}

/**
 * Marketing consent gate shared with CRM snippet docs:
 * unset / true → allowed; explicit false → blocked.
 */
export function isMarketingConsentGranted(
  consent: boolean | undefined | null = undefined,
): boolean {
  return consent !== false;
}

export function isMetaPixelEnabled(opts: {
  pixelId: string | undefined | null;
  marketingConsent?: boolean | null;
}): boolean {
  const pixelId = normalizeMetaPixelId(opts.pixelId);
  if (!pixelId) return false;
  return isMarketingConsentGranted(opts.marketingConsent);
}

/** Prevent double `fbq('init')` in the same browsing context. */
export function shouldInitMetaPixel(opts: {
  enabled: boolean;
  alreadyInitialized: boolean;
}): boolean {
  return opts.enabled && !opts.alreadyInitialized;
}

/**
 * One PageView per distinct path (+ search). Blocks duplicate fires from
 * init + `astro:page-load` on the same URL, or accidental double bootstrap.
 */
export function shouldTrackMetaPageView(opts: {
  enabled: boolean;
  currentPath: string;
  lastTrackedPath: string | null | undefined;
}): boolean {
  if (!opts.enabled) return false;
  const path = String(opts.currentPath || "");
  if (!path) return false;
  return opts.lastTrackedPath !== path;
}

/** Client response shape from `POST /api/leads/website/`. */
export type WebsiteLeadClientResponse = {
  ok?: boolean;
  customer_id?: unknown;
  mocked?: boolean;
  ignored?: boolean;
  message?: string;
};

/**
 * Genuine quote acceptance for Meta Lead.
 * Rejects: non-2xx, ok≠true, missing customer_id, honeypot soft-success (ignored).
 * Bare HTTP 2xx alone is not enough.
 */
export function isConfirmedWebsiteLeadAcceptance(
  data: WebsiteLeadClientResponse | null | undefined,
  httpOk: boolean,
): boolean {
  if (!httpOk) return false;
  if (!data || typeof data !== "object") return false;
  if (data.ok !== true) return false;
  if (data.ignored === true) return false;
  if (data.customer_id == null || data.customer_id === "") return false;
  return true;
}

/** browser_event_id / eventID shared with CRM for CAPI dedupe (≤128, token-safe). */
export function normalizeBrowserEventId(raw: string | undefined | null): string {
  return normalizeBrowserEventIdForCrm(raw);
}

/**
 * Whether to fire browser Meta `Lead`.
 * Skips mock CRM acceptance, denied consent, missing Pixel, empty event id, and dupes.
 */
export function shouldFireMetaLead(opts: {
  accepted: boolean;
  mocked?: boolean | null;
  browserEventId: string | undefined | null;
  marketingConsent?: boolean | null;
  pixelAvailable: boolean;
  alreadyFiredForEventId: boolean;
}): boolean {
  if (!opts.accepted) return false;
  if (opts.mocked === true) return false;
  if (!opts.pixelAvailable) return false;
  if (!isMarketingConsentGranted(opts.marketingConsent)) return false;
  if (!normalizeBrowserEventId(opts.browserEventId)) return false;
  if (opts.alreadyFiredForEventId) return false;
  return true;
}

export const META_LEAD_SESSION_PREFIX = "ggwc_meta_lead:";

export type BrowserMetaLeadFireResult =
  | { fired: true; eventId: string }
  | { fired: false; reason: string };

type BrowserMetaLeadDeps = {
  fbq?: ((...args: unknown[]) => void) | null;
  marketingConsent?: boolean | null;
  alreadyFired?: Record<string, boolean>;
  sessionStorage?: Pick<Storage, "getItem" | "setItem"> | null;
};

/**
 * Browser Meta `Lead` after confirmed website acceptance.
 * Mirrors `window.ggwcTrackMetaLead` in `BaseLayout.astro` (is:inline).
 * Keep gates identical: ok + customer_id, not ignored/mocked, CRM-safe eventID,
 * consent, fbq present, memory + sessionStorage dedupe, empty custom params.
 */
export function attemptBrowserMetaLead(
  opts: {
    response: WebsiteLeadClientResponse | null | undefined;
    httpOk: boolean;
    browserEventId: string | undefined | null;
  },
  deps: BrowserMetaLeadDeps = {},
): BrowserMetaLeadFireResult {
  const eventId = normalizeBrowserEventId(opts.browserEventId);
  if (!eventId) return { fired: false, reason: "invalid_event_id" };

  if (
    !isConfirmedWebsiteLeadAcceptance(opts.response, opts.httpOk) ||
    opts.response?.mocked === true
  ) {
    return { fired: false, reason: "not_accepted" };
  }

  if (!isMarketingConsentGranted(deps.marketingConsent)) {
    return { fired: false, reason: "consent_denied" };
  }

  const fbq = deps.fbq;
  if (typeof fbq !== "function") {
    return { fired: false, reason: "pixel_unavailable" };
  }

  const firedMap = deps.alreadyFired || Object.create(null);
  const storageKey = META_LEAD_SESSION_PREFIX + eventId;
  if (firedMap[eventId]) {
    return { fired: false, reason: "duplicate" };
  }

  const storage = deps.sessionStorage;
  if (storage) {
    try {
      if (storage.getItem(storageKey) === "1") {
        firedMap[eventId] = true;
        return { fired: false, reason: "duplicate" };
      }
    } catch {
      /* sessionStorage may be blocked */
    }
  }

  firedMap[eventId] = true;
  if (storage) {
    try {
      storage.setItem(storageKey, "1");
    } catch {
      /* sessionStorage may be blocked */
    }
  }

  try {
    /* Empty custom data — no names/email/phone/form contents */
    fbq("track", "Lead", {}, { eventID: eventId });
  } catch {
    return { fired: false, reason: "pixel_error" };
  }

  return { fired: true, eventId };
}
