# ADR 0012: Remove Emblem Star from Header Bar

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
After the brand title was removed from the header bar (ADR 0008), the remaining left-side element was the star-shaped emblem SVG. The user requested removing the star from the header.

## Decision Drivers
- **Clean Header**: Only the navigation trigger should remain visible in the top bar.
- **No Dead Markup/CSS**: Remove unused emblem styles rather than hiding them.

## Decision Outcome
Removed the `.brand-group` home link and star emblem markup from `Header.astro`, deleted the associated `.brand-group`, `.brand-emblem-wrap`, and `.brand-emblem-svg` CSS rules from `header.css`, and changed `.header-inner` to `justify-content: flex-end` so the hamburger trigger remains right-aligned.

## Implementation Changes
- `src/components/Header.astro`: Removed emblem link/SVG from top header. Drawer header brand title is unchanged.
- `src/styles/header.css`: Removed emblem styles and right-aligned header tools.
- This supersedes the emblem retention noted in ADR 0008 for the top header bar.

## Consequences
### Positive
- Minimal header containing only the hamburger menu trigger.
- No unused emblem markup or styles.

### Negative / Trade-offs
- The header no longer contains a home link; navigation relies on the drawer menu's Home item.
