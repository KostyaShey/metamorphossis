# ADR 0019: Audience Reviews ("From Our Audience") Section

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested a new page section for audience reviews/critics styled after the Wix Performing Arts template's "From Our Audience" section, positioned before the Newsletter section.

## Decision Drivers
- **CMS Manageability**: Reviews must be editable/creatable in Decap CMS and ordered/toggleable.
- **Schema Parity**: Astro content collection and Decap collection fields must match.
- **Design Consistency**: Cards, star ratings, and typography should match the existing dark theatrical UI.
- **Section Ordering**: Incorporated into existing `sectionsOrder` global settings controls.

## Decision Outcome
1. Added a new `testimonials` content collection (`src/content/testimonials/*.md`) with schema fields: `quote`, `author`, `role` (optional), `rating` (1–5), `enabled`, `order`.
2. Mirrored the schema in Decap CMS as collection "Audience Reviews (From Our Audience)" with matching fields.
3. Added `critics` section id to `global.json` with label "From Our Audience" at order 5 (before newsletter at order 6), and to admin section options.
4. Rendered a responsive 3-column review card grid in `index.astro` with gold star ratings, italic quotes, accent author names, and role notes. Added 3 starter review entries.
5. Added a `critics` color picker group (card background/border, accent, text, muted text, star color) through `theme.json`, `config.yml`, `Layout.astro`, and CSS.

## Implementation Changes
- `src/content.config.ts`, `public/admin/config.yml`, `src/content/testimonials/*.md`
- `src/data/settings/global.json`, `src/pages/index.astro`, `src/styles/page.css`
- `src/data/settings/theme.json`, `src/layouts/Layout.astro`

## Consequences
### Positive
- Audience social proof appears before the newsletter in a polished card grid.
- Fully editable and reorder/hide capable in the CMS.
- Dedicated color controls satisfy the Component Color Rule.

### Negative / Trade-offs
- Starter review copy is placeholder content that should be replaced with real audience feedback.
