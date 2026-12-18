# ADR 0016: Media Gallery Lightbox Overlay

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Clicking an image in the Media Gallery did nothing. The user requested that clicking an image opens it in an overlay at 90% of screen width, with a bold close button matching the rest of the UI.

## Decision Drivers
- **Usability**: Visitors can view performance photos at large size without leaving the page.
- **Accessibility**: Keyboard open/close, focus restoration, Escape key, and backdrop click close.
- **Design Consistency**: Bold Poppins typography and circular close button matching the drawer menu UI.
- **Component Color Rule**: New lightbox component must have editable colors in the CMS.

## Decision Outcome
1. Added `src/components/GalleryLightbox.astro` overlay markup and inline interaction script.
2. Gallery items in `index.astro` are keyboard-focusable buttons with `data-gallery-*` attributes for image, title, and caption.
3. Overlay displays the image at `width: 90vw` with `object-fit: contain` and `max-height: 82vh`, dark blurred backdrop, caption, and a bold circular close button (hover accent + rotation).
4. Added a new `lightbox` color group (backdrop, image border, close button states, caption) to `theme.json`, Decap `config.yml`, `Layout.astro`, and CSS custom properties.

## Implementation Changes
- `src/components/GalleryLightbox.astro`: New overlay component and open/close script.
- `src/pages/index.astro`: Added data attributes, keyboard accessibility, and mounted `GalleryLightbox`.
- `src/styles/page.css`: Lightbox overlay, 90vw image, caption, close button, and responsive styles.
- `src/data/settings/theme.json`, `public/admin/config.yml`, `src/layouts/Layout.astro`: Added `lightbox` color options.

## Consequences
### Positive
- Images open in a large 90%-width overlay with clear bold close control.
- Lightbox colors are customizable in the admin color picker.
- Keyboard and screen-reader friendly interactions.

### Negative / Trade-offs
- Adds a small inline client script for lightbox interactions (existing header drawer already uses the same pattern).
