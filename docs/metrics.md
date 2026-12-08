# Metrics

## v0

- **Correctness** — parsed rows and field values must match the expected output before timings can be published.
- **Completion time (ms)** — median time to finish parsing.
- **Main-thread blocking time (ms)** — median across timed parses. For each parse, sum the time beyond 50 ms for each main-thread task during parsing.

## Later

- **Time to first row (ms)** — median time until the first data row is available in streaming mode.
- **Peak memory increase** — additional memory used at the peak of parsing.
- **Browser bundle size** — compressed bytes added by the parser and its required dependencies.
- **Cancellation latency** — time from requesting cancellation until parsing stops.
