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

## Deployment to GitHub Pages

The `main` branch is deployed automatically by `.github/workflows/deploy.yml`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The build publishes Astro's static output from `dist/`. The site is available at `https://kostyashey.github.io/metamorphossis/`; you do not need to buy a domain to use it.

If you purchase a custom domain later, configure it under **Settings → Pages**, add the DNS records GitHub provides at your domain registrar, and update the Astro base/site URL and Decap media paths for the custom domain.

Decap CMS in `public/admin/config.yml` uses the `github` backend targeting `kostyashey/metamorphossis` on branch `main`. Production GitHub login still requires an OAuth client/proxy or Decap Turbo; for local editing, use `npx decap-server` with `local_backend: true`.
