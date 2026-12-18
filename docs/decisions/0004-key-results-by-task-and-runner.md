---
status: accepted
date: 2026-12-10
---

# Key results by identity; reset on a changed basis

## Context

Trials accumulate in CI. A trial may join the previous result only if nothing affecting the numbers changed.

## Options

- Zod schema of literals; parse Previous with it
- Reports split into identity and basis; a trial joins the result of its identity if the basis is equal
- Per-package results

## Decision

A static Zod schema validates `results.json` once. A missing or malformed file reads as no results.

A report holds its `identity`, its `basis`, and its `entries` keyed by `packageName`. Trial results and verify reports are arrays of that shape; a trial result adds `count`. Identity is:

- `taskName`: what is measured or verified, e.g. `batchParseTime`
- `runnerName`: the browser and version that runs the task, e.g. `Chromium 131.0.6778.33`

A trial joins the previous result of its identity if its basis is equal; otherwise it starts over and logs the first that changed:

- `codeSha`: hash of the page script and the minified measurement harness (`src/trial`, `src/runtimes`), so rounds, order, median, timeout and launch flags reset results too ([ADR 0007](0007-harness.md))
- `fixtureSha`: SHA-256 of the generated CSV, 12 hex

Packages are not compared: the page script bundles every connector and the package list, so `codeSha` already changes when a package is added, removed, reordered or bumped.

Hashes use `node:crypto`, not git blob ids.

## Consequences

- Zod validates; plain equality compares, and says what changed.
- Identity is stored once, as data; `trial` and `verify` build identity and basis, so no key lists exist.
- All packages come from the same trials, so they stay comparable.
- A single bump discards all accumulated trials; batch bumps, and make one trial publishable.
