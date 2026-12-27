// Where each package goes in every step. graph.json is DAGUI's own Cargo.lock (scripts/dagui-graph.cjs).
// The scores and four shells follow compute_barnes_hut_layout in DAGUI's auditor-layout crate.
// DAGUI also groups related packages and spreads them with physics; this view leaves that out.
import graph from './graph.json';
export type V3 = [number, number, number];
export const rayon = graph.rayon,
  count = graph.depth.length,
  used = graph.used;
export const edges: [number, number][] = [];
for (let i = 0; i < graph.edges.length; i += 2) edges.push([graph.edges[i], graph.edges[i + 1]]);
const { depth } = graph,
  golden = Math.PI * (3 - Math.sqrt(5));
const ins = Array(count).fill(0),
  outs = Array(count).fill(0);
edges.forEach(([a, b]) => {
  outs[a]++;
  ins[b]++;
});
const maxIn = Math.max(...ins),
  maxOut = Math.max(...outs);
export const shell = depth.map((d, i) => {
  if (d === 0) return 0;
  const score =
    0.5 / d ** 0.85 +
    0.3 * (Math.log(ins[i] + 1) / Math.log(maxIn + 1)) +
    0.12 * (Math.log(outs[i] + 1) / Math.log(maxOut + 1)) +
    (used[i] === 1 ? 0.18 : 0);
  return d === 1 || score >= 0.62 ? 1 : score >= 0.4 ? 2 : score >= 0.24 ? 3 : 4;
});
const near = (test: (e: [number, number]) => boolean, pick: 0 | 1) => new Set(edges.filter(test).map((e) => e[pick]));
export const needsRayon = near((e) => e[1] === rayon, 0);
export const rayonNeeds = near((e) => e[0] === rayon, 1);
for (const i of [...rayonNeeds])
  edges.forEach(([a, b]) => {
    if (a === i) rayonNeeds.add(b);
  });

const R = 1.75,
  radii = [0.12, 0.34, 0.62, 0.86, 1].map((r) => r * R);
const byShell = [0, 1, 2, 3, 4].map((s) => shell.flatMap((x, i) => (x === s ? [i] : [])));
const globe: V3[] = Array(count),
  spread: V3[] = Array(count);
byShell.forEach((list, s) =>
  list.forEach((i, k) => {
    const y = list.length > 1 ? 1 - (2 * k) / (list.length - 1) : 0,
      r = Math.sqrt(1 - y * y),
      a = golden * k + s * 0.7;
    globe[i] = [Math.cos(a) * r * radii[s], y * radii[s], Math.sin(a) * r * radii[s]];
    const inner = [0, 0.25, 0.45, 0.5, 1.1][s],
      outer = [0.2, 0.62, 1.05, 1.5, 1.8][s],
      f = Math.sqrt((k + 0.5) / list.length),
      width = (inner + (outer - inner) * f) / f;
    spread[i] = [Math.cos(golden * k) * f * width, 1.7 - s * 0.76, Math.sin(golden * k) * f * width];
  }),
);
// The lockfile as a page: 32 lines of up to 22 packages, in file order.
const list: V3[] = depth.map((_, i) => [-1.72 + (i % 22) * 0.164, 1.62 - Math.floor(i / 22) * 0.104, 0]);
// DAGUI's own parts in the middle, the packages its code uses around them, the rest behind.
const own = used.flatMap((u, i) => (u === 2 ? [i] : [])),
  direct = depth.flatMap((d, i) => (d === 1 ? [i] : []));
const search: V3[] = depth.map((_, i) => {
  const o = own.indexOf(i),
    d = direct.indexOf(i);
  if (o >= 0) return [Math.cos((o / own.length) * 6.283) * 0.5, Math.sin((o / own.length) * 6.283) * 0.5, 0.7];
  if (d >= 0) {
    const a = ((d + 0.5) / direct.length) * 6.283;
    return [Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0.45];
  }
  const f = Math.sqrt((i + 0.5) / count),
    a = golden * i;
  return [Math.cos(a) * f * 2.1, Math.sin(a) * f * 1.75, -0.9];
});
export const formations: V3[][] = [list, search, spread, globe, globe];

const base = 0x4f8fb8,
  dim = 0x23465e,
  gold = 0xffc53d,
  cyan = 0x35e0f5,
  green = 0x4be08f,
  white = 0xe8fbff;
const shellColour = [white, 0x7dd3fc, 0x38bdf8, 0x3b82f6, 0x6d6ff0];
export const colours: number[][] = [0, 1, 2, 3, 4].map((step) =>
  depth.map((_, i) => {
    if (i === rayon) return gold;
    if (step === 0) return base;
    if (step === 1) return used[i] === 2 ? white : used[i] === 1 ? green : dim;
    if (step === 3) return needsRayon.has(i) ? gold : rayonNeeds.has(i) ? cyan : shell[i] === 0 ? white : 0x2b6d99;
    return shellColour[shell[i]];
  }),
);
