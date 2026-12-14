# Portfolio Progress

## Done
- Reviewed `AGENTS.md`, `~/github-profile/src/content.mjs`, and `readme-layout-v8.html`.
- Built and iterated on interactive layout & 3D mockups (v1 options + v2 Exploded 3D Broadcast with hover-to-tune TV, scroll convergence, 16:9 project screenshot frames, background-removed hologram cutouts, and clean static 390px phone view).
- Agreed on Approach A (Vite + React + TypeScript + lazy-loaded Three.js, 2-step build).
- Wrote and got MJ's approval on the design spec (`docs/superpowers/specs/2026-12-14-portfolio-site-design.md`).
- Wrote the 6-task implementation plan (`docs/superpowers/plans/2026-12-14-portfolio-site.md`) covering Step 1 (working responsive site + README screenshots) and Step 2 (lazy-loaded Three.js 3D layer).

- Completed Task 1 (Scaffold, Broadcast CSS tokens, `src/content.ts`, hologram cutouts, anti-goal Vitest suite, clean Vite build — reviewed & approved, commit `c69adc8`).
- Completed Task 2 (Fetched & optimized all 4 real project screenshots from public READMEs into `public/screenshots/*.webp`, verified with `tests/assets.test.ts` — commit `5ebc81f`).
- Completed Task 3 (Exploded 3D Hero, hover/focus-to-tune CRT TV, scroll convergence, transparent background holograms, static phone/reduced-motion fallback — reviewed & fixed, commits `97bb6d1`, `01dd41f`).
- Completed Task 4 (Tonight's Programme with 16:9 README screenshots + 3D tilt/focus, Toolbox Control Room, AI Honesty, Sign-Off Footer, `14/14` tests passing, clean Vite build, desktop `1280×860` & phone `390px` browser screenshots captured & verified — reviewed & approved, commit `6ce75de`).
- Completed Task 5 (Step 2: lazy-loaded Three.js WebGL `Broadcast3DCanvas` + `WebGLErrorBoundary`, code-split into separate async chunk `Broadcast3DCanvas-*.js`, `.holo-left` positioning polish, `webglcontextlost` cleanup fix — `21/21` tests passing).
- Completed Task 6 (Final desktop `1280×860`/`1280×2600` & phone `390px` verification: confirmed Three.js chunk loads on desktop and is **never requested** on 390px phone; all 4 real README screenshots and transparent hologram cutouts verified).

- Enlarged hero proportions & layered 3D canvas cleanly behind the TV (`1f41f2a`).
- Added GitHub Pages deployment workflow (`.github/workflows/deploy.yml`) and published to `https://mj-baltasar-developer.github.io/`.

## Next
- Optional: wire `https://mj-baltasar-developer.github.io/` into `~/github-profile/src/content.mjs` (`links.portfolio`) and rebuild the GitHub profile README.

## Session Log
- 2026-12-14: Designed, planned, built, reviewed, and verified the complete 2-step Broadcast portfolio site locally (Step 1 responsive static-first site + Step 2 lazy-loaded Three.js 3D layer; `21/21` tests passing, zero remote push).
