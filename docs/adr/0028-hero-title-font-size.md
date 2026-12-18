# ADR 0028: Update Hero Title Font Size Clamp

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested changing the hero title font size from `clamp(4.2rem, 13vw, 10.5rem)` to `clamp(6rem, 13vw, 10.5rem)`.

## Decision Outcome
Updated `.hero-word` font-size in `src/styles/page.css` to `clamp(6rem, 13vw, 10.5rem)`.

## Consequences
- Minimum hero title size increases to 6rem on small screens while preserving the 13vw fluid scaling and 10.5rem maximum.
