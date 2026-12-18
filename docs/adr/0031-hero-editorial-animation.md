# ADR 0031: Add Northlight Editorial Hero Animation

- **Status**: Accepted
- **Date**: 2026-12-16
- **Deciders**: AI Agent, User

## Context and Problem Statement
The user requested adding the hero animation from CodePen "Northlight: Editorial Hero" (`codepen.io/thugbunny/pen/YPZgQYN`) to the site hero.

## Decision Drivers
- **Editorial Motion**: Staggered line-reveal headline, fade-in copy/CTAs, soft background reveal.
- **Interaction**: Magnetic pointer-following hero CTA buttons from the pen.
- **Accessibility**: Respect `prefers-reduced-motion` (global reduced-motion rule now zeroes animation delays too).

## Decision Outcome
Adapted the pen's motion system to the existing hero:
1. Wrapped hero title lines in `.hero-word-inner` elements clipped by `.hero-word` (`overflow: hidden`) and animated them rising from `translateY(105%)` with staggered delays (`heroRise`).
2. Added fade-in entrance animations (`heroFade`) for the top header, hero eyebrow, slogan, description, and CTA group.
3. Added a soft scale/opacity reveal (`heroBgReveal`) for the hero background image.
4. Added the pen's magnetic CTA pointer effect on `.hero-cta-group .btn` using CSS `translate` variables and a small guarded inline script (skips touch pointers and reduced-motion users).
5. Added shared `--ease` timing token (`cubic-bezier(0.2, 0.7, 0.1, 1)`).

## Implementation Changes
- `src/pages/index.astro`: Title line inner wrappers, hero magnetic button script.
- `src/styles/page.css`: Hero rise/fade/background keyframes, delays, magnetic CTA transitions.
- `src/styles/header.css`: Header fade-in animation.
- `src/styles/global.css`: Added `--ease` token and `animation-delay: 0s` in reduced-motion mode.

## Consequences
### Positive
- Hero has the same polished entrance choreography and interactive CTA feel as the reference pen.
- Works with the existing three-line mobile title and CMS-configured hero text.
- Fully disabled for reduced-motion preferences.

### Negative / Trade-offs
- The pen's separate sticky scroll-reveal image section was not added because this site already has a full-viewport hero background; only the hero motion was adapted.
