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
    trial --> accumulate
    verify --> accumulate["Accumulate<br/>results.json"]
    previous[(Previous results)] --> accumulate
    accumulate --> commit(("Commit<br/>queue: max"))
    commit -. next trial .-> previous

    class commit later
    classDef later stroke-dasharray: 5 5
    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Dotted: schema or feedback. Dashed box: not built yet.

- [Configs](configs/): a connector, name, and version per package.
- [Fixture](fixture/): the CSV and its expected rows.
- [Metrics](metrics/): what a trial measures.
- [Verifications](verifications/): what is verified.
- [Verify](verify/): runs a verification on every package, as a report.
- [Accumulate](accumulate/): joins each trial report to the previous result of its task and runner, unless its inputs changed.
- [Benchmark](benchmark.ts): every task in every runtime, as trial and verify reports.
- [Bundle](bundle.ts): a task, a metric or a verification, as one script any runtime can load.
- [Models](models/): what units share: task, bundle, runner, failure, report keys.
- [Schema](schema.ts): Zod entities for every report and for `results.json`; model types derive from them.
- [Record](record/): writes accumulated trial results and the verify reports to `results.json`.
- [Runtimes](runtimes/): where a trial measures it.
- [Trial](trial/): runs a metric on every package in rounds, as a report.

Why: [ADR 0004](../docs/decisions/0004-key-results-by-task-and-runner.md) (keys, reset), [0005](../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians), [0006](../docs/decisions/0006-serialize-result-commits.md) (commits).
