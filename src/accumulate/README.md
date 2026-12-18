# Accumulate

```mermaid
flowchart TD
    report["TrialReport<br/>an entry per package: value, or error"] -- "taskName runnerName" --> lookup{"Previous result<br/>of that key?"}:::branch
    previous[(Previous results)] --> lookup
    lookup -- yes --> decide{"changedKey: codeSha, fixtureSha,<br/>packageNames all equal?"}:::branch
    lookup -- no --> reset(["Start over"])
    decide -- yes --> join(["join<br/>running mean of trial medians, an error sticks"])
    decide -- "no: log the changed key" --> reset
    join -- "count: n + 1" --> result[(TrialResult)]
    reset -- "count: 1" --> result

    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Why: [ADR 0004](../../docs/decisions/0004-key-results-by-task-and-runner.md) (keys, compared inputs, starting over), [0005](../../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians, sticky errors).
