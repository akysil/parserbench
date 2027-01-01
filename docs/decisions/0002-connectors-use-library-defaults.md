---
status: superseded by [ADR 0012](0012-publish-parser-options.md)
date: 2026-12-10
---

# Connectors use parser defaults

## Context

Some parsers fail validation with defaults: Papa Parse adds a trailing `[""]` row; uDSV infers a schema from the first line.

## Options

- Defaults
- Tuned options and post-processing

## Decision

Defaults, plus only what's needed to return `string[][]`. No formatting. Wrong output is a recorded failure. Hangs belong to the harness, which validates under a timeout (uDSV can hang on short rows).

## Consequences

- Connectors are small, uniform, and rarely change.
- Some parsers fail where one option would fix them.
