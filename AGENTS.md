# Project Metamorphossis: Agent Harness & Conventions

This `AGENTS.md` file is the single, tool-agnostic instruction set for all AI agents operating on the "Metamorphossis" dance performance landing page project (e.g., OpenCode, Claude Code, Cursor, Codex, Copilot, Gemini CLI, and others).

## Project Vision
A modern, visually stunning, and performance-optimized landing page for a dance performance. The site feels fluid, artistic, atmospheric, and accessible. Content will be progressively added in upcoming phases without breaking the architectural base.

## Core Tech Stack
- **Framework**: Astro (v5+) - Zero-JS by default, component-driven, content-layer ready.
- **CMS**: Decap CMS - Git-based, file-driven content management (accessible locally via `/admin/`).
- **Styling**: Vanilla CSS - Scoped styles within Astro components + global tokens in `src/styles/global.css`. Avoid utility frameworks like Tailwind unless explicitly instructed.
- **Language**: TypeScript - Mandatory for schemas, configs, and components.

## AI Harness & Decision Log (MANDATORY FOR AGENTS)
- **ADR Repository**: All architectural, structural, and design decisions are permanently tracked in `docs/adr/`.
- **Pre-execution Check**: Before making code modifications, you MUST read `docs/adr/README.md` and active ADRs to honor established decisions.
- **Post-decision Logging**: Whenever you introduce new dependencies, modify content schemas (`src/content/config.ts` or `public/admin/config.yml`), refactor architectural layers, or alter design systems, you MUST create a new sequentially numbered ADR in `docs/adr/` using `docs/adr/template.md` and update `docs/adr/README.md`.
- **Schema Parity**: Always ensure schema parity between Astro Content Collections (`src/content/config.ts`) and Decap CMS (`public/admin/config.yml`).
- **Component Color Rule (MANDATORY)**: Every new component or section MUST have its own color options. When adding a component, add its color keys to `src/data/settings/theme.json` grouped under a component-named object, expose them in `public/admin/config.yml` as `widget: "color"` fields inside a `widget: "object"` group sorted by page component order, and wire them through `src/layouts/Layout.astro` into CSS custom properties used by that component's styles.

## Directory Layout
- `src/pages/`: Astro pages (`index.astro` is the primary landing page).
- `src/components/`: Modular UI components (`Header.astro`, `Footer.astro`, etc.).
- `src/content/`: Content layer collections (`sections/`, `settings/`).
- `src/styles/`: Global theme variables and base typography.
- `public/admin/`: Decap CMS interface and YAML configuration.
- `public/assets/uploads/`: CMS-managed media assets.
- `material/`: Raw photography/assets provided for the performance.
- `docs/adr/`: Architecture Decision Records (the persistent AI decision log).

## Development Commands
- `npm run dev`: Start Astro dev server.
- `npm run build`: Static production build.
- `npm run preview`: Preview static build.
- `npx decap-server`: Start local proxy server for Decap CMS local development.
- *Cache Invalidation*: If Vite HMR holds stale component styles after large template refactors, stop the process and run `rm -rf .astro node_modules/.vite` before starting `npm run dev`.
