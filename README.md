# ParserBench

Benchmarks npm CSV parsers in Chromium and publishes the results to GitHub Pages.

## Development

Node.js version: [.nvmrc](.nvmrc).

```sh
npm ci
npm run check     # tsc, ESLint, Prettier; must pass
npm run lint:fix
npm run format
npm run build     # site → dist/site/
```

The build inlines the stylesheet, so `dist/site/index.html` opens standalone. Pushes to `main` deploy it to Pages.

ESLint config is adapted from angular-billboard ([license](eslint-config/LICENSE)).

## Docs

[docs/](docs/README.md). Agents: [AGENTS.md](AGENTS.md).
