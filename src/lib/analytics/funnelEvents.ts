/**
 * Consent-aware marketing funnel events. No PII, form contents, or contact fields.
 * Default off with GGWC_FACEBOOK_FUNNEL_ENABLED; Lead tracking stays independent.
 */

import { allServicePageSlugs } from "../../data/services";
import { isMarketingConsentGranted } from "./metaPixel";

export const QUOTE_FORM_START_EVENT = "QuoteFormStart";
export const SERVICE_PAGE_ENGAGEMENT_EVENT = "ServicePageEngagement";
export const CALL_CLICK_EVENT = "CallClick";

const PII_KEY_RE =
  /name|email|phone|address|city|zip|postal|notes|message|sms|consent/i;

const ALLOWED_PARAM_KEYS = new Set(["form", "page", "intent", "offer_status"]);

const SERVICE_PATHS = new Set<string>([
  "/services/",
  "/lawn-fertilization-weed-control/",
  "/flower-bed-weed-control-and-fertilization/",
  "/flower-bed-weed-control/",
  "/fire-ant-treatment/",
  "/mosquito-flea-tick-treatments/",
  "/tree-and-shrub-care/",
  "/lawn-fungus-and-insects/",
  "/lawn-fungus/",
  "/lawn-insects/",
  "/plant-disease-or-pest/",
  "/soil-sample/",
  "/liquid-aeration/",
  "/core-aeration/",
  ...allServicePageSlugs.map((slug) => `/${slug}/`),
  "/services/core-aeration/",
  "/services/fire-ant-treatment/",
  "/services/flower-bed-weed-control/",
  "/services/lawn-fertilization-weed-control/",
]);

export type FunnelEventParams = {
  form?: string;
  page?: string;
  intent?: string;
  offer_status?: string;
};

export function sanitizeFunnelEventParams(
  raw: Record<string, unknown> | FunnelEventParams | null | undefined,
): FunnelEventParams {
  const out: FunnelEventParams = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [key, value] of Object.entries(raw)) {
    if (PII_KEY_RE.test(key)) continue;
    if (!ALLOWED_PARAM_KEYS.has(key)) continue;
    const text = String(value ?? "")
      .trim()
      .slice(0, 80)
      .replace(/[^A-Za-z0-9/_.:-]/g, "");
    if (!text) continue;
    if (key === "form") out.form = text;
    if (key === "page") out.page = text;
    if (key === "intent") out.intent = text;
    if (key === "offer_status") out.offer_status = text;
  }
  return out;
}

export function normalizePagePath(pathname: string): string {
  const path = String(pathname || "").split("?")[0] || "/";
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function isServicePagePath(pathname: string): boolean {
  return SERVICE_PATHS.has(normalizePagePath(pathname));
}

export function isMeaningfulFormInput(opts: {
  name?: string | null;
  type?: string | null;
  value?: string | null;
  checked?: boolean | null;
}): boolean {
  const name = String(opts.name || "").trim();
  if (!name || name === "website") return false;
  const type = String(opts.type || "").toLowerCase();
  if (type === "hidden" || type === "submit" || type === "button") return false;
  if (type === "checkbox" || type === "radio") return opts.checked === true;
  return String(opts.value || "").trim().length > 0;
}

export function shouldFireFunnelEvent(opts: {
  funnelEnabled: boolean;
  marketingConsent?: boolean | null;
  alreadyFired: boolean;
}): boolean {
  if (!opts.funnelEnabled) return false;
  if (!isMarketingConsentGranted(opts.marketingConsent)) return false;
  if (opts.alreadyFired) return false;
  return true;
}

type TrackWindow = {
  __ggwcMarketingConsent?: boolean;
  ggwcTrack?: (eventName: string, payload: Record<string, unknown>) => void;
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

export function emitFunnelEvent(
  eventName: string,
  params: FunnelEventParams,
  win: TrackWindow = typeof window === "undefined" ? {} : (window as TrackWindow),
): boolean {
  if (!isMarketingConsentGranted(win.__ggwcMarketingConsent)) return false;
  const safe = sanitizeFunnelEventParams(params);
  try {
    if (typeof win.ggwcTrack === "function") {
      win.ggwcTrack(eventName, safe);
    }
  } catch {
    /* tracking must never block UX */
  }
  try {
    if (typeof win.gtag === "function") {
      win.gtag("event", eventName, safe);
    }
  } catch {
    /* ignore */
  }
  try {
    if (typeof win.fbq === "function") {
      win.fbq("trackCustom", eventName, safe);
    }
  } catch {
    /* ignore */
  }
  return true;
}

const startedForms = new WeakSet<EventTarget>();
const boundForms = new WeakSet<EventTarget>();
let callClickBound = false;
let serviceEngagedPath = "";
let bootPromise: Promise<boolean> | null = null;

async function loadFunnelEnabled(): Promise<boolean> {
  if (bootPromise) return bootPromise;
  bootPromise = (async () => {
    try {
      const res = await fetch("/api/runtime-flags/", {
        cache: "no-store",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return false;
      const data = (await res.json()) as { facebookFunnelEnabled?: unknown };
      return data.facebookFunnelEnabled === true;
    } catch {
      return false;
    }
  })();
  return bootPromise;
}

function quoteForms(root: ParentNode): HTMLFormElement[] {
  return Array.from(
    root.querySelectorAll<HTMLFormElement>(
      "form[data-ggwc-quote-form], form[data-quote-el], form#gg-estimate-form, form#ggq-form",
    ),
  );
}

function formLabel(form: HTMLFormElement): string {
  return (
    form.getAttribute("data-ggwc-quote-form") ||
    form.getAttribute("name") ||
    form.id ||
    "quote"
  );
}

function bindQuoteFormStart(form: HTMLFormElement, enabled: boolean): void {
  if (boundForms.has(form) || startedForms.has(form)) return;
  boundForms.add(form);
  const onInput = (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) &&
      !(target instanceof HTMLTextAreaElement) &&
      !(target instanceof HTMLSelectElement)
    ) {
      return;
    }
    const checked =
      target instanceof HTMLInputElement ? target.checked : undefined;
    if (
      !isMeaningfulFormInput({
        name: target.name,
        type: target instanceof HTMLInputElement ? target.type : target.tagName,
        value: target.value,
        checked,
      })
    ) {
      return;
    }
    const consent =
      typeof window === "undefined"
        ? undefined
        : (window as TrackWindow).__ggwcMarketingConsent;
    if (
      !shouldFireFunnelEvent({
        funnelEnabled: enabled,
        marketingConsent: consent,
        alreadyFired: startedForms.has(form),
      })
    ) {
      return;
    }
    startedForms.add(form);
    emitFunnelEvent(QUOTE_FORM_START_EVENT, {
      form: formLabel(form),
      page: normalizePagePath(location.pathname),
    });
    form.removeEventListener("input", onInput);
    form.removeEventListener("change", onInput);
  };
  form.addEventListener("input", onInput);
  form.addEventListener("change", onInput);
}

function bindCallClicks(enabled: boolean): void {
  if (callClickBound) return;
  callClickBound = true;
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="tel:"]');
      if (!link) return;
      const consent = (window as TrackWindow).__ggwcMarketingConsent;
      if (
        !shouldFireFunnelEvent({
          funnelEnabled: enabled,
          marketingConsent: consent,
          alreadyFired: false,
        })
      ) {
        return;
      }
      emitFunnelEvent(CALL_CLICK_EVENT, {
        page: normalizePagePath(location.pathname),
      });
    },
    true,
  );
}

function bindServiceEngagement(enabled: boolean): void {
  const path = normalizePagePath(location.pathname);
  if (!isServicePagePath(path) || serviceEngagedPath === path) return;

  const fire = () => {
    if (serviceEngagedPath === path) return;
    const consent = (window as TrackWindow).__ggwcMarketingConsent;
    if (
      !shouldFireFunnelEvent({
        funnelEnabled: enabled,
        marketingConsent: consent,
        alreadyFired: false,
      })
    ) {
      return;
    }
    serviceEngagedPath = path;
    emitFunnelEvent(SERVICE_PAGE_ENGAGEMENT_EVENT, { page: path });
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("click", fire);
    document.removeEventListener("keydown", fire);
  };

  const onScroll = () => {
    if (window.scrollY > 80) fire();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", fire);
  document.addEventListener("keydown", fire);
}

export async function bootFacebookFunnelAnalytics(): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const enabled = await loadFunnelEnabled();
  if (!enabled) return;
  quoteForms(document).forEach((form) => bindQuoteFormStart(form, enabled));
  bindCallClicks(enabled);
  bindServiceEngagement(enabled);
}
