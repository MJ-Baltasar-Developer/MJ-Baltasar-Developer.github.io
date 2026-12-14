# MJ Baltasar Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build MJ Baltasar's 1960s TV-broadcast ("The Broadcast") portfolio site for GitHub Pages in two steps: a fast, responsive static-first site first, followed by a lazy-loaded Three.js 3D layer on desktop.

**Architecture:** Single-page Vite + React + TypeScript application driven by a single `src/content.ts` data module mirroring `~/github-profile/src/content.mjs`. Desktop (`>= 768px`, motion enabled) renders an exploded 3D signal-channel hero around a walnut CRT TV with hover-to-tune live previews, scroll-driven channel convergence, background transparent hologram cutouts, and a code-split Three.js WebGL layer; phones (`< 768px`), `prefers-reduced-motion`, and non-WebGL devices render a clean, static vertical broadcast without downloading Three.js.

**Tech Stack:** Vite, React 19, TypeScript, Vitest + React Testing Library, Three.js (`three`, lazy-loaded), Playwright (visual & responsive verification).

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-site-design.md`

## Global Constraints

- Name is `MJ BALTASAR`; title is strictly `Software Developer / Programmer` (never put "Rust" in the title).
- All project copy, pitch, AI honesty line, toolbox items, and sign-off come verbatim from `~/github-profile/src/content.mjs`.
- Forbidden strings anywhere in source or rendered DOM: `bitcoin`, `lightning`, `payments`, `MoreInLaw`, `@bicol-u.edu.ph`.
- Email (`mailto:mjbaltasar0428@gmail.com`) is a link button only — never printed as plain text.
- Palette: `#0f1b2d` (navy), `#1f7a8c` (teal), `#9fd3e0` (sky), `#e8712b` (orange), `#b8412c` (red), `#f3e7cf` (cream), `#e0b23c` (mustard), `#3a2a20` / `#6b4a33` (walnut). Fonts: `Bungee`, `Righteous`, `Space Mono`, `Josefin Sans`.
- Zero emoji icons (custom inline SVGs only), ≥ 4.5:1 text contrast, visible focus rings, ≥ 44×44px touch targets.
- Nothing goes public (no remote repo creation, push, or GitHub Pages enablement) without asking MJ first.

## Review Focus

1. **Phone (`390×844`) horizontal overflow & static guarantee:** Phone view must have `scrollWidth <= clientWidth`, zero hologram/exploded-ring nodes rendered, and zero Three.js chunk network requests.
2. **Reduced motion (`prefers-reduced-motion: reduce`) on desktop:** Must disable 3D tilt, scroll animations, and WebGL loading, rendering the static fallback cleanly.
3. **WebGL unavailable / context loss on desktop:** If WebGL initialization fails or is blocked, the ErrorBoundary / fallback must cleanly display Step 1's CSS/SVG CRT TV with zero blank hero or uncaught console errors.
4. **Missing or broken README screenshots:** Every project card must render a valid local image asset with `naturalWidth > 0` and meaningful `alt` text (graceful CRT fallback if any repo README lacks a screenshot).
5. **Keyboard navigation & focus visibility:** Tabbing through nav links, floating channels, project repo/play links, and contact pills must show visible focus rings and allow keyboard-triggered channel previews without a mouse.

---

### Task 1: Project Scaffold, Broadcast Design Tokens & Approved Content Data

**Worker:** `builder`

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`
- Create: `src/main.tsx`, `src/styles/tokens.css`, `src/styles/global.css`, `src/content.ts`
- Create: `public/holograms/mj-portrait-cutout.png`, `public/holograms/mj-playful-cutout.png`
- Test: `tests/content.test.ts`

**Interfaces:**
- Produces:
  - `src/content.ts`: exports `ProjectSlot`, `ToolboxGroup`, `HologramConfig`, `SiteContent`, and `content: SiteContent`.
  - `src/styles/tokens.css`: CSS custom properties (`--navy`, `--navy-deep`, `--navy-card`, `--teal`, `--teal-glow`, `--sky`, `--orange`, `--red`, `--cream`, `--mustard`, `--wood-dark`, `--wood-mid`, `--wood-light`).

- [ ] **Step 1: Initialize Vite + React + TypeScript + Vitest scaffold and copy hologram cutouts**
  - Create `package.json` (`react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `typescript`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`), `vite.config.ts` with `base: './'`, `tsconfig.json`, `.gitignore`, and `index.html` loading `Bungee`, `Righteous`, `Space Mono`, and `Josefin Sans`.
  - Copy the approved background-removed cutouts into `public/holograms/mj-portrait-cutout.png` and `public/holograms/mj-playful-cutout.png`.
  - Run `npm install`.

- [ ] **Step 2: Write failing content & anti-goal guardrail test in `tests/content.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { content } from '../src/content';

describe('content integrity & anti-goals', () => {
  it('uses approved identity and 4 featured projects', () => {
    expect(content.name).toBe('MJ BALTASAR');
    expect(content.title).toBe('Software Developer / Programmer');
    expect(content.title.toLowerCase()).not.toContain('rust');
    expect(content.slots).toHaveLength(4);
    expect(content.slots.map(s => s.slug)).toEqual(['dagui', 'agentcompgui', 'moss-run', 'kaioken-ag']);
  });

  it('contains zero forbidden terms', () => {
    const serialized = JSON.stringify(content).toLowerCase();
    for (const bad of ['bitcoin', 'lightning', 'moreinlaw', 'bicol-u.edu.ph', 'payments']) {
      expect(serialized).not.toContain(bad);
    }
  });
});
```

- [ ] **Step 3: Run test to verify it fails**
  - Run: `npx vitest run tests/content.test.ts`
  - Expected: FAIL (`Cannot find module '../src/content'`).

- [ ] **Step 4: Implement `src/content.ts`, `src/styles/tokens.css`, `src/styles/global.css`, and minimal `src/main.tsx`**
  - Port verbatim copy from `~/github-profile/src/content.mjs` into `src/content.ts`, adding `channel` (`CH 01`..`CH 04`), `shortSummary`, `screenshotSrc` (`/screenshots/<slug>.webp`), `screenshotAlt`, and `holograms: { enabled: true, leftSrc: './holograms/mj-portrait-cutout.png', rightSrc: './holograms/mj-playful-cutout.png' }`.

- [ ] **Step 5: Run tests and verify build**
  - Run: `npx vitest run tests/content.test.ts && npm run build`
  - Expected: PASS and `dist/` builds cleanly.

- [ ] **Step 6: Commit**
  - Initialize git if needed, then `git add -A && git commit -m "feat: scaffold Vite React TS portfolio with Broadcast tokens and content"`

---

### Task 2: Fetch & Optimize Project Screenshots from Public READMEs

**Worker:** `builder`

**Files:**
- Create: `public/screenshots/dagui.*`, `public/screenshots/agentcompgui.*`, `public/screenshots/moss-run.*`, `public/screenshots/kaioken-ag.*`
- Modify: `src/content.ts` (update exact screenshot extensions/paths if `.png`/`.webp`)
- Test: `tests/assets.test.ts`

**Interfaces:**
- Consumes: `content.slots` from `src/content.ts`
- Produces: Local optimized 16:9-friendly image files under `public/screenshots/` referenced by `slot.screenshotSrc` and `public/holograms/` referenced by `content.holograms`.

- [ ] **Step 1: Write failing asset existence test in `tests/assets.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { content } from '../src/content';

describe('local image assets', () => {
  it('has an existing non-empty screenshot file for every project slot', () => {
    for (const slot of content.slots) {
      const filePath = path.resolve(process.cwd(), 'public', slot.screenshotSrc.replace(/^\.?\//, ''));
      expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(1000);
    }
  });

  it('has both background-removed hologram cutouts', () => {
    for (const src of [content.holograms.leftSrc, content.holograms.rightSrc]) {
      const filePath = path.resolve(process.cwd(), 'public', src.replace(/^\.?\//, ''));
      expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  - Run: `npx vitest run tests/assets.test.ts`
  - Expected: FAIL on missing screenshot files.

- [ ] **Step 3: Inspect the 4 public GitHub READMEs and save local screenshots**
  - Fetch READMEs for `MJ-Baltasar-Developer/DAGUI`, `agentcompgui`, `moss-runner`, and `Kaioken-AG`.
  - Download each README's primary screenshot into `public/screenshots/`, resize with `magick` to max `1200px` wide (WebP/PNG) for fast loading.
  - If any repo's README has no screenshot image, capture the live app (for Moss-Run at `https://mj-baltasar-developer.github.io/moss-runner/`) or render a crisp 16:9 Broadcast Test Card fallback and record it in `docs/progress.md` to flag to MJ.

- [ ] **Step 4: Run test to verify it passes**
  - Run: `npx vitest run tests/assets.test.ts`
  - Expected: PASS.

- [ ] **Step 5: Commit**
  - `git add public/screenshots src/content.ts tests/assets.test.ts && git commit -m "feat: add project screenshots from public READMEs"`

---

### Task 3: Exploded 3D Broadcast Hero, Hover-to-Tune TV, Background Holograms & Static Phone Fallback

**Worker:** `engineer`

**Files:**
- Create: `src/hooks/useViewportCapabilities.ts`
- Create: `src/components/Icons.tsx`
- Create: `src/components/BroadcastNav.tsx`
- Create: `src/components/CrtTv.tsx`
- Create: `src/components/ExplodedHero.tsx`, `src/components/ExplodedHero.css`
- Test: `tests/hero.test.tsx`

**Interfaces:**
- Consumes: `content` (`src/content.ts`)
- Produces:
  - `useViewportCapabilities(): { isDesktop: boolean; prefersReducedMotion: boolean; supportsWebGL: boolean; enable3D: boolean }`
  - `ExplodedHero({ slots, activeSlotId, onSelectSlot, render3DCanvas? })` — renders desktop exploded 3D channels + signal beams + background hologram cutouts + scroll-driven convergence into TV, or static phone hero when `!enable3D`.

- [ ] **Step 1: Write failing unit tests in `tests/hero.test.tsx`**
  - Test 1: On desktop with motion enabled, renders the 4 floating channel buttons (`CH 01`..`CH 04`), background holograms, and hovering/focusing `CH 01` updates the CRT TV preview to `DAGUI`.
  - Test 2: On phone (`isDesktop: false`) or `prefersReducedMotion: true`, renders the static CRT TV (`MJ BALTASAR`, `Software Developer / Programmer`) and does **not** render floating exploded channel nodes or background holograms.

- [ ] **Step 2: Run test to verify it fails**
  - Run: `npx vitest run tests/hero.test.tsx`
  - Expected: FAIL (`Cannot find module`).

- [ ] **Step 3: Implement `useViewportCapabilities.ts`, `Icons.tsx`, `BroadcastNav.tsx`, `CrtTv.tsx`, `ExplodedHero.tsx`, and CSS**
  - Custom inline SVGs only (`MailIcon`, `ExternalLinkIcon`, `PlayIcon`, `GitHubIcon`).
  - Desktop: 3D load-in entrance, pointer parallax on TV & background transparent hologram cutouts, hover/focus-to-tune CRT screen + brass dial rotation + sibling dim, scroll-linked convergence (`0..1`) moving the 4 floating channels into the TV.
  - Phone (`< 768px`) & `prefers-reduced-motion`: pure static vertical TV cabinet + pitch + contact pills.

- [ ] **Step 4: Run tests and verify pass**
  - Run: `npx vitest run tests/hero.test.tsx`
  - Expected: PASS.

- [ ] **Step 5: Commit**
  - `git add src/ tests/hero.test.tsx && git commit -m "feat: build exploded 3D broadcast hero with hover-to-tune TV and static phone fallback"`

---

### Task 4: Tonight's Programme (with Screenshots), Control Room Toolbox, AI Honesty, Sign-Off & Step 1 Verification

**Worker:** `engineer` (verified by `beta-tester`)

**Files:**
- Create: `src/components/ProgrammeSection.tsx`, `src/components/ProgrammeSection.css`
- Create: `src/components/ToolboxSection.tsx`, `src/components/AboutSection.tsx`, `src/components/SignOffFooter.tsx`
- Create: `src/App.tsx`
- Modify: `src/main.tsx`
- Test: `tests/app.test.tsx`

**Interfaces:**
- Consumes: `content` (`src/content.ts`), `ExplodedHero`, `BroadcastNav`, `Icons`
- Produces: Complete working Step 1 responsive portfolio site in `src/App.tsx`.

- [ ] **Step 1: Write failing integration tests in `tests/app.test.tsx`**
  - Verify all 4 projects render with their 16:9 `<img>` screenshots, approved descriptions, repo links, Moss-Run `PLAY IT NOW` link, all 5 toolbox groups, AI honesty text, and `mailto:` button without printing the raw email address in visible text.

- [ ] **Step 2: Run test to verify it fails**
  - Run: `npx vitest run tests/app.test.tsx`
  - Expected: FAIL.

- [ ] **Step 3: Implement `ProgrammeSection`, `ToolboxSection`, `AboutSection`, `SignOffFooter`, and `App.tsx`**
  - Desktop: 3D pointer tilt on each Programme card, Toolbox panel, and AI Honesty card; hovering a Programme card illuminates its border/shadow and softly dims sibling cards.
  - Phone (`< 768px`) & reduced-motion: clean 1-column static stack, zero tilt/dimming.

- [ ] **Step 4: Run tests, build, and capture desktop (`1280×800`) + phone (`390×844`) Playwright screenshots**
  - Run: `npx vitest run && npm run build`
  - Run Playwright preview check confirming zero console errors, `scrollWidth <= clientWidth` on `390×844`, all screenshot images `naturalWidth > 0`, and capture screenshots to show MJ.

- [ ] **Step 5: Commit**
  - `git add src/ tests/app.test.tsx && git commit -m "feat: complete Step 1 working responsive Broadcast portfolio"`

---

### Task 5: Step 2 — Lazy-Loaded Three.js WebGL 3D Layer

**Worker:** `engineer`

**Files:**
- Modify: `package.json` (add `three`, `@types/three`)
- Create: `src/components/Broadcast3DCanvas.tsx`
- Create: `src/components/WebGLErrorBoundary.tsx`
- Modify: `src/components/ExplodedHero.tsx` (lazy-load `Broadcast3DCanvas` only when `enable3D && supportsWebGL`)
- Test: `tests/three-lazy.test.tsx`

**Interfaces:**
- Consumes: `activeSlotId: number | null`, `convergeProgress: number`, `pointer: { x: number; y: number }`
- Produces: Async code-split `Broadcast3DCanvas` rendering a 3D mid-century walnut CRT cabinet, brass dials, rabbit-ear antennas, and 3D glowing signal arcs converging from the 4 channel positions into the TV; disposes all Three.js geometries/materials/renderer cleanly on unmount; falls back to Step 1's CSS/SVG TV on error or non-WebGL.

- [ ] **Step 1: Install `three` and `@types/three`**
  - Run: `npm install three && npm install -D @types/three`

- [ ] **Step 2: Write failing lazy-load & fallback test in `tests/three-lazy.test.tsx`**
  - Verify `WebGLErrorBoundary` catches a throwing 3D child and renders the static fallback without crashing.
  - Verify `ExplodedHero` does **not** mount the lazy 3D canvas when `isDesktop` is `false` or `prefersReducedMotion` is `true`.

- [ ] **Step 3: Implement `WebGLErrorBoundary.tsx` and `Broadcast3DCanvas.tsx`, and wire lazy import in `ExplodedHero.tsx`**
  - Use `React.lazy(() => import('./Broadcast3DCanvas'))` wrapped in `<WebGLErrorBoundary>` + `<Suspense>`.
  - Keep Step 1's CRT screen content overlay crisp and readable (HTML text stays selectable and accessible; 3D canvas provides real WebGL walnut cabinet depth, rotating brass knobs, rabbit-ear antennas, and glowing 3D broadcast signal beams).

- [ ] **Step 4: Run tests and verify Vite code-splitting**
  - Run: `npx vitest run && npm run build`
  - Inspect `dist/assets/` to confirm `three` is emitted in a separate async chunk (not inside the main entry bundle).

- [ ] **Step 5: Commit**
  - `git add package.json package-lock.json src/ tests/three-lazy.test.tsx && git commit -m "feat: add lazy-loaded Three.js 3D broadcast layer with static fallback"`

---

### Task 6: Final Verification, Accessibility & Hiring-Manager Beta-Test Pass

**Worker:** `beta-tester` & `reviewer`

**Files:**
- Modify: `docs/progress.md`

- [ ] **Step 1: Run full verification suite**
  - Run: `npx vitest run && npm run build`
  - Run Playwright verification against `npm run preview` across:
    1. Desktop (`1280×800`, motion enabled): verify 3D load-in, hover-to-tune TV, scroll convergence, background hologram cutouts, screenshots loaded, zero console errors.
    2. Phone (`390×844`): verify clean static layout, zero horizontal scroll (`scrollWidth <= clientWidth`), and confirm the Three.js chunk is **never requested** over the network.
    3. Desktop (`prefers-reduced-motion: reduce`): verify static fallback and zero Three.js requests.
    4. Keyboard-only Tab pass: verify visible focus rings on nav, channels, repo/play links, and contact pills.

- [ ] **Step 2: Show final desktop & phone screenshots to MJ and update `docs/progress.md`**
  - Present final screenshots and hiring-manager review notes.
  - Wait for MJ's explicit go-ahead before creating any GitHub repo, pushing, or enabling GitHub Pages.
