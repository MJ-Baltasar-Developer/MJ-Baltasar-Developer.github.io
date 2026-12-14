# MJ Baltasar: Portfolio Site (GitHub Pages) — Design Spec

Date: 2026-12-14 · Owner: MJ Baltasar (GitHub `MJ-Baltasar-Developer`)  
Status: Approved by MJ 2026-12-14

## Intent & Audience

A personal portfolio website hosted on GitHub Pages that sits alongside the GitHub profile README (`~/github-profile`) and extends its 1960s TV-broadcast / atomic-age identity (**"The Broadcast"**) into a full interactive web experience.

- **Audience:** Hiring managers evaluating MJ for Software Developer / Programmer roles.
- **Core standard:** Must not look vibecoded. Every claim must be verifiable against MJ's public GitHub repos and explainable in an interview. AI use is stated honestly without hiding or overclaiming.

## Goals

- Communicate who MJ is, what he builds, and how to contact him within five seconds.
- Present the four featured projects (`DAGUI`, `AgentCompGUI`, `Moss-Run`, `Kaioken-AG`) with real screenshots pulled from their public READMEs, architecture rationale, and direct repo/play links.
- Deliver an unmistakable, alive 3D broadcast experience on desktop:
  - 3D load-in entrance and tactile 3D hover on all interactive cards/panels.
  - **Exploded Signal View → Converge into TV:** Four project channels float in 3D space around a central walnut CRT TV with glowing signal beams; hovering any channel highlights it, dims siblings, turns the brass dial, and tunes the CRT screen live to preview that project; scrolling smoothly converges the channels into the TV.
  - **Background Holograms:** MJ's two background-removed photos float in the deep desktop hero background as translucent cyan/teal hologram silhouettes with subtle mouse parallax (configurable in data so either photo can be swapped or toggled off easily).
- Stay fast, accessible, and rock-solid on phones: narrow screens (`< 768px`), `prefers-reduced-motion: reduce`, and weak/non-WebGL devices render a clean, **static** vertical broadcast layout without downloading the 3D bundle.

## Non-Goals

- Backend services, analytics trackers, contact forms, or CMS.
- Rewriting or inventing project copy (all wording comes verbatim from `~/github-profile/src/content.mjs`, tightened only with MJ's approval).
- Modifying the four project repos themselves.

## Anti-Goals (Failure Even If It Works)

- Any mention of payments, Bitcoin, Lightning, or MoreInLaw.
- Any appearance of `@bicol-u.edu.ph`.
- Printing the Gmail address as plain text (email is a `mailto:` button only).
- Putting "Rust" in the title (title is strictly `"Software Developer / Programmer"`).
- Any Marvel / Fantastic Four / Dragon Ball artwork or studio logos (the name `"Kaioken-AG"` stays as text only). *Note:* Photo 2 contains a Rowlet plushie in MJ's personal photo; hologram assets live in config so MJ can swap or hide either photo at any time.
- Emoji icons, generic SaaS templates, stock badge walls, or horizontal scroll on phones.

## Approaches Considered

| Approach | Summary | Trade-off |
|---|---|---|
| **A. Vite + React + TypeScript + lazy-loaded Three.js (Chosen)** | Static GitHub Pages build with modular components, a single `src/content.ts` data source, and a dynamic `import()` 3D hero bundle loaded only on desktop when motion is allowed. | Small Vite build setup upfront; matches MJ's actual Toolbox (`React`, `Vite`, `TypeScript`, `Three.js`) so every architectural choice is interview-ready. |
| B. Vanilla HTML/CSS/JS + dynamic `import('three')` | Zero framework overhead, smallest initial payload. | Coordinating hover-to-tune TV state, scroll convergence, and 3D hover states gets harder to maintain cleanly. |
| C. Astro + React/Three.js island | Zero JS for static sections; hydrates only the 3D hero. | Introduces Astro, which is not in MJ's current Toolbox. |

## Visual System (Shared with Profile README)

- **Palette:**
  - Navy `#0f1b2d` (deep stage `#070f1a`, card `#132238`)
  - Teal `#1f7a8c` (hologram glow `#38c6df`), Sky `#9fd3e0`
  - Orange `#e8712b`, Red `#b8412c`, Mustard `#e0b23c`, Cream `#f3e7cf`
  - TV Cabinet Walnut `#3a2a20` / `#6b4a33` / `#936848`
- **Typography (SIL OFL):** `Bungee` (display/name), `Righteous` (titles/pills), `Space Mono` (labels/times/chips), `Josefin Sans` (body, ≥ 16px base, 1.5+ line-height).
- **Icons:** Custom inline SVGs only (zero emojis).
- **Accessibility:** ≥ 4.5:1 text contrast, visible keyboard focus rings, ≥ 44×44px touch targets, semantic landmarks, meaningful `alt` text, full `prefers-reduced-motion` support.

## Page Architecture & Interaction Design

Approved reference mockup: `portfolio-exploded-3d-mockup.html` (v2, with background-removed hologram cutouts and static phone view).

1. **Top Broadcast Nav:** Brand mark (`MJ BALTASAR` + blinking `● ON AIR` tally) and anchor links (`PROGRAMME`, `TOOLBOX`, `ABOUT`, `CONTACT`; compact static bar on phones).
2. **Hero Stage:**
   - **Desktop (with motion):**
     - Deep background: MJ's two background-removed PNG cutouts (`mj-portrait-cutout.png`, `mj-playful-cutout.png`) styled as translucent cyan hologram silhouettes with soft bottom fade and pointer parallax.
     - Centerpiece: 3D mid-century walnut CRT TV (`NOW PRESENTING / MJ BALTASAR / Software Developer / Programmer`) rendered in Step 1 as crisp layered CSS/SVG and upgraded in Step 2 with a lazy-loaded Three.js WebGL 3D TV + animated signal beams.
     - **Exploded Signal Channels:** 4 floating 3D channel cards (`CH 01 · 8:00 DAGUI`, `CH 02 · 8:30 AgentCompGUI`, `CH 03 · 9:00 Moss-Run`, `CH 04 · 9:30 Kaioken-AG`) positioned around the TV with live dashed/glowing signal beams.
     - **Hover-to-Tune:** Hovering a channel card lifts it in 3D, dims the other 3 channels, lights up its orange beam, rotates the TV's brass dial, and switches the CRT screen to preview that project's screenshot and title. Clicking jumps smoothly to that project in *Tonight's Programme*.
     - **Scroll-to-Converge:** As the user scrolls down through the hero, the 4 floating channel cards smoothly converge into the TV screen before revealing *Tonight's Programme*.
   - **Phone (`< 768px`) / `prefers-reduced-motion` / Weak Device:**
     - Clean, **static** vertical hero: walnut CRT TV header (no exploded ring, no background holograms, no WebGL download, no 3D tilt), followed immediately by the pitch and contact pills (`OPEN TO ROLES`, `Email`, `LinkedIn`, `GitHub`).
3. **Tonight's Programme (4 Featured Projects):**
   - 2×2 grid on desktop, 1-column stack on phones.
   - Each card has:
     - 16:9 CRT-framed **real project screenshot** sourced from the project's public GitHub README (stored locally in `public/screenshots/` and optimized to WebP/PNG; if a repo README has no screenshot yet, a clean fallback card is used and flagged to MJ).
     - Time badge, project title, direct GitHub repo link, approved description, *"Why this stack"* / *"Under the hood"* / *"Next"* callouts, `▶ PLAY IT NOW` button for Moss-Run, and tech chips.
   - **Desktop 3D Hover:** Smooth pointer-reactive 3D tilt, illuminated orange border/shadow, and subtle dimming of sibling cards for focus. Static on phones.
4. **The Toolbox (Control Room):**
   - Five grouped panels (`Languages`, `Front end`, `Back end & real-time`, `Desktop`, `Testing & ops`) with retro badges and 3D hover lift on desktop.
5. **Behind the Broadcast (AI Honesty & Craft):**
   - MJ's approved AI honesty statement in selectable plain text, styled as a retro studio callout panel.
6. **Sign-Off Footer:**
   - Contact pills (`OPEN TO ROLES`, `Email` `mailto:` button, `LinkedIn`, `GitHub`) and `◆ STAY TUNED · MORE BROADCASTS COMING ◆`.

## Two-Step Implementation Strategy (per `AGENTS.md`)

- **Step 1 — Working Responsive Site First:**
  - Scaffold Vite + React + TypeScript project with GitHub Pages base config and static build verification.
  - Port approved copy into `src/content.ts`, fetch and optimize project screenshots from the four public READMEs, and copy the two transparent hologram cutouts into `public/holograms/`.
  - Build the complete "Broadcast" UI, responsive layout (desktop + static 390px phone), CSS 3D load-in/hover, scroll-driven Exploded → Converged channel transition, and hover-to-tune CRT screen.
  - Verify in headless browser at desktop (`1280px`) and phone (`390px`) widths with screenshots.
- **Step 2 — Lazy-Loaded Three.js 3D Layer:**
  - Add a code-split Three.js WebGL scene (`src/components/Broadcast3DCanvas.tsx`) loaded dynamically only when viewport `>= 768px`, `prefers-reduced-motion: no-preference`, and WebGL is available.
  - Render the 3D mid-century walnut TV cabinet, brass knobs, rabbit-ear antennas, and glowing 3D signal arcs converging from the 4 channel positions into the TV, synced with scroll progress and hovered channel state.
  - Keep the Step 1 CSS/SVG TV as the instant initial paint & permanent fallback for phones / reduced-motion / weak GPUs (zero CLS).

## Left to the Builder (Default Calls)

- **Routing:** Single-page layout with smooth anchor navigation (`#programme`, `#toolbox`, `#about`, `#contact`).
- **Styling:** Plain CSS custom properties + modular CSS files (no extra CSS framework bloat needed to match the custom 1960s broadcast look).
- **Testing:** Unit tests for content/data integrity (no forbidden terms, valid links) + Playwright visual & responsive verification at `1280×800` and `390×844` (including `prefers-reduced-motion`).
- **Deployment:** Nothing goes public (no repo creation, push, or GitHub Pages enablement) until MJ explicitly approves.
