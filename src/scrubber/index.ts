import { ScrubResult } from "./types";
import { neutralizeMarkers } from "./markers";
import { regexPass } from "./regexPass";
import { nerPass } from "./ner";
import { assignTokens } from "./tokenizer";

export * from "./types";

export function scrub(text: string): ScrubResult {
  const neutralized = neutralizeMarkers(text);
  const afterRegex = regexPass(neutralized);
  const afterNer = nerPass(afterRegex);
  const { text: cleanText, replacements, stats } = assignTokens(afterNer);
  return { cleanText, replacements, stats };
}
