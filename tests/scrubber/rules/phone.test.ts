import { describe, it, expect } from "vitest";
import { phoneRule } from "../../../src/scrubber/rules/phone";

function m(text: string): string[] {
  return [...text.matchAll(phoneRule.regex())].map((x) => x[0]);
}

describe("phoneRule", () => {
  it("matches dashed numbers", () => {
    expect(m("Call 281-555-1212")).toEqual(["281-555-1212"]);
  });
  it("matches parenthesized area code", () => {
    expect(m("(281) 555-1212 please")).toEqual(["(281) 555-1212"]);
  });
  it("matches dotted numbers", () => {
    expect(m("281.555.1212")).toEqual(["281.555.1212"]);
  });
  it("matches US numbers with +1", () => {
    expect(m("+1 281-555-1212")).toEqual(["+1 281-555-1212"]);
  });
  it("does not match short runs", () => {
    expect(m("555-1212")).toEqual([]);
  });
  it("does not match SSN-shaped text", () => {
    expect(m("123-45-6789")).toEqual([]);
  });
});
