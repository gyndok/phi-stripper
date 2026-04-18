import { Rule } from ".";

// Match keyword + phone-shaped number together so replacement removes both.
export const faxRule: Rule = {
  name: "Fax",
  category: "FAX",
  regex: () =>
    /\bfax\s*[:#]?\s*\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/gi,
};
