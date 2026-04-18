import { Rule } from ".";

export const accountRule: Rule = {
  name: "Account",
  category: "ACCOUNT",
  regex: () => /\b(?:Account|Acct)[:#\s]*\d{5,12}\b/gi,
};
