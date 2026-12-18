# ADR 0014: Place Main Menu Header Above Hero in Normal Flow

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The main header/menu bar used `position: fixed`, causing it to sit in front of the hero section (overlaid vertically). The user requested the main menu be above the hero, not in front of it.

## Decision Drivers
- **Visual Hierarchy**: Header should occupy its own space above the hero rather than covering it.
- **No Layout Overlap**: Hero content/image should not start underneath the header.

## Decision Outcome
Changed `.site-header` from `position: fixed` to `position: relative` so it sits in normal document flow above `<main>`, and removed the `padding-top: 76px` compensation from `.page-main`. The hero retains `min-height: calc(100vh - 76px)` so it fits the viewport below the 76px header. Drawer and pinned tab overlays remain fixed as intended.

## Implementation Changes
- `src/styles/header.css`: `.site-header` is now `position: relative` (removed fixed offsets).
- `src/styles/page.css`: Removed `padding-top: 76px` from `.page-main`.

## Consequences
### Positive
- Header is positioned cleanly above the hero with no vertical overlap.
- Page structure matches normal top-to-bottom flow.

### Negative / Trade-offs
- Header scrolls away with the page instead of staying fixed at the top.
