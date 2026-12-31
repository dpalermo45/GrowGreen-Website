import { describe, expect, it } from "vitest";
import { resolveFacebookAdArea } from "../src/lib/facebook/area";
import { serviceAreas } from "../src/data/service-areas";

const area = (query: string) => resolveFacebookAdArea(new URLSearchParams(query))?.key ?? null;

describe("facebook ad area", () => {
  it("matches the live winter ad tags", () => {
    expect(area("utm_content=w26_530&utm_campaign=winter26_ascension")).toBe("ascension");
    for (const tag of ["w26_236", "w26_237", "w26_238"]) expect(area(`utm_content=${tag}`)).toBe("livingston");
    expect(area("utm_content=w26_235")).toBe("northshore");
    expect(area("utm_content=w26_297")).toBe("kenner");
    expect(area("utm_content=w26_232")).toBe("west-baton-rouge");
  });

  it("matches campaigns that cover one area", () => {
    expect(area("utm_campaign=winter26_livingston")).toBe("livingston");
    expect(area("utm_campaign=ggwc_weed_control_covington_mandeville_madisonville_dec_2026")).toBe("northshore");
    expect(area("utm_campaign=ggwc_weed_control_kenner_metairie_dec_2026")).toBe("kenner");
  });

  it("keeps the general page for broad, unknown or hostile values", () => {
    for (const query of [
      "",
      "utm_campaign=website_acquisition_startup_core_service_area",
      "utm_campaign=website_acquisition_startup_river_westside_and_east_jefferson",
      "utm_campaign=ggwc_weed_control_addis_brusly_port_allen_dec_2026",
      "utm_content=variant_a",
      "utm_content=constructor",
      "utm_content=__proto__",
      "utm_content=<script>alert(1)</script>",
    ]) {
      expect(area(query)).toBeNull();
    }
  });

  it("names only towns on the published service-area list", () => {
    const published = new Set(serviceAreas.map((row) => row.name));
    for (const tag of ["w26_530", "w26_236", "w26_235", "w26_297", "w26_232"]) {
      const match = resolveFacebookAdArea(new URLSearchParams(`utm_content=${tag}`))!;
      for (const town of [...match.towns.split(", "), match.cityExample]) expect(published).toContain(town);
    }
  });
});
