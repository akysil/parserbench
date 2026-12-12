# Batch parse time

A metric: each package parses the whole fixture CSV at once.

```mermaid
flowchart TD
    fixture["Fixture"] -- csv --> run
    configs["Configs"] -- "connector by packageName" --> run
    subgraph run["run, in the page"]
        time["Time connector({ csv })"]
    end
    run -- "value (ms), or throws" --> out[(TrialOutcome)]
```

Why: [ADR 0009](../../../docs/decisions/0009-verify-separately-from-timing.md) (errors).
