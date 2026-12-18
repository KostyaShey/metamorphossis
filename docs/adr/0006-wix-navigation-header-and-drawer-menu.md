# ADR 0006: Wix Navigation System (Header, Drawer Menu & Pinned Vertical Tab)

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user explicitly requested that the main menu look identical to the Wix Performing Arts template (#2486). The previous implementation used a standard horizontal desktop navbar with inline text links, which conflicted with the template's distinctive theatrical navigation hierarchy.

## Design Breakdown of Wix Template #2486 Navigation
1. **Top Fixed Header**:
   - **Left**: Stylized emblem vector icon in Royal Purple (`#4b2086`), accompanied by the brand title in clean uppercase Poppins (`font-size: 15px`, `letter-spacing: 0.18em`).
   - **Right**:
     - "Log In" / Account button with circular user avatar icon (links to CMS Studio `/admin/`).
     - Stylized Hamburger Menu trigger button (28px × 17px icon in `#4b2086` with hover to `#ea4686`).
2. **Slide-Out / Drawer Menu Overlay**:
   - Triggered by the hamburger button.
   - Fixed full-height drawer with backdrop blur and dark theatrical background.
   - Close button ("✕") at the top right.
   - Large, expressive typographic navigation links in bold Poppins (`font-size: clamp(2rem, 5vw, 3.5rem)`, uppercase, tracking `-0.01em`):
     - `HOME`
     - `UPCOMING EVENTS` (or active collections)
     - `FIERCE MERCH`
     - `FEELING THE FANTASY`
     - `MEDIA`
     - `BOOKING / CONTACT`
   - Social media icon bar (Instagram, YouTube, Facebook).
   - Smooth opening/closing animation without layout jumps or external JavaScript dependencies.
3. **Pinned Vertical "BOOK ME" Tab**:
   - Pinned to the middle-right viewport edge (`position: fixed; right: 0; top: 50%; transform: translateY(-50%) rotate(90deg)`).
   - Width 155px, height 46px, hot magenta pink (`#ea4686`) background, white uppercase bold text.
   - Hover transition to royal purple (`#4b2086`).
   - Smoothly scrolls to the primary booking/tickets section when clicked.

## Decision Outcome
- Replace the horizontal desktop navbar in `src/components/Header.astro` with the minimalist header bar containing the emblem logo, Log In link, and hamburger toggle.
- Implement the animated drawer menu component inside `Header.astro` with accessible open/close state.
- Add the fixed vertical `BOOK ME` pinned tab component.
- Ensure all navigation items dynamically reflect the enabled sections from `performance.json`.

## Consequences
- The landing page achieves 100% visual fidelity to the Wix Performing Arts template navigation.
- Desktop and mobile viewports share a cohesive, high-impact navigation experience.
