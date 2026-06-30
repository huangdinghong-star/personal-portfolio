# FOLLOW.ART Site Map And Visual Baseline

Generated: 2026-06-30

## Baseline Sources

- Primary static production evidence: `recovered/capture/live.html`
- Primary production screenshot: `recovered/capture/screenshot.png`
- Local reconstructed snapshot: `public/`
- Local verification screenshot: `recovered/local-screenshot.png`
- Multi-stage local screenshots: `docs/recovery/visual-audit/local/*.png`

## Important Constraint

A later direct live audit of `https://follow.art/` was blocked by Cloudflare challenge pages. The live audit folder therefore does **not** represent the real website UI. Use the earlier successful capture under `recovered/capture/` as the production baseline unless Cloudflare is disabled or a browser session with trusted cookies is supplied.

## Top-Level Page Modules

| Order | Module | Approx Top | Approx Height | Role |
|---:|---|---:|---:|---|
| 1 | `intro` | 0 | 1200 | Hero: orange background, huge FOLLOW.ART type, WebGL card carousel, header/nav, fixed Join CTA, cookies banner |
| 2 | `section-2` | 1282 | 1425 | How it works: video preview and large CURATORS / ARTISTS typography |
| 3 | `section-9` | 2400 | 1532 | Testimonials: WebGL review cards, previous/next controls, description |
| 4 | `section-4` | 3682 | 1425 | Centralize: large typography and flip cards |
| 5 | `section-5` | 4800 | 1991 | Card product: WebGL card visual and text blocks |
| 6 | `section-3` | 6553 | 1435 | Audience support: horizontal member carousel/cards |
| 7 | `section-7` | 7675 | 1930 | Connectory: WebGL large directory visual and CTA |
| 8 | `section-10` | 9370 | 1367 | Join us and footer: CTA, footer nav, social links, credits |

## Canvas / WebGL Inventory

Local runtime reports 6 canvas elements:

| Index | Position | Client Size | Likely Role |
|---:|---|---|---|
| 1 | top 0 left 0 z-index -1 | 1440x1200 | Hero/intro background or card scene backing layer |
| 2 | top 0 left 0 z-index auto | 1440x1200 | Hero/intro card scene foreground layer |
| 3 | top ~1327 left -12 | 624x387 | Section 2 media decoration / video preview WebGL |
| 4 | top ~2516 left 15 | 657x445 | Section 9 testimonials WebGL cards |
| 5 | top ~4924 left 200 | 657x445 | Section 5 card product WebGL |
| 6 | top ~7849 left 0 | 657x445 | Section 7 connectory WebGL |

## Visual Verification Files

Local staged screenshots:

- `docs/recovery/visual-audit/local/000.png` - hero
- `docs/recovery/visual-audit/local/012.png` - section 2 transition area
- `docs/recovery/visual-audit/local/025.png` - testimonials / centralize boundary
- `docs/recovery/visual-audit/local/038.png` - centralize cards
- `docs/recovery/visual-audit/local/050.png` - card product section
- `docs/recovery/visual-audit/local/064.png` - audience support carousel
- `docs/recovery/visual-audit/local/078.png` - connectory section
- `docs/recovery/visual-audit/local/090.png` - join/footer approach
- `docs/recovery/visual-audit/local/100.png` - footer/end state

## First Reconstruction Finding

The static snapshot preserves the production Nuxt runtime and asset paths closely enough to render the first screen correctly. The next step is not visual guesswork; it is extracting module/component boundaries from the production bundles and rebuilding source around the observed modules above.
