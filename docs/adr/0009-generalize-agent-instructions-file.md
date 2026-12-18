# ADR 0009: Generalize Agent Instructions to AGENTS.md

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Project instructions were stored in `GEMINI.md`, a filename specific to Gemini tooling. The user requested that the instructions be changed into a general file usable by all AI agents.

## Decision Drivers
- **Tool Agnosticism**: A single source of truth for every AI coding agent.
- **Convention**: `AGENTS.md` is the widely adopted cross-tool standard.
- **Simplicity**: Avoid duplicated or diverging instruction files.

## Considered Options
1. **Rename `GEMINI.md` to `AGENTS.md`** and keep one unified file.
2. **Duplicate instructions** into multiple tool-specific files (`CLAUDE.md`, `.cursorrules`, etc.).
3. **Keep `GEMINI.md`** and add symlinks for other tools.

## Decision Outcome
Chosen Option: **Option 1** — Rename `GEMINI.md` to `AGENTS.md` and reword its introduction to be explicitly tool-agnostic.

### Rationale
A single `AGENTS.md` is recognized by most modern coding agents and prevents instruction drift between tool-specific copies.

## Implementation Changes
- Renamed `GEMINI.md` to `AGENTS.md`.
- Updated the heading and introductory paragraph of `AGENTS.md` to state it applies to all AI agents.
- Historical ADR 0001 still mentions the original `GEMINI.md` filename and is left unmodified as an immutable record; this ADR supersedes it regarding the instructions file location.

## Consequences
### Positive
- Any AI agent can discover project conventions from the standard `AGENTS.md` location.
- No duplicated instruction files to maintain.

### Negative / Trade-offs
- Tools that only look for `GEMINI.md` will no longer auto-load instructions unless configured to read `AGENTS.md`.
