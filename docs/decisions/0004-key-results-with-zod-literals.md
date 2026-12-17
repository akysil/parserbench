---
status: accepted
date: 2026-12-10
---

# Zod literals key results; whole tuple resets

## Context

Trials accumulate in CI. A trial may join the previous result only if nothing affecting the numbers changed.

## Options

- Zod schema of literals; parse Previous with it
- Static Zod schema validates `results.json`; literals from each previous result parse the new report
- Hand-written field comparison
- Per-package results

## Decision

A static Zod schema is the single source of the shape of `results.json` and of the report types. A malformed or missing file reads as no results.

Each validated previous trial result yields a schema with these as `z.literal`s; the new report joins the first result whose schema it parses:

- `packageName`, in order: installed packages
- `fixtureSha`: SHA-256 of the generated CSV, 12 hex
- `codeSha`: hash of the page script and the minified measurement harness (`src/trial`, `src/runtimes`), so rounds, order, median, timeout and launch flags reset results too ([ADR 0007](0007-harness.md))
- `taskName`: what is measured or verified, e.g. `batchParseTime`
- `runnerName`: the browser and version that runs the task, e.g. `Chromium 131.0.6778.33`

`version` is displayed, not a key: `codeSha` already changes with the package's code.

Hashes use `node:crypto`, not git blob ids. No previous result parses: start over.

## Consequences

- One static schema states the shape once; types derive from it.
- All packages come from the same trials, so they stay comparable.
- A single bump discards all accumulated trials; batch bumps, and make one trial publishable.
