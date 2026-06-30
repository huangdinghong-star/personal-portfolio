# FOLLOW.ART Recovery

This repository is a recovery workspace for the deployed FOLLOW.ART website.

The first recovered version is a static snapshot reconstructed from the live production site at `https://follow.art/`.
It preserves the production Nuxt asset paths so the site can be served locally or from any static host.

## What Is Recovered

- `public/index.html` - cleaned production HTML snapshot
- `public/_nuxt/` - captured Nuxt JavaScript and CSS bundles
- `public/_ipx/` - captured optimized image assets
- `public/fonts/` - captured production fonts
- `public/images/` and `public/manifest/` - additional public assets
- `recovered/capture/` - raw browser capture, manifest, and screenshots
- `tools/` - capture, cleanup, and local static server scripts

Cloudflare challenge and beacon scripts are removed from the local snapshot. Email-protection markup is decoded into normal `mailto:` links.

## Run Locally

Exact production snapshot:

```bash
pnpm start
```

The local server runs at:

```text
http://localhost:4173/
```

If `pnpm` is unavailable, use Node directly:

```bash
node tools/static-server.js
```

Maintainable Vue source reconstruction:

```bash
node tools/run-vite.js --config source/vite.config.js --host 127.0.0.1
```

On this Windows machine, you can also run:

```bat
tools\dev-source.cmd
```

The source dev server runs at:

```text
http://127.0.0.1:5173/
```

Build the source reconstruction:

```bash
node tools/run-vite.js build --config source/vite.config.js
```

or:

```bat
tools\build-source.cmd
```

## Rebuild The Static Snapshot

The raw capture is stored in `recovered/capture`. To regenerate `public` from that capture:

```bash
pnpm run build:snapshot
```

## Capture Again From Production

This uses Playwright Core with the local Microsoft Edge executable:

```bash
pnpm run capture
pnpm run build:snapshot
```

Network access and browser launch permissions may be required. The captured files are written inside this D drive project directory.

## Current Status

There are now two recovered outputs:

1. `public/` is the exact static production snapshot and should be used as the safest immediate fallback/deployable artifact.
2. `source/` is a maintainable Vue/Vite reconstruction with componentized landing sections and first-pass Three.js WebGL recreations.

The source version builds successfully and has automated screenshot evidence in `docs/recovery/source-audit/`.
