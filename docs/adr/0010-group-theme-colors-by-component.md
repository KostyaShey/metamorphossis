# ADR 0010: Group Theme Color Options by Component in CMS

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The `Colors & Visual Theme` editor in Decap CMS listed all color pickers as a flat field list, making it hard to find which color controls which part of the page. The user requested the color options be sorted/grouped by component, and mandated a rule in `AGENTS.md` requiring color options for every new component.

## Decision Drivers
- **CMS Usability**: Editors should find colors under clear component headings.
- **Maintainability**: New components must follow a consistent theme-token workflow.
- **Backward Safety**: Existing customized color values must be preserved.

## Considered Options
1. **Nest theme tokens under component object groups** (`widget: "object"`) in `theme.json`, Decap CMS, and `Layout.astro`.
2. Reorder flat fields only with label prefixes.
3. Split theme settings into multiple Decap CMS files per component.

## Decision Outcome
Chosen Option: **Option 1** — Reorganize `src/data/settings/theme.json` into component-named objects and expose them as expanded `widget: "object"` groups in Decap CMS, ordered by page component.

Current groups:
- `global`: page background, cards, accents, text, borders
- `header`: header background
- `newsletter`: newsletter card background and text
- `footer`: footer background

`Layout.astro` now reads each group independently and still applies hardcoded fallbacks per token.

### Rationale
Object groups give the admin a native fieldset UI per component without splitting data files or introducing extra architecture, while preserving all existing customized values.

## Implementation Changes
- `src/data/settings/theme.json`: Moved existing values into `global`, `header`, `newsletter`, and `footer` objects.
- `public/admin/config.yml`: Replaced flat theme fields with ordered `widget: "object"` groups containing their `widget: "color"` fields.
- `src/layouts/Layout.astro`: Resolved theme tokens from the component groups with fallbacks.
- `AGENTS.md`: Added mandatory Component Color Rule requiring every new component to have its own color options wired through `theme.json`, `config.yml`, `Layout.astro`, and component CSS.

## Consequences
### Positive
- Admin color editing is organized by component.
- New components have a documented, mandatory color-option workflow.
- Existing custom colors remain active.

### Negative / Trade-offs
- `theme.json` schema changed from flat to nested, superseding the flat key layout in ADR 0005; any external tooling reading flat color keys must read nested component groups instead.
