import { RULES } from "./rules";
import { makeMarker, MARKER_RE } from "./markers";

/**
 * Replace PHI matches with markers. After each rule, ranges inside
 * `{{...}}` are excluded from subsequent rules by masking them during
 * matching and re-inserting on replacement.
 */
export function regexPass(input: string): string {
  let text = input;
  for (const rule of RULES) {
    text = applyRule(text, rule);
  }
  return text;
}

function applyRule(
  text: string,
  rule: { category: string; regex: () => RegExp; accept?: (m: RegExpExecArray, full: string) => boolean },
): string {
  // Build a mask string that hides all existing marker spans so the rule's
  // regex cannot match inside them.
  const masked = text.replace(MARKER_RE, (m) => "\0".repeat(m.length));

  const re = rule.regex();
  const replacements: { start: number; end: number; raw: string }[] = [];
  for (const m of masked.matchAll(re)) {
    if (m.index === undefined) continue;
    if (rule.accept && !rule.accept(m, text)) continue;
    replacements.push({
      start: m.index,
      end: m.index + m[0].length,
      raw: text.slice(m.index, m.index + m[0].length),
    });
  }
  // Apply right-to-left to keep earlier indices valid.
  for (let i = replacements.length - 1; i >= 0; i--) {
    const r = replacements[i];
    text = text.slice(0, r.start) + makeMarker(rule.category, r.raw) + text.slice(r.end);
  }
  return text;
}
