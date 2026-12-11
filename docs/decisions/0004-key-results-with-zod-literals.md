---
status: accepted
date: 2026-12-10
---

# Zod literals key results; whole tuple resets

## Context

Runs accumulate in CI. A run may join the previous result only if nothing affecting the numbers changed.

## Options

- Zod schema of literals; parse Previous with it
- Hand-written field comparison
- Per-package results

## Decision

Zod schema with these as `z.literal`s:

- `name`, `version`: installed package
- `fixtureSha`: SHA-256 of the generated CSV, 12 hex
- `codeSha`: hash of every built chunk, harness and connectors ([ADR 0007](0007-harness.md))
- `envSha`: hash of the environment that affects timings; today the Chromium version

Hashes use `node:crypto`, not git blob ids. Previous parses: aggregate. Fails: start over.

## Consequences

- One schema both validates and defines comparability.
- All packages come from the same runs, so they stay comparable.
- A single bump discards all accumulated runs; batch bumps, and make one run publishable.
