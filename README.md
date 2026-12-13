# ParserBench

Benchmarks npm CSV parsers in Chromium: speed and correctness on the same CSV.

```mermaid
flowchart LR
    configs["Configs<br/>one per package"] --> run
    fixture["Fixture<br/>generated CSV"] --> run
    run["Run<br/>timed in Chromium"]:::later --> result["Result<br/>joined or started over"]:::later
    result --> site["Site"]
    classDef later stroke-dasharray: 5 5
```

Dashed: not built yet.

- [Configs](src/configs/): a connector, name, and version per package.
- [Fixture](src/fixture/): the CSV and its expected rows.
- [Site](site/): how results are shown.

## Method

- **Runtime:** Chromium main thread, batch: the whole CSV in, all rows out ([ADR 0007](docs/decisions/0007-harness.md)).
- **Format:** [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), UTF-8.
- **Metric:** `batchParseTime` (ms), from handing the CSV to the connector until it returns.
- **Correctness:** after the timer stops, rows, fields, and exact strings must match the expected output ([ADR 0003](docs/decisions/0003-validate-inside-timed-runs.md)).
- **Harness failures:** retried, logged, never committed ([ADR 0003](docs/decisions/0003-validate-inside-timed-runs.md)).
- **Published value:** running mean of per-run medians ([ADR 0005](docs/decisions/0005-report-running-mean-of-run-medians.md)).
