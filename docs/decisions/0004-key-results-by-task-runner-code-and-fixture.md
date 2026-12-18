---
status: accepted
date: 2026-12-10
---

# Key results by task, runner, code and fixture

## Context

Trials accumulate in CI. A trial may join the previous result only if nothing affecting the numbers changed.

## Options

- A Zod schema of the new report's literals; parse previous results with it
- Key by task and runner; compare code and fixture separately, logging what changed
- One key of task, runner, code and fixture; a trial joins the result of an equal key
- Per-package results

## Decision

A static Zod schema validates `results.json` once. A missing or malformed file reads as no results.

A report holds its `key` and its `entries`, one per package in `configs` order. Trial results and verify reports are arrays of that shape; a trial result adds `count`. A trial joins the previous result of an equal key; otherwise it starts over. The key is:

- `taskName`: what is measured or verified, e.g. `batchParseTime`
- `runnerName`: the browser and version that runs the task, e.g. `Chromium 131.0.6778.33`
- `codeSha`: hash of the page script and the minified measurement harness (`src/trial`, `src/runtimes`), so rounds, order, median, timeout and launch flags reset results too ([ADR 0007](0007-harness.md))
- `fixtureSha`: SHA-256 of the generated CSV, 12 hex

Packages are not compared: the page script bundles every connector and the package list, so `codeSha` already changes when a package is added, removed, reordered or bumped.

Hashes use `node:crypto`, not git blob ids.

## Consequences

- Zod validates; a deep match on the key compares.
- `trial` and `verify` build the key, so no key lists exist.
- Which input changed shows in the `results.json` diff, not in a log.
- All packages come from the same trials, so they stay comparable.
- A single bump discards all accumulated trials; batch bumps, and make one trial publishable.
