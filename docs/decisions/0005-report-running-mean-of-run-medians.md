---
status: accepted
date: 2026-12-10
---

# Publish running mean of run medians

## Context

Each run reduces its samples to a median. Samples aren't kept across runs.

## Options

- Keep all samples; publish the true median
- Running mean of per-run medians

## Decision

Update from Previous and `count`. Never label it a median.

## Consequences

- Small result file, constant-time update.
- Not the true median; outlier runs weigh more.
