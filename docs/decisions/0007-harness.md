---
status: accepted
date: 2026-12-11
---

# Harness: Playwright drives Chromium; esbuild bundles

## Context

[#5](https://github.com/akysil/parserbench/issues/5) needs a way to load each parser into Chromium, time it, and validate it. GitHub-hosted runners are noisy (about 5% trial-to-trial).

## Options

- Playwright library from a Node script
- Vitest browser mode with `bench`
- Tachometer (archived 2026-09)
- Puppeteer

## Decision

Playwright library, no test runner.

- **Bundle:** esbuild, one ES module script per task (a metric or a verification), which imports every config. Any JS runtime can load it. `codeSha` hashes it, so any code change resets results.
- **Serving:** `page.route` serves the bundle with COOP/COEP, so `performance.now` has 5 µs resolution, not 100 µs. A task's arguments, such as the fixture, go in as `page.evaluate` arguments.
- **Isolation:** a fresh page per package per round. Rounds interleave packages in rotating order. `gc()` (`--js-flags=--expose-gc`) before each sample.
- **Timing:** `performance.now` around the connector call. No blocking metric: a sync parse is one task, so it would equal completion time.
- **Timeouts:** Node closes the page; a sync hang can't be interrupted in-page.

## Consequences

- One dependency drives the browser, routes, and timeouts; all TypeScript.
- Interleaving and shared trials cancel most runner noise between packages, not across days.
- We own sampling and statistics.
