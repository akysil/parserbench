---
status: superseded by [ADR 0009](0009-verify-separately-from-timing.md)
date: 2026-12-10
---

# Validate in each sample, after the timer

## Context

Timings only count for correct output. Validation first ran separately. uDSV hangs on short rows every time.

## Options

- Separate validation run
- Validate in each sample, after the timer stops

## Decision

Validate in each sample, after the timer stops; stop at the first error.

- A package's wrong output, parser error, timeout, or renderer crash is that package's `error`, in place of timings: a deterministic string such as `timeout`, `crash`, `throws: <message>`, or `row 12`, the first wrong row. The trial continues and commits.
- An `error` sticks until the result resets ([ADR 0004](0004-key-results-by-task-runner-code-and-fixture.md)); later trials don't replace it.
- Harness and browser failures are retried, logged as CI artifacts, and never committed; Previous stays untouched.

## Consequences

- Every committed number comes from checked output.
- One package can't block a trial; a flaky harness can't reset counts.
- One flaky timeout marks a package as failing until the result resets.
- Trials take longer.
