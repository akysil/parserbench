---
status: accepted
date: 2026-12-10
---

# Key results by task and runner; reset on changed inputs

## Context

Trials accumulate in CI. A trial may join the previous result only if nothing affecting the numbers changed.

## Options

- Zod schema of literals; parse Previous with it
- Results keyed by task and runner; compare the inputs that affect the numbers
- Per-package results

## Decision

A static Zod schema validates `results.json` once. A missing or malformed file reads as no results.

Trial results are keyed by `taskName` and `runnerName`:

- `taskName`: what is measured or verified, e.g. `batchParseTime`
- `runnerName`: the browser and version that runs the task, e.g. `Chromium 131.0.6778.33`

A trial joins the previous result of its key if these are equal; otherwise it starts over and logs the first that changed:

- `codeSha`: hash of the page script and the minified measurement harness (`src/trial`, `src/runtimes`), so rounds, order, median, timeout and launch flags reset results too ([ADR 0007](0007-harness.md))
- `fixtureSha`: SHA-256 of the generated CSV, 12 hex
- `packageNames`: installed packages, in order

`version` is displayed, not compared: `codeSha` already changes with the package's code.

Hashes use `node:crypto`, not git blob ids.

## Consequences

- Zod validates; plain equality compares, and says what changed.
- A key holds one result by construction.
- All packages come from the same trials, so they stay comparable.
- A single bump discards all accumulated trials; batch bumps, and make one trial publishable.
