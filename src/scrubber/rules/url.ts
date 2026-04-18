import { Rule } from ".";

export const urlRule: Rule = {
  name: "URL",
  category: "URL",
  regex: () => /\bhttps?:\/\/[^\s<>"']+/gi,
};
