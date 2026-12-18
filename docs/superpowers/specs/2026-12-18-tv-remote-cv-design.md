# Portfolio Redesign Spec: Full-Viewport CRT TV, First-Person 3D POV Remote & CV Dossier

**Date:** 2026-12-18
**Owner:** MJ Baltasar
**Status:** Draft — awaiting MJ's approval

---

## 1. Intent & Audience

Upgrade the existing 1960s "The Broadcast" portfolio (`https://mj-baltasar-developer.github.io/`) so hiring managers can interactively tune between MJ's **CV details** and **featured projects** using a **3D remote control** beside a **full-viewport Walnut CRT TV**, introduced by a short, skippable **first-person POV opening** (eyes opening → 3D hand grabbing the 3D remote → looking up at the TV → Telltale-style `"PRESS THE REMOTE"` prompt → continuing freely through all channels).

Below the TV hero, the full scrollable page (**Broadcast Dossier (CV)**, **Tonight's Programme**, **Toolbox**, **How I Work**, **Sign-Off Footer**) remains available for fast top-to-bottom skimming.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **First-Person POV Intro (Desktop + motion-enabled):**
  1. **Eyes Opening (`0–1.0s`):** Top/bottom dark eyelid shutters blink open with a brief blur-to-sharp focus pull into the studio view.
  2. **3D Hand Grabs Remote (`1.0–2.0s`):** A stylized, mid-century 3D articulated hand & cuffed forearm (built procedurally in Three.js) reaches in from bottom-right, grasps the 3D retro remote, and lifts it into POV position.
  3. **Look at TV + Telltale Prompt (`2.0s+`):** Camera smoothly frames the huge Walnut CRT TV (powered **OFF**, dark glass, red standby pilot LED) with the 3D remote beside it and a pulsing Telltale-style **`[ ⏻ ] PRESS THE REMOTE`** action prompt (`Click Power` or press `P`).
  4. **Power On & Continue:** Pressing Power animates the 3D thumb pressing the button, fires an IR flash + 3D signal pulse to the TV, triggers the CRT phosphor warm-up bloom onto **`CH 00 · HOME`**, smoothly withdraws the 3D hand so all remote buttons are unobstructed, and hands full channel control to the viewer.
  5. **Skip Intro:** A subtle `SKIP INTRO` button is visible during the 2-second opening so returning visitors can jump straight to the prompt/controls.
- **Full-Viewport CRT TV:** Replaces the old small centered TV + 4 floating corner cards with a large, full-viewport-scale Walnut CRT TV beside the 3D remote so every project channel fits its **16:9 real screenshot**, full description, `Why this stack` / `Under the hood` / `Next` callouts, chips, and Repo/Play links, and every CV channel renders cleanly in a 2-column grid.
- **Live Home Static + Channel-Switch Animation:**
  - `CH 00 · HOME` runs subtle live animated TV static snow + slow atomic starburst behind `NOW PRESENTING · MJ BALTASAR`.
  - Every channel switch fires an IR emitter flash + 3D signal pulse, rotates the TV's physical brass dial, and runs a ~220ms CRT static snow burst + horizontal sync roll.
- **Per-Channel Color Schemes & Ambient Background Animations:**
  - `CH 00 · HOME`: Signature Broadcast teal/mustard + live TV static snow & rotating starburst.
  - `CH 01–04 · CV DOSSIER`: Broadcast teal/navy/mustard + expanding radar rings & oscillating broadcast wave.
  - `CH 05 · DAGUI`: Deep cyber-indigo & electric cyan + drifting 3D-style connected dependency node constellation.
  - `CH 06 · AgentCompGUI`: Dark terminal slate & phosphor emerald/amber + dual-column streaming telemetry bars.
  - `CH 07 · Moss-Run`: Deep moss forest & pixel-lime/gold + side-scrolling pixel spores & runner ground dashes.
  - `CH 08 · Kaioken-AG`: Deep crimson aura & fiery red/gold + rising Kaioken energy sparks.
- **CV Content Integration (Broadcast Dossier):**
  - Pull verified details from MJ's Developer CV into both `CH 01–04` on the TV and a scrollable **Broadcast Dossier** section (`#dossier`) below the hero:
    - **Experience (`CH 01`):** Salenga Law Firm — Programmer *(Debian Linux, Docker, CI/CD pipelines, Rust training & ECDSA cryptography library ONLY)*; Lamina Studios, LLC — AI Engineering Intern (Python OSRM/NetworkX Dijkstra & A*, Folium, TensorFlow/OpenCV/Scikit-learn CV pipelines); TJB Achacon Store — Frontend Developer (PlaSystem retail inventory & POS UI, live analytics dashboards); BG Communication Services — IT Support & Infrastructure Operations Assistant (~4 years part-time, sysadmin & outage restoration).
    - **Research & Game Jam (`CH 02`):** Eatsplorer — AI-Powered Food Discovery Chatbot (2× Best Paper IEET, React/Vite, FastAPI, RASA, SQLite, ~40k reviews, fine-tuned DeBERTa v3 macro F1 0.9699, SUS 79.60 / 87.1% satisfaction); MayonMergeTD — Programmer & Pixel Artist (1st Runner-Up, Mythical Bicol Game Jam 2025, Godot, 14-tier entity state machine & 14 creature animations).
    - **Education & Awards (`CH 03`):** Bicol University, College of Science — BS in Computer Science, Dean's Lister 1st & 2nd Sem SY 2025–2026, Service Awardee 2022–2024; 2× Best Paper (Eatsplorer), 1st Runner-Up RSTF Research Expo Ideathon (2026), 1st Runner-Up Mythical Bicol Game Jam (2025), Finalist Ai.Ideas (2025).
    - **Leadership (`CH 04`):** Google Developer Groups on Campus (GDGoC) — Co-Lead (2025–2026) & CTO (2024–2025); ACCESS Student Consortium — Technical Committee Head (2024–2025) & Creatives Committee Head (2023–2024).

### Non-Goals & Anti-Goals
- **Zero forbidden terms (`AGENTS.md` + `tests/content.test.ts`):** No mentions of payments, paywalls, XBTPay, Bitcoin, Lightning, `moreinlaw`, or `bicol-u.edu.ph`.
- **No personal phone number** on the public site (keep Makati, Metro Manila + `mjbaltasar0428@gmail.com` + GitHub + LinkedIn).
- **No external heavy `.glb`/3D model downloads** — the 3D remote and 3D POV hand are built procedurally in Three.js so the lazy-loaded chunk stays fast and palette-consistent.
- **No WebGL on phones (`<768px`) or `prefers-reduced-motion`:** Three.js is never requested on mobile/reduced-motion; they skip the POV eyelids/3D hand intro and render the crisp tap-friendly CSS remote strip below the TV.
- **No public push/deploy without MJ's explicit sign-off.**

---

## 3. Approaches Considered

1. **Approach A (Selected) — Procedural Three.js 3D Retro Remote & 3D POV Hand beside DOM CRT TV**
   - Real volumetric 3D remote and 3D POV hand rendered in the lazy-loaded Three.js WebGL canvas (`Remote3DScene.tsx`), with `Raycaster` button clicks, physical button depression, IR emitter flash, and a 3D IR signal pulse to the TV.
   - The CRT TV screen (`CrtTv.tsx`) stays real HTML/CSS + lightweight 2D `<canvas>` for static/ambient channel animations so all CV bullets, screenshots, and Repo/Play links remain razor-sharp, selectable, and accessible.
   - Accessible keyboard mirror (`P` for Power, `0–8` for channels, `↑`/`↓` for `CH ▲/▼`, `Home` for `CH 00`) and full tap-friendly CSS remote fallback on phones/reduced-motion.
   - *Why selected:* Delivers a genuine volumetric 3D remote + 3D POV hand while keeping CV/project text sharp and fast.
2. **Approach B (Rejected) — CSS 3D-Transformed Remote + Three.js Rings Only**
   - Faster to build, but reads as a 2.5D card and cannot render a convincing 3D POV hand grabbing the remote.
3. **Approach C (Rejected) — Full WebGL TV + Remote**
   - Unifies everything in WebGL, but blurs CV/project text on textures and breaks native clickable links/selection inside the TV screen.

---

## 4. Architecture & File Map

- `src/content.ts`: Add typed `cv` data (`location`, `experience`, `research`, `education`, `awards`, `leadership`) and `channels` metadata (`theme`, `ambientMode`) while preserving existing `slots`, `toolbox`, `links`, and anti-goal invariants.
- `src/components/BroadcastNav.tsx`: Add `DOSSIER` nav link (`#dossier`) and wire live `ON AIR` / `STANDBY` indicator to TV power state.
- `src/components/CrtAmbientCanvas.tsx` *(new)*: Lightweight 2D `<canvas>` inside the CRT screen driving both the subtle/burst TV static snow and the 6 per-channel ambient background animations (disabled when `isStatic` / reduced motion).
- `src/components/CrtTv.tsx`: Upgraded full-viewport Walnut CRT TV with power-off state, CRT warm-up bloom / power-off collapse animations, channel-switch static + sync roll, per-channel theme tokens (`data-theme`), Home view, 2-column CV views (`CH 01–04`), and 2-column Project views with 16:9 screenshots + extras + action links (`CH 05–08`).
- `src/components/Remote3DCanvas.tsx` *(new, lazy-loaded)*: Procedural Three.js 3D Retro Remote + stylized 3D POV hand & cuffed forearm. Drives the POV grab animation, thumb press on Power, smooth hand withdrawal, pointer-follow tilt, raycasted 3D button hover/click with physical depression, IR LED flash, and glowing 3D IR pulse toward the TV.
- `src/components/BroadcastHero.tsx` *(replaces/evolves `ExplodedHero.tsx`)*: Coordinates the POV eyelid opening overlay, `SKIP INTRO` control, Telltale-style `[ ⏻ ] PRESS THE REMOTE` prompt, keyboard controls (`P`, `0–8`, `↑`/`↓`, `Home`), desktop 3D remote mount, and mobile/reduced-motion tap-friendly CSS remote fallback.
- `src/components/DossierSection.tsx` *(new)*: Scrollable **Broadcast Dossier (CV)** section (`#dossier`) below the hero, styled in the Broadcast card language.
- `src/App.tsx`: Connects TV power state, active channel (`0–8`), `BroadcastNav`, `BroadcastHero`, `DossierSection`, `ProgrammeSection`, `ToolboxSection`, `AboutSection`, and `SignOffFooter`.
- `tests/`: Update and expand Vitest unit/anti-goal/lazy-loading tests to verify CV data integrity, zero forbidden terms (`payment`, `payments`, `xbtpay`, `paywall`, `bitcoin`, `lightning`, `bicol-u.edu.ph`, phone number), TV power/channel transitions, keyboard controls, and zero Three.js loading on mobile/reduced-motion.

---

## 5. Verification Plan

1. `npm test` — all Vitest suites pass (including expanded anti-goal & TV/remote interaction tests).
2. `npm run build` — clean `tsc --noEmit` + Vite production build with `Remote3DCanvas` code-split into a separate lazy chunk.
3. Browser verification on Desktop (`1280×800`) and Phone (`390×844`): verify POV intro, Power ON/OFF, all 9 channels (`CH 00–08`) with distinct themes & ambient animations, 3D remote clicks, and clean mobile static fallback without loading Three.js.
