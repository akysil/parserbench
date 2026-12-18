---
status: accepted
date: 2026-12-15
---

# Structure failures as codes with details

Supersedes the error format in [ADR 0009](0009-verify-separately-from-timing.md).

## Context

ADR 0009's errors were strings that mixed codes and messages (`crash`, `row 12`, `throws: <message>`). Readers, the site and later statistics would have to parse them to group failures.

## Options

- Strings, as in ADR 0009
- A code in `error`, details in their own fields

## Decision

A code in `error`, details in their own fields:

- `{ error: 'crash' }`, `{ error: 'timeout' }`: from the runtime
- `{ error: 'throws', detail }`: the connector threw `detail`
- `{ error: 'mismatch', row }`: verification only; `row` is the first wrong row, 1-based

## Consequences

- Failures group by `error` without parsing.
- Changing the shape resets results ([ADR 0004](0004-key-results-by-task-runner-code-and-fixture.md)), so it lands before results are committed.
