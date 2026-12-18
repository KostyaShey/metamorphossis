# Architecture Decision Records (ADR) Log

This directory contains the immutable and historical log of architectural, design, and structural decisions made for the **Metamorphossis** project.

## AI Agent Operating Protocol
When an AI agent is invoked to make modifications, implement features, or refactor code in this repository:
1. **Mandatory Pre-read**: Read this `README.md` and the most recent ADRs before proposing any non-trivial change.
2. **Respect Past Decisions**: Avoid introducing libraries, patterns, or architecture that conflict with accepted ADRs without explicitly documenting why an ADR is being superseded.
3. **Mandatory Logging**: If a new technical or architectural choice is made (e.g. adding a ticketing integration, changing styling strategy, altering CMS schemas, adding animation libraries), create a new ADR sequentially (`0003-...md`) using the [template](template.md) and update this index.

## Decisions Index

| ID | Title | Date | Status | Summary |
|---|---|---|---|---|
| [0001](0001-initial-tech-stack.md) | Initial Technical Stack | 2026-12-15 | **Accepted** | Astro v5+, Decap CMS, Vanilla CSS, TypeScript |
| [0002](0002-decap-cms-content-modeling-and-frontend-architecture.md) | Content Modeling & Frontend Architecture | 2026-12-15 | **Accepted** | File-based settings, sections collection, scoped CSS |
| [0003](0003-adopt-wix-performing-arts-visual-template.md) | Adopt Wix Performing Arts Visual Template (#2486) | 2026-12-15 | **Accepted** | Poppins typography, #ea4686 hot pink/purple palette, events list, merch, media gallery |
| [0004](0004-collection-visibility-toggles-and-reordering.md) | Collection Visibility Toggles and Reordering | 2026-12-15 | **Accepted** | Draggable/toggleable section settings & item-level enabled flags |
| [0005](0005-theme-color-settings-and-pickers.md) | Theme Color Settings with CMS Color Pickers | 2026-12-15 | **Accepted** | Decap color widgets for background, cards, accents, text, header, footer |
| [0006](0006-wix-navigation-header-and-drawer-menu.md) | Wix Navigation System (Header, Drawer Menu & Pinned Tab) | 2026-12-15 | **Accepted** | Minimalist header with emblem, Log In, hamburger trigger, drawer menu, and pinned BOOK ME tab |
| [0007](0007-modular-css-to-fix-virtual-style-cache.md) | Modular Vanilla CSS Files to Eliminate Virtual Style Caching | 2026-12-15 | **Accepted** | Extracted header, page, and footer CSS to real files to permanently eliminate HMR style reverts |
| [0008](0008-remove-brand-title-from-header-bar.md) | Remove Brand Title Text from Header Bar | 2026-12-16 | **Accepted** | Removed brand title text from the fixed header bar on desktop and mobile, retaining emblem home link |
| [0009](0009-generalize-agent-instructions-file.md) | Generalize Agent Instructions to AGENTS.md | 2026-12-16 | **Accepted** | Renamed GEMINI.md to tool-agnostic AGENTS.md as single source of truth for all AI agents |
| [0010](0010-group-theme-colors-by-component.md) | Group Theme Color Options by Component in CMS | 2026-12-16 | **Accepted** | Nested theme.json by component groups in Decap admin; added mandatory component color rule to AGENTS.md |
| [0011](0011-move-sections-order-to-global-settings.md) | Move Sections Order & Visibility to Global Settings | 2026-12-16 | **Accepted** | Moved sectionsOrder from performance.json to new global.json and dedicated Global Settings CMS entry |
| [0012](0012-remove-header-emblem-star.md) | Remove Emblem Star from Header Bar | 2026-12-16 | **Accepted** | Removed star emblem link from header bar; hamburger menu trigger remains right-aligned |
| [0013](0013-component-color-controls.md) | Add Color Picker Options for All Components | 2026-12-16 | **Accepted** | Added per-component color groups (menu, hero, events, merch, about, gallery, footer, book tab, custom sections, buttons) |
| [0014](0014-header-above-hero-in-flow.md) | Place Main Menu Header Above Hero in Normal Flow | 2026-12-16 | **Superseded** | Changed header from fixed overlay to relative flow above hero; removed page top padding |
| [0015](0015-header-overlays-top-of-hero.md) | Main Menu Header Overlays Top of Hero | 2026-12-16 | **Accepted** | Supersedes 0014; header fixed on top of full-viewport hero |
| [0016](0016-gallery-lightbox-overlay.md) | Media Gallery Lightbox Overlay | 2026-12-16 | **Accepted** | Media images open in 90vw overlay with bold close button and lightbox color options |
| [0017](0017-optimize-web-images.md) | Optimize Public Images for Web Delivery | 2026-12-16 | **Accepted** | Resized/compressed all public images to 1920px max width progressive JPEG (~93% smaller) |
| [0018](0018-move-social-icons-to-header.md) | Move Social Media Icons from Drawer Menu to Main Header | 2026-12-16 | **Accepted** | Social icons moved left of hamburger in main header; removed from drawer |
| [0019](0019-audience-reviews-section.md) | Audience Reviews ("From Our Audience") Section | 2026-12-16 | **Accepted** | Added testimonials collection, review cards section before newsletter, and critics color options |
| [0020](0020-wcag-aa-accessibility-improvements.md) | WCAG AA Accessibility Improvements (Contrast Rules Excluded) | 2026-12-16 | **Accepted** | Added skip link, focus styles/traps, semantic controls, form labels, reduced motion, larger targets |
| [0021](0021-seo-metadata-and-global-settings.md) | SEO Metadata and Global Settings Inputs | 2026-12-16 | **Accepted** | Added SEO/Open Graph/Twitter/JSON-LD metadata and CMS SEO fields in Global Settings |
| [0022](0022-telegram-social-link.md) | Add Telegram Social Link and Wire Social URLs from CMS | 2026-12-16 | **Accepted** | Added Telegram icons to header/footer, Telegram URL admin input, and dynamic social URLs |
| [0023](0023-remove-landing-page-sections-collection.md) | Remove Landing Page Sections Collection from Admin | 2026-12-16 | **Accepted** | Removed Landing Page Sections collection, custom_sections option, Astro schema and rendering |
| [0024](0024-footer-links-collection.md) | Footer Links Content Collection | 2026-12-16 | **Accepted** | Added Footer Links collection in Astro/CMS, seeded active sections, anchor scrolling with header offset |
| [0025](0025-remove-footer-bookings-press-link.md) | Remove Bookings & Press Link from Footer | 2026-12-16 | **Accepted** | Removed static Bookings & Press mailto link and unused footer prop |
| [0026](0026-mobile-hero-cta-stacking.md) | Stack Hero CTAs Vertically on Mobile | 2026-12-16 | **Accepted** | Stacked hero CTA buttons vertically at <=768px |
| [0027](0027-mobile-three-line-hero-title.md) | Three-Line Hero Title on Mobile | 2026-12-16 | **Accepted** | Split hero second title line into two stacked parts at <=768px |
| [0028](0028-hero-title-font-size.md) | Update Hero Title Font Size Clamp | 2026-12-16 | **Superseded** | Changed hero title font-size to clamp(6rem, 13vw, 10.5rem) |
| [0029](0029-mobile-hero-title-font-size.md) | Mobile-Only Hero Title Font Size Clamp | 2026-12-16 | **Accepted** | Supersedes 0028; clamp(6rem, 13vw, 10.5rem) applies only at <=768px |
| [0030](0030-mobile-hero-title-weight.md) | Mobile Hero Title Font Weight | 2026-12-16 | **Accepted** | Set mobile hero title font-weight to 700 at <=768px |
| [0031](0031-hero-editorial-animation.md) | Add Northlight Editorial Hero Animation | 2026-12-16 | **Accepted** | Added staggered headline rise, fade-ins, bg reveal, and magnetic hero CTAs from CodePen |
| [0032](0032-mobile-lightbox-zoom.md) | Mobile Zoom in Enlarged Media Lightbox | 2026-12-16 | **Accepted** | Added pinch/pan/double-tap zoom on lightbox image for mobile |
| [0033](0033-media-visibility-toggle-fix.md) | Fix Media Visibility Toggle Consistency | 2026-12-16 | **Accepted** | Added explicit enabled flags to media/merch entries and missing caption admin field |
| [0034](0034-hero-settings-collection.md) | Move Hero Settings to Dedicated Admin Collection | 2026-12-16 | **Accepted** | Created Hero Settings collection; Global collection now holds global + theme |
| [0035](0035-github-cms-backend.md) | GitHub Backend for Decap CMS | 2026-12-18 | **Accepted** | Switched Decap CMS backend from git-gateway to GitHub with main branch and repo placeholder |
| [0036](0036-upgrade-astro-typescript-and-patch-advisories.md) | Upgrade Astro and TypeScript and Patch Dependency Advisories | 2026-12-18 | **Accepted** | Upgraded Astro 7.5.2 + TypeScript 7.1.2, overrode vulnerable css-select/css-what, requires Node >=22.23.4 |
| [0037](0037-github-pages-deployment.md) | Deploy Static Site to GitHub Pages | 2026-12-18 | **Superseded** | Added Actions deployment; its custom-domain configuration was replaced before publication |
| [0038](0038-github-pages-project-site.md) | Use GitHub Pages Project URL Until Domain Is Acquired | 2026-12-18 | **Accepted** | Publish at kostyashey.github.io/metamorphossis with Astro base-path support |
