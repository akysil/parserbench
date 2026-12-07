# Benchmark methodology

## Workload

Run both batch and streaming benchmarks in Chromium against the same large UTF-8 CSV. The file includes quoted commas, escaped quotes, embedded newlines, Unicode, and empty fields. Publish the file's checksum, byte size, row and column counts, and expected output checksum.

Batch parsers return all rows. Streaming parsers deliver rows incrementally from fixed-size input chunks. The streaming consumer processes rows without retaining the full result. Compare packages within the same mode and thread configuration. Record unsupported modes explicitly.

## Correctness and timing

Run correctness checks separately from timing. Verify row count and order, field count, and exact string values against the expected output. Record mismatches, errors, timeouts, and crashes. Publish performance summaries only for configurations that pass correctness.

Prepare the input and load the package before starting the timer. Start timing when the harness hands over the input or first chunk. Stop when the consumer has received the final output and parsing has completed. Worker messaging during parsing counts toward elapsed time. In streaming mode, mark the arrival of the first complete data row. Measure main-thread blocking over the parse interval. See [Metrics](metrics.md) for definitions.

## Repeated runs and results

Use the same warm-up and sampling protocol for every package. Interleave package runs to reduce ordering effects. Report medians and retain individual samples and failed attempts.

Publish a versioned JSON result with the harness revision, run ID, exact package and Chromium versions, fixture checksum, hardware and OS, tested parser options, parsing mode, thread configuration, and sampling protocol.

Before publishing the first run, pin the fixture size, chunk size, timeout, and warm-up and sample counts in the harness configuration.
