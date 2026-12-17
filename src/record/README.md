# Record

Reads `results.json` through the static `schema.Results`, accumulates the new trial reports onto its trial results, and writes them with the new verify reports. A missing or malformed file reads as no results.

```mermaid
flowchart TD
    file[(results.json)] -- "schema.Results.parse" --> previous["Previous trial results"]
    previous --> accumulate["Accumulate"]
    reports["Trial and verify reports"] --> accumulate
    accumulate -- "trialResults, verifyReports" --> file
```

Why: [ADR 0004](../../docs/decisions/0004-key-results-with-zod-literals.md) (static schema, Zod literals), [0009](../../docs/decisions/0009-verify-separately-from-timing.md) (verify reports replaced).
