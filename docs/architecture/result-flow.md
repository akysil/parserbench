# Result flow

How a run becomes a committed result. Target design; the harness isn't built yet.

```mermaid
flowchart TD
    packages --> configs
    connectors --> configs
    configs["Configs<br/>one per package"] --> runs
    fixture["Fixture<br/>generated CSV"] -- data --> runs
    runs[["Runs<br/>timed samples"]] -- output --> check["Check output<br/>after the timer stops"]
    check -. transient .-> log["Failure log<br/>retried, never committed"]
    check -- pass or wrong output --> entry["Result entry<br/>correct: true + values<br/>correct: false + error (kind, row, field)"]
    entry --> zod["Zod schema<br/>every fixed value is a z.literal"]
    configs -- name · version · connectorSha --> zod
    fixture -- fixtureSha --> zod
    harness["Harness bundle"]:::later -. harnessSha .-> zod
    zod --> decide{"Does Previous parse<br/>with the new schema?"}:::branch
    previous[(Previous)] --> decide
    decide -- yes --> aggregate(["Aggregate<br/>running mean of run medians"])
    decide -- no --> reset(["Start a new result<br/>whole tuple resets"])
    aggregate -- "count: n + 1" --> commit(("Commit<br/>queue: max"))
    reset -- "count: 1" --> commit
    zod -. schema .-> commit
    commit -. next run .-> previous

    classDef later stroke-dasharray: 5 5
    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Dotted: failure, schema, or feedback. Dashed box: not built yet.

Why: [ADR 0003](../decisions/0003-validate-inside-timed-runs.md) (validation), [0004](../decisions/0004-key-results-with-zod-literals.md) (Zod key, reset), [0005](../decisions/0005-report-running-mean-of-run-medians.md) (mean of medians), [0006](../decisions/0006-serialize-result-commits.md) (commits). Details: [Result model](result-model.md).
