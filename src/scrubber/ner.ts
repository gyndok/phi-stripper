/**
 * NER pass using wink-nlp with graceful fallback.
 *
 * NOTE: `wink-eng-lite-web-model` does NOT detect PERSON / GPE / ORG entities.
 * Its NER covers: CARDINAL, DATE, DURATION, EMAIL, EMOJI, EMOTICON, HASHTAG,
 * MENTION, MONEY, ORDINAL, PERCENT, TIME, URL.
 *
 * To surface person names, places, and organisations we use POS tagging instead:
 * consecutive PROPN (proper-noun) tokens that are NOT inside an existing
 * `{{...}}` marker are grouped and wrapped as `{{NAME:raw}}` markers.
 *
 * All three PHI category labels (NAME, PLACE, ORG) would require a heavier
 * model with PERSON/GPE/ORG entity types.  With this lite model we conservatively
 * emit NAME for every proper-noun group — downstream de-identification is the
 * same regardless of the sub-label.
 */

import { makeMarker, MARKER_RE } from "./markers";
import { CLINICAL_STOPWORDS } from "./clinicalStopwords";
import winkNLP from "wink-nlp";
import model from "wink-eng-lite-web-model";

// ---------------------------------------------------------------------------
// Lazy singleton – wink-nlp is heavy; load once and cache.
// Uses static ESM imports so Vite can bundle them into the renderer.
// `require` is unavailable in the sandboxed renderer.
// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WinkMethods = any;

let winkInstance: WinkMethods | null = null;
let loadAttempted = false;
let loadFailed = false;

function getWink(): WinkMethods | null {
  if (loadAttempted) return loadFailed ? null : winkInstance;
  loadAttempted = true;
  try {
    winkInstance = winkNLP(model);
    return winkInstance;
  } catch {
    loadFailed = true;
    return null;
  }
}

export function isNerAvailable(): boolean {
  return getWink() !== null;
}

// ---------------------------------------------------------------------------
// Interface describing a detected named-entity span in character coordinates.
// ---------------------------------------------------------------------------
interface DetectedSpan {
  start: number;
  end: number;
  raw: string;
  category: "NAME";
}

/**
 * Walk the wink document token-by-token, reconstructing character offsets via
 * `its.precedingSpaces`, and group consecutive PROPN tokens into spans.
 *
 * @param maskedText  The input string with existing `{{...}}` markers replaced
 *                    by null-byte runs so that wink doesn't tag them as PROPN.
 */
function extractPropnSpans(maskedText: string, wink: WinkMethods): DetectedSpan[] {
  const its = wink.its as { precedingSpaces: unknown; pos: unknown };
  const doc = wink.readDoc(maskedText);

  const spans: DetectedSpan[] = [];

  // We track the current "run" of PROPN tokens.
  let runStart = -1;
  let runEnd = -1;

  let charPos = 0;

  const flush = () => {
    if (runStart >= 0 && runEnd > runStart) {
      spans.push({
        start: runStart,
        end: runEnd,
        raw: maskedText.slice(runStart, runEnd),
        category: "NAME",
      });
    }
    runStart = -1;
    runEnd = -1;
  };

  doc.tokens().each((token: WinkMethods) => {
    // Advance charPos past any leading whitespace.
    const spaces: string = token.out(its.precedingSpaces) as string;
    charPos += spaces.length;

    const val: string = token.out() as string;
    const pos: string = token.out(its.pos) as string;
    const tokenStart = charPos;
    const tokenEnd = charPos + val.length;
    charPos = tokenEnd;

    // Skip tokens that are masking characters (null bytes).
    if (val.includes("\0")) {
      flush();
      return;
    }

    if (pos === "PROPN") {
      if (runStart < 0) {
        // Start a new run.
        runStart = tokenStart;
      }
      runEnd = tokenEnd;
    } else {
      flush();
    }
  });

  flush();
  return spans;
}

/**
 * Run the NER pass on `input`.
 *
 * Entities already enclosed in `{{...}}` markers from a prior pass are left
 * untouched.  Newly detected proper-noun groups are wrapped in `{{NAME:raw}}`
 * markers.
 *
 * Returns `input` unchanged if wink-nlp could not be loaded (graceful
 * fallback / regex-only mode).
 */
export function nerPass(input: string): string {
  const wink = getWink();
  if (!wink) return input;

  // Mask existing markers so their contents don't get re-tagged.
  const masked = input.replace(MARKER_RE, (m) => "\0".repeat(m.length));

  const allSpans = extractPropnSpans(masked, wink);
  const spans = allSpans.filter((s) => shouldKeepSpan(s, input));
  if (spans.length === 0) return input;

  // Apply substitutions right-to-left to preserve character offsets.
  let result = input;
  for (let i = spans.length - 1; i >= 0; i--) {
    const { start, end, raw, category } = spans[i];
    result =
      result.slice(0, start) + makeMarker(category, raw) + result.slice(end);
  }

  return result;
}

/**
 * Reject false positives from the POS-tag-based NER approach.
 *
 * The wink-eng-lite-web-model POS tagger flags every capitalized word as a
 * proper noun, including section headers, lab names, medications, and
 * clinical abbreviations. These filters remove the common false positives
 * while keeping actual names (which are usually multi-word, mixed case, and
 * not followed by a colon).
 */
function shouldKeepSpan(
  span: DetectedSpan,
  fullText: string,
): boolean {
  const { raw, end } = span;

  // Label filter: "Patient: Jane Doe" — "Patient" is a label, not a name.
  // Check the first non-space character after the span.
  let i = end;
  while (i < fullText.length && (fullText[i] === " " || fullText[i] === "\t")) {
    i++;
  }
  if (fullText[i] === ":") return false;

  const tokens = raw.trim().split(/\s+/);

  // All-caps filter: every token is uppercase letters only (any length).
  // Catches single-letter units (C, K, L, O, U), 2-letter abbreviations
  // (BP, HR, RR, CT, MI, AM, PM), and full-caps headers like
  // "HISTORY AND PHYSICAL". Names typed in caps are rare in clinical notes.
  if (tokens.every((t) => /^[A-Z]+$/.test(t))) return false;

  // Single-token rejects:
  if (tokens.length === 1) {
    const token = tokens[0];

    // Length filter: a single-token name must be at least 3 characters.
    // Catches mixed-case abbreviations like "Cr", "Na", "Dr", "MD".
    // Real names are generally 3+ chars.
    if (token.replace(/[^A-Za-z]/g, "").length < 3) return false;

    // Clinical stopword filter.
    const lower = token.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (CLINICAL_STOPWORDS.has(lower)) return false;
  }

  return true;
}
