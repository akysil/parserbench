---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Connectors call each parser with its defaults

## Context and Problem Statement

Each CSV package is wrapped in a connector that turns the benchmark fixture into rows. Some parsers fail validation with their defaults, for example Papa Parse emits a trailing `[""]` row and uDSV guesses a schema from the first line. Should connectors configure or post-process around these behaviors?

## Considered Options

- Use the simplest call with no or minimal config, returning `string[][]`
- Tune options and post-process output until each parser passes

## Decision Outcome

Chosen option: the simplest call with defaults, because the benchmark should measure what users get out of the box. A parser's default behavior that produces wrong output is recorded as a deterministic failure, not hidden by the connector.

Hangs or crashes caused by a parser's defaults are the harness's job. The harness runs validation with a timeout, because uDSV can hang on short rows.

### Consequences

- Good, because connectors stay small and comparable, and results reflect real default usage.
- Good, because a connector change is rare, so `connectorSha` rarely resets results.
- Bad, because some parsers are marked as failing even though a one-line option would fix them.

## More Information

Discussed in the review of pull request #10.
