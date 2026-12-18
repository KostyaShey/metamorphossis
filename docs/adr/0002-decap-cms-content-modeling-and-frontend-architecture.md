# ADR 0002: Content Modeling & Landing Page Architecture

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
The landing page requires a modular architecture where the performance details (title, dates, venue, ticketing) and landing page sections (concept, artists, program, media) can be managed via Decap CMS without requiring code edits or server restarts, while retaining clean code and high visual fidelity.

## Decision Drivers
- **Simplicity**: Content authors should have an easy-to-use visual editor (`/admin/`).
- **Modularity**: New sections can be added, ordered, or drafted simply by creating Markdown files in `src/content/sections/`.
- **Zero Lock-in**: All content resides in pure Markdown and JSON in the Git repo.
- **AI Usability**: A future AI agent can easily inspect `src/content/config.ts` and `public/admin/config.yml` to understand and modify the data contract.

## Decision Outcome
1. **Content Modeling**:
   - `src/content/settings/performance.json`: Singleton for global production metadata (title, dates, venue, contacts).
   - `src/content/sections/*.md`: Collection of dynamic sections with frontmatter (`title`, `sectionId`, `order`, `draft`, `subtitle`) and Markdown body.
2. **Decap CMS Integration**:
   - Hosted at `/admin` via Astro route `src/pages/admin.astro` (ensures both `/admin` and `/admin/` resolve reliably during development and build).
   - Local development enabled via `local_backend: true` (works with `npx decap-server`).
   - Media uploaded to `public/assets/uploads/`.
3. **Frontend Presentation**:
   - Scoped Vanilla CSS in Astro components with global theme tokens in `src/styles/global.css`.
   - Zero client-side JavaScript overhead for content rendering.

## Consequences
- Any changes to section schemas must be kept synchronized across:
  1. `src/content/config.ts` (Astro Content Collection definition)
  2. `public/admin/config.yml` (Decap CMS collection fields)
- Future AI agents must check both files when updating data schemas.
