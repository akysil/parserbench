# Contributing

Follow the [installed Axym standard](node_modules/axym/docs/) for conventions, testing and contributing.

## Local rules

- `npm run check` must pass. Format with `npm run lint -- --fix`.
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Derive report and result types from [the schema](src/schema.ts).
- Follow the [benchmark method](README.md#method). Leave generated `results.json` to the benchmark workflow.
