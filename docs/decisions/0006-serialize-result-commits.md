---
status: superseded by [ADR 0011](0011-serialize-result-commits-without-a-queue.md)
date: 2026-12-10
---

# Serialize result commits

## Context

Concurrent CI runs could read the same Previous and overwrite each other.

## Options

- Concurrency group `benchmark`, `queue: max`
- Results branch or archive
- Merge results after the fact

## Decision

`queue: max` runs one at a time and drops none. No archive; git history keeps old results.

## Consequences

- No race, no merge logic.
- Bursts of pushes publish slowly.
