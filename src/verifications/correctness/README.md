# Correctness

A verification: each package's rows must match the fixture's.

```mermaid
flowchart TD
    fixture["Fixture"] -- "csv, expected rows" --> run
    configs["Configs"] -- "connector by packageName" --> run
    subgraph run["run, in the page"]
        parse["connector({ csv })"] --> compare["Compare rows"]
    end
    run -- "passed, mismatch row, or throws" --> out[(VerifyOutcome)]
```

Why: [ADR 0009](../../../docs/decisions/0009-verify-separately-from-timing.md).
