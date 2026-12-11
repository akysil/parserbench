---
status: accepted
date: 2026-12-11
---

# Render results into a static page

## Context

The site must show committed results. #8 deploys it on site changes.

## Options

- Extend `scripts/buildSite.ts`: render the results JSON into `site/index.html` at build
- A site generator such as Astro
- Fetch results client-side

## Decision

Extend `scripts/buildSite.ts`. No framework.

## Consequences

- No new dependency; the page works without JavaScript.
- Results change only on rebuild, which #8 and #9 already trigger.
- Revisit if the site grows past one page.
