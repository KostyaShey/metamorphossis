# ADR 0004: Collection Visibility Toggles and Dynamic Reordering

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
Content managers need flexibility over which collections appear on the landing page and the order in which they are displayed. For example, before merchandise is ready, the `merch` collection should be easily toggleable off, or the `gallery` might need to be moved above `events`. Additionally, individual entries within collections need explicit visibility toggles.

## Decision Drivers
- **Editorial Flexibility**: Non-technical authors can show/hide and reorder sections without touching code.
- **Header Synchronization**: Navigation menu items must automatically reflect section visibility (e.g. no broken `#merch` link when Merch is hidden).
- **Graceful Fallbacks**: If a section config is missing or partially configured, the page should fallback safely to standard defaults.
- **Granular Control**: Both section-level (entire collection) and item-level (individual show, product, or photo) visibility and ordering must be supported.

## Decision Outcome

### 1. Section-Level Controls (Settings Singleton)
In `src/data/settings/performance.json` and Decap CMS `Global Settings`, add `sectionsOrder`:
A list of section descriptors:
```json
"sectionsOrder": [
  { "id": "events", "label": "Shows", "enabled": true, "order": 1 },
  { "id": "merch", "label": "Merch", "enabled": true, "order": 2 },
  { "id": "about", "label": "About", "enabled": true, "order": 3 },
  { "id": "gallery", "label": "Media", "enabled": true, "order": 4 },
  { "id": "newsletter", "label": "Newsletter", "enabled": true, "order": 5 }
]
```
In Decap CMS, this is exposed as an editable list with draggable ordering, label editing, and a boolean `enabled` toggle.

### 2. Item-Level Controls (Collections)
Update content schemas in `src/content.config.ts` and `public/admin/config.yml`:
- `events`: `enabled` (boolean, default: true), `order` (number, default: 1)
- `merch`: `enabled` (boolean, default: true), `order` (number, default: 1)
- `gallery`: `enabled` (boolean, default: true), `order` (number, default: 1)
- `sections`: `draft` (boolean, default: false), `order` (number, default: 0)

### 3. Dynamic Rendering Pipeline
In `src/pages/index.astro`:
- Read `sectionsOrder` from `performance.json`.
- Sort sections by `order` (or array sequence).
- Filter sections where `enabled === true`.
- Pass visible sections to `Header.astro` to dynamically construct anchor navigation links.
- Dynamically render the matching section markup in the configured sequence.

## Consequences
- Full parity maintained between Astro Content Collections and Decap CMS.
- Zero client-side JavaScript required; ordering and visibility are resolved statically at build/render time.
