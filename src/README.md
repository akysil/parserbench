# Source

```mermaid
flowchart LR
    configs["Configs<br/>one per package"] --> run
    fixture["Fixture<br/>generated CSV"] --> run
    run["Run<br/>timed in Chromium"]:::later --> result["Result<br/>joined or started over"]:::later
    result --> commit["Commit<br/>CI, #9"]:::later
    classDef later stroke-dasharray: 5 5
```

Dashed: not built yet.

- [Configs](configs/): a connector, name, and version per package.
- [Fixture](fixture/): the CSV and its expected rows.
