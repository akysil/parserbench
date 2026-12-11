# Conventions

## Constants

Named values a unit introduces go in `CONSTANTS.ts` beside its main file, exported as one `CONSTANTS` object.

## Folders

- A unit that spans 2+ files moves into a folder named after its main file.
- The folder's `index.ts` exports only what the unit makes public.
- Folders nest; these rules apply at every level.
