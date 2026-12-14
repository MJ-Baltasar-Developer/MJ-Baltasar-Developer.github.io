// All approved profile wording and links, ported verbatim from ~/github-profile/src/content.mjs.
// Do not paraphrase approved copy or add unverified claims.

export interface ProjectExtra {
  label: string;
  text: string;
}

export interface ProjectSlot {
  channel: 'CH 01' | 'CH 02' | 'CH 03' | 'CH 04';
  time: string;
  name: string;
  slug: string;
  repo: string;
  shortSummary: string;
  desc: string;
  extras: ProjectExtra[];
  play?: string;
  chips: string[];
  screenshotSrc: string;
  screenshotAlt: string;
}

export interface ToolboxGroup {
  group: string;
  items: string[];
}

export interface HologramConfig {
  enabled: boolean;
  leftSrc: string;
  leftAlt: string;
  rightSrc: string;
  rightAlt: string;
}

export interface SiteLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface SiteContent {
  name: string;
  kicker: string;
  title: string;
  pitch: string;
  aiLine: string;
  links: SiteLinks;
  holograms: HologramConfig;
  slots: ProjectSlot[];
  toolbox: ToolboxGroup[];
  signoff: string;
}

export const content: SiteContent = {
  name: 'MJ BALTASAR',
  kicker: 'NOW PRESENTING',
  title: 'Software Developer / Programmer',

  pitch:
    'I build side projects that solve everyday problems for small communities. Whatever I build or join, I care most about choosing the right architecture and frameworks.',

  aiLine:
    'I use AI coding agents as tools, and partners in crime for every system I make. I design, review and can explain every change.',

  links: {
    email: 'mailto:mjbaltasar0428@gmail.com',
    github: 'https://github.com/MJ-Baltasar-Developer',
    linkedin: 'https://www.linkedin.com/in/manuel-james-baltasar-8b3575352/',
  },

  holograms: {
    enabled: true,
    leftSrc: './holograms/mj-portrait-cutout.png',
    leftAlt: 'Translucent cyan hologram silhouette portrait of MJ Baltasar',
    rightSrc: './holograms/mj-playful-cutout.png',
    rightAlt: 'Translucent cyan hologram silhouette of MJ Baltasar smiling',
  },

  slots: [
    {
      channel: 'CH 01',
      time: '8:00',
      name: 'DAGUI',
      slug: 'dagui',
      repo: 'https://github.com/MJ-Baltasar-Developer/DAGUI',
      shortSummary: '3D dependency auditor for CS thesis projects',
      desc: 'A 3D dependency auditor for Computer Science students working on their thesis. It lets them see the health and security risks of every package their project uses.',
      extras: [
        {
          label: 'Why this stack',
          text: 'Tauri keeps the installer small and runs the heavy scanning in native code · WebGPU keeps 10,000+ packages smooth · SQLite inside the app means it works offline, with no accounts.',
        },
        {
          label: 'Next',
          text: 'turning it into a skill AI coding agents can use.',
        },
      ],
      chips: ['TAURI', 'REACT', 'THREE.JS WEBGPU', 'SQLITE'],
      screenshotSrc: './screenshots/dagui.webp',
      screenshotAlt: 'Screenshot of DAGUI 3D dependency auditor interface',
    },
    {
      channel: 'CH 02',
      time: '8:30',
      name: 'AgentCompGUI',
      slug: 'agentcompgui',
      repo: 'https://github.com/MJ-Baltasar-Developer/agentcompgui',
      shortSummary: 'Side-by-side AI coding agent log comparator',
      desc: "Compares two AI coding agents I use, side by side, from their own logs on your computer. It doesn't pick a winner: it shows tokens, cache reuse and context growth, and you decide what matters to you. Works best when both agents start from zero.",
      extras: [
        {
          label: 'Under the hood',
          text: "decoded one agent's undocumented usage data (protobuf inside SQLite) · 143 tests on the core · nothing leaves your computer.",
        },
      ],
      chips: ['EGUI', 'LOG PARSING', 'DATA VIZ'],
      screenshotSrc: './screenshots/agentcompgui.webp',
      screenshotAlt: 'Screenshot of AgentCompGUI side-by-side agent log comparison',
    },
    {
      channel: 'CH 03',
      time: '9:00',
      name: 'Moss-Run',
      slug: 'moss-run',
      repo: 'https://github.com/MJ-Baltasar-Developer/moss-runner',
      shortSummary: 'Rust-to-WASM offline runner game & PWA',
      desc: 'Moss started as a pet living inside my Claude Code. I turned him into a desktop pet to keep me going while I work. Then I wanted to see how far he could go, so I made “Moss-Run”.',
      extras: [
        {
          label: 'Under the hood',
          text: 'game engine in Rust, compiled to WebAssembly · installs like an app and works offline · type a description and it draws your own runner.',
        },
      ],
      play: 'https://mj-baltasar-developer.github.io/moss-runner/',
      chips: ['WASM', 'PWA', 'GAME LOOP'],
      screenshotSrc: './screenshots/moss-run.webp',
      screenshotAlt: 'Screenshot of Moss-Run WebAssembly runner game',
    },
    {
      channel: 'CH 04',
      time: '9:30',
      name: 'Kaioken-AG',
      slug: 'kaioken-ag',
      repo: 'https://github.com/MJ-Baltasar-Developer/Kaioken-AG',
      shortSummary: 'Prompt enhancer built for Antigravity',
      desc: 'A prompt engineer app that powers up your prompts, Kaioken-style. It rewrites whatever you type into the best prompt you can give the Antigravity coding agent.',
      extras: [
        {
          label: 'Next',
          text: 'turning it into a skill that does this automatically.',
        },
      ],
      chips: ['AI AGENTS', 'PROMPT ENGINEERING', 'TOOLING'],
      screenshotSrc: './screenshots/kaioken-ag.webp',
      screenshotAlt: 'Screenshot of Kaioken-AG prompt engineering app',
    },
  ],

  toolbox: [
    { group: 'Languages', items: ['Rust', 'TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
    { group: 'Front end', items: ['React', 'Vite', 'Material UI', 'Three.js', 'WebAssembly'] },
    {
      group: 'Back end and real-time',
      items: ['Node.js', 'Express', 'PostgreSQL', 'SQLite', 'WebRTC', 'Yjs (real-time collaboration)'],
    },
    { group: 'Desktop', items: ['Tauri', 'egui'] },
    { group: 'Testing and ops', items: ['Jest', 'Playwright', 'Docker', 'Linux'] },
  ],

  signoff: '◆ STAY TUNED · MORE BROADCASTS COMING ◆',
};
