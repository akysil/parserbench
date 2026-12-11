# Benchmark

- **Runtime:** Chromium main thread, batch: the whole CSV in, all rows out ([ADR 0007](../decisions/0007-harness.md)).
- **Fixture:** one generated UTF-8 CSV: 100,000 rows plus a header, each ending in CRLF. Traits: quoted commas, escaped quotes, embedded LFs, Unicode with emoji, empty fields, and a field combining the first three.
- **Metric:** completion time (ms), from handing the CSV to the connector until it returns.
- **Correctness:** rows, fields, and exact strings must match the expected output ([ADR 0003](../decisions/0003-validate-inside-timed-runs.md)).
- **Published value:** running mean of per-run medians ([ADR 0005](../decisions/0005-report-running-mean-of-run-medians.md)).
