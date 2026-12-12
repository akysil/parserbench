# Benchmark

Run `npx playwright install --only-shell chromium` once, then `npm run benchmark` to add a run to `results.json`.

- **Runtime:** Chromium main thread, batch: the whole CSV in, all rows out ([ADR 0007](../decisions/0007-harness.md)).
- **Format:** [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), UTF-8.
- **Fixture:** one generated CSV: 100,000 rows plus a header, each ending in CRLF. Traits: quoted commas, escaped quotes, embedded LFs and CRLFs, unneeded quotes, quoted and unquoted empty fields (first and last too), leading zeros, Unicode with emoji, and a field combining quotes, a comma and a newline.
- **Metric:** `batchParseTime` (ms), from handing the CSV to the connector until it returns. Cold: each sample is the connector's first call in a fresh page.
- **Correctness:** rows, fields, and exact strings must match the expected output ([ADR 0003](../decisions/0003-validate-inside-timed-runs.md)).
- **Published value:** running mean of per-run medians ([ADR 0005](../decisions/0005-report-running-mean-of-run-medians.md)).

## Inside a run

```mermaid
sequenceDiagram
    participant H as Harness (Node)
    participant P as Page (Chromium)
    H->>H: bundle page script + configs → codeSha
    loop each round, order rotated
        loop each package without an error
            H->>P: fresh page, serve bundle, fixture, expected rows
            H->>P: prepare(name)
            P->>P: fetch fixture and rows, pick config, gc()
            H->>P: run(), raced against the timeout
            P->>P: time connector(csv)
            P->>P: check rows after the timer stops
            P-->>H: batchParseTime, or error
            Note over H,P: timeout or crash → error, page closes
        end
    end
    H->>H: median per package, or its first error → Run
```

Why: [ADR 0007](../decisions/0007-harness.md) (isolation, timing, timeouts), [0003](../decisions/0003-validate-inside-timed-runs.md) (errors). The run then feeds [Results](results.md).
