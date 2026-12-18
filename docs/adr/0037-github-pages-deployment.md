# ADR 0037: Deploy Static Site to GitHub Pages

- **Status**: Superseded by [ADR 0038](0038-github-pages-project-site.md)
- **Date**: 2026-12-18
- **Deciders**: AI Agent, User

## Context and Problem Statement
The Astro site should be deployed automatically to GitHub Pages.

## Decision Drivers
- Keep the existing Astro static-site architecture.
- Deploy automatically when changes land on `main`.
- Support an available public site URL without requiring domain ownership.

## Considered Options
1. Deploy manually or through a third-party host.
2. Deploy the static build with GitHub Actions and GitHub Pages.

## Decision Outcome
Chosen Option: Option 2 — use GitHub Actions to build and deploy the static site to GitHub Pages.

### Rationale
Astro already produces static output, so GitHub Pages can serve the generated site without a framework migration or runtime server.

## Implementation Changes
- Added `.github/workflows/deploy.yml` to build on pushes to `main` and publish `dist/`.
- Initially configured the custom domain `metamorphossis.art`; this choice was superseded before the site was published.
- Updated the README with Pages deployment and later custom-domain migration guidance.

## Consequences
### Positive
- Static deployments are automated from the repository.

### Negative / Trade-offs
- The repository's Pages source must be set to GitHub Actions.
- Decap CMS production OAuth still requires a separate OAuth provider/proxy or Decap Turbo.
