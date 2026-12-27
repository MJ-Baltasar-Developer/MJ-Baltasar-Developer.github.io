// Pondo's real structure, checked in its source on 2026-12-27.
// If Pondo changes, check these texts and file links again.
const code = 'https://github.com/MJ-Baltasar-Developer/pondo/blob/main/';
export interface Layer {
  name: string;
  tech: string[];
  text: string;
  file: string;
  href: string;
}
export const layers: Layer[] = [
  {
    name: 'Screens',
    tech: ['React', 'TypeScript'],
    text: 'You type ₱250.50 for groceries. React draws the form, the totals and the charts.',
    file: 'src/App.tsx',
    href: code + 'src/App.tsx',
  },
  {
    name: 'Money rules',
    tech: ['TypeScript'],
    text: '250.50 becomes 25050, a whole number of centavos. Whole numbers never pick up rounding errors, so totals stay exact.',
    file: 'src/domain/money.ts',
    href: code + 'src/domain/money.ts',
  },
  {
    name: 'Storage',
    tech: ['IndexedDB'],
    text: 'The entry is saved in IndexedDB, a database on your own device. There is no account and no server for your records.',
    file: 'src/storage/db.ts',
    href: code + 'src/storage/db.ts',
  },
  {
    name: 'Offline copy',
    tech: ['Service worker'],
    text: 'On the website, a service worker keeps a copy of Pondo so it opens without internet. The installed apps carry their own files.',
    file: 'public/sw.js',
    href: code + 'public/sw.js',
  },
  {
    name: 'Three ways to run',
    tech: ['Vite', 'Electron', 'Capacitor'],
    text: 'The same code ships as a website, a Windows app with Electron, and an Android app with Capacitor.',
    file: 'electron/main.cjs',
    href: code + 'electron/main.cjs',
  },
];
