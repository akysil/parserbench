# Chromium

A runtime: runs any [bundled](../../bundle.ts) task and knows nothing of what it runs.

```mermaid
flowchart TD
    bundled["Bundle<br/>script, args"] --> run
    launch["Launch<br/>gc exposed"] -- browser --> run
    subgraph run["Run: fresh page, 5 s timeout"]
        serve["Serve the page, import entry<br/>cross-origin isolated"] --> call["gc, then<br/>entry.run({ packageName, ...args })"]
    end
    run -- "outcome, timeout, or crash" --> out[(Outcome)]
```

`runnerName` names the browser and its version. Any other failure rejects.

Why: [ADR 0007](../../../docs/decisions/0007-harness.md) (isolation, timing, timeouts).
