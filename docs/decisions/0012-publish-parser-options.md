---
status: accepted
date: 2026-12-31
---

# Set required parser options and publish them

Supersedes [ADR 0002](0002-connectors-use-library-defaults.md).

## Context

ADR 0002 kept defaults even where one option fixes the output: Papa Parse failed correctness only for the `[""]` row it adds after the final line break. Options change speed and output, so readers need to see them.

## Options

- Defaults; wrong output is a recorded failure (ADR 0002)
- Required options, read from the code when the site is built
- Required options, recorded with each result

## Decision

Required options, recorded with each result.

- Connectors use defaults plus the options needed to return the expected rows as `string[][]`. No tuning for speed, no post-processing. Output that is still wrong is a recorded failure.
- A parser's `CONFIG.OPTIONS` is the only definition: the connector passes it and reports record it.
- Reports hold each option's value as source text, because an option can be a function (uDSV's `header`).
- The site shows a result's recorded options in a native `<dialog>` opened by `command="show-modal"`, so the page still has no JavaScript ([ADR 0008](0008-static-site.md)).

## Consequences

- Published options are the ones measured, even while the code is ahead of the results.
- Papa Parse's `skipEmptyLines` also drops empty lines inside a file. In a one-column CSV those are records; the fixture has none.
- Changing an option changes `codeSha` and resets every package's results ([ADR 0004](0004-key-results-by-task-runner-code-and-fixture.md)).
- `options` is optional in the schema, because earlier results lack it.
- Opening the dialog needs Chrome 135, Firefox 144 or Safari 26.2.
