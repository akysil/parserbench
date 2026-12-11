# Decisions

Architecture decision records (ADRs) in the [MADR 4](https://adr.github.io/madr/) format. Each one records a decision that shapes the code or the published results, why it was made, and what it costs.

## When to write one

Write an ADR when a choice would be hard to reverse, would surprise a newcomer, or was argued over. Copy [the template](template.md), take the next number, and add it to the list below in the same pull request as the change.

Don't edit an accepted ADR to change the decision. Write a new one and set the old one's status to `superseded by ADR-NNNN`.

## Records

| ADR                                                | Decision                                                | Status   |
| -------------------------------------------------- | ------------------------------------------------------- | -------- |
| [0001](0001-keep-docs-as-code.md)                  | Keep documentation as Markdown in the repository        | accepted |
| [0002](0002-connectors-use-library-defaults.md)    | Connectors call each parser with its defaults           | accepted |
| [0003](0003-validate-inside-timed-runs.md)         | Validate output inside each run, after the timer stops  | accepted |
| [0004](0004-key-results-with-zod-literals.md)      | Key results with Zod literals and reset the whole tuple | accepted |
| [0005](0005-report-running-mean-of-run-medians.md) | Report the running mean of per-run medians              | accepted |
| [0006](0006-serialize-result-commits.md)           | Serialize result commits in CI                          | accepted |
