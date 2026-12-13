# Conventions

A unit consists of an entry file and the files dedicated to it. Units may contain other units. Tests sit beside what they test.

| Role      | What it is                                                     | Where          | Example       |
| --------- | -------------------------------------------------------------- | -------------- | ------------- |
| Entry     | the file the unit is named after                               | root           | `udsv.ts`     |
| Helper    | a stateless function supporting a workflow step                | `helpers/`     |               |
| Model     | an exported type                                               | `models/`      | `Fixture.ts`  |
| Config    | parameters intended to be tuned                                | `CONFIG.ts`    | `CASE_PERIOD` |
| Labels    | human-readable text                                            | `LABELS.ts`    |               |
| Constants | fixed values dictated by the implementation or a specification | `CONSTANTS.ts` | `CSV_PATH`    |
| Data      | static domain data                                             | `DATA.ts`      | `PRODUCTS`    |
| Barrel    | the unit's public surface                                      | `index.ts`     |               |

## Files

A non-barrel file may export at most one symbol, named after the file. Types used only inside it stay in it.

Create only the config, labels, constants, and data files the unit needs. Each exports one object with CONSTANT_CASE keys.

## Folders

- Keep functions that implement steps of the unit's workflow at the root, even when extracted from the entry.
- At 3+ files, move the unit into a folder named after its entry, e.g. `fixture/`. Count tests and exclude barrels. Count each subfolder once.
- Every unit, `helpers/` and `models/` folder has an `index.ts` that re-exports, with `export *`, only what it makes public.
- Import files within a unit directly. Use another unit's barrel when it has one.

## Destructuring

Prefer destructuring over `object.property` reads.

## Hoisting

Hoist immutable values to the highest scope where they remain valid.

## Libraries

Prefer existing library functions over custom implementations.
