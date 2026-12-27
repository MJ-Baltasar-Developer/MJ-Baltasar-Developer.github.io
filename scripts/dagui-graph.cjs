// Rebuilds src/components/dagui-inside/graph.json from a local copy of the DAGUI repo:
//   node scripts/dagui-graph.cjs <path to DAGUI> src/components/dagui-inside/graph.json
// depth: steps from DAGUI. used: 2 = part of DAGUI, 1 = imported by its code, 0 = neither.
const fs = require('fs'),
  path = require('path');
const root = process.argv[2],
  out = process.argv[3];
const lock = fs.readFileSync(root + '/Cargo.lock', 'utf8').replace(/\r/g, '');
const pk = lock
  .split('[[package]]')
  .slice(1)
  .map((b) => ({
    n: /name = "(.*)"/.exec(b)[1],
    v: /version = "(.*)"/.exec(b)[1],
    local: !/source = /.test(b),
    d: (/dependencies = \[([\s\S]*?)\]/.exec(b)?.[1].match(/"(.*?)"/g) || []).map((s) => s.slice(1, -1).split(' ')),
  }));
const find = ([n, v]) => pk.findIndex((p) => p.n === n && (!v || p.v === v));
const E = [];
pk.forEach((p, i) =>
  p.d.forEach((d) => {
    const j = find(d);
    if (j >= 0) E.push([i, j]);
  }),
);
const rs = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['.git', 'target', 'node_modules'].includes(e.name)) continue;
    const f = path.join(d, e.name);
    e.isDirectory() ? walk(f) : f.endsWith('.rs') && rs.push(fs.readFileSync(f, 'utf8'));
  }
})(root);
const src = rs.join('\n');
const direct = new Set(E.filter(([a]) => pk[a].local).map((e) => e[1]));
const used = new Set(
  [...direct].filter((i) => pk[i].local || new RegExp('\\b' + pk[i].n.replace(/-/g, '_') + '(::|;)').test(src)),
);
const D = pk.map((p) => (p.local ? 0 : 99));
let q = pk.map((p, i) => (p.local ? i : -1)).filter((i) => i >= 0);
while (q.length) {
  const i = q.shift();
  for (const [a, b] of E)
    if (a === i && D[b] > D[i] + 1) {
      D[b] = D[i] + 1;
      q.push(b);
    }
}
const r = pk.findIndex((p) => p.n === 'rayon');
console.log(
  'packages',
  pk.length,
  'edges',
  E.length,
  'local',
  pk.filter((p) => p.local).map((p) => p.n),
  'direct external',
  [...direct].filter((i) => !pk[i].local).length,
  'imported',
  [...used].filter((i) => !pk[i].local).length,
  'depths',
  D.reduce((o, d) => ((o[d] = (o[d] || 0) + 1), o), {}),
);
console.log(
  'rayon',
  pk[r].v,
  'needs',
  E.filter((e) => e[0] === r).map((e) => pk[e[1]].n),
  'needed by',
  E.filter((e) => e[1] === r).map((e) => pk[e[0]].n),
);
console.log(
  'not imported direct',
  [...direct].filter((i) => !used.has(i)).map((i) => pk[i].n),
);
if (out)
  fs.writeFileSync(
    out,
    JSON.stringify({
      rayon: r,
      depth: D,
      used: pk.map((p, i) => (p.local ? 2 : used.has(i) ? 1 : 0)),
      edges: E.flat(),
    }),
  );
