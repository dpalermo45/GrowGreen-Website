import { describe, expect, it } from "vitest";
import {
  FACEBOOK_ESTIMATE_LEAD_SOURCE,
  facebookEstimateOfferActive,
  facebookEstimateSeasonKeyForMonth,
  resolveFacebookEstimateSeasonal,
} from "../src/data/facebook-estimate-seasonal";

describe("facebook-estimate-seasonal", () => {
  it("maps South Louisiana months like CRM Studio", () => {
    expect(facebookEstimateSeasonKeyForMonth(12)).toBe("winter");
    expect(facebookEstimateSeasonKeyForMonth(1)).toBe("winter");
    expect(facebookEstimateSeasonKeyForMonth(3)).toBe("spring");
    expect(facebookEstimateSeasonKeyForMonth(7)).toBe("summer");
    expect(facebookEstimateSeasonKeyForMonth(10)).toBe("fall");
  });

  it("keeps a stable lead_source across seasons", () => {
    for (const key of ["winter", "spring", "summer", "fall"] as const) {
      const copy = resolveFacebookEstimateSeasonal(new Date("2026-06-15T12:00:00Z"), key);
      expect(copy.leadSource).toBe(FACEBOOK_ESTIMATE_LEAD_SOURCE);
      expect(copy.headlineBefore.length).toBeGreaterThan(8);
      expect(copy.proofPoints).toHaveLength(3);
    }
  });

  it("treats empty offer labels as inactive", () => {
    const winter = resolveFacebookEstimateSeasonal(new Date("2026-12-15T12:00:00Z"), "winter");
    expect(facebookEstimateOfferActive(winter)).toBe(false);
  });
});
