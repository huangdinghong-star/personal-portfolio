# Source Reconstruction Roadmap

Generated: 2026-06-30

## Recovery Principle

Keep the production static snapshot as a deployable safety net while rebuilding maintainable source in parallel. Do not delete or rewrite the snapshot until each reconstructed module visually passes against it.

## Recommended Project Shape

Create a Nuxt/Vue source tree beside the static snapshot:

```text
app/
  app.vue
  pages/index.vue
  components/
    layout/PromoHeader.vue
    layout/FixedJoinButton.vue
    landing/LandingIntro.vue
    landing/LandingHowItWorks.vue
    landing/LandingTestimonials.vue
    landing/LandingCentralize.vue
    landing/LandingCardProduct.vue
    landing/LandingAudienceSupport.vue
    landing/LandingConnectory.vue
    landing/LandingJoinUs.vue
    webgl/Landing1IntroWebGl.vue
    webgl/Landing2GetSeenWebGl.vue
    webgl/Landing5NexusWebGl.vue
    webgl/Landing7ConnectoryWebGl.vue
    webgl/Landing9TestimonialsWebGl.vue
  composables/
    usePointerProgress.ts
    useInviewProgress.ts
    useThreeScene.ts
    useFixedSignUpButton.ts
  assets/styles/
    base.css
    themes.css
    typography.css
    layout.css
    landing.css
  shaders/
    flow-curve.vert
    curved-image.vert
    curved-image.frag
    get-seen.vert
    get-seen.frag
public/
  ...production assets retained...
```

## Module Order

| Phase | Module | Why This Order | Validation |
|---:|---|---|---|
| 1 | Base layout, typography, theme variables, header, fixed Join button | Establish global look and scroll shell first | Compare hero/header and footer static layout |
| 2 | `LandingJoinUs` + footer + image trail | Mostly DOM/CSS; good first component extraction | Compare `090.png` and `100.png` |
| 3 | `LandingCentralize` and card flip grid | DOM/CSS interactions; no WebGL dependency | Compare `038.png`; test hover flip |
| 4 | `LandingAudienceSupport` carousel | DOM/CSS animation; moderate complexity | Compare `064.png`; verify loop pause/hover |
| 5 | `LandingIntro` DOM + hero WebGL | Highest brand impact; needs Flow curve port | Compare `000.png`; verify card ribbon motion |
| 6 | Section 2 Get Seen WebGL | Needs bend and mouse displacement shader | Compare `012.png`; test pointer response |
| 7 | Section 5/7 curved image WebGL | Shared reusable curved-image scene | Compare `050.png` and `078.png` |
| 8 | Section 9 testimonials WebGL | Needs drag/navigation behavior | Compare `025.png`; test prev/next/drag |
| 9 | Remove production-bundle dependency | Only after reconstructed source is equivalent | Build fresh Nuxt output and compare full staged audit |

## Verification Workflow

For every phase:

1. Run local source version.
2. Capture screenshots at the same viewport `1440x1200`.
3. Compare against `docs/recovery/visual-audit/local/*.png` and `recovered/capture/screenshot.png`.
4. Fix layout/animation differences before moving to next phase.
5. Commit a Git checkpoint with a descriptive message.

## Acceptance Criteria

- Page structure and text match the production snapshot.
- Header, fixed Join CTA, cookie banner, and footer behave like production.
- Desktop first: `1440x1200` screenshots match major composition, spacing, typography, and color.
- Mobile second: add viewport audits after desktop stabilizes.
- WebGL scenes preserve: texture assets, camera, curve radius, progress mapping, pointer parallax, and transparency layering.
- The static snapshot remains runnable until the reconstructed Nuxt app can replace it.

## Known Open Problems

- Direct live production can be blocked by Cloudflare; current reliable baseline is the captured production snapshot.
- Chrome DevTools MCP is not available, so shader runtime interception is not yet done.
- Production chunks include many other app routes (`connectory`, `gift-card`, policy pages). Current recovery scope is the public landing page unless expanded.
- Some original source names are only partially recoverable from chunk/CSS names; reconstructed source will be semantically equivalent, not byte-identical.

## Next Concrete Task

Scaffold a source Nuxt/Vite app in this D drive workspace, configured to reuse `public/` assets, then reconstruct Phase 1: global layout, typography, theme variables, header, fixed Join button, and section shell.
