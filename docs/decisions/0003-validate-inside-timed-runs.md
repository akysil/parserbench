---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Validate output inside each run, after the timer stops

## Context and Problem Statement

Timings are only meaningful for parsers that produce correct output. The original methodology validated in a separate run before measuring. How should correctness and failures be recorded?

## Considered Options

- Validate in a separate run before timing
- Validate once per run, inside the run, after the timer stops

## Decision Outcome

Chosen option: validate inside each run after the timer stops, because every committed number then comes from a run whose output was checked, and validation never affects the measurement.

- Each result entry is a Zod discriminated union on `correct`: `true` with timing `values`, or `false` with a deterministic `error` (`kind`, `row`, `field`) and no timings.
- Deterministic failures, such as Papa Parse's trailing `[""]` row, are part of the result.
- Transient failures (timeouts, browser crashes, harness errors) are retried, then logged separately. They are never committed, and the previous result is left untouched, so one flaky run can't reset the counts.

### Consequences

- Good, because correctness is re-checked on every run instead of once.
- Good, because a flaky environment can't change published results.
- Bad, because each run also pays for validation, which makes runs longer.

## More Information

See [Result flow](../architecture/result-flow.md). This supersedes step 1 of the procedure originally in [Methodology](../methodology.md).
