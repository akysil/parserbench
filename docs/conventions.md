# Conventions

A unit is one source file, e.g. `buildFixture.ts`, plus the files that exist only for it: its tests, its `CONSTANTS.ts`, its private helpers.

## Constants

Named values a unit introduces go in its `CONSTANTS.ts`, exported as one `CONSTANTS` object with CONSTANT_CASE keys.

## Folders

- A unit of 3+ files, not counting `index.ts`, moves into a folder named after its source file, e.g. `buildFixture/`.
- The folder's `index.ts` exports only what the unit makes public.
- Folders nest; these rules apply at every level.

## Destructuring

Always prefer destructuring over `object.property` reads.

## Hoisting

Declare a value in the highest scope that has it, e.g. module level, not inside a function that reruns.

## Libraries

Prefer a library function to writing our own.
