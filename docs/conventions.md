# Conventions

A unit is one source file, e.g. `fixture.ts`, plus the files that exist only for it: its tests, its `CONSTANTS.ts`, its helpers.

## Files

- A file other than `index.ts` has one export, named after the file. Types used only inside it stay in it.
- Each exported type gets its own file in the unit's `models/` folder, which has an `index.ts`.

## Helpers

- A procedure several of a unit's files reuse goes in its `helpers/` folder, which has an `index.ts`. Other procedures stay at the unit root.
- Each helper is a unit; these rules apply to it.

## Constants

Named values a unit introduces go in its `CONSTANTS.ts`, exported as one `CONSTANTS` object with CONSTANT_CASE keys.

## Folders

- A unit of 3+ files, not counting `index.ts`, moves into a folder named after its source file, e.g. `fixture/`.
- Every unit folder has an index.ts that exports only what it makes public.
- Folders nest; these rules apply at every level.

## Destructuring

Always prefer destructuring over `object.property` reads.

## Hoisting

Declare a value in the highest scope that has it, e.g. module level, not inside a function that reruns.

## Libraries

Prefer a library function to writing our own.
