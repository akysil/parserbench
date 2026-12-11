# Conventions

A unit is a source file plus the files that serve it, such as its tests and `CONSTANTS.ts`.

## Constants

Named values a unit introduces go in its `CONSTANTS.ts`, exported as one `CONSTANTS` object.

## Folders

- A unit of 2+ files moves into a folder named after its source file, e.g. `buildFixture/`.
- The folder's `index.ts` exports only what the unit makes public.
- Folders nest; these rules apply at every level.
