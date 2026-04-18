import { Rule } from ".";

// US SSN: AAA-GG-SSSS. Disallow 000, 666, 900-999 in area (HIPAA-safe
// pragmatism — invalid SSNs also shouldn't leak, but we avoid matching
// every 9-digit run). Accept `-`, ` `, or `.` as separator.
export const ssnRule: Rule = {
  name: "SSN",
  category: "SSN",
  regex: () =>
    /\b(?!000|666|9\d{2})\d{3}[- .](?!00)\d{2}[- .](?!0000)\d{4}\b/g,
};
