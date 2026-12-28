# Portfolio Progress

## Now
Professional redesign, approved by MJ and published from `main` on 2026-12-27.
- Text, projects, jobs and logos are all in `src/content.ts`. Page parts are in `src/components/`, all styling is in `src/styles/site.css`.
- MJ decided not to show dates for the four jobs. Do not ask again.
- Three.js and the TV, remote and channel code are removed. They remain in Git history before this change.
- Pondo has a "Look inside" 3D view in `src/components/pondo-inside/`. Three.js loads only when it is opened. Phones and reduced motion get a still version. Its texts describe Pondo's real code, so recheck `layers.ts` when Pondo changes.
- DAGUI has the same kind of view in `src/components/dagui-inside/`, built from its own lockfile. Both share `src/components/inside/InsideProject.tsx`. Recheck `steps.ts` when DAGUI changes, and rebuild `graph.json` with `scripts/dagui-graph.cjs`.
- Next idea, not started: collecting tech logos as 3D tokens. Rule: 3D is a bonus, never a gate before the work.
- The four mockups are in the `portfolio-repo-professional` folder on MJ's PC, not committed. Never merge them.
- Everything below this section, except the last log line, describes the older TV version.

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
- Designed, planned, and implemented the **Full-Viewport CRT TV + Tactile 3D-Tilted Remote + CV Dossier** upgrade:
  - Spec: `docs/superpowers/specs/2026-12-18-tv-remote-cv-design.md`
  - Plan: `docs/superpowers/plans/2026-12-18-tv-remote-cv.md`
  - Added verified CV details (Salenga Law Firm Linux/Docker/CI/CD/Rust only, Lamina Studios, TJB Achacon Store, BG Communication Services, Eatsplorer, MayonMergeTD, Bicol University, GDGoC, ACCESS) across `CH 01–04` and scrollable `#dossier` section (`DossierSection.tsx`).
  - Built full-viewport `CrtTv.tsx` + `CrtAmbientCanvas.tsx`: starts powered OFF, CRT warm-up/power-off animations, live Home static (`CH 00`), channel-switch static snow & phosphor transition, unified `CH 04` card border styling, uncropped `object-fit: contain` project screenshots, and distinct per-channel color themes & ambient background animations (`DAGUI`, `AgentCompGUI`, `Moss-Run`, `Kaioken-AG`).
  - Built `BroadcastHero.tsx` with the 3-beat Telltale-style opening (TV entrance → tactile 3D-tilted `MJ-60` remote + stylized atomic-age reaching hand → pulsing `[ ⏻ ] PRESS THE REMOTE` prompt, `↻ REPLAY INTRO`, keyboard shortcuts `P`/`0–8`/`↑`/`↓`/`Home`, and static mobile/reduced-motion mode).
  - Verified `16/16` Vitest tests passing (including expanded anti-goal checks) and clean production build (`82.70 kB` gzip JS, `8.16 kB` gzip CSS).

## Next
- Ready to sync with remote and push to GitHub Pages (`https://mj-baltasar-developer.github.io/`) upon MJ's sign-off.

## Session Log
- 2026-12-14: Designed, planned, built, reviewed, and verified the complete 2-step Broadcast portfolio site locally (Step 1 responsive static-first site + Step 2 lazy-loaded Three.js 3D layer; `21/21` tests passing, zero remote push).
- 2026-12-18: Designed, planned, built, and polished the Full-Viewport CRT TV + Tactile 3D-Tilted Remote + Telltale Intro + Broadcast Dossier (CV) upgrade locally (`16/16` tests passing, clean Vite build, zero remote push).
- 2026-12-27: Redesigned the site around shipped projects after comparing four mockups (MJ chose D). 23 tests pass, production build checked in Chrome at six widths, no axe violations on desktop or phone, all project links return 200. MJ approved publishing.
- 2026-12-27: Added the "Look inside" 3D view to Pondo after MJ approved a mockup.
- 2026-12-27: Added the DAGUI 3D view after MJ approved a mockup, and corrected the claim that all of its scanning works offline.
- 2026-12-29: Added Roxas, removed AgentCompGUI and put the strongest projects first. 35 tests pass, build checked in Chrome on desktop and phone. MJ approved publishing.
