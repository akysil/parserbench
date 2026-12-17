# Accumulate

```mermaid
flowchart TD
    report["TrialReport<br/>an entry per package: value, or error"] -- "codeSha, fixtureSha, runnerName, taskName, packageName" --> decide{"isCompatible: does the report parse<br/>with a previous result's literals?"}:::branch
    previous[(Previous results)] --> decide
    decide -- yes --> join(["join<br/>running mean of trial medians, an error sticks"])
    decide -- no --> reset(["Start over"])
    join -- "count: n + 1" --> result[(TrialResult)]
    reset -- "count: 1" --> result

    classDef branch fill:#ffe600,color:#111,stroke:#111
```

Why: [ADR 0004](../../docs/decisions/0004-key-results-with-zod-literals.md) (Zod literals, starting over), [0005](../../docs/decisions/0005-report-running-mean-of-trial-medians.md) (mean of medians, sticky errors).
