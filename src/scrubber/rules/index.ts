import { Category } from "../types";

export interface Rule {
  /** Human-readable name, used in diagnostics. */
  name: string;
  /** Category tag for the marker. */
  category: Category;
  /**
   * A function, not a literal, so each call to the rule returns a fresh
   * RegExp with `lastIndex = 0`. Must use the `g` flag.
   */
  regex: () => RegExp;
  /**
   * Optional post-match filter. Return false to reject a candidate match,
   * used to prune false positives that a pure regex cannot exclude.
   */
  accept?: (match: RegExpExecArray, fullText: string) => boolean;
}

// Order matters: more specific rules run first so they claim characters
// before a broader rule would.
export const RULE_ORDER: Category[] = [
  "SSN",
  "MRN",
  "ACCOUNT",
  "FAX",
  "PHONE",
  "EMAIL",
  "URL",
  "IP",
  "ZIP",
  "DATE",
  "ADDRESS",
];
