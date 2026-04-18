import { Rule } from ".";

// US 10-digit phones, optional +1, optional parens around area code,
// separators: -, ., or single space.
export const phoneRule: Rule = {
  name: "Phone",
  category: "PHONE",
  regex: () =>
    /(?:\+1[-.\s]?)?(?:\(\d{3}\)[-.\s]?|\d{3}[-.\s])\d{3}[-.\s]\d{4}\b/g,
};
