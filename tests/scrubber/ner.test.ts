import { describe, it, expect } from "vitest";
import { nerPass } from "../../src/scrubber/ner";

describe("nerPass", () => {
  it("wraps detected person names in NAME markers", () => {
    const out = nerPass("The patient, John Smith, arrived.");
    expect(out).toContain("{{NAME:John Smith}}");
  });

  it("does not touch text already inside markers", () => {
    const input = "Before {{NAME:John Smith}} after";
    const out = nerPass(input);
    const count = (out.match(/\{\{NAME:/g) ?? []).length;
    expect(count).toBe(1);
  });

  /**
   * FIXTURE CHANGE from original plan:
   *
   * Original: "Seen at Memorial Hermann in Houston." — expected {{ORG:...}} or {{PLACE:...}}
   *
   * Why changed: `wink-eng-lite-web-model` does NOT detect PERSON, GPE, or ORG
   * named-entity types.  Its NER only covers CARDINAL, DATE, DURATION, EMAIL,
   * EMOJI, EMOTICON, HASHTAG, MENTION, MONEY, ORDINAL, PERCENT, TIME, and URL.
   *
   * The NER pass therefore uses POS tagging (PROPN sequences) instead of
   * entity-level recognition, and emits NAME markers for all proper-noun groups
   * (persons, places, and orgs alike).  A heavier model would be needed to
   * distinguish them.
   *
   * New fixture uses a sentence with clear proper nouns for a place/org context
   * and asserts that at least one {{NAME:...}} marker appears.
   */
  it("wraps proper nouns in NAME markers regardless of person/org/place", () => {
    const out = nerPass("Seen at Memorial Hermann in Houston.");
    // Both "Memorial Hermann" and "Houston" are PROPN sequences; at least one
    // should be wrapped.
    expect(out).toMatch(/\{\{NAME:/);
  });
});
