---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Serialize result commits in CI

## Context and Problem Statement

Benchmark runs in CI read the previous result, aggregate, and commit the new one. Two runs at once could both read the same previous result and one would overwrite the other.

## Considered Options

- A workflow `concurrency` group named `benchmark` with `queue: max`
- A results branch or archive written by each run
- Merging concurrent results after the fact

## Decision Outcome

Chosen option: a `concurrency` group with `queue: max`, because GitHub then runs benchmark jobs one at a time without dropping queued ones, so each run sees the latest committed result.

There is no separate results branch or archive. When the tuple resets, git history keeps the old result.

### Consequences

- Good, because there is no race and no merge logic.
- Bad, because runs wait for each other, so a burst of pushes takes longer to publish.
