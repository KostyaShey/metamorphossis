# ADR 0015: Main Menu Header Overlays Top of Hero

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
ADR 0014 moved the header into normal flow above the hero. The user clarified that the main menu should instead be on top of the hero (overlaying its top edge), so the hero background extends behind the header.

## Decision Drivers
- **Immersive Hero**: Full-viewport hero image with header layered over its top.
- **Clear Intent**: Header fixed at the top of the viewport over page content.

## Decision Outcome
Supersedes ADR 0014:
- Restored `.site-header` to `position: fixed; top: 0; left: 0; right: 0; z-index: 200`.
- Kept `.page-main` without top padding so the hero starts at the top of the page behind the header.
- Changed `.hero-section` to `min-height: 100vh` so it fills the full viewport with the header overlaid.

## Implementation Changes
- `src/styles/header.css`: Header is fixed at the top again.
- `src/styles/page.css`: Hero is full viewport height starting at y=0.

## Consequences
### Positive
- Header/menu sits over the top of the hero as requested.
- Hero fills the whole viewport.

### Negative / Trade-offs
- Header remains visible while scrolling over subsequent sections.
