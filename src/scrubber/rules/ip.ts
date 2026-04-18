import { Rule } from ".";

const OCTET = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)";

export const ipRule: Rule = {
  name: "IP",
  category: "IP",
  regex: () => new RegExp(`\\b${OCTET}\\.${OCTET}\\.${OCTET}\\.${OCTET}\\b`, "g"),
};
