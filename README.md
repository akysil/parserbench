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

The static site lives in `docs/`. Open `docs/index.html` locally to preview it. GitHub Pages publishes `main` from `/docs`.
