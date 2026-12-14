import { describe, expect, it } from "vitest";
import {
  breadcrumbListJsonLd,
  cityHubBreadcrumbs,
  normalizeGeoSeoTitle,
  serviceBreadcrumbs,
} from "../src/lib/seo/breadcrumbs";

describe("breadcrumb helpers", () => {
  it("builds service breadcrumbs Home → Services → page", () => {
    const items = serviceBreadcrumbs("Fire Ant Treatment", "/fire-ant-treatment/");
    expect(items).toEqual([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" },
      { name: "Fire Ant Treatment", path: "/fire-ant-treatment/" },
    ]);
  });

  it("builds city hub breadcrumbs", () => {
    const items = cityHubBreadcrumbs("Gonzales", "gonzales");
    expect(items.at(-1)).toEqual({ name: "Gonzales", path: "/service-areas/gonzales/" });
  });

  it("emits valid BreadcrumbList JSON-LD positions", () => {
    const ld = breadcrumbListJsonLd(serviceBreadcrumbs("Core Aeration", "/core-aeration/"));
    expect(ld["@type"]).toBe("BreadcrumbList");
    const list = ld.itemListElement as Array<{ position: number; item: string }>;
    expect(list.map((x) => x.position)).toEqual([1, 2, 3]);
    expect(list[2].item).toBe("https://growgreenweedcontrol.com/core-aeration/");
  });

  it("normalizes geo seo titles: spacing + brand suffix", () => {
    expect(normalizeGeoSeoTitle("Lawn Fertilization & Weed Control  Gonzales LA")).toBe(
      "Lawn Fertilization & Weed Control Gonzales LA | Grow Green Weed Control",
    );
    expect(
      normalizeGeoSeoTitle("Lawn Treatment Service in Central LA | Grow Green Weed Control"),
    ).toBe("Lawn Treatment Service in Central LA | Grow Green Weed Control");
  });
});
