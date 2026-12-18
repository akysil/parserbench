# Verify

Runs one verification once per package in a runtime, like a trial without rounds; the result is a `VerifyReport`.

```mermaid
flowchart TD
    runner["Runner<br/>runnerName, run({ packageName })"] --> verify
    keys["codeSha, fixtureSha, taskName"] --> verify
    verify["Verify: each package once"] -- "passed or error, per package" --> out[("VerifyReport<br/>identity: taskName, runnerName<br/>basis: codeSha, fixtureSha<br/>entries by package")]
```

Why: [ADR 0009](../../docs/decisions/0009-verify-separately-from-timing.md).
