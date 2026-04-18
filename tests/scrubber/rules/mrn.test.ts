import { describe, it, expect } from "vitest";
import { mrnRule } from "../../../src/scrubber/rules/mrn";

function matchedValues(text: string): string[] {
  const re = mrnRule.regex();
  const out: string[] = [];
  for (const m of text.matchAll(re)) out.push(m[0]);
  return out;
}

describe("mrnRule", () => {
  it("matches MRN with colon", () => {
    expect(matchedValues("MRN: 1234567")).toEqual(["MRN: 1234567"]);
  });

  it("matches MR#", () => {
    expect(matchedValues("MR# 98765432")).toEqual(["MR# 98765432"]);
  });

  it("matches 'Medical Record'", () => {
    expect(matchedValues("Medical Record #12345")).toEqual([
      "Medical Record #12345",
    ]);
  });

  it("is case-insensitive", () => {
    expect(matchedValues("mrn 555444")).toEqual(["mrn 555444"]);
  });

  it("does not match bare numbers without a keyword", () => {
    expect(matchedValues("count 12345")).toEqual([]);
  });
});
