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

Run `npm run build` to copy the static site from `site/` to `dist/site/`. Open `dist/site/index.html` to preview the build. The Pages workflow on `main` uploads and deploys that artifact.

See [Design direction](docs/design.md) for the site's visual decisions.
