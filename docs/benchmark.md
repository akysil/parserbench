# Benchmark

## Workload

| Setting | Value                                                                                                |
| ------- | ---------------------------------------------------------------------------------------------------- |
| Runtime | Chromium main thread                                                                                 |
| Mode    | Batch                                                                                                |
| Fixture | One large UTF-8 CSV with quoted commas, escaped quotes, embedded newlines, Unicode, and empty fields |
| Input   | Full CSV                                                                                             |
| Output  | All parsed rows                                                                                      |

## Metrics

- **Correctness**: pass or fail. Only passing packages get timings.
- **Completion time (ms)**: time to finish parsing.
- **Main-thread blocking time (ms)**: per parse, the sum over main-thread tasks of time beyond 50 ms.

## Procedure

1. **Prepare.** Load the package and prepare the input before starting the timer. Use the same warm-up and timed run counts for every package. Interleave package runs to reduce ordering effects.
2. **Measure.** Start when the harness hands over the input. Stop once parsing is complete and the consumer has received the final output. Measure main-thread blocking over the same interval.
3. **Validate** after the timer stops ([ADR 0003](decisions/0003-validate-inside-timed-runs.md)): row count and order, field count, and exact string values must match the expected output.
4. **Summarize** each timing metric as the run's median. Results publish the running mean of run medians ([ADR 0005](decisions/0005-report-running-mean-of-run-medians.md)).

## Failure records

- Record unsupported configurations explicitly.
- Retain every failed attempt, including when a retry succeeds.
- Distinguish incorrect output, parser errors, timeouts, browser crashes, and harness failures.
- For incorrect output, record the first differing row and field.
- Retain available console output, stack traces, and crash details with the run. Redact secrets before publishing logs.
