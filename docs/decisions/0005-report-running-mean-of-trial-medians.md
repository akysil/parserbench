---
status: accepted
date: 2026-12-10
---

# Publish running mean of trial medians

## Context

Each trial reduces its samples to a median. Samples aren't kept across trials.

## Options

- Keep all samples; publish the true median
- Running mean of per-trial medians

## Decision

Update from Previous and `count`. Never label it a median. A package's error sticks until the result resets ([ADR 0004](0004-key-results-by-task-runner-code-and-fixture.md)).

## Consequences

- Small result file, constant-time update.
- Not the true median; outlier trials weigh more.
