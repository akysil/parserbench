# Conventions

- **Constants:** named values a scope introduces go in its `CONSTANTS.ts`, exported as one `CONSTANTS` object.
- **Scope folder:** once a unit spans 2+ files (e.g. the file, its test, `CONSTANTS.ts`), move it into a folder named after the main file.
- **Barrel:** each scope folder has an `index.ts` that exports only what the scope makes public.
- **Nesting:** scope folders nest; the same rules apply at every level.
