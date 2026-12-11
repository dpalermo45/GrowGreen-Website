/**
 * Seasonal hero / headline / offer / proof for the stable Facebook estimate URL.
 * Path stays `/facebook-estimate-request` year-round — do not invent per-ad URLs.
 * Month bands match GrowGreenCRM `ads_studio._south_louisiana_season_context`
 * and `social/services/ads_landing_seasonal.py`.
 */

export type FacebookEstimateSeasonKey = "winter" | "spring" | "summer" | "fall";

export type FacebookEstimateSeasonalCopy = {
  seasonKey: FacebookEstimateSeasonKey;
  seasonLabel: string;
  goalKey: string;
  /** Stable CRM lead_source — do not change per season (promotion field carries offers). */
  leadSource: string;
  toplineActive: string;
  toplineInactive: string;
  kicker: string;
  headlineBefore: string;
  headlineEmphasis: string;
  heroLead: string;
  proofPoints: [string, string, string];
  seasonNoteTitle: string;
  seasonNoteBody: string;
  /** Optional timed promo; empty = evergreen free-estimate framing. */
  offerLabel: string;
  offerDetail: string;
  promotion: string;
  /** ISO instant when offer ends (America/Chicago-aware callers); null = no timed offer. */
  offerExpiresAt: string | null;
  ctaPrimary: string;
  formEyebrow: string;
  heroImage640: string;
  heroImage960: string;
  heroImage1280: string;
};

export const FACEBOOK_ESTIMATE_LEAD_SOURCE = "Facebook Ad - Estimate Request";

export const facebookEstimateSeasonal: Record<
  FacebookEstimateSeasonKey,
  FacebookEstimateSeasonalCopy
> = {
  winter: {
    seasonKey: "winter",
    seasonLabel: "Winter Weed Prevention",
    goalKey: "weed_control",
    leadSource: FACEBOOK_ESTIMATE_LEAD_SOURCE,
    toplineActive: "Winter weed prevention · Free estimate · Plans from $39/mo",
    toplineInactive: "Free estimate · Lawn fertilization & weed control · Plans from $39/mo",
    kicker: "South Louisiana winters · Cool-season weeds",
    headlineBefore: "Beat winter weeds.",
    headlineEmphasis: "Wake up thicker in spring.",
    heroLead:
      "Mild Louisiana winters let Poa annua and henbit spread. Get a free estimate for weed control and fertilization from your local, firefighter-owned team.",
    proofPoints: [
      "Free, no-obligation estimate",
      "Local firefighter-owned team",
      "Plans start at $39/month",
    ],
    seasonNoteTitle: "Why treat in winter?",
    seasonNoteBody:
      "Cool-season weeds love mild South Louisiana winters. Treating now protects your lawn before spring green-up — your estimate explains the right next steps.",
    offerLabel: "",
    offerDetail: "",
    promotion: "",
    offerExpiresAt: null,
    ctaPrimary: "Request my estimate",
    formEyebrow: "Request your free estimate",
    heroImage640: "/images/home/hero-lawn-640.webp",
    heroImage960: "/images/home/hero-lawn-960.webp",
    heroImage1280: "/images/home/hero-lawn-1280.webp",
  },
  spring: {
    seasonKey: "spring",
    seasonLabel: "Spring Green-Up & Pre-Emergent",
    goalKey: "spring_greenup",
    leadSource: FACEBOOK_ESTIMATE_LEAD_SOURCE,
    toplineActive: "Spring green-up · Pre-emergent window · Free estimate",
    toplineInactive: "Free estimate · Lawn fertilization & weed control · Plans from $39/mo",
    kicker: "South Louisiana spring · Crabgrass & broadleaf season",
    headlineBefore: "Spring weeds move fast.",
    headlineEmphasis: "Get ahead of them.",
    heroLead:
      "Crabgrass and broadleaf weeds germinate quickly in South Louisiana spring. Lock in a free estimate for pre-emergent and green-up care from your local team.",
    proofPoints: [
      "Free, no-obligation estimate",
      "Seasonal pre-emergent timing",
      "Plans start at $39/month",
    ],
    seasonNoteTitle: "Why start in spring?",
    seasonNoteBody:
      "Spring is the window to stop weeds before they take over and to feed turf as it greens up. Your estimate maps the right rounds for your grass type.",
    offerLabel: "",
    offerDetail: "",
    promotion: "",
    offerExpiresAt: null,
    ctaPrimary: "Request my estimate",
    formEyebrow: "Request your free estimate",
    heroImage640: "/images/home/hero-lawn-640.webp",
    heroImage960: "/images/home/hero-lawn-960.webp",
    heroImage1280: "/images/home/hero-lawn-1280.webp",
  },
  summer: {
    seasonKey: "summer",
    seasonLabel: "Summer Heat, Weeds & Fire Ants",
    goalKey: "fire_ants",
    leadSource: FACEBOOK_ESTIMATE_LEAD_SOURCE,
    toplineActive: "Summer lawn protection · Fire ants & heat stress · Free estimate",
    toplineInactive: "Free estimate · Lawn fertilization & weed control · Plans from $39/mo",
    kicker: "South Louisiana summer · Heat, sedge & fire ants",
    headlineBefore: "Heat stresses turf.",
    headlineEmphasis: "Weeds and fire ants move in.",
    heroLead:
      "Louisiana summer heat stresses turf while fire ants and sedge push hard. Request a free estimate for weed control, fertilization, and fire ant options.",
    proofPoints: [
      "Free, no-obligation estimate",
      "Fire ant options available",
      "Plans start at $39/month",
    ],
    seasonNoteTitle: "Why treat in summer?",
    seasonNoteBody:
      "Summer is when fire ants and heat-loving weeds accelerate. A clear estimate shows how to protect turf through peak heat without guessing on products.",
    offerLabel: "",
    offerDetail: "",
    promotion: "",
    offerExpiresAt: null,
    ctaPrimary: "Request my estimate",
    formEyebrow: "Request your free estimate",
    heroImage640: "/images/home/hero-lawn-640.webp",
    heroImage960: "/images/home/hero-lawn-960.webp",
    heroImage1280: "/images/home/hero-lawn-1280.webp",
  },
  fall: {
    seasonKey: "fall",
    seasonLabel: "Fall Pre-Emergent & Soil Health",
    goalKey: "soil_aeration",
    leadSource: FACEBOOK_ESTIMATE_LEAD_SOURCE,
    toplineActive: "Fall pre-emergent · Soil tune-up · Free estimate",
    toplineInactive: "Free estimate · Lawn fertilization & weed control · Plans from $39/mo",
    kicker: "South Louisiana fall · Stop winter weeds early",
    headlineBefore: "Fall is the window.",
    headlineEmphasis: "Stop winter weeds now.",
    heroLead:
      "Fall is the #1 window to stop winter weeds and strengthen turf roots. Get a free estimate for pre-emergent, fertilization, and soil options.",
    proofPoints: [
      "Free, no-obligation estimate",
      "Local firefighter-owned team",
      "Plans start at $39/month",
    ],
    seasonNoteTitle: "Why start in the fall?",
    seasonNoteBody:
      "Weed prevention is part of a year-round plan. Starting now lets us review your lawn and plan through the cooler months into spring.",
    offerLabel: "",
    offerDetail: "",
    promotion: "",
    offerExpiresAt: null,
    ctaPrimary: "Request my estimate",
    formEyebrow: "Request your free estimate",
    heroImage640: "/images/home/hero-lawn-640.webp",
    heroImage960: "/images/home/hero-lawn-960.webp",
    heroImage1280: "/images/home/hero-lawn-1280.webp",
  },
};

/** Same month bands as CRM ads Studio South Louisiana season helper. */
export function facebookEstimateSeasonKeyForMonth(month: number): FacebookEstimateSeasonKey {
  const m = Math.trunc(month);
  if (m >= 2 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "fall";
  return "winter";
}

export function resolveFacebookEstimateSeasonal(
  when: Date = new Date(),
  overrideKey?: FacebookEstimateSeasonKey | string | null,
): FacebookEstimateSeasonalCopy {
  const raw = (overrideKey || "").toString().trim().toLowerCase();
  const key =
    raw === "winter" || raw === "spring" || raw === "summer" || raw === "fall"
      ? (raw as FacebookEstimateSeasonKey)
      : facebookEstimateSeasonKeyForMonth(when.getMonth() + 1);
  return facebookEstimateSeasonal[key];
}

export function facebookEstimateOfferActive(
  copy: FacebookEstimateSeasonalCopy,
  when: Date = new Date(),
): boolean {
  if (!(copy.offerLabel || "").trim()) return false;
  if (!copy.offerExpiresAt) return true;
  return new Date(copy.offerExpiresAt).getTime() >= when.getTime();
}
