# Architecture

```mermaid
flowchart LR
    configs["Configs<br/>one per package"] --> run
    fixture["Fixture<br/>generated CSV"] --> run
    run["Run<br/>timed in Chromium"]:::later --> result["Result<br/>joined or started over"]:::later
    result --> site["Site"]
    classDef later stroke-dasharray: 5 5
```

Dashed: not built yet.

- [Benchmark](benchmark.md): what a run measures and how.
- [Results](results.md): how a run joins the previous result.
- [Site](site.md): how results are shown.
