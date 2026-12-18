# ADR 0005: Theme Color Settings with CMS Color Pickers

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested complete visual customization of the site's color palette via Decap CMS, with interactive color pickers for every active element (page background, card surfaces, primary accent, secondary accent, gold highlights, text, borders, header, footer, and newsletter card).

## Decision Drivers
- **Comprehensive Coverage**: Every color token used across the site must be editable.
- **Native Color Pickers**: Decap CMS's built-in `color` widget should be used so authors get an intuitive visual color wheel and hex/RGB picker.
- **Zero Runtime Overhead**: Colors must be injected as standard CSS custom properties (`:root`) during static/SSR build without heavy JavaScript theme engines.
- **Clean Separation of Concerns**: Palette settings are isolated in `src/data/settings/theme.json` to keep content text separate from visual theme tokens.

## Decision Outcome

### 1. Theme Configuration Storage
`src/data/settings/theme.json` stores the active color tokens:
- `backgroundColor`: Overall page background (`#050505`)
- `cardBackgroundColor`: Card, event row, and panel surface background (`#111015`)
- `primaryAccent`: Buttons, badges, ribbons, hover borders, play button (`#ea4686`)
- `secondaryAccent`: Slogan badge background, newsletter submit button (`#4b2086`)
- `highlightAccent`: Gold accents, slogan text, merch price tags (`#facd66`)
- `textColor`: Primary headings and body copy (`#ffffff`)
- `textMutedColor`: Subtitles, venue details, captions (`#b3b0bc`)
- `borderColor`: Grid lines and subtle dividers (`rgba(255, 255, 255, 0.12)`)
- `headerBackground`: Fixed header background (`#050505`)
- `footerBackground`: Footer background (`#020202`)
- `newsletterBackground`: High-contrast newsletter card background (`#eaf3ff`)
- `newsletterTextColor`: Newsletter card text color (`#1a1818`)

### 2. Decap CMS Widget Configuration
In `public/admin/config.yml`, add a dedicated file entry under `settings`:
- File: `src/data/settings/theme.json`
- Label: `Colors & Theme Palette`
- Fields: Configured with `widget: "color"` (with alpha channel support where needed).

### 3. Layout Injection
In `src/layouts/Layout.astro`:
- Import `theme.json`.
- Inject tokens into `:root` via Astro's `<style define:vars={{ ... }}>`.
- Global CSS custom properties (`--bg-black`, `--color-pink`, etc.) seamlessly consume these injected values.

## Consequences
- Site colors can be fully customized or re-branded directly in Decap CMS without editing CSS files.
- Local edits immediately hot-reload in the browser.
