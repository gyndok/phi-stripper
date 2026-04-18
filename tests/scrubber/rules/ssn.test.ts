import { describe, it, expect } from "vitest";
import { ssnRule } from "../../../src/scrubber/rules/ssn";

function matches(text: string): string[] {
  const re = ssnRule.regex();
  const out: string[] = [];
  for (const m of text.matchAll(re)) out.push(m[0]);
  return out;
}

describe("ssnRule", () => {
  it("matches standard SSN format", () => {
    expect(matches("SSN: 123-45-6789")).toEqual(["123-45-6789"]);
  });

  it("matches SSN with spaces", () => {
    expect(matches("ssn 123 45 6789")).toEqual(["123 45 6789"]);
  });

  it("does not match partial numbers", () => {
    expect(matches("id 123-45")).toEqual([]);
  });

  it("does not match long numeric strings", () => {
    expect(matches("account 1234567890123")).toEqual([]);
  });

  it("does not match dates like 2020-12-25", () => {
    expect(matches("date 2020-12-25")).toEqual([]);
  });
});
