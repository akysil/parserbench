# Source

```mermaid
flowchart TD
    packages --> configs
    connectors --> configs
    configs["Configs<br/>one per package"] --> metrics
    configs -- "packageName · version" --> trial
    fixture["Fixture<br/>generated CSV"] -- csv --> metrics
    fixture -- "csv, expected rows" --> verifications["Verifications<br/>each one in turn"]
    configs --> verifications
    verifications -- task --> bundle
    runtimes -- verifier --> verify["Verify<br/>report per verification and runtime"]
    metrics["Metrics<br/>each one in turn"] -- metric --> bundle["Bundle<br/>one ES module script"]
    bundle -- scripts --> runtimes
    bundle -- "codeSha · taskName" --> trial
    fixture -- fixtureSha --> trial
    runtimes["Runtimes<br/>each one in turn"] -- runner --> trial["Trial<br/>report per metric and runtime"]
    trial --> zod["Zod schema<br/>every fixed value is a z.literal"]
    zod --> decide{"Does Previous parse<br/>with the new schema?"}:::branch
    previous[(Previous)] --> decide
    decide -- yes --> aggregate(["Aggregate<br/>running mean of trial medians"])
    decide -- no --> reset(["Start a new result<br/>whole tuple resets"])
    aggregate -- "count: n + 1" --> commit(("Commit<br/>queue: max"))
    reset -- "count: 1" --> commit
    zod -. schema .-> commit
    commit -. next trial .-> previous

    class zod,decide,previous,aggregate,reset,commit later
    classDef later stroke-dasharray: 5 5
    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Dotted: schema or feedback. Dashed box: not built yet.

- [Configs](configs/): a connector, name, and version per package.
- [Fixture](fixture/): the CSV and its expected rows.
- [Metrics](metrics/): what a trial measures.
- [Verifications](verifications/): what is verified.
- [Verify](verify/): runs a verification on every package, as a report.
- [Benchmark](benchmark.ts): every task in every runtime, as trial and verify reports.
- [Bundle](bundle.ts): a task, a metric or a verification, as one script any runtime can load.
- [Models](models/): what units share: task, bundle, runner, failure, report keys.
- [Runtimes](runtimes/): where a trial measures it.
- [Trial](trial/): runs a metric on every package in rounds, as a report.

Why: [ADR 0004](../docs/decisions/0004-key-results-with-zod-literals.md) (Zod key, reset), [0005](../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians), [0006](../docs/decisions/0006-serialize-result-commits.md) (commits).
