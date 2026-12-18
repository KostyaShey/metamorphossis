# ADR 0007: Modular Vanilla CSS Files to Eliminate Astro Virtual Style HMR Caching

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
When reloading the page during development, the browser temporarily showed the new layout/header styles and then immediately reverted back to older styles. 

Investigation confirmed that Astro 5 compiles scoped `<style>` blocks in `.astro` files into virtual HMR client modules (`...astro?astro&type=style&index=0&lang.css`). Due to a known upstream issue in Astro's `vite-plugin-css` (`cssContentCache`), the virtual style client runner serves stale transforms from memory, executing `__vite__updateStyle()` and overwriting the DOM styles with outdated CSS on reload.

## Decision Drivers
- **Stability**: Zero flash-of-unstyled-content or style reverting on page reload.
- **Vanilla CSS Mandate**: Strictly maintain Vanilla CSS without introducing external CSS preprocessors or frameworks.
- **Reliable HMR**: Standard `.css` files are handled directly by Vite's native CSS pipeline, completely bypassing the Astro virtual module cache bug.

## Decision Outcome
Migrate component styles from inline `<style>` blocks in `.astro` files to dedicated modular `.css` files under `src/styles/`:
1. `src/styles/header.css`: Fixed header, brand group, Log In button, hamburger icon, animated slide-out drawer menu, and pinned vertical "BOOK ME" tab.
2. `src/styles/page.css`: Hero stage, upcoming events list, merchandise grid, video teaser / about section, media gallery, and newsletter card.
3. `src/styles/footer.css`: Footer links, social buttons, and copyright.
4. `src/styles/global.css`: Central entrypoint importing typography, color tokens, and the modular component stylesheets.

## Consequences
- Completely eliminates all virtual `?astro&type=style` client scripts.
- Page reloads consistently with 100% stable styling.
- Dev and production builds remain identical and lightweight.
