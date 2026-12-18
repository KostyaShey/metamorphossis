# ADR 0011: Move Sections Order & Visibility to Global Settings

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The "Landing Page Collections / Sections Order & Visibility" setting was stored in `performance.json` alongside hero copy under the "Performance & Layout Settings" CMS entry. The user requested moving it to Global Settings so page-wide structural controls are separated from performance/hero content.

## Decision Drivers
- **Clear CMS Information Architecture**: Global page structure controls belong in a dedicated Global Settings entry.
- **Clean Data Separation**: Hero/performance copy stays in `performance.json`; page structure lives in `global.json`.
- **No Content Loss**: Existing section order/visibility configuration must be preserved exactly.

## Decision Outcome
Chosen Option: Create `src/data/settings/global.json` to hold `sectionsOrder`, expose it in Decap CMS as a new "Global Settings" file entry under the Global Settings & Page Layout collection, and read it from `index.astro`.

## Implementation Changes
- Added `src/data/settings/global.json` containing the existing `sectionsOrder` values.
- Removed `sectionsOrder` from `src/data/settings/performance.json`.
- Updated `public/admin/config.yml`: moved the `sectionsOrder` list field from "Performance & Layout Settings" to a new first file entry labeled "Global Settings" (`global_settings`).
- Updated `src/pages/index.astro` to import `global.json` and read `globalSettings.sectionsOrder`.
- Supersedes the storage location in ADR 0004 while retaining the same field schema and behavior.

## Consequences
### Positive
- Section order and visibility are edited from a clearly named Global Settings screen.
- Performance settings contain only performance/hero content.

### Negative / Trade-offs
- `sectionsOrder` is no longer read from `performance.json`; any external edits to the old location will be ignored.
