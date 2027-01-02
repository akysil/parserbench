# Build

`npm run build` produces a [standalone page](../../site/) without client-side JavaScript ([ADR 0008](../../docs/decisions/0008-static-site.md)).

```mermaid
flowchart LR
    build -- "results, fixture hash, data rows, bytes" --> renderResults
    renderResults -- HTML --> build
```

Invalid [results](../../src/updateResults/) or missing batch timings fail the build before it replaces the previous page.
