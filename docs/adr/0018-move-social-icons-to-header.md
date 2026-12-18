# ADR 0018: Move Social Media Icons from Drawer Menu to Main Header

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Social media icons (Instagram, YouTube, Facebook) were located in the footer of the slide-out drawer menu. The user requested moving them into the main header bar to the left of the hamburger icon.

## Decision Drivers
- **Visibility**: Social links should be immediately accessible without opening the menu.
- **Header Consistency**: Icons match the header's icon color/hover theme tokens.
- **Clean Drawer**: Remove unused drawer footer markup/styles.

## Decision Outcome
Moved the social links markup into `.header-right-tools` inside a `.header-socials` wrapper before the hamburger button. Added `.header-soc-btn` styles using existing `headerIconColor` / `headerIconHoverColor` theme tokens. Removed the drawer footer/social markup and related CSS, and added mobile spacing adjustments.

## Implementation Changes
- `src/components/Header.astro`: Added header social links left of hamburger; removed drawer footer socials.
- `src/styles/header.css`: Added `.header-socials` / `.header-soc-btn` styles and responsive spacing; removed `.drawer-footer`, `.drawer-socials`, `.drawer-soc-btn` rules.

## Consequences
### Positive
- Social links are visible on all pages without opening the menu.
- Colors are controlled by existing Header color picker options.
- Drawer menu is cleaner with full-height navigation.

### Negative / Trade-offs
- Header on very narrow mobile screens carries more icons; spacing adjusted in the 600px breakpoint.
