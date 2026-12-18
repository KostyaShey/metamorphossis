# ADR 0001: Initial Technical Stack

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
We need to build a high-performance, visually appealing landing page for a dance performance. The solution should be easy to maintain, content-driven (CMS support), and optimized for AI-assisted development.

## Decision Drivers
- **Performance**: High Lighthouse scores and minimal JS.
- **Aesthetics**: Flexibility to implement custom, artistic designs.
- **Maintainability**: Low-to-zero server maintenance.
- **AI-Friendliness**: Structured content and clear project conventions.

## Considered Options
1. **Next.js**: Industry standard, but can be overkill for a static landing page.
2. **Astro**: Specialized for content-heavy sites, zero-JS by default, excellent developer experience.
3. **Vanilla HTML/JS**: Maximum control, but lacks modern component patterns and CMS integration ease.

## Decision Outcome
Chosen Option: **Astro (v5+)** with **Decap CMS**.

### Rationale
- **Astro** provides the best balance of modern DX (components, TypeScript) and performance (static HTML output). Its "Islands" architecture allows adding interactivity only where needed.
- **Decap CMS** (formerly Netlify CMS) is Git-based, meaning content lives in the repository as Markdown/YAML. This aligns perfectly with static site generators and requires no separate database or backend.
- **Vanilla CSS** ensures we don't get locked into framework-specific utility classes, allowing for the artistic, custom styling required for a dance performance.

## Pros and Cons of the Chosen Option

### Pros
- **Blazing Fast**: Static generation results in near-instant load times.
- **Portable**: The entire site (code + content) exists in a single Git repo.
- **Type Safe**: TypeScript support throughout the stack.
- **Artistic Freedom**: No design constraints from UI libraries or utility frameworks.

### Cons
- **Static Limitations**: Real-time interactivity (if needed later) requires client-side JS or SSR adapters.
- **CMS UI**: Decap CMS is powerful but has a more "classic" admin UI compared to some SaaS headless CMS options.

## Validation Plan
- Verify `astro` can be initialized and run locally.
- Confirm Decap CMS can write to local Markdown files.
- Ensure `GEMINI.md` effectively guides AI implementation steps.
