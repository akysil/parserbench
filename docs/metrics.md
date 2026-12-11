# Metrics

## v0

Each run reports the median of its samples; results publish the running mean of run medians ([ADR 0005](decisions/0005-report-running-mean-of-run-medians.md)).

- **Correctness** — pass or fail ([validation](methodology.md#benchmark-procedure)). Only passing packages get timings.
- **Completion time (ms)** — time to finish parsing.
- **Main-thread blocking time (ms)** — per parse, the sum over main-thread tasks of time beyond 50 ms.

## Later

- **Time to first row (ms)** — time until the first data row is available in streaming mode.
- **Peak memory increase** — additional memory used at the peak of parsing.
- **Browser bundle size** — compressed bytes added by the parser and its required dependencies.
- **Cancellation latency** — time from requesting cancellation until parsing stops.
