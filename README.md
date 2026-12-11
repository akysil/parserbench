# ParserBench

ParserBench compares npm packages that parse CSV.

## Development

Use Node.js 22.22.2 or later in the 22.x line.

```sh
npm ci
npm run check
```

`npm run check` runs TypeScript, ESLint, and Prettier. Use `npm run lint:fix` to apply ESLint fixes and `npm run format` to format the workspace.

The code style follows angular-billboard. The [ESLint configuration license](eslint-config/LICENSE) covers the adapted configuration.

## Website

Run `npm run build` to generate the static site in `dist/site/`. The built `index.html` embeds its stylesheet so it can be opened as a standalone file. The Pages workflow on `main` uploads and deploys the same build.

See [Design direction](docs/design.md) for the site's visual decisions.

## Documentation

See [docs/README.md](docs/README.md) for the methodology, architecture, and decision records. AI agents start from [AGENTS.md](AGENTS.md).
