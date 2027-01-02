# ParserBench

Benchmarks npm CSV parsers in Chromium: speed and correctness on the same CSV.

[Results](https://akysil.github.io/parserbench/) · [How it works](src/) · [Site](site/)

## Method

- **Runtime:** Chromium main thread, batch: the whole CSV in, all rows out ([ADR 0007](docs/decisions/0007-harness.md)).
- **Format:** [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), UTF-8.
- **Metric:** `batchParseTime` (ms), from handing the CSV to the connector until it returns.
- **Correctness:** verified once per runtime, apart from timing: rows, fields, and exact strings must match the expected output ([ADR 0009](docs/decisions/0009-verify-separately-from-timing.md)).
- **Options:** parser defaults, plus what correct output requires; published with each result ([ADR 0012](docs/decisions/0012-publish-parser-options.md)).
- **Harness failures:** retried, logged, never committed ([ADR 0009](docs/decisions/0009-verify-separately-from-timing.md)).
- **Schedule:** twice an hour on a GitHub-hosted Linux runner; each run commits `results.json` to `main`, one at a time ([ADR 0011](docs/decisions/0011-serialize-result-commits-without-a-queue.md)).
- **Published values:** `mean` and `m2` of per-trial medians ([Results](src/updateResults/), [ADR 0005](docs/decisions/0005-report-running-mean-of-trial-medians.md)).
