// Every claim here must be something MJ can explain and that a visitor can check.
// Project facts were checked on 2026-12-27 against releases, manifests and live pages.

export type ProjectStatus = 'Live' | 'Released' | 'Beta';

export interface Project {
  slug: 'pondo' | 'roxas' | 'dagui' | 'moss-run' | 'kaioken-ag' | 'brannygoose';
  name: string;
  status: ProjectStatus;
  version?: string;
  summary: string;
  detail: string;
  platforms: string;
  stack: string[];
  image: { src: string; width: number; height: number; alt: string };
  /** Runs in the browser. Projects with a live link also appear in the opening screen. */
  live?: { href: string; label: string };
  download?: string;
  video?: string;
  source?: string;
}

export interface Entry {
  title: string;
  meta: string;
  summary: string;
}

const github = 'https://github.com/MJ-Baltasar-Developer';
const pages = 'https://mj-baltasar-developer.github.io';

export const profile = {
  name: 'Manuel James Baltasar',
  role: 'Software developer',
  location: 'Makati, Metro Manila, Philippines',
  pitch:
    'I build side projects that solve everyday problems for small communities. Whatever I build or join, I care most about choosing the right architecture and frameworks.',
  aiLine: 'I use AI coding agents as tools. I design, review and can explain every change.',
  links: {
    email: 'mailto:mjbaltasar0428@gmail.com',
    linkedin: 'https://www.linkedin.com/in/manuel-james-baltasar-8b3575352/',
    github,
  },
};

export const projects: Project[] = [
  {
    slug: 'pondo',
    name: 'Pondo',
    status: 'Live',
    summary: 'A private budgeting app for Filipino families that works without internet.',
    detail:
      'Money is stored as exact integer centavos, so totals never drift. Records stay on the device, with no account and no server.',
    platforms: 'Web, Windows, Android',
    stack: ['React', 'TypeScript', 'Electron', 'Capacitor', 'Vite'],
    image: {
      src: './screenshots/pondo.webp',
      width: 1280,
      height: 800,
      alt: 'Pondo home screen with account balances, coming bills and latest entries',
    },
    live: { href: 'https://pondo.mjbaltasar0428.workers.dev/app', label: 'Open the app' },
    download: `${pages}/pondo/`,
    source: `${github}/pondo`,
  },
  {
    slug: 'roxas',
    name: 'Roxas',
    status: 'Released',
    version: '0.10.0',
    summary: 'A Claude Code plugin that learns your project first, then helps you build it.',
    detail:
      'It maps the code and the way a team already works, plans before building, and keeps one page of what is finished and what comes next. A local 3D island shows each helper and what it is doing.',
    platforms: 'Claude Code plugin',
    stack: ['JavaScript', 'Node.js', 'Three.js'],
    image: {
      src: './screenshots/roxas.webp',
      width: 1280,
      height: 732,
      alt: 'Roxas 3D island at sunset with sample activity, showing helpers building a feature',
    },
    video: `${github}/roxas/blob/main/docs/video/roxas-launch.mp4`,
    source: `${github}/roxas`,
  },
  {
    slug: 'dagui',
    name: 'DAGUI',
    status: 'Beta',
    version: '0.0.3',
    summary: 'A 3D dependency auditor for computer science thesis projects.',
    detail:
      'Shows the health and security risks of every package a project uses. Scanning runs in native code, and security checks can work offline once the database is downloaded.',
    platforms: 'Windows, macOS',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript', 'Three.js', 'SQLite'],
    image: {
      src: './screenshots/dagui.webp',
      width: 1024,
      height: 620,
      alt: 'DAGUI showing a project’s packages as a glowing 3D sphere',
    },
    download: `${github}/DAGUI/releases`,
    source: `${github}/DAGUI`,
  },
  {
    slug: 'moss-run',
    name: 'Moss-Run',
    status: 'Live',
    summary: 'An arcade runner with its game engine written in Rust, playable in the browser.',
    detail:
      'The engine compiles to WebAssembly. It installs like an app, works offline, and draws a custom runner from a typed description.',
    platforms: 'Web, installable',
    stack: ['Rust', 'WebAssembly', 'JavaScript'],
    image: {
      src: './screenshots/moss-run.webp',
      width: 1200,
      height: 563,
      alt: 'Moss-Run gameplay in a snowy forest stage',
    },
    live: { href: `${pages}/moss-runner/`, label: 'Play it' },
    source: `${github}/moss-runner`,
  },
  {
    slug: 'kaioken-ag',
    name: 'Kaioken-AG',
    status: 'Live',
    summary: 'Turns a rough idea into a clear, structured prompt for a coding agent.',
    detail:
      'Answer a few quick questions, then copy the finished prompt. The wider project pairs a Rust core with a React interface.',
    platforms: 'Web',
    stack: ['Rust', 'React', 'TypeScript', 'Tauri', 'SQLite'],
    image: {
      src: './screenshots/kaioken-ag.webp',
      width: 1280,
      height: 800,
      alt: 'Kaioken-AG asking what the visitor wants to build, beside the prompt it creates',
    },
    live: { href: `${pages}/Kaioken-AG/`, label: 'Open the app' },
    source: `${github}/Kaioken-AG`,
  },
  {
    slug: 'brannygoose',
    name: 'BrannyGoose',
    status: 'Released',
    version: '1.0.0',
    summary: 'An offline AI assistant for IT support, built for my dad’s daily work.',
    detail:
      'Runs vision and language models on the device with llama.cpp. It reads photos of error screens and searches local notes.',
    platforms: 'Windows, Linux, Android',
    stack: ['Electron', 'llama.cpp'],
    image: {
      src: './screenshots/brannygoose.webp',
      width: 960,
      height: 600,
      alt: 'BrannyGoose download page with a preview of the desktop app',
    },
    download: `${pages}/brannygoose-downloads/`,
  },
];

export const techStack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Rust', 'TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
  { group: 'Front end', items: ['React', 'Vite', 'Material UI', 'Three.js', 'WebAssembly'] },
  { group: 'Back end and data', items: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'SQLite', 'WebRTC', 'Yjs'] },
  { group: 'Desktop and mobile', items: ['Tauri', 'Electron', 'Capacitor', 'egui'] },
  { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'OpenCV'] },
  { group: 'Testing and operations', items: ['Jest', 'Playwright', 'Docker', 'Linux'] },
];

/** Technologies without an entry here have no logo and show as text. */
export const logos: Record<string, string> = {
  Rust: 'rust.svg',
  TypeScript: 'typescript.svg',
  JavaScript: 'javascript.svg',
  Python: 'python.svg',
  'C++': 'cplusplus.svg',
  React: 'react.svg',
  Vite: 'vitejs.svg',
  'Material UI': 'materialui.svg',
  'Three.js': 'threejs.svg',
  WebAssembly: 'wasm.svg',
  'Node.js': 'nodejs.svg',
  Express: 'express.svg',
  FastAPI: 'fastapi.svg',
  PostgreSQL: 'postgresql.svg',
  SQLite: 'sqlite.svg',
  WebRTC: 'webrtc.svg',
  Tauri: 'tauri.svg',
  Electron: 'electron.svg',
  Capacitor: 'capacitor.svg',
  PyTorch: 'pytorch.svg',
  TensorFlow: 'tensorflow.svg',
  OpenCV: 'opencv.svg',
  Jest: 'jest.svg',
  Playwright: 'playwright.svg',
  Docker: 'docker.svg',
  Linux: 'linux.webp',
};

export const experience: Entry[] = [
  {
    title: 'Programmer',
    meta: 'Salenga Law Firm',
    summary:
      'Worked in a Debian Linux environment with Docker and CI/CD pipelines. Completed training in Rust; studied Elliptic Curve Cryptography (ECDSA, Schnorr) and built a Rust library implementing ECDSA.',
  },
  {
    title: 'Artificial Intelligence Engineering Intern',
    meta: 'Lamina Studios, LLC',
    summary:
      'Engineered an adaptive route-optimization module in Python using the OSRM API and NetworkX (Dijkstra and A* algorithms) with interactive Folium maps, and production-tested computer vision pipelines (TensorFlow, OpenCV, Scikit-learn) for road defect, traffic, and container damage classification.',
  },
  {
    title: 'Frontend Developer',
    meta: 'TJB Achacon Store, contract',
    summary:
      'Conceptualized, drafted, and scaled a standalone retail inventory and POS application, building POS screens, live stock tracking, transaction history, and real-time analytics dashboards using Agile sprints.',
  },
  {
    title: 'IT Support & Infrastructure Operations Assistant',
    meta: 'BG Communication Services, part-time for about 4 years alongside studies',
    summary:
      'Provided day-to-day systems administration and IT support; maintained high server uptime and led network restoration during critical infrastructure and physical segment outages.',
  },
];

export const research: Entry[] = [
  {
    title: 'Eatsplorer',
    meta: 'Best Paper at two BU student research forums',
    summary:
      'AI food discovery chatbot. Lead developer and ML architect: about 40,000 annotated restaurant reviews and a fine-tuned DeBERTa v3 model with a macro F1 of 0.9699. 87.1% user satisfaction.',
  },
  {
    title: 'MayonMergeTD',
    meta: '1st Runner-Up, Mythical Bicol Game Jam 2025',
    summary:
      'Programmer and pixel artist. Built the wave, gold economy and 14-tier entity logic in Godot, and drew all 14 creature attack animations.',
  },
  {
    title: 'BS Computer Science',
    meta: 'Bicol University, College of Science',
    summary: 'Dean’s Lister in both semesters of SY 2025–2026. Service Awardee, 2022–2024.',
  },
];

export const leadership: Entry[] = [
  {
    title: 'Google Developer Groups on Campus',
    meta: 'Co-Lead, 2025–2026. Chief Technology Officer, 2024–2025',
    summary:
      'Managed technical event execution, cross-organization project proposals, and tabulation systems. Coordinated the DataCamp Scholarship, Ideathon, and Community Workshops.',
  },
  {
    title: 'ACCESS Student Consortium',
    meta: 'Technical Committee Head, 2024–2025. Creatives Committee Head, 2023–2024',
    summary: 'Headed event technical operations, set up and moderated the Discord server, and handled video editing.',
  },
];

export const otherAwards = [
  '1st Runner-Up, Regional Science Technology Festival Research Expo Ideathon (2026)',
  'Finalist, Ai.Ideas Regional Innovation Ideathon, Bicol University (2025)',
];
