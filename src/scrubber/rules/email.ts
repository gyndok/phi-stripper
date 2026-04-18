import { Rule } from ".";

export const emailRule: Rule = {
  name: "Email",
  category: "EMAIL",
  regex: () => /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
};
