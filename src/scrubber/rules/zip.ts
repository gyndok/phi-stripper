import { Rule } from ".";

// Require a US state abbreviation directly before the ZIP so bare 5-digit
// numbers (part counts, ages in months, etc.) are not mis-flagged.
export const zipRule: Rule = {
  name: "ZIP",
  category: "ZIP",
  regex: () =>
    /\b(?<=[A-Z]{2}\s)\d{5}(?:-\d{4})?\b/g,
};
