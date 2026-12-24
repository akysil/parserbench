# Contributing

Follow the [installed Axym standard](node_modules/axym/docs/) for conventions, testing and contributing. If unavailable, read `packages["node_modules/axym"].version` from `package-lock.json` as VERSION and use `https://github.com/akysil/axym/tree/v<VERSION>/docs`. If the version or its docs are unavailable, report the problem. Never substitute a moving branch.

## Local rules

- `npm run check` must pass. Format with `npm run lint -- --fix`.
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Derive report and result types from [the schema](src/schema.ts).
- Follow the [benchmark method](README.md#method). Leave generated `results.json` to the benchmark workflow.
