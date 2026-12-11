# Benchmark methodology

## V0 workload

| Setting | Value                                                                                                |
| ------- | ---------------------------------------------------------------------------------------------------- |
| Runtime | Chromium main thread                                                                                 |
| Mode    | Batch                                                                                                |
| Fixture | One large UTF-8 CSV with quoted commas, escaped quotes, embedded newlines, Unicode, and empty fields |
| Input   | Full CSV                                                                                             |
| Output  | All parsed rows                                                                                      |

## Benchmark procedure

1. **Validate inside each run, after the timer stops.** Compare row count and order, field count, and exact string values against the expected output. Publish timings only for packages that pass. See [ADR 0003](decisions/0003-validate-inside-timed-runs.md).
2. **Prepare.** Load the package and prepare the input before starting the timer. Use the same warm-up and timed run counts for every package. Interleave package runs to reduce ordering effects.
3. **Measure.** Start when the harness hands over the input. Stop once parsing is complete and the consumer has received the final output. Measure main-thread blocking over the same interval.
4. **Summarize.** Retain individual samples and calculate the median for each timing metric. See [Metrics](metrics.md).

## Failure records

- Record unsupported configurations explicitly.
- Retain every failed attempt, including when a retry succeeds.
- Distinguish incorrect output, parser errors, timeouts, browser crashes, and harness failures.
- For incorrect output, record the first differing row and field.
- Retain available console output, stack traces, and crash details with the run. Redact secrets before publishing logs.

## V0 result JSON

One array. One entry per npm package with valid measurements after passing correctness.

The planned replacement is described in [Result model](architecture/result-model.md).

| Field                            | Type   | Value                                            |
| -------------------------------- | ------ | ------------------------------------------------ |
| `packageName`                    | string | npm package name                                 |
| `medianParseCompletionTimeMs`    | number | Median parse completion time in milliseconds     |
| `medianMainThreadBlockingTimeMs` | number | Median main-thread blocking time in milliseconds |

## Later

- **Run configuration.** Pin the fixture size, timeout, and warm-up and sample counts before publishing results with that setup.
- **Streaming.** Benchmark separately from batch. Feed the same CSV in fixed-size chunks and consume rows incrementally without retaining the full result. Record chunk size and time to the first complete data row.
- **Published metadata.** Add package and Chromium versions, fixture metadata, parser options, sampling settings, harness revision, hardware, and OS.
- **Published run details.** Add run identifiers, attempt outcomes, diagnostic links, and running averages.
