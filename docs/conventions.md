# Conventions

## Fundamentals

These come first, in code and docs.

- DRY: state each fact once and link to it. Code that only looks alike isn't a fact.
- Single source of truth: define each shape, type and value once and derive the rest from it, e.g. types from [src/schema.ts](../src/schema.ts).

## Units

A unit is an entry file and its supporting files. Units may nest. Tests sit beside what they test.

| Role      | What it is                                                     | Where          | Example        |
| --------- | -------------------------------------------------------------- | -------------- | -------------- |
| Entry     | the file the unit is named after                               | root           | `udsv.ts`      |
| Step      | a distinct stage of the unit's workflow                        | root           | `run.ts`       |
| Helper    | a stateless operation supporting a step                        | `helpers/`     | `checkRows.ts` |
| Model     | an exported type                                               | `models/`      | `Fixture.ts`   |
| Config    | parameters intended to be tuned                                | `CONFIG.ts`    | `CASE_PERIOD`  |
| Labels    | human-readable text                                            | `LABELS.ts`    |                |
| Constants | fixed values dictated by the implementation or a specification | `CONSTANTS.ts` | `CSV_PATH`     |
| Data      | static domain data                                             | `DATA.ts`      | `PRODUCTS`     |
| Barrel    | the unit's public surface                                      | `index.ts`     |                |
| Readme    | what the unit is                                               | `README.md`    |                |

## Files

A non-barrel file may export at most one symbol, named after the file. Types used only inside it stay in it.

Name functions with a `function` declaration; arrows stay inline.

Create only the config, labels, constants, and data files the unit needs. Each exports one object with CONSTANT_CASE keys.

## Readmes

A readme links to its parts' readmes, so readmes nest like units. It draws a diagram, of only its own parts, when those parts pass data to each other.

## Folders

- At 3+ files, move the unit into a folder named after its entry, e.g. `fixture/`. Count tests and exclude barrels. Count each subfolder once.
- Every unit, `helpers/` and `models/` folder has an `index.ts` that re-exports, with `export *`, only what it makes public.
- Import through a folder's barrel when importing from outside that folder.

## Comments

Comment only what the code can't say: a why, not a what. Names and types document the rest.

## Parameters

A function with parameters takes one destructured object, unless a library or a fixed contract dictates its signature.

## Destructuring

Prefer destructuring over `object.property` reads.

## Hoisting

Hoist immutable values to the highest scope where they remain valid.

## Libraries

Prefer existing library functions to writing our own.
