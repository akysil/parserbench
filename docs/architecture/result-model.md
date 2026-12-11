# Result model

Target design for the committed result file. It replaces the flat [v0 result JSON](../methodology.md#v0-result-json) once the harness is built.

## Shape

A result is a tuple with one entry per package. Each entry is a discriminated union on `correct`:

| `correct` | Fields                                                              |
| --------- | ------------------------------------------------------------------- |
| `true`    | `name`, `version`, `values` (`{ [metric]: number }`)                |
| `false`   | `name`, `version`, `error` (`kind`, `row`, `field`), with no timing |

The result also carries `count`, the number of runs aggregated into it.

## Identity keys

A Zod schema is built from the current run. Every value that must match for two runs to be comparable is a `z.literal`:

| Key            | Source                                                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `name`         | npm package name                                                                                                              |
| `version`      | Installed package version                                                                                                     |
| `connectorSha` | Content hash of the package's connector                                                                                       |
| `fixtureSha`   | SHA-256 of the generated CSV, first 12 hex characters                                                                         |
| `harnessSha`   | Hash of the harness bundle, built separately from parser chunks with a deterministic build. Omitted until the harness exists. |

Hashes are content hashes computed with `node:crypto`, not git blob ids.

## Aggregation

- The previous result is parsed with the new schema. If it parses, the run is aggregated and `count` becomes `n + 1`. If it fails, a new result starts with `count: 1`.
- Any change to any package resets the whole tuple, so every package always shares the same runs. Batch dependency bumps so one run is publishable on its own.
- The published value is the **running mean of per-run medians**. Label it that way, not as a median.

## Committing

CI commits one result at a time through a workflow `concurrency` group named `benchmark` with `queue: max`. There is no archive branch: when the tuple resets, git history keeps the old result. See [ADR 0006](../decisions/0006-serialize-result-commits.md).
