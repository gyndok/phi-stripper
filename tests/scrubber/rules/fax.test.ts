import { describe, it, expect } from "vitest";
import { faxRule } from "../../../src/scrubber/rules/fax";

function m(text: string): string[] {
  return [...text.matchAll(faxRule.regex())].map((x) => x[0]);
}

describe("faxRule", () => {
  it("matches 'fax: (281) 555-1212'", () => {
    expect(m("fax: (281) 555-1212")).toEqual(["fax: (281) 555-1212"]);
  });
  it("matches 'Fax 281-555-1212'", () => {
    expect(m("Fax 281-555-1212")).toEqual(["Fax 281-555-1212"]);
  });
  it("does not match phone numbers without fax keyword", () => {
    expect(m("call (281) 555-1212")).toEqual([]);
  });
});
