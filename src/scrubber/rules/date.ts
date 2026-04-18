import { Rule } from ".";

const MONTHS =
  "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec";

export const dateRule: Rule = {
  name: "Date",
  category: "DATE",
  regex: () =>
    new RegExp(
      [
        // M/D/YYYY or MM-DD-YYYY
        String.raw`\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b`,
        // YYYY-MM-DD
        String.raw`\b\d{4}-\d{1,2}-\d{1,2}\b`,
        // Month D, YYYY
        String.raw`\b(?:${MONTHS})\s+\d{1,2},\s+\d{4}\b`,
      ].join("|"),
      "g",
    ),
};
