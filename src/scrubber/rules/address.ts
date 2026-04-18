import { Rule } from ".";

const SUFFIX =
  "Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Way|Place|Pl|Circle|Cir|Parkway|Pkwy|Highway|Hwy|Trail|Trl|Terrace|Ter";

export const addressRule: Rule = {
  name: "Address",
  category: "ADDRESS",
  regex: () =>
    new RegExp(
      String.raw`\b\d{1,6}\s+(?:[NSEW]{1,2}\s+)?[A-Z][A-Za-z]+(?:\s+[A-Z][A-Za-z]+){0,3}\s+(?:${SUFFIX})\b\.?`,
      "g",
    ),
};
