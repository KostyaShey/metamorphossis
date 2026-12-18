# ADR 0003: Adoption of Wix Performing Arts Visual Template (#2486)

- **Status**: Accepted
- **Date**: 2026-12-15
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested to model the visual design, layout, typography, section flow, and interactive styling directly after the Wix Performing Arts template (#2486 / "Feta Morgana"), adapting its high-glamour, theatrical, high-contrast aesthetic for the "Metamorphossis" dance performance.

## Design Archetype & Key Elements
1. **Typography**:
   - Primary Display & Headings: `Poppins` (Bold / SemiBold / Black) loaded via Google Fonts.
   - Massive hero scale (`font-size: clamp(4rem, 12vw, 9rem)` / 135px display font) with stacked split title ("META" / "MORPHOSIS").
   - Wide tracking (`letter-spacing: 0.15em - 0.25em`) on eyebrow texts and subtitles ("FROM THE HOUSE OF...", "A CONTEMPORARY DANCE PRODUCTION").
2. **Color Palette**:
   - Background: Pitch Black (`#050505` / `#000000`).
   - Primary Accent: Neon / Hot Magenta Pink (`#ea4686`).
   - Secondary Accent: Royal Violet / Deep Purple (`#4b2086`).
   - Highlights & Badges: Golden Yellow (`#facd66`).
   - Soft Accents / Tints: Pale Blue-Lavender (`#eaf3ff`) and Soft Pink (`#fddce5`).
   - Text: High contrast Pure White (`#ffffff`) and Muted Grey (`rgba(255, 255, 255, 0.7)`).
3. **Section Architecture**:
   - **Header**: Fixed/sticky navigation with brand logo, main section anchor links, social icons, and prominent high-contrast CTA button ("GET TICKETS" / "BOOK ME").
   - **Hero**: Stacked monumental typography, performer staging photo, social links bar, and slogan banner ("LET THEM HAVE IT").
   - **Upcoming Events / Tour Dates**: Chronological performance schedule with date badge, show title, venue, location, and high-contrast "RSVP" / "TICKETS" action buttons.
   - **Merch & Editions ("FIERCE MERCH")**: 4-column product grid with product cards, badge ribbons, prices, and "SHOP ALL" button.
   - **About / Concept ("FEELING THE FANTASY")**: Two-column layout featuring an embedded video/teaser player ("Play Video") and narrative synopsis.
   - **Media Gallery ("MEDIA")**: High-impact photo grid featuring performance imagery sourced from `/material/`.
   - **Newsletter ("STAY UP TO DATE")**: Soft lavender subscription card with email input and high-contrast submit button.
   - **Footer**: Store policies, FAQ links, copyright, and Decap CMS Studio access.

## CMS & Data Modeling Integration
- The Decap CMS schemas in `public/admin/config.yml` and Astro Content Collections in `src/content.config.ts` are expanded to support:
  - `events` collection (`src/content/events/*.md`): Tour dates, venue, location, ticket link, RSVP status.
  - `merch` collection (`src/content/merch/*.md`): Items, price, image, ribbon tag.
  - `gallery` collection (`src/content/gallery/*.md`): Production photo showcase.
  - `sections` collection (`src/content/sections/*.md`): Rich text sections (Hero, About, etc.).
- Performance photography in `/material/` is made available to the web frontend under `public/assets/images/`.

## Consequences
### Positive
- Delivers a visually striking, theatrical, and high-impact landing page tailored for dance and performing arts.
- Preserves 100% of the underlying lightweight architecture (Astro + Decap CMS + Vanilla CSS) without adding bloated JS dependencies or heavy runtime libraries.
- Establishes modular CMS schemas ready for the user to insert finalized content and copy in future turns.
