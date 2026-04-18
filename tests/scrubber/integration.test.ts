import { describe, it, expect } from "vitest";
import { scrub } from "../../src/scrubber";
import { progressNote } from "../fixtures/progressNote";
import { dischargeSummary } from "../fixtures/dischargeSummary";

describe("integration: no known PHI survives", () => {
  it("progress note", () => {
    const out = scrub(progressNote.text);
    for (const phi of progressNote.knownPHI) {
      expect(out.cleanText).not.toContain(phi);
    }
    // POD-style relative reference preserved.
    expect(out.cleanText).toContain("post-op day 2");
  });

  it("discharge summary", () => {
    const out = scrub(dischargeSummary.text);
    for (const phi of dischargeSummary.knownPHI) {
      expect(out.cleanText).not.toContain(phi);
    }
  });

  it("repeated same name gets same token", () => {
    const out = scrub("John Smith called. Later, John Smith replied.");
    const first = out.cleanText.match(/\[NAME_1\]/g)?.length ?? 0;
    expect(first).toBe(2);
  });
});
