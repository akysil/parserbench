# Conventions

A unit is an entry file plus the files below; each is a unit itself. Tests sit beside what they test.

| Role      | What it is                            | Where          | Example        |
| --------- | ------------------------------------- | -------------- | -------------- |
| Entry     | the file the unit is named after      | root           | `udsv.ts`      |
| Part      | a function only the entry uses        | root           | `connector.ts` |
| Helper    | a function 2+ of the unit's files use | `helpers/`     |                |
| Model     | an exported type                      | `models/`      | `Fixture.ts`   |
| Constants | the unit's named values               | `CONSTANTS.ts` |                |
| Barrel    | the unit's public surface             | `index.ts`     |                |

## Files

A file other than `index.ts` has one export, named after the file. Types used only inside it stay in it.

## Constants

Named values a unit introduces go in its `CONSTANTS.ts`, exported as one `CONSTANTS` object with CONSTANT_CASE keys.

## Folders

- A unit of 3+ files, not counting `index.ts`, moves into a folder named after its entry, e.g. `fixture/`.
- Every unit, `helpers/` and `models/` folder has an `index.ts` that re-exports, with `export *`, only what it makes public.
- Folders nest; these rules apply at every level.

## Destructuring

Always prefer destructuring over `object.property` reads.

## Hoisting

Declare a value in the highest scope that has it, e.g. module level, not inside a function that reruns.

## Libraries

Prefer a library function to writing our own.
