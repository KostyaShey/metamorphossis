# ADR 0035: GitHub Backend for Decap CMS

- **Status**: Accepted
- **Date**: 2026-12-18
- **Deciders**: AI Agent, User

## Context and Problem Statement
Decap CMS was configured with the `git-gateway` backend, which depends on Netlify Identity and OAuth. The project is being prepared for hosting on GitHub rather than Netlify, so the CMS must authenticate directly against GitHub.

## Decision Drivers
- Host the repository and CMS workflow on GitHub without Netlify dependency.
- Preserve existing branch (`main`), content paths, media folder, and collection schemas.
- Keep local content editing working via `npx decap-server`.

## Considered Options
1. Keep `git-gateway` and rely on Netlify services.
2. Switch to Decap CMS `github` backend with repository-scoped configuration.
3. Replace Decap CMS with another Git-based CMS.

## Decision Outcome
Chosen Option: Option 2 — use the Decap CMS `github` backend.

### Rationale
The `github` backend allows authorized users with repository push access to authenticate with GitHub and commit content directly to the configured repository and branch. It removes the Netlify-specific Git Gateway requirement while keeping all existing schema and content definitions unchanged.

## Implementation Changes
- `public/admin/config.yml`: changed `backend.name` from `git-gateway` to `github`, configured `backend.repo` as `kostyashey/metamorphossis`, retained `branch: main` and `local_backend: true`.
- `README.md`: documented GitHub backend setup, target repository, and production OAuth requirements.

## Consequences
### Positive
- CMS no longer depends on Netlify Identity/Git Gateway.
- Works directly with a GitHub repository and branch.
- Local development with `npx decap-server` continues to work.

### Negative / Trade-offs
- Production GitHub login requires an OAuth client/proxy (or Decap Turbo) because GitHub OAuth cannot be completed client-side alone.
- All CMS users need push access to the repository.
