import { describe, it, expect } from "vitest";
import { regexPass } from "../../src/scrubber/regexPass";

describe("regexPass", () => {
  it("replaces an SSN with a marker", () => {
    const out = regexPass("ssn 123-45-6789");
    expect(out).toContain("{{SSN:123-45-6789}}");
  });

  it("replaces multiple distinct categories", () => {
    const out = regexPass(
      "Call 281-555-1212 or email jane@example.com on 3/15/2024.",
    );
    expect(out).toContain("{{PHONE:281-555-1212}}");
    expect(out).toContain("{{EMAIL:jane@example.com}}");
    expect(out).toContain("{{DATE:3/15/2024}}");
  });

  it("does not re-match inside an existing marker", () => {
    const out = regexPass("{{PHONE:281-555-1212}} again 281-555-1213");
    expect(out.startsWith("{{PHONE:281-555-1212}}")).toBe(true);
    expect(out).toContain("{{PHONE:281-555-1213}}");
  });

  it("preserves FAX before PHONE", () => {
    const out = regexPass("fax: 281-555-1212");
    expect(out).toContain("{{FAX:");
    expect(out).not.toContain("{{PHONE:");
  });
});
