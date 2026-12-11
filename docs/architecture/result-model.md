# Result model

Target design; the harness isn't built yet.

## Shape

A tuple, one entry per package, plus `count` (runs aggregated). Entries are a union on `correct`:

| `correct` | Fields                                               |
| --------- | ---------------------------------------------------- |
| `true`    | `name`, `version`, `values` (`{ [metric]: number }`) |
| `false`   | `name`, `version`, `error` (`kind`, `row`, `field`)  |

## Key

Zod schema with each value as a `z.literal`. Hashes use `node:crypto`, not git blob ids.

| Literal        | Value                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `name`         | npm package name                                                                                    |
| `version`      | installed version                                                                                   |
| `connectorSha` | connector content hash                                                                              |
| `fixtureSha`   | SHA-256 of the generated CSV, 12 hex                                                                |
| `harnessSha`   | harness bundle hash, deterministic build apart from parser chunks; omitted until the harness exists |
