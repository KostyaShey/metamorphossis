# ADR 0025: Remove Bookings & Press Link from Footer

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested removing the static "Bookings & Press" link from the footer navigation.

## Decision Outcome
Removed the `mailto:` Bookings & Press link from `Footer.astro` and cleaned up the now-unused `contactEmail` prop from `Footer.astro` and `index.astro`. Content Studio and the CMS-managed footer links remain.

## Implementation Changes
- `src/components/Footer.astro`
- `src/pages/index.astro`

## Consequences
### Positive
- Footer navigation contains only CMS-managed area links plus Content Studio.
- No unused footer prop.

### Negative / Trade-offs
- Direct bookings/press email link is no longer exposed in the footer; the email setting remains available in performance settings.
