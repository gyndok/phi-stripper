import { describe, it, expect } from "vitest";
import { assignTokens } from "../../src/scrubber/tokenizer";

describe("assignTokens", () => {
  it("replaces markers with typed tokens", () => {
    const out = assignTokens("Hi {{NAME:John Smith}}.");
    expect(out.text).toBe("Hi [NAME_1].");
    expect(out.replacements.get("John Smith")).toBe("[NAME_1]");
    expect(out.stats.NAME).toBe(1);
  });

  it("maps repeated values to the same token (case-insensitive)", () => {
    const out = assignTokens(
      "{{NAME:John Smith}} met {{NAME:JOHN SMITH}} again.",
    );
    expect(out.text).toBe("[NAME_1] met [NAME_1] again.");
    expect(out.stats.NAME).toBe(1);
    expect(out.replacements.size).toBe(1);
  });

  it("increments numbers across distinct values in the same category", () => {
    const out = assignTokens("{{NAME:Alice}} and {{NAME:Bob}}.");
    expect(out.text).toBe("[NAME_1] and [NAME_2].");
    expect(out.stats.NAME).toBe(2);
  });

  it("numbers categories independently", () => {
    const out = assignTokens(
      "{{NAME:Alice}} called {{PHONE:555-1234}} on {{DATE:1/2/2024}}.",
    );
    expect(out.text).toBe("[NAME_1] called [PHONE_1] on [DATE_1].");
    expect(out.stats.NAME).toBe(1);
    expect(out.stats.PHONE).toBe(1);
    expect(out.stats.DATE).toBe(1);
  });
});
