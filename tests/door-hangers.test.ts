import { describe, expect, it } from "vitest";
import {
  DOOR_HANGER_DEFAULT_COPY,
  normalizeDoorHangerDesign,
  resolveDoorHanger,
} from "../src/data/door-hangers";
import { mapWebsiteLeadToCrm } from "../src/lib/leads/map";

describe("door hanger QR landing", () => {
  it("normalizes the d= design slug", () => {
    expect(normalizeDoorHangerDesign("8-visits")).toBe("8-visits");
    expect(normalizeDoorHangerDesign("  Spring Weeds!! ")).toBe("spring-weeds");
    expect(normalizeDoorHangerDesign("../../etc")).toBe("etc");
    expect(normalizeDoorHangerDesign("")).toBe("general");
    expect(normalizeDoorHangerDesign(null)).toBe("general");
    expect(normalizeDoorHangerDesign("x".repeat(100))).toHaveLength(60);
  });

  it("uses custom copy for a known design and default copy for an unknown one", () => {
    expect(resolveDoorHanger("8-visits").copy.headline).toBe("Care through the seasons.");
    expect(resolveDoorHanger("brand-new-design").copy).toEqual(DOOR_HANGER_DEFAULT_COPY);
  });

  it("has a call-first missed-you design with the waving mascot", () => {
    const hanger = resolveDoorHanger("missed-you");
    expect(hanger.copy.headline).toBe("Thicker grass. Fewer weeds.");
    expect(hanger.copy.callFirst).toBe(true);
    expect(hanger.copy.mascot?.src).toBe("/images/mascot/waving-240.webp");
    expect(hanger.attribution.utm_campaign).toBe("missed-you");
    expect(hanger.formSource).toBe("door-hanger-qr-missed-you");
    // Other designs stay estimate-first with no mascot.
    expect(resolveDoorHanger("8-visits").copy.callFirst).toBeUndefined();
    expect(resolveDoorHanger("8-visits").copy.mascot).toBeUndefined();
  });

  it("has an estimate-first just-treated design with the spreader mascot", () => {
    const hanger = resolveDoorHanger("just-treated");
    expect(hanger.copy.headline).toBe("We just treated a lawn near you.");
    expect(hanger.copy.callFirst).toBeUndefined();
    expect(hanger.copy.mascot?.src).toBe("/images/mascot/spreader-320.webp");
    expect(hanger.attribution.utm_campaign).toBe("just-treated");
    expect(hanger.formSource).toBe("door-hanger-qr-just-treated");
  });

  it("attributes every scan to the Door Hanger lead source and its design", () => {
    const hanger = resolveDoorHanger("8-visits");
    expect(hanger.leadSource).toBe("Door Hanger");
    expect(hanger.formSource).toBe("door-hanger-qr-8-visits");
    expect(hanger.attribution).toEqual({
      utm_source: "door_hanger",
      utm_medium: "qr",
      utm_campaign: "8-visits",
    });
  });

  it("maps a door hanger lead with CRM-visible source and campaign", () => {
    const hanger = resolveDoorHanger("8-visits");
    const payload = mapWebsiteLeadToCrm({
      name: "Jane Homeowner",
      email: "jane@example.com",
      phone: "(225) 555-0100",
      address: "123 Main St",
      city: "Gonzales",
      zip: "70737",
      lead_source: hanger.leadSource,
      source: hanger.formSource,
      page_url: "https://growgreenweedcontrol.com/dh/?d=8-visits",
      ...hanger.attribution,
    });

    expect(payload.lead_source).toBe("Door Hanger");
    expect(payload.utm_source).toBe("door_hanger");
    expect(payload.utm_medium).toBe("qr");
    expect(payload.utm_campaign).toBe("8-visits");
  });
});
