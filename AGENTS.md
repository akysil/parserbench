# Contributing

Follow the [installed Axym standard](node_modules/axym/docs/) for conventions, testing and contributing. If unavailable, use [the locked release](https://github.com/akysil/axym/tree/v0.2.1/docs). If neither is accessible, report the version and access problem.

ParserBench uses a [caret range](package.json) in place of [Axym’s exact pin](node_modules/axym/docs/consumption.md#pin-one-version) to accept compatible patches. Remove this exception when Axym permits ranges. Keep the fallback tag aligned with `package-lock.json` on every upgrade.

## Local rules

- `npm run check` must pass. Format with `npm run lint -- --fix`.
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Derive report and result types from [the schema](src/schema.ts).
- Follow the [benchmark method](README.md#method). Leave generated `results.json` to the benchmark workflow.
- As a [tool entry point exception](node_modules/axym/docs/consumption.md#compose-local-settings), keep the filenames and default exports in `eslint.config.ts` and `vitest.config.ts` until their loaders support Axym’s naming and named exports.
