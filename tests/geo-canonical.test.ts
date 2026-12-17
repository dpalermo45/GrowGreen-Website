import { describe, expect, it } from "vitest";
import {
  geoPathIsSitemapCanonical,
  legacyGeoCanonicalEntries,
  preferredCanonicalForGeoPath,
} from "../src/lib/geo/preferredCanonical";

describe("preferred geo canonicals", () => {
  it("folds city treatment / fert / weed duplicates into service-area hubs", () => {
    expect(preferredCanonicalForGeoPath("/lawn-treatments-baton-rouge/")).toBe(
      "/service-areas/baton-rouge/",
    );
    expect(preferredCanonicalForGeoPath("/lawn-fertilization-baton-rouge/")).toBe(
      "/service-areas/baton-rouge/",
    );
    expect(preferredCanonicalForGeoPath("/weed-control-baton-rouge/")).toBe(
      "/service-areas/baton-rouge/",
    );
    expect(preferredCanonicalForGeoPath("/lawn-treatment-service-prairieville-la/")).toBe(
      "/service-areas/prairieville/",
    );
    expect(preferredCanonicalForGeoPath("/lawn-fertilization-gonzales")).toBe(
      "/service-areas/gonzales/",
    );
  });

  it("keeps fire-ant specialty pages self-canonical", () => {
    expect(preferredCanonicalForGeoPath("/fire-ant-treatments-baton-rouge/")).toBe(
      "/fire-ant-treatments-baton-rouge/",
    );
    expect(geoPathIsSitemapCanonical("/fire-ant-treatments-baton-rouge/")).toBe(true);
  });

  it("folds Ascension related parish URLs into the primary parish hub", () => {
    expect(preferredCanonicalForGeoPath("/lawn-fertilization-ascension/")).toBe(
      "/lawn-treatments-ascension/",
    );
    expect(preferredCanonicalForGeoPath("/weed-control-ascension/")).toBe(
      "/lawn-treatments-ascension/",
    );
    expect(geoPathIsSitemapCanonical("/lawn-treatments-ascension/")).toBe(true);
    expect(geoPathIsSitemapCanonical("/weed-control-ascension/")).toBe(false);
  });

  it("keeps the Livingston Parish hub self-canonical (town of Livingston has its own page)", () => {
    expect(preferredCanonicalForGeoPath("/lawn-treatments-livingston-parish/")).toBe(
      "/lawn-treatments-livingston-parish/",
    );
    expect(geoPathIsSitemapCanonical("/lawn-treatments-livingston-parish/")).toBe(true);
    expect(geoPathIsSitemapCanonical("/service-areas/livingston/")).toBe(true);
  });

  it("excludes folded city duplicates from sitemap canonical set", () => {
    expect(geoPathIsSitemapCanonical("/lawn-treatments-baton-rouge/")).toBe(false);
    expect(geoPathIsSitemapCanonical("/service-areas/baton-rouge/")).toBe(true);
  });

  it("lists a stable set of legacy → preferred mappings", () => {
    const entries = legacyGeoCanonicalEntries();
    expect(entries.length).toBeGreaterThan(10);
    expect(entries.every((e) => e.from !== e.to)).toBe(true);
    expect(entries.some((e) => e.from.includes("fire-ant"))).toBe(false);
  });
});
