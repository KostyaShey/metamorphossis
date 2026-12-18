# ADR 0026: Stack Hero CTAs Vertically on Mobile

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
On mobile viewports the two hero CTA buttons ("Upcoming Events" and "Book Me") were displayed side by side. The user requested they stack under each other on mobile.

## Decision Outcome
Added a mobile breakpoint rule (`max-width: 768px`) for `.hero-cta-group` to set `flex-direction: column`, `align-items: stretch`, full width up to 320px, keeping the existing gap.

## Implementation Changes
- `src/styles/page.css`

## Consequences
### Positive
- Hero CTAs stack cleanly on mobile and are easier to tap.

### Negative / Trade-offs
- None significant; desktop layout remains side by side.
