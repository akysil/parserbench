# Benchmark methodology

## Workload

Run batch and streaming benchmarks in Chromium against the same large UTF-8 CSV. The file includes quoted commas, escaped quotes, embedded newlines, Unicode, and empty fields. Publish its checksum, byte size, row and column counts, and the expected output checksum.

Batch parsers return all rows. Streaming parsers receive fixed-size chunks, and the consumer processes rows as they arrive without retaining the full result.

## Correctness and timing

Check correctness in a separate run. Verify row count and order, field count, and exact string values against the expected output. Compare timings only for configurations that pass correctness under the same parsing mode and thread configuration.

Load the package and prepare the input before timing. Start when the harness hands over the input or first chunk. Stop when parsing is complete and the consumer has received the final output. Include worker messaging during parsing. In streaming mode, record when the first complete data row reaches the consumer. Measure main-thread blocking over the parse interval. See [Metrics](metrics.md).

## Repeated runs and failures

Use the same warm-up and sampling protocol for every package. Interleave package runs to reduce ordering effects. Report medians and retain individual samples. Pin the fixture size, chunk size, timeout, and warm-up and sample counts before publishing the first run.

Record unsupported configurations explicitly. Keep a record of every failed attempt, even if a retry succeeds. Distinguish incorrect output, parser errors, timeouts, browser crashes, and harness failures. Record the first differing row and field for output mismatches. Retain available console output, stack traces, or crash details with the run, and remove secrets before publishing logs.

## Published results

Give each published run a stable URL and link to its versioned JSON. Include the run ID, harness revision, exact package and Chromium versions, fixture checksum, hardware and OS, parser options, parsing mode, thread configuration, sampling protocol, and attempt outcomes. Link to diagnostic logs when available.
