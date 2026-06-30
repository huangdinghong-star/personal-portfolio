# Source Reconstruction Phase 1 Report

Generated: 2026-06-30

## What Was Built

A maintainable Vue/Vite source reconstruction now exists under `source/` while the exact production static snapshot remains under `public/`.

The source version includes:

- Global app shell and routing-free landing page structure
- Production font reuse from `public/fonts`
- Header/navigation, fixed Join CTA, cookie banner
- Eight landing modules matching the production module order
- DOM/CSS sections for intro, how-it-works, testimonials, centralize, card product, audience support, connectory, join/footer
- Three.js-based WebGL approximation components using captured production assets
- Source screenshot audit script: `tools/source-audit.js`

## Commands

Run source development server:

```bash
node tools/run-vite.js --config source/vite.config.js --host 127.0.0.1
```

Build source version:

```bash
node tools/run-vite.js build --config source/vite.config.js
```

Audit source screenshots:

```bash
node tools/source-audit.js
```

## Verification

- Source dev server: `http://127.0.0.1:5173/`
- Build output: `dist-source/`
- Build status: passing
- Screenshot audit status: passing with 0 local resource failures
- Latest screenshots: `docs/recovery/source-audit/*.png`

## Current Visual Match

The source version now follows the same visual narrative:

1. Orange hero with huge FOLLOW.ART typography, card ribbon, header, cookie banner, fixed Join CTA
2. How-it-works section with curved media and CURATORS/ARTISTS copy
3. Testimonials section with review-card WebGL placeholders
4. Centralize section with large typography and flip cards
5. Card product section with curved card visuals
6. Audience support carousel
7. Connectory section with curved image visual
8. Join/footer section with image trail and footer links

## Known Differences From Production Snapshot

- Hero WebGL is an approximation, not yet the exact Flow curve deformation from the production chunk.
- The production hero blends foreground/background card layers with more precise z-order and brown backing shapes.
- Section overlaps/sticky timing are approximated by fixed section heights; production uses more complex sticky layer composition.
- Testimonials drag/prev/next interactions are not fully rebuilt yet.
- Source scroll height differs from production because production sections overlap/stick rather than simple vertical stacking.
- Mobile-specific layout has only a first-pass responsive treatment.

## Completion Interpretation

There are now two working recovered outputs:

1. `public/` - exact production static snapshot, best for immediate redeployment/fallback.
2. `source/` - maintainable Vue/Vite reconstruction, best for future editing and continued refinement.

The reconstruction is functionally complete as a maintainable first pass and can be iterated module-by-module using the already extracted WebGL notes and production visual audit.
