# ParserBench

Benchmarks npm CSV parsers in Chromium; publishes results to GitHub Pages. TypeScript, Node.js 22.

## Commands

```sh
npm ci
npm run check     # tsc, ESLint, Prettier; must pass
npm run lint:fix
npm run format
npm run build     # site → dist/site/
```

## Rules

- Every character must earn its place, in code and docs.
- [docs/](docs/README.md) is the source of truth. Update it in the same PR as the code.
- Follow the [ADRs](docs/decisions/README.md). To change one, supersede it with a new ADR.
- Connectors call parsers with defaults and return `string[][]` ([ADR 0002](docs/decisions/0002-connectors-use-library-defaults.md)).
- Diagrams: Mermaid in Markdown.
