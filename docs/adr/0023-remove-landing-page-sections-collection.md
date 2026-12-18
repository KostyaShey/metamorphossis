# ADR 0023: Remove Landing Page Sections Collection from Admin

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested removing the "Landing Page Sections" collection from the Decap CMS admin collections. Per the project Schema Parity rule, the corresponding Astro content collection and rendering path must be removed together with the CMS collection.

## Decision Drivers
- **Admin Simplicity**: Remove the custom markdown sections collection from the CMS sidebar.
- **Schema Parity**: Keep Astro Content Collections and Decap CMS collections in sync.
- **No Dead Code**: Remove custom section rendering and related admin section option.

## Decision Outcome
1. Removed the `sections` ("Landing Page Sections") collection from `public/admin/config.yml`.
2. Removed the "Custom Sections (from Landing Page Sections)" option (`custom_sections`) from the Global Settings section order options.
3. Removed the `sections` collection definition/export from `src/content.config.ts`.
4. Removed custom sections fetching/rendering from `src/pages/index.astro` and the unused `render` import.
5. Existing markdown files under `src/content/sections/` were left untouched on disk but are no longer loaded or rendered.

## Implementation Changes
- `public/admin/config.yml`
- `src/content.config.ts`
- `src/pages/index.astro`

## Consequences
### Positive
- Admin collections no longer include the unused Landing Page Sections collection.
- Schema parity is maintained between Astro and Decap CMS.
- Simpler page rendering code.

### Negative / Trade-offs
- Custom markdown sections can no longer be added/managed via the CMS; approved content now uses dedicated collections (events, merch, gallery, testimonials) or hardcoded sections.
