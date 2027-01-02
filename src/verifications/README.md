# Verifications

Each verification returns its task: what it verifies (`taskName`, which keys its reports), its page entry, `run.ts` exporting `run`, and that entry's args. Its entry returns `{ passed: true }` or an `error`.

- [Correctness](defineCorrectness/): rows match the fixture's.
