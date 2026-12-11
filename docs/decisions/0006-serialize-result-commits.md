---
status: accepted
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

Concurrency group with `queue: max`: one run at a time, none dropped. No archive; git history keeps old results.

## Consequences

- No race, no merge logic.
- Bursts of pushes publish slowly.
