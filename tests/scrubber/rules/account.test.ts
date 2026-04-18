import { describe, it, expect } from "vitest";
import { accountRule } from "../../../src/scrubber/rules/account";

function m(text: string): string[] {
  return [...text.matchAll(accountRule.regex())].map((x) => x[0]);
}

describe("accountRule", () => {
  it("matches 'Account #12345'", () => {
    expect(m("Account #123456")).toEqual(["Account #123456"]);
  });
  it("matches 'Acct: 987654321'", () => {
    expect(m("Acct: 987654321")).toEqual(["Acct: 987654321"]);
  });
  it("ignores plain numbers", () => {
    expect(m("count is 123456")).toEqual([]);
  });
});
