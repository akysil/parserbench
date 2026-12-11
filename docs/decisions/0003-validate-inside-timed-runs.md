---
status: accepted; failure handling and error shape superseded by ADR 0008
date: 2026-12-10
---

# Validate in each run, after the timer

## Context

Timings only count for correct output. Validation first ran separately.

## Options

- Separate validation run
- Validate in each run, after the timer stops

## Decision

- Deterministic failures, like Papa Parse's trailing `[""]`, are committed as an `error` (`kind`, `row`, `field`) in place of timings. Validation stops at the first error; an entry with `error` is incorrect.
- Transient failures (timeout, crash, harness) are retried, logged, never committed. Previous stays untouched.

## Consequences

- Every committed number comes from checked output.
- Flaky runs can't reset counts.
- Runs take longer.
