# WebGL Module Recovery Notes

Generated: 2026-06-30

## Summary

Static bundle analysis recovered the important custom WebGL code paths. The extracted code is enough to rebuild the landing WebGL modules in maintainable Three.js components. Chrome DevTools MCP is still recommended later for runtime shaderSource/FBO validation, but the production chunks contain readable shader strings and scene parameters.

## Custom WebGL Chunks

| Module | Chunk | CSS | Purpose |
|---|---|---|---|
| Landing hero cards | `Nuq5qwIZ.js` | `Landing1IntroWebGl.BOCMvKyh.css` | Nine card textures moving along a circular curve using Three.js Flow-style path deformation |
| Section 2 get seen | `DP0KKhAu.js` | `Landing2GetSeenWebGl.RmO3LY2-.css` | Single image plane with bend reveal and optional mouse bubble displacement |
| Section 9 testimonials | `DkXlJO7O.js` | `Landing9TestimonialsWebGl.RzTllNCW.css` | Review images placed on curved geometry with drag/navigation state |
| Section 5 card/nexus | `C6puAR5C.js` + `DUxOTfN7.js` + `CRzV2p0b.js` | `Landing5NexusWebGl.DUcfhe4o.css` | Two card images on curved planes with progress-driven vertical movement/camera parallax |
| Section 7 connectory | `qquLCMVA.js` + `C4ipafMf.js` + `si6jlswl.js` | `Landing7ConnectoryWebGl.Bm0q7C44.css` | Large connectory image on curved surface with scroll progress and pointer camera parallax |

## Hero Flow Scene

Evidence:

- Snippet: `docs/recovery/shaders/Nuq5qwIZ-Landing1IntroWebGl.js.txt`
- Shader: `docs/recovery/shaders/Nuq5qwIZ-1.glsl`, `docs/recovery/shaders/Nuq5qwIZ-2.glsl`
- Resources: `/images/landing/1.intro/webgl/Card-1.png` through `Card-9.png`

Scene facts:

- Creates two renderers/scenes on the same container: one backing brown silhouette layer and one foreground textured card layer.
- Camera: fov `28`, position `[0,-14,-70]`, rotation approximately `[-192deg,0,-25deg]`, mobile z rotation `-38deg`.
- Geometry: plane/card dimensions `9 x 12.6`, segments `10 x 1`.
- Curve: custom circle curve with scale `15`.
- Movement: each card is wrapped in Flow helper and offset by `index / cardCount`; each frame calls `moveAlongCurve(deltaTime * -5e-5)`.
- Visual role: continuous rotating ribbon of cards behind/in front of huge FOLLOW.ART typography.

## Section 2 Get Seen Scene

Evidence:

- Snippet: `docs/recovery/shaders/DP0KKhAu-Landing2GetSeenWebGl.js.txt`
- Shader: `docs/recovery/shaders/DP0KKhAu-1.glsl`
- Resource: `/images/landing/2.get-seen/image.png`

Shader facts:

- Uniforms: `mousePos`, `progressStart`, `progressEnd`, `radius`.
- Uses bend reveal over Y axis; progress changes y/z with `cos` and `sin`.
- Has optional `USE_MOUSE` branch that adds z displacement near pointer, using `BUBBLE_AMOUNT=0.2`, `BUBBLE_RADIUS=0.9`.

## Section 5 / 7 Curved Image Plane Scenes

Evidence:

- Section 5 snippet: `docs/recovery/shaders/C6puAR5C-Landing5NexusWebGl.js.txt`
- Section 7 snippet: `docs/recovery/shaders/qquLCMVA-Landing7ConnectoryWebGl.js.txt`
- Shared vertex shaders: `docs/recovery/shaders/CRzV2p0b-1.glsl`, `docs/recovery/shaders/C4ipafMf-1.glsl`
- Fragment shaders: `docs/recovery/shaders/CRzV2p0b-2.glsl`, `docs/recovery/shaders/si6jlswl-1.glsl`

Scene facts:

- Both use image texture planes whose vertices are mapped to curved surfaces.
- Uniform group: `progress`, `progressScale`, `offset`, `radius`, plus `alpha/imageTexture`.
- Section 5 uses two image textures: `/images/landing/3.nexus/card-1.png` and `card-2.png`.
- Section 7 uses `/images/landing/7.connectory/image.png` with radius around `6.3`, desktop position `[-12.4,-3.6,8.8]`, rotation `[0.24,1.95,-0.04]`, scale `4`.
- Camera parallax follows pointer/in-view x/y values around a virtual orbit.

## Section 9 Testimonials Scene

Evidence:

- Snippet: `docs/recovery/shaders/DkXlJO7O-Landing9TestimonialsWebGl.js.txt`
- Shader: `docs/recovery/shaders/DkXlJO7O-1.glsl`
- Resources: `/images/landing/9.testimonials/Review-1.png` through `Review-8.png`

Scene facts:

- Uses review screenshots as textures on curved cards.
- CSS exposes drag/navigation states: `.is-dragging`, `.landing-9-testimonials-webgl__navigation`, `.is-disabled`.
- Needs further runtime interaction audit for drag behavior and previous/next state.

## Risks / Follow-Up

- Current extraction is static, not runtime shaderSource interception.
- Three.js vendor shader snippets were extracted too; keep only landing-specific shader files during source reconstruction.
- Final parity should validate: camera positions, canvas sizes, scroll progress mapping, pointer parallax, and alpha/color-space handling.
- If Chrome DevTools MCP becomes available, rerun with pre-boot WebGL interception and compare actual compiled shaderSource against these static files.
