// All approved profile wording and links, ported verbatim from ~/github-profile/src/content.mjs.
// Do not paraphrase approved copy or add unverified claims.

export interface ProjectExtra {
  label: string;
  text: string;
}

export interface ProjectSlot {
  channel: 'CH 01' | 'CH 02' | 'CH 03' | 'CH 04' | 'CH 05' | 'CH 06';
  time: string;
  name: string;
  slug: string;
  repo: string;
  shortSummary: string;
  desc: string;
  extras: ProjectExtra[];
  play?: string;
  site?: string;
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

export type ChannelTheme =
  | 'broadcast'
  | 'dagui'
  | 'agentcompgui'
  | 'moss-run'
  | 'kaioken-ag'
  | 'pondo'
  | 'brannygoose';

export type ChannelAmbientMode =
  | 'home'
  | 'cv'
  | 'dagui'
  | 'agentcompgui'
  | 'moss-run'
  | 'kaioken-ag'
  | 'pondo'
  | 'brannygoose';

export interface CvExperienceItem {
  org: string;
  role: string;
  meta: string;
  summary: string;
}

export interface CvResearchItem {
  name: string;
  badge: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface CvLeadershipRole {
  title: string;
  period: string;
  detail: string;
}

export interface CvLeadershipItem {
  org: string;
  roles: string;
  summary: string;
  roleEntries: CvLeadershipRole[];
  tags: string[];
}

export interface CvDossier {
  location: string;
  experience: CvExperienceItem[];
  research: CvResearchItem[];
  education: {
    school: string;
    degree: string;
    honors: string;
  };
  awards: string[];
  leadership: CvLeadershipItem[];
}

export interface TvChannelMeta {
  id: number;
  code: string;
  shortLabel: string;
  bank: 'home' | 'cv' | 'project';
  bankLabel: string;
  footerHint: string;
  theme: ChannelTheme;
  ambientMode: ChannelAmbientMode;
  projectSlug?: string;
}

export interface SiteContent {
  name: string;
  kicker: string;
  title: string;
  pitch: string;
  aiLine: string;
  links: SiteLinks;
  holograms: HologramConfig;
  cv: CvDossier;
  channels: TvChannelMeta[];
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

  cv: {
    location: 'Makati, Metro Manila, Philippines',
    experience: [
      {
        org: 'Salenga Law Firm',
        role: 'Programmer',
        meta: 'Debian Linux · Docker · CI/CD · Rust',
        summary:
          'Worked in a Debian Linux environment with Docker and CI/CD pipelines. Completed training in Rust; studied Elliptic Curve Cryptography (ECDSA, Schnorr) and built a Rust library implementing ECDSA.',
      },
      {
        org: 'Lamina Studios, LLC',
        role: 'Artificial Intelligence Engineering Intern',
        meta: 'Remote Operations · Python · Computer Vision',
        summary:
          'Engineered an adaptive route-optimization module in Python using the OSRM API and NetworkX (Dijkstra and A* algorithms) with interactive Folium maps, and production-tested computer vision pipelines (TensorFlow, OpenCV, Scikit-learn) for road defect, traffic, and container damage classification.',
      },
      {
        org: 'TJB Achacon Store',
        role: 'Frontend Developer',
        meta: 'PlaSystem Inventory Management System · Contract',
        summary:
          'Conceptualized, drafted, and scaled a standalone retail inventory and POS application, building POS screens, live stock tracking, transaction history, and real-time analytics dashboards using Agile sprints.',
      },
      {
        org: 'BG Communication Services',
        role: 'IT Support & Infrastructure Operations Assistant',
        meta: 'Part-time (~4 years, concurrent with studies)',
        summary:
          'Provided day-to-day systems administration and IT support; maintained high server uptime and led network restoration during critical infrastructure and physical segment outages.',
      },
    ],
    research: [
      {
        name: 'Eatsplorer',
        badge: '2× BEST PAPER · IEET CATEGORY',
        subtitle:
          'AI-Powered Food Discovery Chatbot (Full-Stack + ML) · BU Student R&D Forums',
        summary:
          'Lead Developer & ML Architect. Deployed React/Vite, FastAPI, RASA, and SQLite end-to-end; cleaned and annotated ~40,000 localized restaurant reviews; fine-tuned DeBERTa v3 for Aspect-Based Sentiment Analysis (macro F1 0.9699); ~78% intent accuracy across 17 intents, ~97% entity accuracy across 6 types, SUS score 79.60, and 87.1% user satisfaction.',
        bullets: [
          'Lead Developer & ML Architect — directed end-to-end from research design through production deployment (React/Vite, FastAPI, RASA, SQLite).',
          'Built a data pipeline collecting, cleaning, translating, and annotating ~40,000 localized restaurant reviews across four aspects.',
          'Fine-tuned DeBERTa v3 (HuggingFace, PyTorch) for Aspect-Based Sentiment Analysis against two baseline models.',
        ],
        tags: ['MACRO F1 0.9699', '~97% ENTITY', 'SUS 79.60', '87.1% SATISFACTION'],
      },
      {
        name: 'MayonMergeTD',
        badge: '1ST RUNNER-UP · MYTHICAL BICOL GAME JAM 2025',
        subtitle: 'Programmer & Pixel Artist, Voltes V Studios · Engine: Godot',
        summary:
          'Programmed core game logic (wave management, a 14-tier entity state machine, gold economy, player input); created pixel art for all 14 creature attack animations and documented the full GDD.',
        bullets: [
          'Programmed core game logic: wave management, 14-tier entity state machine, gold economy, and responsive player input.',
          'Created original pixel art for all 14 creature attack animations.',
          'Authored the complete Game Design Document (GDD) for the team.',
        ],
        tags: ['GODOT', 'GDSCRIPT', '14-TIER FSM', 'PIXEL ART'],
      },
    ],
    education: {
      school: 'Bicol University, College of Science',
      degree: 'Bachelor of Science in Computer Science',
      honors: "Dean's Lister 1st & 2nd Semester, SY 2025–2026 · Service Awardee (2022–2024)",
    },
    awards: [
      'Best Paper — 21st BU Student Research & Development Forum, IEET Category (Eatsplorer)',
      'Best Paper — BU College of Science Student R&D Forum, IEET Research Category (Eatsplorer)',
      "Dean's Lister — Bicol University, College of Science (1st & 2nd Sem, SY 2025–2026)",
      '1st Runner-Up — Regional Science Technology Festival Research Expo Ideathon (2026)',
      '1st Runner-Up — Mythical Bicol Game Jam (2025)',
      'Finalist — Ai.Ideas Regional Innovation Ideathon, Bicol University (2025)',
    ],
    leadership: [
      {
        org: 'Google Developer Groups on Campus (GDGoC)',
        roles: 'Co-Lead (2025–2026) · Chief Technology Officer (2024–2025)',
        summary:
          'Managed technical event execution, cross-organization project proposals, and tabulation systems; coordinated DataCamp Scholarship, Ideathon, and Community Workshops while overseeing platform and website development.',
        roleEntries: [
          {
            title: 'Co-Lead',
            period: '2025–2026',
            detail:
              'Managed technical event execution, cross-organization project proposals, and tabulation system oversight.',
          },
          {
            title: 'Chief Technology Officer',
            period: '2024–2025',
            detail:
              'Coordinated DataCamp Scholarship, Ideathon, and Community Workshop initiatives; oversaw platform and website development.',
          },
        ],
        tags: ['CO-LEAD', 'CTO', 'DATACAMP SCHOLARSHIP', 'IDEATHON'],
      },
      {
        org: 'ACCESS Student Consortium',
        roles: 'Technical Committee Head (2024–2025) · Creatives Committee Head (2023–2024)',
        summary:
          'Headed event technical operations, Discord server creation and moderation, deliverable assignation, and video editing.',
        roleEntries: [
          {
            title: 'Technical Committee Head',
            period: '2024–2025',
            detail:
              'Headed event technical operations; served as Discord server creator and moderator.',
          },
          {
            title: 'Creatives Committee Head',
            period: '2023–2024',
            detail: 'Managed deliverable assignation and video editing for consortium events.',
          },
        ],
        tags: ['TECH HEAD', 'CREATIVES HEAD', 'EVENT OPS', 'DISCORD'],
      },
    ],
  },

  channels: [
    {
      id: 0,
      code: 'CH 00 · HOME BROADCAST',
      shortLabel: 'HOME',
      bank: 'home',
      bankLabel: 'NOW PRESENTING',
      footerHint: 'STATIC SIGNAL LIVE · PICK A CHANNEL ON THE REMOTE',
      theme: 'broadcast',
      ambientMode: 'home',
    },
    {
      id: 1,
      code: 'CH 01 · EXPERIENCE',
      shortLabel: 'EXPERIENCE',
      bank: 'cv',
      bankLabel: 'CV DOSSIER',
      footerHint: '4 ROLES · RUST, AI, FRONTEND, INFRASTRUCTURE',
      theme: 'broadcast',
      ambientMode: 'cv',
    },
    {
      id: 2,
      code: 'CH 02 · RESEARCH & JAM',
      shortLabel: 'RESEARCH',
      bank: 'cv',
      bankLabel: 'CV DOSSIER',
      footerHint: '2× BEST PAPER · 1ST RUNNER-UP GAME JAM',
      theme: 'broadcast',
      ambientMode: 'cv',
    },
    {
      id: 3,
      code: 'CH 03 · EDUCATION & AWARDS',
      shortLabel: 'EDUCATION',
      bank: 'cv',
      bankLabel: 'CV DOSSIER',
      footerHint: 'BICOL UNIVERSITY · BS COMPUTER SCIENCE',
      theme: 'broadcast',
      ambientMode: 'cv',
    },
    {
      id: 4,
      code: 'CH 04 · LEADERSHIP',
      shortLabel: 'LEADERSHIP',
      bank: 'cv',
      bankLabel: 'CV DOSSIER',
      footerHint: 'GDGoC & ACCESS STUDENT CONSORTIUM',
      theme: 'broadcast',
      ambientMode: 'cv',
    },
    {
      id: 5,
      code: 'CH 05 · 8:00 PM',
      shortLabel: 'DAGUI',
      bank: 'project',
      bankLabel: 'PROJECT 01 · DAGUI',
      footerHint: 'TAURI · REACT · THREE.JS WEBGPU · SQLITE',
      theme: 'dagui',
      ambientMode: 'dagui',
      projectSlug: 'dagui',
    },
    {
      id: 6,
      code: 'CH 06 · 8:30 PM',
      shortLabel: 'AGENTCOMP',
      bank: 'project',
      bankLabel: 'PROJECT 02 · AGENTCOMPGUI',
      footerHint: 'EGUI · LOG PARSING · 143 TESTS',
      theme: 'agentcompgui',
      ambientMode: 'agentcompgui',
      projectSlug: 'agentcompgui',
    },
    {
      id: 7,
      code: 'CH 07 · 9:00 PM',
      shortLabel: 'MOSS-RUN',
      bank: 'project',
      bankLabel: 'PROJECT 03 · MOSS-RUN',
      footerHint: 'RUST → WASM · OFFLINE PWA',
      theme: 'moss-run',
      ambientMode: 'moss-run',
      projectSlug: 'moss-run',
    },
    {
      id: 8,
      code: 'CH 08 · 9:30 PM',
      shortLabel: 'KAIOKEN-AG',
      bank: 'project',
      bankLabel: 'PROJECT 04 · KAIOKEN-AG',
      footerHint: 'AI AGENTS · PROMPT ENGINEERING',
      theme: 'kaioken-ag',
      ambientMode: 'kaioken-ag',
      projectSlug: 'kaioken-ag',
    },
    {
      id: 9,
      code: 'CH 09 · 10:00 PM',
      shortLabel: 'PONDO',
      bank: 'project',
      bankLabel: 'PROJECT 05 · PONDO',
      footerHint: 'REACT · ELECTRON · CAPACITOR · PWA',
      theme: 'pondo',
      ambientMode: 'pondo',
      projectSlug: 'pondo',
    },
    {
      id: 10,
      code: 'CH 10 · 10:30 PM',
      shortLabel: 'BRANNYGOOSE',
      bank: 'project',
      bankLabel: 'PROJECT 06 · BRANNYGOOSE',
      footerHint: 'ELECTRON · LLAMA.CPP · LLAMA.RN · LOCAL RAG',
      theme: 'brannygoose',
      ambientMode: 'brannygoose',
      projectSlug: 'brannygoose',
    },
  ],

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
    {
      channel: 'CH 05',
      time: '10:00',
      name: 'Pondo',
      slug: 'pondo',
      repo: 'https://github.com/MJ-Baltasar-Developer/pondo',
      shortSummary: 'Offline-first personal and household budgeting app',
      desc: 'An offline-first personal and household budgeting app built for everyday users. It tracks monthly cashflow with visual money diagrams, a bill calendar, custom buckets, and a guided tour.',
      extras: [
        {
          label: 'Why this stack',
          text: 'exact integer centavo math with zero float drift · local IndexedDB with no accounts or cloud · ships as Windows desktop app, Android APK, and iOS/Web PWA on Cloudflare Workers.',
        },
      ],
      site: 'https://mj-baltasar-developer.github.io/pondo/',
      chips: ['REACT', 'ELECTRON', 'CAPACITOR', 'PWA'],
      screenshotSrc: './screenshots/pondo.webp',
      screenshotAlt: 'Screenshot of Pondo offline personal budgeting charts dashboard',
    },
    {
      channel: 'CH 06',
      time: '10:30',
      name: 'BrannyGoose',
      slug: 'brannygoose',
      repo: 'https://github.com/MJ-Baltasar-Developer/brannygoose-downloads',
      shortSummary: 'Private 100% offline local AI IT companion built for Dad',
      desc: "A private, 100% offline AI IT companion built for my dad's daily workflow across FortiGate, 3CX, Microsoft 365, and PowerShell. Runs locally on Windows, Linux, or Android with zero cloud telemetry.",
      extras: [
        {
          label: 'Under the hood',
          text: 'bundled llama.cpp and llama.rn running Qwen3-VL and Gemma 4 on-device · reads error-screen photos offline · local Notes RAG and runbook checklists · Eco Mode keeps work laptops cool.',
        },
      ],
      site: 'https://mj-baltasar-developer.github.io/brannygoose-downloads/',
      chips: ['ELECTRON', 'LLAMA.CPP', 'LLAMA.RN', 'LOCAL RAG'],
      screenshotSrc: './screenshots/brannygoose.webp',
      screenshotAlt: 'Screenshot of BrannyGoose offline local AI IT companion download page and desktop preview',
    },
  ],

  toolbox: [
    { group: 'Languages', items: ['Rust', 'TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
    { group: 'Front end', items: ['React', 'Vite', 'Material UI', 'Three.js', 'WebAssembly'] },
    {
      group: 'Back end and real-time',
      items: ['Node.js', 'Express', 'PostgreSQL', 'SQLite', 'WebRTC', 'Yjs (real-time collaboration)'],
    },
    { group: 'Desktop', items: ['Tauri', 'Electron', 'egui'] },
    { group: 'Testing and ops', items: ['Jest', 'Playwright', 'Docker', 'Linux'] },
  ],

  signoff: '◆ STAY TUNED · MORE BROADCASTS COMING ◆',
};
