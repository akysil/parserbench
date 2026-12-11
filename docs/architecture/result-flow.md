# Result flow

How a benchmark run becomes a committed result. This is the target design; the harness that implements it is not written yet.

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

Solid arrows are the main flow. Dotted arrows are branches, failures, the schema, and the feedback loop. The dashed box is not built yet.

## Reading the flow

1. **One run produces one validated entry, or nothing.** Output is checked after the timer stops. Transient failures (timeouts, crashes, harness errors) are retried and logged, and the run is not committed. See [ADR 0003](../decisions/0003-validate-inside-timed-runs.md).
2. **Everything that must stay fixed becomes a Zod literal.** Package name and version, connector hash, fixture hash, and later the harness hash. See [Result model](result-model.md).
3. **The schema decides whether to keep averaging or start over.** If the previous result parses with the new schema, the run is aggregated; otherwise every package starts again at count 1. See [ADR 0004](../decisions/0004-key-results-with-zod-literals.md).
4. **Commits are serialized** so concurrent CI runs can't race, and the committed result becomes the next run's Previous. Older results stay in git history.
