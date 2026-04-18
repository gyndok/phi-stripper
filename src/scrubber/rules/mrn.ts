import { Rule } from ".";

// Match the keyword AND the number so replacement doesn't leave a dangling
// "MRN:" in the text.
export const mrnRule: Rule = {
  name: "MRN",
  category: "MRN",
  regex: () =>
    /\b(?:MRN|MR#|MR\s*No\.?|Medical\s+Record|Chart\s*#?)\s*[:#]?\s*\d{5,10}\b/gi,
};
