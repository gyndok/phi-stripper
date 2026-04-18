import { describe, it, expect } from "vitest";
import { zipRule } from "../../../src/scrubber/rules/zip";

function m(text: string): string[] {
  return [...text.matchAll(zipRule.regex())].map((x) => x[0]);
}

describe("zipRule", () => {
  it("matches 5-digit ZIP after city, state comma", () => {
    expect(m("Houston, TX 77056")).toEqual(["77056"]);
  });
  it("matches ZIP+4", () => {
    expect(m("Austin, TX 78701-1234")).toEqual(["78701-1234"]);
  });
  it("does not match bare 5-digit numbers", () => {
    expect(m("count 77056")).toEqual([]);
  });
});
