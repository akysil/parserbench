---
status: accepted
date: 2026-12-10
---

# Docs are Markdown in the repo

## Context

Architecture docs must grow with the code and serve people and AI agents.

## Options

- Markdown in `docs/`
- Wiki or hosted tool
- Docs site from day one

## Decision

Markdown in `docs/`, changed in the same PR as the code. GitHub renders it; agents edit it like code.

- Diagrams: Mermaid. Excalidraw only for throwaway sketches.
- Decisions: ADRs in `docs/decisions/`.
- Agents: `AGENTS.md`. No `CLAUDE.md`; Claude Code falls back to `AGENTS.md`.

## Consequences

- Nothing to build or host; docs are reviewed with code.
- Mermaid layout is less controllable.
- Only review keeps docs true.
- With outside readers, add a site (e.g. Starlight with `llms.txt`) over the same files.
