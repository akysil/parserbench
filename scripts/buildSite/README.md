# Build site

`npm run build` produces a [standalone page](../../site/) without client-side JavaScript ([ADR 0008](../../docs/decisions/0008-static-site.md)).

```mermaid
flowchart LR
    readResults -- "validated results" --> renderResults
    fixture -- "hash, data rows, bytes" --> renderResults
    renderResults -- HTML --> buildSite
    site["index.html, styles.css"] --> buildSite
    buildSite --> page["dist/site/index.html"]
```

Invalid [results](../../src/results/) or missing batch timings fail the build before it replaces the previous page.
