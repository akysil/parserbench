---
status: accepted
date: 2026-12-10
---

# Connectors use parser defaults

## Context

Some parsers fail validation with defaults: Papa Parse adds a trailing `[""]` row; uDSV infers a schema from the first line.

## Options

- Defaults, plus only what's needed to get every row as `string[][]`
- Tune options and post-process until each passes

## Decision

Defaults, plus only what's needed to get every row as `string[][]` (e.g. uDSV's `header: () => []`). No other options or post-processing. Wrong output from defaults is a recorded failure, not something to hide. Hangs belong to the harness, which validates under a timeout (uDSV can hang on short rows).

## Consequences

- Results reflect out-of-the-box use; connectors rarely change.
- Some parsers fail where one option would fix them.
