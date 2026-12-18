# ADR 0013: Add Color Picker Options for All Components

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
After grouping existing theme colors by component (ADR 0010), a review showed several components lacked dedicated color options in Decap CMS — most notably the slide-out menu/drawer, but also Hero, Events, Merch, About, Gallery, Footer details, Pinned Book Tab, Custom Sections, and shared Buttons. The user requested that all components be represented in the color picker and that future components follow the same rule.

## Decision Drivers
- **Complete CMS Coverage**: Every visual component should have editable colors in the admin.
- **Consistent Architecture**: Continue nested component objects in `theme.json`, `widget: "object"` groups in `config.yml`, and CSS custom properties via `Layout.astro`.
- **Visual Preservation**: Defaults for new tokens must match the current rendered colors.

## Decision Outcome
Added component color groups to `src/data/settings/theme.json` and `public/admin/config.yml`, wired them through `src/layouts/Layout.astro`, and updated component CSS to consume the new CSS custom properties with fallbacks:

- **Header**: background, icon color, icon hover color
- **Menu / Drawer**: backdrop, panel background, text, accent/hover, muted text, borders
- **Hero**: eyebrow, title, title accent, slogan background/text, description
- **Upcoming Events**: card background/border, accent, text, muted text, button background/text
- **Fierce Merch**: card background/border, accent, price, text, image background
- **About**: panel background/border, accent, text, muted text, play button background/icon
- **Media Gallery**: item background, title color, accent
- **Newsletter**: card background/text, title, description, input background/text, button background/text/hover
- **Footer**: background, text, muted/link, accent
- **Pinned Book Tab**: background, text, hover background
- **Custom Sections**: body text, heading color
- **Shared Buttons**: primary background/text, secondary background/text, light background/text, outline border/text

The mandatory Component Color Rule in `AGENTS.md` remains in force for all future components.

## Implementation Changes
- `src/data/settings/theme.json`: Added new component objects and tokens initialized to current rendered values.
- `public/admin/config.yml`: Added ordered `widget: "object"` groups with `widget: "color"` fields for every component.
- `src/layouts/Layout.astro`: Injected all new tokens as CSS custom properties with fallbacks.
- `src/styles/header.css`, `page.css`, `footer.css`: Replaced hardcoded/shared colors in components with component-specific CSS variables falling back to shared tokens.
- `AGENTS.md`: Already contains the Component Color Rule.

## Consequences
### Positive
- All existing UI components, including the menu/drawer, are editable from the admin color picker.
- Component colors are independent and clearly organized in page order.

### Negative / Trade-offs
- Changing a global shared accent no longer automatically propagates to components that now have explicit component color values in `theme.json`.
