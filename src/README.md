# Source

```mermaid
flowchart TD
    packages --> configs
    connectors --> configs
    configs["Configs<br/>one per package"] --> runs
    fixture["Fixture<br/>generated CSV"] -- data --> runs
    runs[["Runs<br/>timed samples"]] -- output --> check["Check output<br/>after the timer stops"]
    check -. harness failure .-> log["Failure log<br/>retried, never committed"]
    check -- pass or package error --> entry["Result entry<br/>batchParseTime, or error"]
    entry --> zod["Zod schema<br/>every fixed value is a z.literal"]
    configs -- name · version --> zod
    fixture -- fixtureSha --> zod
    bundles["Bundles<br/>harness + connectors"] -. codeSha .-> zod
    env["Environment<br/>Chromium version"] -- envSha --> zod
    zod --> decide{"Does Previous parse<br/>with the new schema?"}:::branch
    previous[(Previous)] --> decide
    decide -- yes --> aggregate(["Aggregate<br/>running mean of run medians"])
    decide -- no --> reset(["Start a new result<br/>whole tuple resets"])
    aggregate -- "count: n + 1" --> commit(("Commit<br/>queue: max"))
    reset -- "count: 1" --> commit
    zod -. schema .-> commit
    commit -. next run .-> previous

    class runs,check,log,entry,zod,bundles,env,decide,previous,aggregate,reset,commit later
    classDef later stroke-dasharray: 5 5
    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Dotted: failure, schema, or feedback. Dashed box: not built yet.

- [Configs](configs/): a connector, name, and version per package.
- [Fixture](fixture/): the CSV and its expected rows.

Why: [ADR 0003](../docs/decisions/0003-validate-inside-timed-runs.md) (validation, failures), [0004](../docs/decisions/0004-key-results-with-zod-literals.md) (Zod key, reset), [0005](../docs/decisions/0005-report-running-mean-of-run-medians.md) (mean of medians), [0006](../docs/decisions/0006-serialize-result-commits.md) (commits).
