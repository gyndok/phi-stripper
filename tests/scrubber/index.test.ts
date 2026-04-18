import { describe, it, expect } from "vitest";
import { scrub } from "../../src/scrubber";

describe("scrub (public API)", () => {
  it("returns an unchanged empty string with zero stats", () => {
    const result = scrub("");
    expect(result.cleanText).toBe("");
    expect(result.replacements.size).toBe(0);
    for (const count of Object.values(result.stats)) {
      expect(count).toBe(0);
    }
  });

  it("leaves plain non-PHI prose alone", () => {
    const input = "The weather was pleasant today.";
    const result = scrub(input);
    expect(result.cleanText).toBe(input);
    expect(result.replacements.size).toBe(0);
  });
});
