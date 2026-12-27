// DAGUI's real steps, checked in its source on 2026-12-27.
// If DAGUI changes, check these texts and file links again.
const code = 'https://github.com/MJ-Baltasar-Developer/DAGUI/blob/main/';
/** The four checks, in the order DAGUI runs them. The colours match the rings in the picture. */
export const checks = [
  { name: 'Security bugs', colour: 0xff6b81 },
  { name: 'Behaviour', colour: 0xffa94d },
  { name: 'Licences', colour: 0x69e6a6 },
  { name: 'Upkeep', colour: 0xb69cff },
];
export const steps = [
  {
    name: 'Read the lockfile',
    tech: ['Rust'],
    text: 'Rust reads Cargo.lock, the file that lists every package a project installs. DAGUI’s own lists 688. The gold one is rayon.',
    file: 'crates/auditor-ingest/src/lib.rs',
  },
  {
    name: 'Search the code',
    tech: ['Rust', 'Tree-sitter'],
    text: 'It reads the source code to see which packages are really imported. Three of DAGUI’s own parts import rayon.',
    file: 'crates/auditor-usage/src/lib.rs',
  },
  {
    name: 'Give each one a place',
    tech: ['Rust', 'rayon'],
    text: 'Every package gets an importance score and one of four shells. The most important sit closest to the centre. rayon itself runs part of this step on several processor cores at once.',
    file: 'crates/auditor-layout/src/lib.rs',
  },
  {
    name: 'Draw the globe',
    tech: ['React', 'TypeScript', 'Three.js'],
    text: 'Rust sends the positions as raw bytes and Three.js draws them. Gold lines show what needs rayon. Blue lines show what rayon needs.',
    file: 'src/scene/GraphScene.tsx',
  },
  {
    name: 'Check the risks',
    tech: ['Rust', 'SQLite'],
    text: 'One click runs four checks on every package. SQLite keeps downloaded results on the device.',
    file: 'crates/auditor-engines/src/lib.rs',
  },
].map((s) => ({ ...s, href: code + s.file }));
