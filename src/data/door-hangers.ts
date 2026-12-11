/**
 * Door hanger QR landings: one page (/dh/), one QR per design.
 *
 *   https://growgreenweedcontrol.com/dh/?d=<design-slug>
 *   optional: &utm_content=<route-or-batch>
 *
 * Any slug works. Known designs get custom copy; unknown slugs use the default
 * copy but still attribute to that design (utm_campaign), so new hangers need
 * no code change. Copy must stay within AGENTS.md claim rules (no unverified
 * counts, guarantees, or contract terms).
 */
import { site } from "./site";

export type DoorHangerCopy = {
  eyebrow: string;
  headline: string;
  lead: string;
  bullets: string[];
  /** Optional mascot shown beside the headline (matches the printed hanger art). */
  mascot?: { src: string; alt: string; width: number; height: number };
  /** Make "Call" the primary action (for hangers whose QR says "Scan to call"). */
  callFirst?: boolean;
};

export const DOOR_HANGER_DEFAULT_COPY: DoorHangerCopy = {
  eyebrow: "Thanks for checking us out",
  headline: "A healthier lawn, handled.",
  lead: "Local, firefighter-owned lawn care for South Louisiana. Fertilization and weed control planned around your yard.",
  bullets: [
    "Seasonal fertilization",
    "Weed control for lawns in South Louisiana",
    "Local, firefighter-owned crew",
  ],
};

/** Custom copy per design slug (the d= value in the QR URL). */
export const doorHangerDesigns: Record<string, DoorHangerCopy> = {
  "8-visits": {
    eyebrow: "Care through the seasons",
    headline: "Care through the seasons.",
    lead: "Our local crew times each treatment to your grass type and the growing season.",
    bullets: [
      "Seasonal fertilizer supports healthy growth",
      "We target weeds already growing and help prevent new ones",
      "Firefighter-owned, local crew",
    ],
  },
  // "We just treated a lawn near you" front / "Service area" back (QR: Get a Fast Quote)
  "just-treated": {
    eyebrow: "Hello, neighbor",
    headline: "We just treated a lawn near you.",
    lead: "Grow Green is a local, firefighter-owned crew serving Ascension, Livingston, Baton Rouge and surrounding areas. Get a fast quote for fertilization and weed control planned around your yard.",
    bullets: [
      "Lawn fertilization and weed control",
      "Fast, free quote, no obligation",
      "Local, firefighter-owned crew",
    ],
    mascot: {
      src: "/images/mascot/spreader-320.webp",
      alt: "Grow Green mascot with a lawn spreader",
      width: 320,
      height: 493,
    },
  },
  // "Thicker grass. Fewer weeds." front / "Sorry we missed you" back (QR: Scan to call)
  "missed-you": {
    eyebrow: "Sorry we missed you",
    headline: "Thicker grass. Fewer weeds.",
    lead: "We were in the neighborhood and wanted to stop by and introduce ourselves. Having trouble with weeds or thin grass? We’d be glad to take a look with you.",
    bullets: [
      "Fertilization and weed control tailored to your grass and the season",
      "Free lawn estimate, no obligation",
      "Local, firefighter-owned crew",
    ],
    mascot: {
      src: "/images/mascot/waving-240.webp",
      alt: "Grow Green mascot waving hello",
      width: 240,
      height: 360,
    },
    callFirst: true,
  },
};

/** Lowercase, [a-z0-9_-] only, max 60 chars. Empty input becomes "general". */
export function normalizeDoorHangerDesign(raw: string | null | undefined): string {
  const slug = String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "general";
}

export function resolveDoorHanger(raw: string | null | undefined) {
  const design = normalizeDoorHangerDesign(raw);
  return {
    design,
    copy: doorHangerDesigns[design] ?? DOOR_HANGER_DEFAULT_COPY,
    leadSource: "Door Hanger",
    formSource: design === "general" ? "door-hanger-qr" : `door-hanger-qr-${design}`,
    attribution: {
      utm_source: "door_hanger",
      utm_medium: "qr",
      utm_campaign: design,
    },
    phoneTel: site.phoneTel,
  };
}
