import { describe, expect, it } from "vitest";
import { serviceAreas, serviceAreaHubs, servedParishNames } from "../src/data/service-areas";
import {
  assertAllServiceAreaContentPresent,
  getServiceAreaContent,
  nearbyServiceAreas,
} from "../src/data/service-area-content";
import { additionalParishHubs } from "../src/data/parish-hub-pages";
import { parishHubCopyFor } from "../src/data/parish-hub-content";

/** Communities added in the Dec 2026 expansion (each must have unique, local copy). */
const expansionSlugs = [
  "reserve",
  "destrehan",
  "lemannville",
  "palo-alto",
  "harahan",
  "galvez",
  "oak-grove",
  "greenwell-springs",
  "colyell",
  "verdun",
  "holden",
  "springville",
  "frost",
  "bedico",
  "wadesboro",
  "coburn",
];

function shingles(text: string, size = 6): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + size <= words.length; i++) out.add(words.slice(i, i + size).join(" "));
  return out;
}

function overlap(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const s of a) if (b.has(s)) shared++;
  return shared / Math.min(a.size, b.size);
}

function bodyText(slug: string): string {
  const c = getServiceAreaContent(slug)!;
  return [c.intro, ...c.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
}

describe("service area content", () => {
  it("has unique write-ups for every inventory city", () => {
    expect(serviceAreas).toHaveLength(56);
    expect(new Set(serviceAreas.map((a) => a.slug)).size).toBe(serviceAreas.length);
    expect(assertAllServiceAreaContentPresent()).toEqual([]);
  });

  it("requires headline, intro, meta, and three sections with paragraphs", () => {
    for (const area of serviceAreas) {
      const content = getServiceAreaContent(area.slug);
      expect(content, area.slug).toBeTruthy();
      expect(content!.headline.length).toBeGreaterThan(10);
      expect(content!.intro.length).toBeGreaterThan(40);
      expect(content!.metaDescription.length).toBeGreaterThan(40);
      expect(content!.sections.length).toBeGreaterThanOrEqual(3);
      for (const section of content!.sections) {
        expect(section.heading.length).toBeGreaterThan(3);
        expect(section.paragraphs.length).toBeGreaterThan(0);
        expect(section.paragraphs.join(" ").length).toBeGreaterThan(80);
      }
      // Photos are optional until upload.
      if (content!.image) {
        expect(content!.image.src).toMatch(/^\/images\/service-areas\//);
        expect(content!.image.alt.length).toBeGreaterThan(8);
      }
    }
  });

  it("resolves nearby areas without self-links", () => {
    const albany = serviceAreas.find((a) => a.slug === "albany")!;
    const nearby = nearbyServiceAreas(albany, 6);
    expect(nearby.every((n) => n.slug !== "albany")).toBe(true);
    expect(nearby.length).toBeGreaterThan(0);
  });
});

describe("expansion service areas (Dec 2026)", () => {
  it("adds every requested community with a content entry", () => {
    for (const slug of expansionSlugs) {
      const area = serviceAreas.find((a) => a.slug === slug);
      expect(area, slug).toBeTruthy();
      expect(getServiceAreaContent(slug), slug).toBeTruthy();
    }
  });

  it("uses distinct headlines, meta descriptions, and intros across the whole site", () => {
    const seen = {
      headline: new Set<string>(),
      meta: new Set<string>(),
      intro: new Set<string>(),
    };
    for (const area of serviceAreas) {
      const c = getServiceAreaContent(area.slug)!;
      expect(seen.headline.has(c.headline), `duplicate headline ${area.slug}`).toBe(false);
      expect(seen.meta.has(c.metaDescription), `duplicate meta ${area.slug}`).toBe(false);
      expect(seen.intro.has(c.intro), `duplicate intro ${area.slug}`).toBe(false);
      seen.headline.add(c.headline);
      seen.meta.add(c.metaDescription);
      seen.intro.add(c.intro);
    }
  });

  it("keeps meta descriptions search-snippet sized", () => {
    for (const slug of expansionSlugs) {
      const meta = getServiceAreaContent(slug)!.metaDescription;
      expect(meta.length, slug).toBeLessThanOrEqual(175);
      expect(meta.length, slug).toBeGreaterThanOrEqual(110);
    }
  });

  it("names the community and parish context in each page", () => {
    for (const slug of expansionSlugs) {
      const area = serviceAreas.find((a) => a.slug === slug)!;
      const c = getServiceAreaContent(slug)!;
      expect(c.headline, slug).toContain(area.name);
      expect(bodyText(slug), slug).toContain(area.name);
      expect(c.facts?.length ?? 0, `${slug} facts`).toBeGreaterThanOrEqual(4);
      expect(c.faqs?.length ?? 0, `${slug} faqs`).toBeGreaterThanOrEqual(2);
    }
  });

  it("does not copy body text between expansion pages (duplicate-content guard)", () => {
    const prints = expansionSlugs.map((slug) => ({ slug, set: shingles(bodyText(slug)) }));
    for (let i = 0; i < prints.length; i++) {
      for (let j = i + 1; j < prints.length; j++) {
        const o = overlap(prints[i].set, prints[j].set);
        expect(o, `${prints[i].slug} vs ${prints[j].slug} overlap ${o.toFixed(2)}`).toBeLessThan(0.12);
      }
    }
  });

  it("does not copy body text from existing city pages", () => {
    const existing = serviceAreas
      .filter((a) => !expansionSlugs.includes(a.slug))
      .map((a) => ({ slug: a.slug, set: shingles(bodyText(a.slug)) }));
    for (const slug of expansionSlugs) {
      const mine = shingles(bodyText(slug));
      for (const other of existing) {
        const o = overlap(mine, other.set);
        expect(o, `${slug} vs ${other.slug} overlap ${o.toFixed(2)}`).toBeLessThan(0.12);
      }
    }
  });

  it("stays inside confirmed business claims", () => {
    for (const slug of expansionSlugs) {
      const c = getServiceAreaContent(slug)!;
      const text = [bodyText(slug), c.metaDescription, ...(c.faqs || []).map((f) => `${f.q} ${f.a}`)].join(" ");
      expect(text, slug).not.toMatch(/\b(we mow|mowing service|lawn mowing)\b/i);
      expect(text, slug).not.toMatch(/\b(\d+\s*(?:\+\s*)?(?:happy |local )?customers|testimonial|guarantee|five-star|4\.\d[- ]star)\b/i);
      // Starting price must stay a starting price.
      expect(text, slug).not.toMatch(/\$(?!39\b)\d{2,3}\s*(?:\/|per)\s*month/i);
    }
  });

  it("links new communities from at least one existing city page", () => {
    for (const slug of expansionSlugs) {
      const inbound = serviceAreas.filter(
        (a) => a.slug !== slug && getServiceAreaContent(a.slug)?.nearbySlugs?.includes(slug),
      );
      expect(inbound.length, `${slug} has no inbound nearby links`).toBeGreaterThan(0);
    }
  });

  it("only references real nearby slugs", () => {
    const slugs = new Set(serviceAreas.map((a) => a.slug));
    for (const area of serviceAreas) {
      for (const n of getServiceAreaContent(area.slug)?.nearbySlugs || []) {
        expect(slugs.has(n), `${area.slug} -> ${n}`).toBe(true);
      }
    }
  });
});

describe("parish coverage map inputs", () => {
  it("adds St. Charles Parish with a hub page the map can link to", () => {
    expect(servedParishNames()).toContain("St. Charles");
    const hub = serviceAreaHubs.find((h) => h.parish === "St. Charles");
    expect(hub?.existingUrl).toBe("/lawn-treatments-st-charles-parish/");
    expect(additionalParishHubs.some((h) => h.path === hub?.existingUrl)).toBe(true);
    expect(parishHubCopyFor("St. Charles")).toBeTruthy();
  });

  it("has a hub page for every served parish", () => {
    for (const parish of servedParishNames()) {
      expect(
        serviceAreaHubs.some((h) => h.parish === parish),
        `missing hub for ${parish}`,
      ).toBe(true);
    }
  });
});
