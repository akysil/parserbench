# Results

How a run joins the previous result.

```mermaid
flowchart TD
    run["Run<br/>an entry per package"] --> schema["Zod schema<br/>the run's keys as literals"]
    schema --> decide{"Does the previous result<br/>parse with it?"}:::branch
    previous[(Previous result)] --> decide
    decide -- yes --> join(["Join<br/>running mean of run medians, errors stick"])
    decide -- no --> reset(["Start over"])
    join -- "count: n + 1" --> commit(("Commit<br/>queue: max"))
    reset -- "count: 1" --> commit
    commit -. next run .-> previous

    classDef branch fill:#ffe600,color:#111,stroke:#111
```

- **Entry:** `batchParseTime`, or an `error`.
- **Keys:** each package's name and version, `fixtureSha`, `codeSha` (harness and connectors), `envSha` (Chromium version). Any change starts over.

Why: [ADR 0003](../decisions/0003-validate-inside-timed-runs.md) (errors), [0004](../decisions/0004-key-results-with-zod-literals.md) (Zod keys, starting over), [0005](../decisions/0005-report-running-mean-of-run-medians.md) (mean of medians), [0006](../decisions/0006-serialize-result-commits.md) (commits).
