# ADR 0034: Move Hero Settings to Dedicated Admin Collection

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
Hero and performance settings (`src/data/settings/performance.json`) were nested as a file entry inside the "Global Settings & Page Layout" collection. The user requested moving hero settings into their own collection in the admin.

## Decision Outcome
1. Created a new Decap CMS file collection **Hero Settings** (`hero_info`) with the **Hero & Performance Settings** file entry pointing to `src/data/settings/performance.json` and all existing fields unchanged.
2. Removed the performance/hero file entry from the Global Settings collection.
3. Renamed the remaining collection (`performance_info`) to **Global Settings & Theme**, containing Global Settings (`global.json`) and Colors & Visual Theme (`theme.json`).

## Implementation Changes
- `public/admin/config.yml`

## Consequences
### Positive
- Hero settings appear as a separate top-level collection in the admin sidebar.
- Existing `performance.json` path and fields remain unchanged, so no frontend changes are needed.

### Negative / Trade-offs
- Admin navigation labels changed ("Global Settings & Page Layout" → "Global Settings & Theme"; hero settings now its own collection).
