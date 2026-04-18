import { describe, it, expect } from "vitest";
import { emailRule } from "../../../src/scrubber/rules/email";

function m(text: string): string[] {
  return [...text.matchAll(emailRule.regex())].map((x) => x[0]);
}

describe("emailRule", () => {
  it("matches simple address", () => {
    expect(m("write to jane@example.com")).toEqual(["jane@example.com"]);
  });
  it("matches dots and plus in local part", () => {
    expect(m("a.b+c@mail.co.uk")).toEqual(["a.b+c@mail.co.uk"]);
  });
  it("does not match bare domains", () => {
    expect(m("see example.com")).toEqual([]);
  });
});
