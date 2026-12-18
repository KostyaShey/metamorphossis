# ADR 0032: Mobile Zoom in Enlarged Media Lightbox

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
On mobile, the enlarged media lightbox showed images at 90vw without any way to zoom into details. The user requested adding a zoom function to enlarged media on mobile.

## Decision Outcome
Added touch gesture support to the lightbox image in `GalleryLightbox.astro`:
- **Pinch-to-zoom** with two fingers, clamped between 1× and 3×.
- **Panning** with one finger while zoomed in.
- **Double-tap** to toggle 2× zoom / reset (desktop double-click also supported).
- Zoom and pan state reset when opening/closing the lightbox or returning to 1×.
- Added `touch-action: none`, `user-select: none`, and transform origin/will-change styles to `.gallery-lightbox-img`.

## Implementation Changes
- `src/components/GalleryLightbox.astro`: Touch pinch/pan/double-tap handlers and zoom state.
- `src/styles/page.css`: Lightbox image touch/zoom-friendly CSS.

## Consequences
### Positive
- Mobile visitors can pinch or double-tap to inspect media details up to 3× and pan around the zoomed image.
- Gestures reset cleanly between images and on close.

### Negative / Trade-offs
- `touch-action: none` on the lightbox image disables native browser pinch-zoom only while interacting with the enlarged image; page-level pinch zoom remains available elsewhere.
