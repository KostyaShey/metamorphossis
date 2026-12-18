# ADR 0030: Mobile Hero Title Font Weight

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested changing the mobile hero title "Metamorphossis" font weight to 700.

## Decision Outcome
Added `font-weight: 700` to `.hero-word` inside the `max-width: 768px` media query in `src/styles/page.css`; desktop keeps the original 900 weight.
