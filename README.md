# PHI Stripper

A local-only desktop app for removing Protected Health Information (PHI) from clinical text before sending it to an external AI for summarization or other processing.

Paste a clinical note on the left, get a de-identified version on the right, copy it wherever you want. The text never leaves your machine — no network, no disk, no telemetry.

## Why

Clinicians increasingly want to use large language models to summarize, translate, or search clinical text. Pasting raw PHI into a third-party AI is a privacy and compliance problem. This tool runs a local scrubber over the pasted text so the version you hand to the AI carries no names, dates, MRNs, SSNs, phone numbers, addresses, etc.

It is intentionally simple: no accounts, no cloud, no AI inference in-app. You paste, it scrubs, you copy.

## What it scrubs

A clinical subset of the HIPAA Safe Harbor identifiers:

- Names (detected via POS-tag-based proper-noun grouping, filtered against a curated clinical stopwords list)
- Full dates in common formats
- MRNs (keyword-anchored: "MRN", "MR#", "Medical Record", "Chart #")
- SSNs
- Account numbers
- Phone and fax numbers
- Email addresses
- Street addresses and ZIP codes
- URLs
- IP addresses

Relative time references ("POD#2", "hospital day 4", "3 weeks ago") are intentionally preserved so a downstream AI can reason about chronology.

Same-value tokens are stable within a note: the same name appearing three times becomes `[NAME_1]` all three times, so the AI can still track "the patient" vs "her husband" without seeing either one.

## What it does NOT do

- It is **not** a HIPAA-certified de-identification service. It is a practical best-effort tool. Review the stripped output before sharing it externally.
- It does not detect inference-based re-identification risk ("the patient who played in the 2012 World Series with…").
- It does not ship a heavy NER model — the bundled `wink-eng-lite-web-model` only does POS tagging, not true PERSON/GPE/ORG classification. All proper nouns get tagged as `[NAME_N]`. That's fine for scrubbing but means you won't see a separate `[ORG]` vs `[PLACE]` category in the stats.
- It does not call any external API, send any telemetry, or persist anything to disk.

## Try it

Clone and run in dev mode:

```bash
git clone https://github.com/gyndok/phi-stripper.git
cd phi-stripper
npm install
npm run dev
```

Or build a signed macOS `.app`:

```bash
npm run build:mac
# .app ends up at dist/mac-arm64/PHI Stripper.app
# DMG at dist/PHI Stripper-<version>.dmg
```

A 2000-word synthetic clinical note is checked in at [`test-sample.txt`](test-sample.txt) — paste it into the left pane to see the scrubber in action. All data in the sample is fabricated.

## Architecture

```
src/
├── main/                 Electron main process (window, sandbox, CSP)
├── preload/              Minimal preload bridge (the app needs no IPC)
├── renderer/
│   └── src/
│       ├── App.tsx       Two-pane UI, 300 ms debounce
│       └── components/   InputPane, OutputPane, Toolbar
└── scrubber/             Pure-TS module, no Electron or React deps
    ├── index.ts          scrub(text) → ScrubResult
    ├── markers.ts        Marker neutralization + shared regex
    ├── regexPass.ts      Regex rules applied in specificity order
    ├── ner.ts            Wink-NLP POS-based proper-noun extraction
    ├── tokenizer.ts      Stable case-insensitive token assignment
    ├── clinicalStopwords.ts   Curated medical terms to preserve
    └── rules/            One file per regex rule (SSN, MRN, phone, …)
```

Pipeline:

1. Neutralize any `{{...}}` sequences in the input (so user text can't forge markers).
2. Regex pass: 11 rules in specificity order, each match becomes `{{TYPE:raw_value}}`.
3. NER pass: wink-nlp groups consecutive proper-noun tokens that aren't inside an existing marker and aren't in the clinical stopwords list. They become `{{NAME:raw_value}}`.
4. Tokenizer pass: replace each `{{TYPE:raw}}` with a stable `[TYPE_N]` token. Same raw value → same token (case-insensitive).

## Tests

72 tests, run with `npm test`. Each regex rule has a dedicated test file; integration tests run synthetic notes end-to-end and assert no known-PHI string survives.

## Adjusting the filters

The most common adjustment is adding a medical term that's getting flagged as a name. Edit [`src/scrubber/clinicalStopwords.ts`](src/scrubber/clinicalStopwords.ts), add the lowercase form of the word, rerun tests, rebuild.

## Contributing

Issues and pull requests welcome. For new rule files please add matching tests in `tests/scrubber/rules/` and keep file sizes small and focused.

## License

MIT — see [LICENSE](LICENSE).
