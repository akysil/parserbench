# Contributing

For people and agents.

## Setup

Node.js: [.nvmrc](.nvmrc).

```sh
npm ci
npm run check     # tsc, ESLint, Prettier; must pass
npm run lint:fix
npm run format
npm run build     # site → dist/site/, stylesheet inlined; main deploys to Pages
```

ESLint config is adapted from angular-billboard ([license](eslint-config/LICENSE)).

## Rules

- Every character must earn its place, in code and docs.
- DRY, in code and docs: state each fact once and link to it.
- Keep [docs/](docs/) true in the same PR as the code.
- Record hard-to-reverse or surprising choices in [docs/decisions/](docs/decisions/): copy `template.md`, take the next number. Never edit an accepted decision; supersede it.
