---
status: accepted
date: 2026-12-10
---

# Validate in each run, after the timer

## Context

Timings only count for correct output. Methodology first validated in a separate run.

## Options

- Separate validation run
- Validate in each run, after the timer stops

## Decision

Validate in each run, after the timer stops.

- Entry is a Zod union on `correct`: `true` + `values`, or `false` + deterministic `error` (`kind`, `row`, `field`).
- Deterministic failures, like Papa Parse's trailing `[""]`, are committed.
- Transient failures (timeout, crash, harness) are retried, logged, never committed. Previous stays untouched.

## Consequences

- Every committed number comes from checked output.
- Flaky runs can't reset counts.
- Runs take longer.
