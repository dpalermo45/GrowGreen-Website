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
