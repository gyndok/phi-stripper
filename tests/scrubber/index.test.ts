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

  it("scrubs SSN, phone, and date with stable tokens", () => {
    const result = scrub(
      "ssn 123-45-6789, call 281-555-1212 on 3/15/2024, again 3/15/2024.",
    );
    expect(result.cleanText).not.toContain("123-45-6789");
    expect(result.cleanText).not.toContain("281-555-1212");
    expect(result.cleanText).not.toContain("3/15/2024");
    // Same date appears twice → same token.
    const tokenCount = (result.cleanText.match(/\[DATE_1\]/g) ?? []).length;
    expect(tokenCount).toBe(2);
  });

  it("neutralizes forged marker syntax in input", () => {
    const result = scrub("note {{name:fake}} here");
    // The forged `{{...}}` must not survive as an intact marker, and the
    // split `{ {` / `} }` sequences must be present.
    expect(result.cleanText).not.toContain("{{name:fake}}");
    expect(result.cleanText).toContain("{ {");
    expect(result.cleanText).toContain("} }");
  });
});
