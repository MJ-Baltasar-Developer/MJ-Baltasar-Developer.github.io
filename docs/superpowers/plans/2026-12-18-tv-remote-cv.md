# Full-Viewport CRT TV, First-Person 3D POV Remote & CV Dossier Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the Broadcast portfolio with a full-viewport Walnut CRT TV (starts powered OFF, warm-up/power-off animations, live Home static, per-channel color themes & ambient background animations, channel-switch static/roll), a procedural Three.js first-person POV 3D hand + clickable 3D retro remote with Telltale `"PRESS THE REMOTE"` opening, and verified CV content across TV channels `CH 01–04` and a scrollable `#dossier` section.

**Architecture:** `src/content.ts` holds all verified CV + project channel data (`CH 00–08`, themes, ambient modes). `CrtTv.tsx` + `CrtAmbientCanvas.tsx` render the full-viewport CRT TV and lightweight 2D canvas static/ambient effects; `Remote3DCanvas.tsx` (lazy-loaded on desktop + motion + WebGL only) renders the procedural Three.js 3D remote + 3D POV hand with raycasted button clicks and IR pulse; `BroadcastHero.tsx` orchestrates the POV eyelid opening, `SKIP INTRO`, Telltale prompt, keyboard controls, and static mobile/reduced-motion CSS remote fallback.

**Tech Stack:** Vite 6, React 19, TypeScript 5.7, Three.js 0.187 (lazy-loaded), Vitest 3 + React Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-18-tv-remote-cv-design.md`

## Global Constraints
- Palette & typography stay locked to `src/styles/tokens.css` (Broadcast navy/teal/sky/orange/red/cream/mustard/walnut; Bungee, Righteous, Space Mono, Josefin Sans).
- Zero forbidden terms anywhere in `src/content.ts` or rendered DOM: `bitcoin`, `lightning`, `moreinlaw`, `bicol-u.edu.ph`, `payments`, `payment`, `xbtpay`, `paywall`, `+63 915`, `624 6643`, and never print raw `mjbaltasar0428@gmail.com` in visible text (only in `mailto:` href).
- Salenga Law Firm stays listed with **only** Debian Linux, Docker, CI/CD pipelines, and Rust/ECDSA cryptography work.
- Three.js (`Remote3DCanvas.tsx`) must be lazy-loaded via `React.lazy` into its own async chunk and **never** mounted when `isDesktop` is false, `prefersReducedMotion` is true, or `supportsWebGL` is false.
- All interactive controls must work via keyboard (`P` for Power, `0–8` for channels, `ArrowUp`/`ArrowDown` for `CH ▲/▼`, `Home` for `CH 00`) and touch on mobile.
- Nothing is pushed or deployed to GitHub without MJ's explicit sign-off.

## Review Focus
- **Channel switching while TV is OFF:** Pressing `0–8`, `ArrowUp`, `ArrowDown`, or remote channel buttons while powered off must be ignored (no crash, TV stays off).
- **Rapid / double-click Power or channel switching:** Rapid toggles must clear previous timers cleanly so the TV never gets stuck in `switching` or `powering-on` state.
- **Skip Intro mid-sequence:** Clicking `SKIP INTRO` during the POV opening must cancel all pending intro timers and jump straight to the ready/prompt state without phantom callbacks firing later.
- **WebGL failure / context loss:** If `WebGLRenderer` throws or loses context, `Remote3DCanvas` falls back cleanly to the DOM tap-friendly remote so desktop users are never left without controls.
- **Mobile & reduced-motion accessibility:** On `<768px` or `prefers-reduced-motion: reduce`, eyelids/3D hand/canvas loops do not run, `h1` `"MJ BALTASAR"` remains accessible, and the CSS remote turns the TV on and switches all 9 channels immediately.

---

### Task 1: Expand `src/content.ts` with Verified CV Data & Channel Themes + Anti-Goal Tests

**Files:**
- Modify: `src/content.ts`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Produces in `src/content.ts`:
  - `export type ChannelTheme = 'broadcast' | 'dagui' | 'agentcompgui' | 'moss-run' | 'kaioken-ag'`
  - `export type ChannelAmbientMode = 'home' | 'cv' | 'dagui' | 'agentcompgui' | 'moss-run' | 'kaioken-ag'`
  - `export interface CvExperienceItem { org: string; role: string; meta: string; summary: string }`
  - `export interface CvResearchItem { name: string; subtitle: string; summary: string }`
  - `export interface CvLeadershipItem { org: string; roles: string; summary: string }`
  - `export interface CvDossier { location: string; experience: CvExperienceItem[]; research: CvResearchItem[]; education: { school: string; degree: string; honors: string }; awards: string[]; leadership: CvLeadershipItem[] }`
  - `export interface TvChannelMeta { id: number; code: string; shortLabel: string; bank: 'home' | 'cv' | 'project'; theme: ChannelTheme; ambientMode: ChannelAmbientMode; projectSlug?: string }`
  - `SiteContent` gains `cv: CvDossier` and `channels: TvChannelMeta[]` (9 entries: `0` Home, `1–4` CV, `5–8` Projects).

- [ ] **Step 1: Write failing tests in `tests/content.test.ts`**
  Add tests asserting:
  - `content.channels` has length 9 (`id` 0..8), with `CH 05–08` mapped to themes `'dagui'`, `'agentcompgui'`, `'moss-run'`, `'kaioken-ag'` and matching `ambientMode`s.
  - `content.cv.experience` has 4 roles including `'Salenga Law Firm'`, `'Lamina Studios, LLC'`, `'TJB Achacon Store'`, `'BG Communication Services'`.
  - `content.cv.research` has `'Eatsplorer'` and `'MayonMergeTD'`.
  - `content.cv.education.school` includes `'Bicol University'`.
  - `content.cv.leadership` has `'Google Developer Groups on Campus (GDGoC)'` and `'ACCESS Student Consortium'`.
  - Expanded forbidden-terms check rejects `['bitcoin', 'lightning', 'moreinlaw', 'bicol-u.edu.ph', 'payments', 'payment', 'xbtpay', 'paywall', '+63 915', '624 6643']`.
- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/content.test.ts`
  Expected: FAIL (`content.cv` / `content.channels` undefined).
- [ ] **Step 3: Implement `cv` and `channels` in `src/content.ts`**
  Add exact verified CV entries (keeping Salenga Law Firm to Debian Linux, Docker, CI/CD, Rust/ECDSA only) and the 9-channel map.
- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/content.test.ts`
  Expected: PASS.

---

### Task 2: Build `CrtAmbientCanvas` and Upgrade `CrtTv` (Full-Viewport, Power ON/OFF, Live Static, Per-Channel Themes & Animations)

**Files:**
- Create: `src/components/CrtAmbientCanvas.tsx`
- Modify: `src/components/CrtTv.tsx`
- Create: `src/components/CrtTv.css`

**Interfaces:**
- Consumes: `SiteContent`, `TvChannelMeta`, `ProjectSlot` from `src/content.ts`
- Produces:
  - `CrtAmbientCanvas({ isOn, isSwitching, ambientMode, isStatic }: { isOn: boolean; isSwitching: boolean; ambientMode: ChannelAmbientMode; isStatic: boolean })`
  - `CrtTv({ content, isOn, powerPhase, isSwitching, channelId, isStatic, showTelltalePrompt, onTogglePower, onJumpToSection }: CrtTvProps)`
    where `powerPhase: 'off' | 'powering-on' | 'on' | 'powering-off'`.

- [ ] **Step 1: Implement `src/components/CrtAmbientCanvas.tsx`**
  Lightweight 2D canvas rendering:
  - TV static snow (subtle `0.18` opacity on `home`, strong `0.92` burst during `isSwitching`)
  - 6 per-channel ambient animations (`home` starburst, `cv` radar rings + oscilloscope wave, `dagui` drifting cyan node graph, `agentcompgui` dual-column emerald/amber telemetry bars, `moss-run` side-scrolling pixel spores & runner dashes, `kaioken-ag` rising fiery crimson/gold sparks).
  - Completely inert (no `requestAnimationFrame` loop) when `isStatic` is true or `!isOn`.
- [ ] **Step 2: Upgrade `src/components/CrtTv.tsx` and `src/components/CrtTv.css`**
  - Full-viewport Walnut CRT cabinet (`clamp(460px, 66vh, 620px)` on desktop, responsive on phone).
  - Starts powered OFF (`crt-screen is-off`) with dark recessed glass, red standby pilot LED (`OFF` → green `ON`), and accessible `<h1 className="sr-only">MJ BALTASAR</h1>` when off or on non-home channels so `h1` is always present.
  - CRT warm-up bloom (`powering-on`), collapse (`powering-off`), and channel-switch horizontal sync roll (`switching`).
  - Per-channel `data-theme` CSS variables (`dagui`, `agentcompgui`, `moss-run`, `kaioken-ag`).
  - Renders `CH 00` Home, `CH 01–04` 2-column CV Dossier cards, and `CH 05–08` 2-column Project views with 16:9 real screenshots, full description, `extras`, chips, and Repo/Play/Scroll actions.
  - Renders the Telltale-style `[ ⏻ ] PRESS THE REMOTE` button when `showTelltalePrompt && !isOn`.
- [ ] **Step 3: Type-check**
  Run: `npx tsc --noEmit`
  Expected: 0 errors.

---

### Task 3: Build Scrollable `DossierSection` (Broadcast Dossier CV)

**Files:**
- Create: `src/components/DossierSection.tsx`
- Modify: `src/components/Sections.css`

**Interfaces:**
- Consumes: `CvDossier` from `src/content.ts`
- Produces: `DossierSection({ cv, enable3D }: { cv: CvDossier; enable3D: boolean })` with `id="dossier"`.

- [ ] **Step 1: Implement `src/components/DossierSection.tsx` and add `.dossier-*` styles in `src/components/Sections.css`**
  Clean 2-column Broadcast cards (1-column on `<768px`) for Work Experience (all 4 roles), Research & Game Jam (Eatsplorer + MayonMergeTD), Education & Awards, and Leadership (GDGoC + ACCESS), matching `ToolboxSection` and `ProgrammeSection` visual craft.
- [ ] **Step 2: Type-check**
  Run: `npx tsc --noEmit`
  Expected: 0 errors.

---

### Task 4: Build Procedural Three.js `Remote3DCanvas` (3D POV Hand + Interactive 3D Retro Remote + IR Pulse)

**Files:**
- Create: `src/components/Remote3DCanvas.tsx`

**Interfaces:**
- Consumes: `TvChannelMeta` from `src/content.ts`
- Produces (default + named export for `React.lazy`):
  `Remote3DCanvas({ isOn, activeChannelId, povPhase, onTogglePower, onSelectChannel, onStepChannel, onFallback }: Remote3DCanvasProps)`
  where `povPhase: 'eyelids' | 'grabbing' | 'ready' | 'active'`.

- [ ] **Step 1: Implement `src/components/Remote3DCanvas.tsx`**
  - Procedural Three.js scene with warm key light, cool studio rim light, and subtle orbital broadcast glow.
  - **3D Retro Remote (`MJ-60`):** Sculpted bevelled dark-navy & walnut-trimmed chassis, brass bezel, glowing IR emitter dome at top (flashes bright orange on press), and 12 raised 3D clickable button meshes (`POWER`, `HOME`, `CH ▲`, `CH ▼`, `CH 01–04`, `CH 05–08`) with crisp procedural CanvasTexture labels and physical Z-axis depression animation on click + active orange emissive highlight.
  - **3D POV Hand & Cuffed Forearm:** Stylized articulated 3D hand (teal broadcast cuff, cream sleeve trim, palm, thumb, and curved fingers) that animates in from bottom-right during `povPhase === 'grabbing'`, grasps the remote, lifts it into POV position with thumb poised above `POWER`, presses down on `POWER` when turned on, and smoothly withdraws out of frame so all 12 buttons are completely unobstructed for channel surfing.
  - **Raycasting & IR Signal Pulse:** Pointer raycasting highlights hovered 3D buttons (`cursor: pointer`), triggers `onTogglePower` / `onSelectChannel` / `onStepChannel`, and fires a fast glowing 3D orange signal ring/pulse leftward toward the CRT TV.
  - **Clean Lifecycle & Fallback:** Full geometry/material/texture disposal, `webglcontextlost` handling, and invokes `onFallback()` if WebGL fails so `BroadcastHero` seamlessly shows the DOM remote.
- [ ] **Step 2: Type-check**
  Run: `npx tsc --noEmit`
  Expected: 0 errors.

---

### Task 5: Build `BroadcastHero` (POV Eyelids, Skip Intro, Keyboard Controls, Mobile Fallback) & Wire `App.tsx` + `BroadcastNav.tsx`

**Files:**
- Create: `src/components/BroadcastHero.tsx`
- Create: `src/components/BroadcastHero.css`
- Modify: `src/components/BroadcastNav.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `CrtTv`, `DossierSection`, `Remote3DCanvas` (lazy), `BroadcastNav`, `useViewportCapabilities`
- Produces:
  - `BroadcastHero` orchestrating POV eyelids (`0–1s` blink open + focus pull), `SKIP INTRO` button, `Remote3DCanvas` (inside `.hero-3d-canvas-layer` when desktop + motion + WebGL) OR tap-friendly DOM remote (on phone, reduced-motion, or WebGL fallback), plus accessible keyboard shortcuts (`P`, `0–8`, `ArrowUp`, `ArrowDown`, `Home`).
  - `BroadcastNav` updated with `DOSSIER` (`#dossier`) link and live `ON AIR` / `STANDBY` indicator synced to `isOn`.

- [ ] **Step 1: Implement `BroadcastHero.tsx` and `BroadcastHero.css`**
  - Desktop + motion + WebGL: runs POV intro (`eyelids` → `grabbing` → `ready` with Telltale prompt), cleans up all timers on `SKIP INTRO` or unmount, guards rapid Power/channel clicks cleanly.
  - Phone / reduced-motion / WebGL fallback: skips POV eyelids/hand, never mounts `.hero-3d-canvas-layer`, renders the crisp tap-friendly CSS remote directly beside/below the TV.
- [ ] **Step 2: Update `BroadcastNav.tsx` and `App.tsx`**
  - Add `DOSSIER` nav link and `isOn` prop to `BroadcastNav`.
  - Wire `isOn`, `powerPhase`, `activeChannelId`, `isSwitching`, `DossierSection`, and lazy `Remote3DCanvas` in `App.tsx`.
- [ ] **Step 3: Type-check**
  Run: `npx tsc --noEmit`
  Expected: 0 errors.

---

### Task 6: Update & Expand Vitest Suites, Verify Production Build & Update `docs/progress.md`

**Files:**
- Modify: `tests/hero.test.tsx`
- Modify: `tests/app.test.tsx`
- Modify: `tests/three-lazy.test.tsx`
- Modify: `docs/progress.md`

- [ ] **Step 1: Update `tests/hero.test.tsx`, `tests/app.test.tsx`, and `tests/three-lazy.test.tsx`**
  Cover all Review Focus cases:
  - TV starts powered OFF; channel keys/buttons while OFF are ignored.
  - Clicking Power or pressing `P` powers ON to `CH 00 · HOME`; pressing `1–8`, `ArrowUp`, `ArrowDown`, `Home` switches channels and updates `data-theme` for `dagui`, `agentcompgui`, `moss-run`, `kaioken-ag`.
  - `SKIP INTRO` cancels POV intro cleanly.
  - `DossierSection` renders all 4 Experience roles (with Salenga Law Firm Linux/Docker/CI/CD/Rust only), Research, Education, Leadership, and zero forbidden terms / phone number / raw email.
  - `.hero-3d-canvas-layer` is NOT mounted on phone, reduced-motion, or non-WebGL desktop, and IS mounted on WebGL desktop.
- [ ] **Step 2: Run full test suite**
  Run: `npm test`
  Expected: All tests PASS.
- [ ] **Step 3: Run production build & verify code-splitting**
  Run: `npm run build`
  Expected: Clean `tsc --noEmit` + Vite build, with `Remote3DCanvas-*.js` emitted as a separate lazy chunk.
- [ ] **Step 4: Update `docs/progress.md`**
  Log the completed tasks and session entry.
