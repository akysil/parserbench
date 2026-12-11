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

Zod schema of literals ([keys](../architecture/result-model.md#key)). Parse succeeds: aggregate. Fails: start over. Any package change resets the whole tuple, so all packages share the same runs.

## Consequences

- One schema both validates and defines comparability.
- A single bump discards all accumulated runs; batch bumps, and make one run publishable.
