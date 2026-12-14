import { describe, expect, it } from "vitest";
import {
  campaignBySlug,
  campaignIsOrganicIndexable,
  campaignRobotsMeta,
  campaigns,
  campaignSitemapExcludedPaths,
} from "../src/data/campaigns";

describe("campaign organic indexing", () => {
  it("keeps the stable Facebook estimate landing indexable", () => {
    const fb = campaignBySlug["facebook-estimate-request"];
    expect(fb.status).toBe("active");
    expect(campaignIsOrganicIndexable(fb)).toBe(true);
    expect(campaignRobotsMeta(fb)).toBeUndefined();
  });

  it("noindexes expired and active-review campaigns", () => {
    const expired = campaignBySlug["request-an-estimate-facebook-50"];
    const gym = campaignBySlug["gym-member-lawn-care-special"];
    expect(expired.status).toBe("expired");
    expect(gym.status).toBe("active-review");
    expect(campaignIsOrganicIndexable(expired)).toBe(false);
    expect(campaignIsOrganicIndexable(gym)).toBe(false);
    expect(campaignRobotsMeta(expired)).toBe("noindex, follow");
    expect(campaignRobotsMeta(gym)).toBe("noindex, follow");
  });

  it("noindexes paid/QR channel landings even when active", () => {
    for (const slug of [
      "nextdoor-estimate-request",
      "post-card-estimate-request",
      "trucklead",
    ]) {
      const c = campaignBySlug[slug];
      expect(c.status).toBe("active");
      expect(campaignIsOrganicIndexable(c)).toBe(false);
      expect(campaignRobotsMeta(c)).toBe("noindex, follow");
    }
  });

  it("excludes non-indexable campaigns from sitemap path helpers", () => {
    const excluded = new Set(campaignSitemapExcludedPaths());
    expect(excluded.has("/request-an-estimate-facebook-50/")).toBe(true);
    expect(excluded.has("/gym-member-lawn-care-special/")).toBe(true);
    expect(excluded.has("/trucklead/")).toBe(true);
    expect(excluded.has("/facebook-estimate-request/")).toBe(false);
    expect(excluded.size).toBe(campaigns.filter((c) => !campaignIsOrganicIndexable(c)).length);
  });
});
