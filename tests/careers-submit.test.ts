import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("careers application submit", () => {
  it("does not shadow the request payload with the response parser", () => {
    const source = readFileSync(resolve("src/scripts/careers-page.ts"), "utf8");
    const submitStart = source.indexOf("async function submitApplication");
    expect(submitStart).toBeGreaterThan(-1);
    const submitSource = source.slice(submitStart, source.indexOf("root.addEventListener(\"click\"", submitStart));

    expect(submitSource).toContain("body: JSON.stringify(payload)");
    expect(submitSource).toContain("const payload: Record<string, unknown> = {}");
    expect(submitSource).not.toMatch(/let payload\b/);
    expect(submitSource).toContain("let result: Record<string, unknown> = {}");
    expect(submitSource).toContain("response.status === 201 && result.ok === true");
  });
});
