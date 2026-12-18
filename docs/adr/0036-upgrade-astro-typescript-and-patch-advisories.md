# ADR 0036: Upgrade Astro and TypeScript and Patch Dependency Advisories

- **Status**: Accepted
- **Date**: 2026-12-18
- **Deciders**: AI Agent, User

## Context and Problem Statement
A fresh `npm ci` install reported 8 vulnerabilities (1 low, 3 moderate, 3 high, 1 critical) in the Astro dependency tree, including critical XSS and RCE advisories. The project was pinned to Astro 5.x and TypeScript 5.9.x. After upgrading Astro, a remaining transitive advisory affected `css-what`/`css-select` bundled through Astro's `svgo` dependency, and TypeScript 7 removed the `baseUrl` compiler option used by the project.

## Decision Drivers
- Eliminate all known `npm audit` vulnerabilities.
- Keep Astro v5+ architecture and static output unchanged.
- Use current, supported tooling versions.
- Maintain compatibility with the existing project setup and Node.js 22 environment.

## Considered Options
1. Upgrade Astro to 7.5.2, TypeScript to 7.1.2, and use npm `overrides` to force patched `css-select`/`css-what` releases.
2. Run `npm audit fix --force` with mixed major versions and leave transitive issues unresolved.
3. Stay on Astro 5.x with older advisories unresolved.

## Decision Outcome
Chosen Option: 1

### Rationale
Astro 7.5.2 resolves the Astro advisories. The remaining `css-what` advisories are fixed in `css-what@8.1.0` and `css-select@7.0.0`; since `svgo@4.1.0` still declares older ranges, npm `overrides` keep the dependency tree patched. TypeScript 7.1.2 requires removing the deprecated `baseUrl` option and using relative paths in `paths`. Astro 7.5.2 requires Node.js >=22.23.4, which is now documented in `package.json` and the README.

## Implementation Changes
- Updated `package.json`: `astro` to `^7.5.2`, `typescript` to `^7.1.2`, added `engines.node` (`>=22.23.4`), and added `overrides` for `css-select` (`^7.0.0`) and `css-what` (`^8.1.0`).
- Regenerated `package-lock.json`.
- Updated `tsconfig.json` paths to `./src/*` and removed `baseUrl` for TypeScript 7 compatibility.
- Updated `README.md` Node.js and npm requirement notes.

## Consequences
### Positive
- `npm audit` reports 0 vulnerabilities.
- Project builds successfully on Astro 7.5.2 with TypeScript 7.1.2.
- Dependency tree remains explicit and reproducible through the lockfile.

### Negative / Trade-offs
- Requires Node.js 22.23.4 or newer; Astro 7.5 fails fast on older Node.js patch versions.
- `overrides` must be revisited when upstream `svgo` updates its `css-select`/`css-what` ranges.
