---
status: accepted
date: 2026-12-11
---

# Package failures are results

## Context

ADR 0003 treated every timeout as transient and never committed. uDSV hangs on short rows every time, so no run would ever commit.

## Options

- Retry all timeouts and crashes; commit nothing until they pass
- Attribute failures: package or harness

## Decision

A package's wrong output, parser error, or timeout is that package's `error`: a deterministic string such as `timeout`, `throws: <message>`, or `row 12, field 3`. The run continues and commits. Only harness and browser failures are retried, logged, and never committed; Previous stays untouched.

## Consequences

- One package can't block a run.
- Flaky harness runs can't reset counts.
- A flaky package timeout is committed as an error.
