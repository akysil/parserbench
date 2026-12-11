# ParserBench

Benchmarks npm CSV parsers in Chromium and publishes the results as a static site on GitHub Pages. TypeScript, Node.js 22.

## Commands

```sh
npm ci            # install
npm run check     # typecheck, ESLint and Prettier; must pass before a PR
npm run lint:fix  # apply ESLint fixes
npm run format    # apply Prettier
npm run build     # build the site into dist/site/
```

## Rules

- Every character must earn its place, in code and docs.
- Read [docs/README.md](docs/README.md) before changing behavior. The architecture and decisions there are the source of truth.
- Follow the accepted [decisions](docs/decisions/README.md). To change one, write a new ADR that supersedes it; don't silently diverge.
- Connectors call each parser with its defaults and return `string[][]`. Don't add options or post-processing to make a parser pass ([ADR 0002](docs/decisions/0002-connectors-use-library-defaults.md)).
- Update docs in the same pull request as the code they describe. Record new hard-to-reverse choices as ADRs.
- Draw diagrams in Mermaid inside Markdown, not as images.
