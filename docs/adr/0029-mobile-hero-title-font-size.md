# ADR 0029: Mobile-Only Hero Title Font Size Clamp

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user clarified that `clamp(6rem, 13vw, 10.5rem)` for the hero title should apply on mobile only.

## Decision Outcome
Supersedes ADR 0028: restored the desktop/base `.hero-word` font-size to `clamp(4.2rem, 13vw, 10.5rem)` and added a mobile-only override at `max-width: 768px` using `clamp(6rem, 13vw, 10.5rem)`.

## Implementation Changes
- `src/styles/page.css`

## Consequences
- Mobile (<="768px") uses the larger 6rem minimum; desktop keeps the original base size.
