# ADR 0021: SEO Metadata and Global Settings Inputs

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The site only had basic `<title>` and meta description tags with no canonical URL, Open Graph/Twitter preview metadata, robots directives, or structured data. The user requested SEO information plus CMS inputs to edit it from Global Settings.

## Decision Drivers
- **Search & Social Visibility**: Proper titles, descriptions, canonical URLs, Open Graph, and Twitter Card metadata.
- **CMS Editability**: All SEO values editable under Global Settings in Decap CMS.
- **Safe Defaults**: Missing/empty values fall back to performance/branding defaults.
- **No New Dependencies**: Implement using Astro templates and vanilla metadata.

## Decision Outcome
1. Added `seo` object to `src/data/settings/global.json` with fields: siteName, metaTitle, metaDescription, metaKeywords, author, robots, canonicalUrl, themeColor, ogType, ogTitle, ogDescription, ogImage, ogImageAlt, twitterCard, twitterTitle, twitterDescription, twitterImage, twitterImageAlt.
2. Added matching **SEO & Social Sharing** object fields to the **Global Settings** file entry in `public/admin/config.yml`.
3. Updated `src/layouts/Layout.astro` to render:
   - `<title>`, description, keywords, author, robots, canonical link, theme-color
   - Open Graph tags (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`, `og:locale`)
   - Twitter Card tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`)
   - JSON-LD `PerformingGroup` structured data
4. Relative share image paths are resolved to absolute URLs against `Astro.site`/canonical URL.

## Implementation Changes
- `src/data/settings/global.json`
- `public/admin/config.yml`
- `src/layouts/Layout.astro`

## Consequences
### Positive
- Complete SEO/social metadata controlled from CMS Global Settings.
- Search engines receive canonical URL, robots directive, and structured data.
- Defaults keep output valid if fields are cleared.

### Negative / Trade-offs
- SEO field changes require a site rebuild (static Astro site).
- Default `canonicalUrl` should be updated to the final production domain before launch.
