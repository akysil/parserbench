# Results

`readResults` validates `results.json` with `schema.Results`. Read or validation errors fail the [site build](../../scripts/buildSite/). Only the benchmark starts over on error, accumulating the new trial reports from scratch and replacing the verify reports.

For each package, Welford’s algorithm updates `mean` and the sum of squared deviations (`m2`) with each trial’s median (`value`). Sample variance is `m2 / (count - 1)` for `count ≥ 2` and undefined otherwise.

```mermaid
flowchart TD
    file[(results.json)] --> readResults
    readResults -- "trialResults or [] on error" --> previous["Previous trial results"]
    report["TrialReport<br/>key, an entry per package"] --> lookup{"Previous result<br/>of the same key?"}:::branch
    previous --> lookup
    lookup -- yes --> join(["join entries by position<br/>update mean and m2, an error sticks<br/>count: n + 1"])
    lookup -- no --> reset(["Start over<br/>count: 1, m2: 0"])
    join --> out["trialResults, verifyReports"]
    reset --> out
    out --> file

    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Why: [ADR 0004](../../docs/decisions/0004-key-results-by-task-runner-code-and-fixture.md) (key, validation), [0005](../../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians, sticky errors), [0009](../../docs/decisions/0009-verify-separately-from-timing.md) (verify reports replaced).
