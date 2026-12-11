---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Report the running mean of per-run medians

## Context and Problem Statement

Each run takes several timed samples per package and summarizes them as a median. Results then accumulate across runs without keeping every sample. What value is published, and what is it called?

## Considered Options

- Keep every sample and publish the true median across all runs
- Publish the running mean of per-run medians

## Decision Outcome

Chosen option: the running mean of per-run medians, because it can be updated from the previous result and `count` alone, with no sample history in the repository.

Label it as a mean of run medians everywhere it is shown, never as a median.

### Consequences

- Good, because the committed result stays small and is updated in constant time.
- Bad, because a mean of medians is not the overall median, and one outlier run moves it more.
