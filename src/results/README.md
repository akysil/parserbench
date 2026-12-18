# Results

Owns `results.json`: reads and validates it with `schema.Results`, accumulates the new trial reports onto its trial results, and writes them with the new verify reports. A missing or malformed file reads as no results.

```mermaid
flowchart TD
    file[(results.json)] -- "schema.Results.parse" --> previous["Previous trial results<br/>keyed by identity"]
    report["TrialReport<br/>identity, basis, entries by package"] --> lookup{"Previous result<br/>of its identity?"}:::branch
    previous --> lookup
    lookup -- yes --> decide{"Same basis<br/>and packages?"}:::branch
    lookup -- no --> reset(["Start over<br/>count: 1"])
    decide -- yes --> join(["join<br/>running mean of trial medians, an error sticks<br/>count: n + 1"])
    decide -- "no: log what changed" --> reset
    join --> out["trialResults, verifyReports"]
    reset --> out
    out --> file

    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Why: [ADR 0004](../../docs/decisions/0004-key-results-by-task-and-runner.md) (identity, basis, validation), [0005](../../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians, sticky errors), [0009](../../docs/decisions/0009-verify-separately-from-timing.md) (verify reports replaced).
