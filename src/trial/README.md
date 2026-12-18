# Trial

```mermaid
flowchart TD
    runner["Runner<br/>runnerName, run({ packageName })"] --> trial
    keys["codeSha, fixtureSha, taskName"] --> trial
    subgraph trial["Trial: shuffle once, then N rounds for N packages"]
        subgraph round["Round: run each package once, then rotate by one"]
            run["TrialOutcome<br/>value, or error"]
        end
    end
    trial -- "median or first error, per package" --> out[("TrialReport<br/>key: taskName, runnerName, codeSha, fixtureSha<br/>entries in configs order")]
```

A package's first error ends its runs. A [runtime](../runtimes/) runs a [metric](../metrics/).

Why: [ADR 0007](../../docs/decisions/0007-harness.md) (rounds), [0009](../../docs/decisions/0009-verify-separately-from-timing.md) (errors).
