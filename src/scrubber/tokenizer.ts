import { Category, emptyStats } from "./types";
import { MARKER_RE } from "./markers";

export interface TokenAssignment {
  text: string;
  replacements: Map<string, string>;
  stats: Record<Category, number>;
}

export function assignTokens(input: string): TokenAssignment {
  const replacements = new Map<string, string>();
  const stats = emptyStats();
  // Per-category counter so [NAME_1], [NAME_2] are independent of [DATE_1].
  const counters: Partial<Record<Category, number>> = {};
  // Case-folded-key → token, so "John Smith" and "JOHN SMITH" collide.
  const lookup = new Map<string, string>();

  const text = input.replace(MARKER_RE, (_match, typeStr: string, raw: string) => {
    const type = typeStr as Category;
    const key = `${type}::${raw.toLowerCase()}`;
    const existing = lookup.get(key);
    if (existing) return existing;
    const next = (counters[type] ?? 0) + 1;
    counters[type] = next;
    const token = `[${type}_${next}]`;
    lookup.set(key, token);
    replacements.set(raw, token);
    stats[type] = (stats[type] ?? 0) + 1;
    return token;
  });

  return { text, replacements, stats };
}
