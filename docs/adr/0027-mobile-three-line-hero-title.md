# ADR 0027: Three-Line Hero Title on Mobile

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
On mobile screens the two-line hero title "META / MORPHOSIS" overflowed the viewport horizontally. The user requested the title fit on screen in three lines.

## Decision Outcome
Split the second title line into two inline parts in markup (`MORPH` / `OSIS` derived at the midpoint of the CMS-configured `titleLine2`) and make the parts stack as separate blocks at `max-width: 768px`. Desktop keeps the original two-line presentation.

## Implementation Changes
- `src/pages/index.astro`: Computed midpoint split of `titleLine2` and rendered both parts inside `.word-2`.
- `src/styles/page.css`: `.hero-word-part` inline by default, `display: block` on mobile.

## Consequences
### Positive
- Mobile hero shows the title over three lines (`META`, `MORPH`, `OSIS`) and fits horizontally.
- Works with CMS-edited `titleLine2` text.

### Negative / Trade-offs
- Long custom second-line titles split at the midpoint rather than on a semantic word boundary.
