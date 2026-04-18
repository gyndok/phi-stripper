import { describe, it, expect } from "vitest";
import { urlRule } from "../../../src/scrubber/rules/url";

function m(text: string): string[] {
  return [...text.matchAll(urlRule.regex())].map((x) => x[0]);
}

describe("urlRule", () => {
  it("matches http URLs", () => {
    expect(m("see http://example.com/page")).toEqual([
      "http://example.com/page",
    ]);
  });
  it("matches https with query", () => {
    expect(m("https://hospital.org/chart?id=1 go")).toEqual([
      "https://hospital.org/chart?id=1",
    ]);
  });
  it("does not match plain domains", () => {
    expect(m("example.com")).toEqual([]);
  });
});
