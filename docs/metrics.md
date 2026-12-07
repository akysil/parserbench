# Metrics

## v0

- **Correctness** — whether the parsed rows and field values match the expected output.
- **Completion time (ms)** — median time to finish parsing.
- **Main-thread blocking time (ms)** — sum of the time beyond 50 ms for each main-thread task during parsing.
- **Time to first row (ms)** — median time until the first data row is available in streaming mode.

## Later

- **Peak memory increase** — additional memory used at the peak of parsing.
- **Browser bundle size** — compressed bytes added by the parser and its required dependencies.
- **Cancellation latency** — time from requesting cancellation until parsing stops.
