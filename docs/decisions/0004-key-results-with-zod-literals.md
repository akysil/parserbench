---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Key results with Zod literals and reset the whole tuple

## Context and Problem Statement

Results accumulate across CI runs. A new run may only be combined with the previous result if nothing that affects the numbers has changed. How do we decide whether two runs are combinable?

## Considered Options

- Build a Zod schema from the current run with every fixed value as a `z.literal`, and parse the previous result with it
- Compare a hand-written list of fields
- Track each package's results independently

## Decision Outcome

Chosen option: a Zod schema of literals, because the same schema that validates the file also defines comparability, so the two can't drift apart.

- The literals are `name`, `version`, `connectorSha`, `fixtureSha` (SHA-256 of the generated CSV, 12 hex characters) and, once the harness exists, `harnessSha` (hash of the harness bundle, built separately from parser chunks with a deterministic build).
- Hashes are content hashes computed with `node:crypto`, not git blob ids.
- If the previous result parses, the run is aggregated. If it doesn't, a new result starts at `count: 1`.
- Any change to any package resets the whole tuple. This is intentional: every package always shares the same runs, so they stay comparable. A single run must be publishable on its own, so batch dependency bumps.

### Consequences

- Good, because comparability is checked mechanically, with no list of fields to maintain.
- Good, because all packages in a result always come from the same runs.
- Bad, because one dependency bump discards every package's accumulated runs.

## More Information

See [Result model](../architecture/result-model.md).
