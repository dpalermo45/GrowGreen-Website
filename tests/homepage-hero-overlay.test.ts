import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function cssBlock(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]+)\\}`));
  if (!match) {
    throw new Error(`Missing CSS block for ${selector}`);
  }
  return match[1];
}

function zIndex(block: string): number {
  const match = block.match(/z-index:\s*(-?\d+)/);
  if (!match) {
    throw new Error("Missing z-index in CSS block");
  }
  return Number(match[1]);
}

describe("homepage hero overlay stacking", () => {
  it("keeps the lawn photo behind the dark overlay so hero wording stays readable", () => {
    const css = readFileSync(join(root, "src/styles/homepage.css"), "utf8");
    const markup = readFileSync(join(root, "src/components/HomepageBody.astro"), "utf8");

    expect(markup).toContain('<picture class="hero-bg"');
    expect(cssBlock(css, "#gg-hero")).toMatch(/isolation:\s*isolate/);

    const photoZ = zIndex(cssBlock(css, "#gg-hero .hero-bg"));
    const overlayZ = zIndex(cssBlock(css, "#gg-hero::before"));
    const fadeZ = zIndex(cssBlock(css, "#gg-hero::after"));
    const copyZ = zIndex(cssBlock(css, "#gg-hero .hero-wrap"));

    expect(photoZ).toBeLessThan(overlayZ);
    expect(overlayZ).toBeLessThan(copyZ);
    expect(fadeZ).toBeLessThan(copyZ);
    expect(photoZ).toBeLessThan(fadeZ);
  });
});
