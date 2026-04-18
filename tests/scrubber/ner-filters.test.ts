import { describe, it, expect } from "vitest";
import { nerPass } from "../../src/scrubber/ner";

describe("NER false-positive filters", () => {
  it("does not tag single all-caps abbreviations", () => {
    const out = nerPass("BP 120/80, HR 72, SpO2 98%");
    expect(out).not.toMatch(/\{\{NAME:BP\}\}/);
    expect(out).not.toMatch(/\{\{NAME:HR\}\}/);
  });

  it("does not tag multi-word all-caps section headers", () => {
    const out = nerPass("HISTORY AND PHYSICAL\nPatient doing well.");
    expect(out).not.toMatch(/\{\{NAME:HISTORY\}\}/);
    expect(out).not.toMatch(/\{\{NAME:PHYSICAL\}\}/);
  });

  it("does not tag field labels ending in colon", () => {
    const out = nerPass("Patient: Jane Doe\nAttending: Dr. Smith");
    // "Patient" is followed by ":" so it's a label, not a name.
    expect(out).not.toContain("{{NAME:Patient}}");
    expect(out).not.toContain("{{NAME:Attending}}");
  });

  it("does not tag clinical lab names", () => {
    const out = nerPass("Sodium 138, Potassium 4.1, Creatinine 1.0");
    expect(out).not.toMatch(/\{\{NAME:Sodium\}\}/);
    expect(out).not.toMatch(/\{\{NAME:Potassium\}\}/);
    expect(out).not.toMatch(/\{\{NAME:Creatinine\}\}/);
  });

  it("does not tag common medications", () => {
    const out = nerPass("Continue Lisinopril 40 mg daily and Metformin 1000 mg.");
    expect(out).not.toMatch(/\{\{NAME:Lisinopril\}\}/);
    expect(out).not.toMatch(/\{\{NAME:Metformin\}\}/);
  });

  it("still tags actual multi-word person names", () => {
    const out = nerPass("The patient, Jane Smith, arrived.");
    expect(out).toContain("{{NAME:Jane Smith}}");
  });

  it("rejects multi-token runs where every token is stopword or abbreviation", () => {
    const out = nerPass("Recheck BMP in 12 hours. Repeat BMP at 18:00.");
    expect(out).not.toMatch(/\{\{NAME:Recheck BMP\}\}/);
    expect(out).not.toMatch(/\{\{NAME:Repeat BMP\}\}/);
  });

  it("rejects heart sound abbreviations", () => {
    const out = nerPass("Cardiac: S1 S2 regular, S3 gallop.");
    expect(out).not.toMatch(/\{\{NAME:S1 S2\}\}/);
    expect(out).not.toMatch(/\{\{NAME:S3\}\}/);
  });

  it("still tags organization-style multi-word proper nouns", () => {
    const out = nerPass("Seen at Memorial Hermann Hospital today.");
    // The POS tagger may not mark every org word as PROPN; accept either
    // the full org name or a subset of its distinctive words.
    expect(out).toContain("{{NAME:Memorial Hermann");
  });
});
