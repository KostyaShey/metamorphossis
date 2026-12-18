# ADR 0020: WCAG AA Accessibility Improvements (Contrast Rules Excluded)

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
An accessibility audit of the frontend requested WCAG AA compatibility improvements, explicitly excluding color contrast rules.

## Audit Findings & Fixes
1. **Semantics & landmarks**
   - Added a skip-to-content link (`#main-content`) and `tabindex="-1"` on `<main>`.
   - Promoted hero title from spans in a `div` to a single `<h1>` with an accessible label.
   - Added `aria-label` to header/drawer/footer navigation landmarks and wrapped social icon groups in labelled `<nav>` elements.
   - Converted the About video overlay into a native keyboard-focusable `<button>`.
   - Converted gallery items from `div role="button"` to native `<button type="button">` elements (keyboard activation handled natively).
   - Added `role="img"` with star-rating label for review ratings.
2. **Forms**
   - Added `id="newsletter"` to the newsletter section to fix the drawer anchor link.
   - Added a visually hidden `<label>` for the newsletter email input, plus `name`, `autocomplete="email"`, and `inputmode="email"`.
   - Replaced intrusive `alert()` submission with an `aria-live="polite"` inline status message.
3. **Keyboard & dialogs**
   - Added global `:focus-visible` outlines and `prefers-reduced-motion` handling.
   - Added focus management and Tab trapping to the drawer menu dialog and lightbox; Escape closes both and focus returns to the trigger.
   - Restored previous body scroll state after closing overlays.
4. **Touch targets**
   - Enlarged header social links and hamburger button to 44×44px; increased footer link hit area.
5. **Icons & external links**
   - Marked decorative SVGs `aria-hidden="true"` / `focusable="false"`.
   - External social links now announce "(opens in new tab)".
   - Fixed broken `#contact` footer link to use `mailto:` and conditioned internal footer links on enabled sections.
6. **Viewport**: Added `initial-scale=1` without disabling zoom.

## Implementation Changes
- `src/layouts/Layout.astro`, `src/pages/index.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/GalleryLightbox.astro`
- `src/styles/global.css`, `src/styles/header.css`, `src/styles/page.css`, `src/styles/footer.css`

## Consequences
### Positive
- Keyboard, screen-reader, and reduced-motion users get predictable, accessible navigation and dialogs.
- Interactive elements are native controls with adequate target sizes.
- Broken anchors and unlabeled form controls are resolved.

### Negative / Trade-offs
- Adding focus trapping and status messaging adds small inline scripts; contrast checks remain out of scope per user request.
