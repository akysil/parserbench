---
status: accepted
date: 2026-12-10
---

# Validate in each run, after the timer

## Context

Timings only count for correct output. Validation first ran separately. uDSV hangs on short rows every time.

## Options

- Separate validation run
- Validate in each run, after the timer stops

## Decision

Validate in each run, after the timer stops; stop at the first error.

- A package's wrong output, parser error, or timeout is that package's `error`, in place of timings: a deterministic string such as `timeout`, `throws: <message>`, or `row 12, field 3`. The run continues and commits.
- Harness and browser failures are retried, logged, and never committed; Previous stays untouched.

## Consequences

- Every committed number comes from checked output.
- One package can't block a run; a flaky harness can't reset counts.
- A flaky package timeout is committed as an error.
- Runs take longer.
