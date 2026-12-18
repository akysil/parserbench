---
status: accepted; error format superseded by [ADR 0010](0010-structure-failures.md)
date: 2026-12-15
---

# Verify separately from timing

Supersedes [ADR 0003](0003-validate-inside-timed-samples.md).

## Context

ADR 0003 dropped a package's timings when its output was wrong. Speed and correctness are separate facts: a fast parser that loses a row is worth showing as both. Metrics and verifications multiply ([ADR 0007](0007-harness.md)); each metric would repeat every check.

## Options

- Validate in each sample; wrong output replaces timings (ADR 0003)
- Verify once per trial, separately; record timings regardless

## Decision

Verify once per trial, separately; record timings regardless.

- **Verifications**, such as correctness, run once per package per runtime, with the same isolation and timeout. Each yields a verify report, beside the trial reports, holding each package's `passed: true` or an `error` such as `row 12`, `throws: <message>`, `timeout`, or `crash`.
- **Metrics** only measure. A run's `error` is what stopped the measurement (`throws`, `timeout`, `crash`), and the package's first error replaces its timings. The trial continues and commits.
- A verify report is keyed like a result ([ADR 0004](0004-key-results-by-task-runner-code-and-fixture.md)); it is replaced, not averaged.
- Harness and browser failures are retried, logged as CI artifacts, and never committed; Previous stays untouched.

## Consequences

- Wrong parsers get timings; readers see verify reports beside them.
- Timed runs no longer carry the expected rows into the page.
- A parser right once but wrong under repetition goes unnoticed.
