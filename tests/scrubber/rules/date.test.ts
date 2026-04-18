import { describe, it, expect } from "vitest";
import { dateRule } from "../../../src/scrubber/rules/date";

function m(text: string): string[] {
  return [...text.matchAll(dateRule.regex())].map((x) => x[0]);
}

describe("dateRule", () => {
  it("matches slash dates", () => {
    expect(m("admitted 3/15/2024")).toEqual(["3/15/2024"]);
  });
  it("matches dashed ISO dates", () => {
    expect(m("on 2024-03-15")).toEqual(["2024-03-15"]);
  });
  it("matches long-form dates", () => {
    expect(m("seen March 15, 2024")).toEqual(["March 15, 2024"]);
  });
  it("does not match POD references", () => {
    expect(m("POD#2")).toEqual([]);
  });
  it("does not match bare years", () => {
    expect(m("in 2024 the patient")).toEqual([]);
  });
});
