# ADR 0033: Fix Media Visibility Toggle Consistency

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user reported that the visibility toggle for media did not work. Most existing gallery entries (`photo-1`, `photo-2`, `photo-4`, `photo-5`, `photo-6`) and merch entries omitted the `enabled` frontmatter key entirely, relying on an Astro schema default of `true`. In Decap CMS, files lacking the boolean field can present an inconsistent toggle state relative to the frontend default, so toggling appeared not to match what was displayed.

Additionally, the Media Gallery Decap collection was missing the `caption` field present in Astro's gallery schema (schema parity issue).

## Decision Outcome
1. Added explicit `enabled: true` to every existing gallery and merch entry that lacked it, so admin toggle state matches actual frontend visibility.
2. Added the missing `caption` field to the Media Gallery collection in `public/admin/config.yml` for Astro/Decap schema parity.
3. Verified that filtering still excludes entries with `enabled: false` in both development and build.

## Implementation Changes
- `src/content/gallery/*.md`, `src/content/merch/*.md`
- `public/admin/config.yml`

## Consequences
### Positive
- Admin visibility toggle reflects the real rendered state for all media/photos.
- Captions are editable in admin and preserved on save.
- Schema parity restored for the gallery collection.

### Negative / Trade-offs
- Existing content files are slightly more explicit with `enabled: true`.
