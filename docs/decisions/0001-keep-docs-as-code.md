---
status: accepted
date: 2026-12-10
decision-makers: Alex
---

# Keep documentation as Markdown in the repository

## Context and Problem Statement

ParserBench needs architecture documentation that grows with the code and that people and AI agents can both read and change. The first piece is the result-flow design, drawn in Excalidraw. Where should the documentation live, and in what formats?

## Considered Options

- Markdown in `docs/`, reviewed in the same pull requests as the code
- A separate wiki or hosted docs tool
- A docs site generator from day one

## Decision Outcome

Chosen option: Markdown in `docs/`, because GitHub renders it, it changes in the same pull request as the code it describes, and agents can read and edit it like any other file.

- **Diagrams** are Mermaid in Markdown. GitHub renders Mermaid, it diffs as text, and agents can edit it. Excalidraw is for throwaway sketches only.
- **Decisions** are ADRs in `docs/decisions/`, in MADR 4 format.
- **Agent instructions** live in `AGENTS.md` at the root. It is short and links into `docs/` rather than repeating it. There is no `CLAUDE.md`, because Claude Code reads `AGENTS.md` when a folder has none. Add a one-line `CLAUDE.md` containing `@AGENTS.md` if a tool ever skips it.
- **Sync** is enforced in review: the pull request template asks whether docs or an ADR need updating.

### Consequences

- Good, because docs, diagrams and decisions are versioned with the code and reviewed together.
- Good, because there is nothing extra to build or host.
- Bad, because Mermaid's layout is less controllable than a hand-drawn diagram.
- Bad, because nothing checks that the docs match the code; that relies on review.

## More Information

When the project has outside readers, publish `docs/` with a static docs site such as Astro Starlight on the existing GitHub Pages deploy, with an `llms.txt` for agents. The Markdown stays the source.
