# Recovery Journal

Project: FOLLOW.ART source recovery
Workspace: D:\黄定红\Documents\个人作品集
Started: 2026-06-30

## Goal

Recover a maintainable project from the deployed production site at https://follow.art/ after local source loss.

## Current Baseline

A static production snapshot has been captured and rebuilt under `public/`.
The snapshot runs locally via `node tools/static-server.js` at `http://localhost:4173/`.

## Known Technology Signals

- Production framework: Nuxt/Vue, detected from `_nuxt` assets, `window.__NUXT__`, and Nuxt payload markers.
- Assets: Nuxt JS/CSS chunks, `_ipx` optimized images, OTF fonts, SVG sprite.
- Visual style: high-motion landing page with large typography, orange/black/white palette, WebGL card animations, scroll narrative sections.

## Recovery Strategy

1. Preserve exact production snapshot for fallback and deployability.
2. Build evidence documents: visual states, modules, resources, bundle maps, animation/WebGL findings.
3. Reconstruct maintainable source module-by-module.
4. Validate each phase by running locally and comparing screenshots against live production.
5. Commit meaningful checkpoints with Git.

## Tooling Notes

- Playwright Core is installed locally in this D drive workspace.
- Microsoft Edge is used as the browser executable for screenshots and runtime exploration.
- Chrome DevTools MCP is not currently available, so direct shaderSource interception is limited.
- The `web-shader-extractor` skill is still useful for its workflow, but full shader extraction may need DevTools MCP later.

## Checkpoints

- 2026-06-30: Static snapshot generated and verified visually on first screen.
