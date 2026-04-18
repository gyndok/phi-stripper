import { emptyStats, ScrubResult } from "./types";

export function scrub(text: string): ScrubResult {
  return {
    cleanText: text,
    replacements: new Map(),
    stats: emptyStats(),
  };
}
