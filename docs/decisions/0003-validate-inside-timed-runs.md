---
status: accepted; failure handling superseded by ADR 0008
date: 2026-12-10
---

# Validate in each run, after the timer

## Context

Timings only count for correct output. Validation first ran separately.

## Options

- Separate validation run
- Validate in each run, after the timer stops

## Decision

Validation stops at the first error; an entry with `error` (`kind`, `row`, `field`) in place of timings is incorrect.

## Consequences

- Every committed number comes from checked output.
- Runs take longer.
