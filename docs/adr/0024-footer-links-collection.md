# ADR 0024: Footer Links Content Collection

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Footer navigation links were generated conditionally in code from active section ids. The user requested making footer links their own admin collection, seeding it with currently active page areas, making each link scroll to its corresponding page area, and allowing new area links to be added in admin by key.

## Decision Drivers
- **CMS Manageability**: Footer navigation labels, order, visibility, and target anchors editable in admin.
- **Dynamic Anchors**: Links point to page section IDs via `sectionKey` and smooth-scroll to them.
- **Safety**: Hide links whose target area is not currently rendered/enabled, preventing broken anchors.
- **Schema Parity**: Astro Content Collections and Decap CMS collection fields must match.

## Decision Outcome
1. Added `footerLinks` Astro collection (`src/content/footer-links/*.md`) with schema: `label`, `sectionKey`, `enabled`, `order`.
2. Added matching Decap CMS collection **Footer Links** (`footer_links`) with the same fields; new links can be added by entering the target section anchor key.
3. Seeded links for currently active page areas: Tour Dates (`events`), About (`about`), Media (`gallery`), From Our Audience (`critics`), Stay In Touch (`newsletter`).
4. `index.astro` fetches enabled footer links, filters to those whose `sectionKey` matches an active section id, sorts by `order`, and passes them to `Footer.astro`.
5. `Footer.astro` renders anchor links `href="#${sectionKey}"`; utility links (Bookings & Press mailto, Content Studio admin) remain static.
6. Added `scroll-margin-top: 76px` on `.section` so anchored scrolling accounts for the fixed header.

## Implementation Changes
- `src/content.config.ts`, `public/admin/config.yml`
- `src/content/footer-links/*.md` (5 starter files)
- `src/pages/index.astro`, `src/components/Footer.astro`
- `src/styles/page.css`

## Consequences
### Positive
- Footer navigation is fully editable/reorderable in Decap CMS.
- Clicking footer links smoothly scrolls to the corresponding page section with header offset.
- New area links can be added in admin using the section's anchor key.

### Negative / Trade-offs
- Footer links whose `sectionKey` does not match an enabled/rendered section are automatically hidden from the footer.
