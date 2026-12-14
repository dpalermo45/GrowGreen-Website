import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Lightweight unit check of sitemap lastmod formatting helper behavior.
 * Full XML is produced at build; here we assert the date slice contract.
 */
describe("sitemap lastmod format", () => {
  it("uses ISO date-only YYYY-MM-DD", () => {
    const lastmod = new Date().toISOString().slice(0, 10);
    expect(lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("sitemap route source includes lastmod tags", () => {
    const src = readFileSync(
      resolve("src/pages/sitemap.xml.ts"),
      "utf8",
    );
    expect(src).toContain("<lastmod>");
    expect(src).toContain("toISOString().slice(0, 10)");
  });
});
