import { describe, it, expect } from "vitest";
import { ipRule } from "../../../src/scrubber/rules/ip";

function m(text: string): string[] {
  return [...text.matchAll(ipRule.regex())].map((x) => x[0]);
}

describe("ipRule", () => {
  it("matches IPv4", () => {
    expect(m("host 192.168.1.10")).toEqual(["192.168.1.10"]);
  });
  it("does not match out-of-range octets", () => {
    expect(m("999.999.999.999")).toEqual([]);
  });
  it("does not match version strings like 1.2.3", () => {
    expect(m("version 1.2.3")).toEqual([]);
  });
});
