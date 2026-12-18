# ADR 0017: Optimize Public Images for Web Delivery

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Images in `public/assets/images/` were exported at full camera resolution (5472×3648, ~2–4.5 MB each) and served directly to browsers, causing very large downloads.

## Decision Drivers
- **Performance**: Drastically reduce image payload and decode cost.
- **Compatibility**: Keep existing `.jpg` filenames so CMS content, JSON settings, and markdown references remain valid.
- **Quality**: Retain sufficient resolution for full-width hero/gallery/lightbox display.

## Decision Outcome
Optimized all JPEGs in `public/assets/images/` in place using the project's existing `sharp` dependency:
- Landscape images resized to max width 1920px (from 5472×3648 to 1920×1280).
- Portrait image (`artist.jpg`) resized to max width 1200px (1200×1600).
- Encoded as progressive JPEG with mozjpeg quality 80.
- Added `loading="lazy"` and `decoding="async"` where appropriate in page markup (gallery, merch, about poster, lightbox).

Raw originals remain available in `material/`.

## Implementation Changes
- Replaced `public/assets/images/*.jpg` with optimized versions (e.g. hero 2575 KB → 228 KB, 8 images ~24 MB → ~1.7 MB total).
- `src/pages/index.astro`, `src/components/GalleryLightbox.astro`: Added lazy loading/async decoding attributes.

## Consequences
### Positive
- ~93% reduction in image transfer size.
- All existing image paths continue working without content/CMS changes.
- Full-screen lightbox/hero remain sharp at 1920px wide.

### Negative / Trade-offs
- Images are capped at 1920px wide (1200px for portrait), which is less than original print-resolution files; originals remain in `material/` if higher resolution is ever needed.
