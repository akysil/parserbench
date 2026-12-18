# Trial

```mermaid
flowchart TD
    runner["Runner<br/>runnerName, run({ packageName })"] --> trial
    keys["codeSha, fixtureSha, taskName"] --> trial
    subgraph trial["Trial: 5 rounds"]
        subgraph round["Round: each package once, order rotated"]
            run["TrialOutcome<br/>value, or error"]
        end
    end
    trial -- "median or first error, per package" --> out[("TrialReport<br/>identity: taskName, runnerName<br/>basis: codeSha, fixtureSha<br/>entries by package")]
```

A package's first error ends its runs. A [runtime](../runtimes/) runs a [metric](../metrics/).

Why: [ADR 0007](../../docs/decisions/0007-harness.md) (rounds), [0009](../../docs/decisions/0009-verify-separately-from-timing.md) (errors).
