# ADR 0038: Use GitHub Pages Project URL Until Domain Is Acquired

- **Status**: Accepted
- **Date**: 2026-12-18
- **Deciders**: AI Agent, User

## Context and Problem Statement
The project does not yet own `metamorphossis.art` but should be published and usable without purchasing a domain.

## Decision Drivers
- Use GitHub Pages' free project-site URL now.
- Keep support for a future custom domain.
- Ensure assets, CMS links, and SEO URLs work under the repository path.

## Considered Options
1. Wait to publish until a custom domain is acquired.
2. Publish now at `https://kostyashey.github.io/metamorphossis/` and migrate to a custom domain later.

## Decision Outcome
Chosen Option: Option 2 — use the GitHub Pages project URL until a custom domain is acquired.

### Rationale
GitHub Pages provides a repository-scoped URL without requiring domain ownership. Astro's `base` setting and a shared path helper ensure root-relative assets work under `/metamorphossis/`.

## Implementation Changes
- Configured Astro's `site` and `base` for `kostyashey.github.io/metamorphossis`.
- Added `withBase` for asset, admin, and CMS paths.
- Removed the custom-domain CNAME and updated canonical URL, Decap media paths, and deployment documentation.

## Consequences
### Positive
- The site can be deployed and accessed before a custom domain is purchased.

### Negative / Trade-offs
- Moving to a custom domain requires changing Astro's `site`/`base`, canonical URL, and Decap media paths.
- Decap CMS production OAuth still requires a separate OAuth provider/proxy or Decap Turbo.
