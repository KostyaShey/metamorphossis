# ADR 0008: Remove Brand Title Text from Header Bar

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The fixed top header bar (shared across desktop and mobile) displayed the brand title text next to the emblem logo. The user requested that the page title be removed from the main menu bar on both desktop and mobile.

## Decision Drivers
- **Cleaner Navigation**: Keep the header bar minimal and focused on navigation controls.
- **Responsive Consistency**: The same header markup is used across desktop and mobile viewports.
- **Accessibility**: Preserve the accessible home link via the existing `aria-label`.

## Considered Options
1. **Remove the brand title element from the header** while retaining the emblem link.
2. **Hide it with CSS only** using `display: none`.
3. **Remove the entire brand group** including emblem.

## Decision Outcome
Chosen Option: **Option 1** — Remove the `.brand-title-text` span from the header brand group in `Header.astro` and delete the now-unused `.brand-title-text` rule from `header.css`. The emblem remains as the home link with `aria-label="${brandName} Home"`.

### Rationale
Removing the markup (rather than only hiding it) avoids shipping dead content and dead CSS, while the emblem preserves brand identity and the home affordance on all viewports. The drawer menu header retains its brand title as part of the menu overlay, not the main menu bar.

## Implementation Changes
- `src/components/Header.astro`: Removed the `.brand-title-text` element from `.brand-group`.
- `src/styles/header.css`: Removed the `.brand-title-text` style block and updated the section comment.
- No CSS media queries were needed since the header shares one markup/CSS path on desktop and mobile.

## Consequences
### Positive
- Simpler, less cluttered header bar on desktop and mobile.
- No dead CSS or DOM nodes.

### Negative / Trade-offs
- The brand name is no longer visible in the persistent top bar (only available via the emblem's accessible label and inside the drawer menu).
