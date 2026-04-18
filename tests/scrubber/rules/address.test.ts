import { describe, it, expect } from "vitest";
import { addressRule } from "../../../src/scrubber/rules/address";

function m(text: string): string[] {
  return [...text.matchAll(addressRule.regex())].map((x) => x[0]);
}

describe("addressRule", () => {
  it("matches simple street address with suffix", () => {
    expect(m("lives at 123 Main Street")).toEqual(["123 Main Street"]);
  });
  it("matches abbreviations and direction", () => {
    expect(m("mail to 4200 NW Sunset Blvd")).toEqual([
      "4200 NW Sunset Blvd",
    ]);
  });
  it("does not match numbered non-addresses", () => {
    expect(m("took 3 tablets")).toEqual([]);
  });
});
