# Benchmark

Run `npx playwright install --only-shell chromium` once, then `npm run --silent benchmark` for the run JSON.

- **Runtime:** Chromium main thread, batch: the whole CSV in, all rows out ([ADR 0007](../decisions/0007-harness.md)).
- **CI:** failed benchmark commands are retried once. Failed attempts keep their stderr as a workflow artifact.
- **Format:** [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), UTF-8.
- **Fixture:** one generated CSV: 100,000 rows plus a header, each ending in CRLF. Traits: quoted commas, escaped quotes, embedded LFs and CRLFs, unneeded quotes, quoted and unquoted empty fields (first and last too), leading zeros, Unicode with emoji, and a field combining quotes, a comma and a newline.
- **Metric:** `batchParseTime` (ms), from handing the CSV to the connector until it returns.
- **Correctness:** rows, fields, and exact strings must match the expected output ([ADR 0003](../decisions/0003-validate-inside-timed-runs.md)).
- **Published value:** running mean of per-run medians ([ADR 0005](../decisions/0005-report-running-mean-of-run-medians.md)).
