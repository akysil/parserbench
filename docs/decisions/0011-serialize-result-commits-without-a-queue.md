---
status: accepted
date: 2026-12-18
---

# Serialize result commits without a queue

Supersedes [ADR 0006](0006-serialize-result-commits.md).

## Context

With `queue: max`, GitHub fired no `schedule` run in 13 slots across two crons; manual runs worked. The first slot after removing it fired.

## Options

- Concurrency group `benchmark`, default queue
- External scheduler calling `workflow_dispatch`, keeping `queue: max`

## Decision

Concurrency group `benchmark` without `queue`: one run at a time, one pending. No archive; git history keeps old results.

## Consequences

- No race, no merge logic.
- A third run arriving while one runs and one waits replaces the waiting one. Only bursts lose a trial, which costs `count`, not correctness.
