# Contributing

`npm run check` must pass.

PR titles are [Conventional Commits](https://www.conventionalcommits.org/) subjects, e.g. `docs: add code conventions`; squash merges keep them as commit subjects.

Branches are `type/issue-slug`, with a Conventional Commits type, e.g. `feat/5-harness`; without an issue, `type/slug`.

## Rules

- Documented rules take precedence over existing patterns.
- Every character must earn its place, in code and docs.
- DRY, in code and docs: state each fact once and link to it.
- Single source of truth: define each shape, type and value once and derive the rest from it, e.g. types from [src/schema.ts](src/schema.ts).
- Each unit's `README.md` describes what is; keep it true in the same PR as the code.
- Record the why of hard-to-reverse choices as ADRs in [docs/decisions/](docs/decisions/). Edit until implemented; supersede after.
- Tests follow [docs/testing.md](docs/testing.md).
- Code follows [docs/conventions.md](docs/conventions.md).
