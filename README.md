# Metamorphossis

Landing page for **Metamorphossis**, a contemporary dance and physical theater performance.

Built with [Astro](https://astro.build) (static output), vanilla CSS, TypeScript, and [Decap CMS](https://decapcms.org) for Git-based content editing.

## Requirements

- Node.js 22.23.4+ (required by Astro 7.5)
- npm 9.6.5+

## Local Development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:4321`.

### Content Studio (Decap CMS)

For local content editing with the Decap local proxy:

```bash
npx decap-server
```

Then open `http://localhost:4321/admin/`. The admin UI is also built as a static route at `/admin/` and its configuration lives in `public/admin/config.yml`.

## Build

```bash
npm run build
npm run preview
```

The static site is generated in `dist/`.

## Project Structure

```text
src/
  components/   Header, Footer, GalleryLightbox, etc.
  content/      Markdown collections: events, merch, gallery, testimonials, footer-links
  data/settings Global, hero, and theme JSON settings
  layouts/      Shared page layout, theme token injection, SEO metadata
  pages/        Landing page (index.astro) and CMS route (admin.astro)
  styles/       Global tokens and modular component CSS
public/
  admin/        Decap CMS config
  assets/       Web-optimized images and CMS uploads
docs/adr/       Architecture Decision Records (see docs/adr/README.md)
material/       Raw source photography (local only, ignored by Git)
```

## Content & Configuration

- `src/content.config.ts` defines Astro content collection schemas.
- `public/admin/config.yml` mirrors those schemas for Decap CMS.
- `src/data/settings/theme.json` holds per-component theme colors exposed in the CMS.
- When adding a component or changing a schema, update both the Astro schema and Decap config, and record architectural decisions in `docs/adr/` (see `AGENTS.md`).

## Deployment Notes

- `astro.config.mjs` currently has `site: 'https://metamorphossis.art'`. Update it if the production domain or GitHub Pages base path differs.
- Decap CMS in `public/admin/config.yml` uses the `github` backend targeting `kostyashey/metamorphossis` on branch `main`.
- GitHub authentication in production requires an OAuth client/proxy (for example a Netlify OAuth provider or another external OAuth client; configure `base_url`/`auth_endpoint` under `backend` if needed) or Decap Turbo. For local editing, use `npx decap-server` with `local_backend: true`.
- The production branch is `main`.
