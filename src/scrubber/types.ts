export type Category =
  | "NAME"
  | "DATE"
  | "MRN"
  | "SSN"
  | "PHONE"
  | "FAX"
  | "EMAIL"
  | "ADDRESS"
  | "ZIP"
  | "URL"
  | "IP"
  | "ACCOUNT"
  | "ORG"
  | "PLACE";

export const ALL_CATEGORIES: Category[] = [
  "NAME",
  "DATE",
  "MRN",
  "SSN",
  "PHONE",
  "FAX",
  "EMAIL",
  "ADDRESS",
  "ZIP",
  "URL",
  "IP",
  "ACCOUNT",
  "ORG",
  "PLACE",
];

export interface ScrubResult {
  cleanText: string;
  replacements: Map<string, string>;
  stats: Record<Category, number>;
}

export function emptyStats(): Record<Category, number> {
  const s = {} as Record<Category, number>;
  for (const c of ALL_CATEGORIES) s[c] = 0;
  return s;
}
