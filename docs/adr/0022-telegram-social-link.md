# ADR 0022: Add Telegram Social Link and Wire Social URLs from CMS

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested a Telegram social media icon in the header and footer, plus a corresponding input in the admin. Social URLs were previously hardcoded in Header/Footer even though Instagram/YouTube/Facebook fields already existed in performance settings.

## Decision Drivers
- **CMS Control**: All social URLs including Telegram editable from Performance & Layout Settings.
- **Consistency**: Same social icons/links in header and footer.
- **Accessibility**: Icon buttons retain accessible labels and "opens in new tab" hints.

## Decision Outcome
1. Added `telegramUrl` default (`https://t.me/`) to `src/data/settings/performance.json`.
2. Added **Telegram URL** input to the Performance & Layout Settings file in `public/admin/config.yml`.
3. Header and Footer now accept `instagramUrl`, `youtubeUrl`, `facebookUrl`, and `telegramUrl` props; `index.astro` passes values from `performance.json`.
4. Added Telegram paper-plane icon to both header and footer social groups, conditionally rendering links when URLs are present.

## Implementation Changes
- `src/data/settings/performance.json`
- `public/admin/config.yml`
- `src/pages/index.astro`
- `src/components/Header.astro`, `src/components/Footer.astro`

## Consequences
### Positive
- Telegram icon appears in header and footer and is editable in admin.
- Existing social URLs are now actually driven by CMS settings instead of hardcoded values.

### Negative / Trade-offs
- Default Telegram URL points to the generic `https://t.me/` until the real account URL is entered in admin.
