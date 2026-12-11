---
status: accepted
date: 2026-12-10
---

# Validate in each run, after the timer

## Context

Timings only count for correct output. Validation first ran separately.

## Options

- Separate validation run
- Validate in each run, after the timer stops

## Decision

Validate in each run, after the timer stops.

- Deterministic failures, like Papa Parse's trailing `[""]`, are committed as `correct: false` ([shape](../architecture/result-model.md#shape)).
- Transient failures (timeout, crash, harness) are retried, logged, never committed. Previous stays untouched.

## Consequences

- Every committed number comes from checked output.
- Flaky runs can't reset counts.
- Runs take longer.
