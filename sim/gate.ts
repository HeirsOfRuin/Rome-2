// The kill-gate tables, from the game's own rules (src/game/career/). Every rate carries one
// standard error. Until the frame of 2026-12-09 its output above THE READER BOT equalled the
// prototype's (prototypes/killgate/gate.js, now retired) character for character on the same runs.
//   npm run gate [runsPerBackground=200]
// @ts-nocheck  (a port of gate.js; the tables' arithmetic is untyped on purpose, to stay line for line)

import { grade, writtenAlive, POLICIES, BACKGROUNDS, STYLES, KINDS, MISSIONS } from '../src/game/career/index';
import { seRate } from './stats.js';
import { progress, play } from './adapter';

const runs = Number(process.argv[2] || 200);
const policies = Object.keys(POLICIES), bgs = Object.keys(BACKGROUNDS);
const seedOf = (i, bg) => 1 + i * 7919 + bg.charCodeAt(0) * 131 + bg.charCodeAt(1);

function batch(opts) {
  const rows = [];
  for (const bg of bgs) for (let i = 0; i < runs; i++) {
    const s = play(seedOf(i, bg), { ...opts, background: bg });
    const miss = progress(s);
    if (miss.length) throw new Error(`${JSON.stringify(opts)}/${bg} seed ${seedOf(i, bg)}: ${miss.join('; ')}`);
    rows.push({ s, g: grade(s), bg });
  }
  return rows;
}
const pct = (k, n) => `${(100 * k / n).toFixed(1)}±${seRate(k / n, n).toFixed(1)}`;
const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const sem = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1) / a.length); };
const gm = (r) => `${mean(r.map((x) => x.g)).toFixed(1)}±${sem(r.map((x) => x.g)).toFixed(1)}`;
const rate = (r, f) => pct(r.filter(f).length, r.length);
const row = (cells) => console.log(cells.join(' | '));

const all = {};
for (const p of policies) all[p] = batch({ policy: p });
const N = runs * bgs.length;

console.log(`\n${runs} runs per background, ${N} per policy (${N * policies.length} in the main matrix). Rates in %, ±1 SE.`);
console.log('\nEVERY POLICY (backgrounds pooled)');
row(['policy    ', 'alive 69 ', 'killed  ', 'broken  ', 'disgraced', 'grade   ', 'centurion', 'equestrian', 'eq rank', 'eq wealth', '2+ written lads', 'household', 'history changed', 'missions won']);
for (const p of policies) {
  const r = all[p];
  row([p.padEnd(10), rate(r, (x) => x.s.ending === 'alive'), rate(r, (x) => x.s.ending === 'killed'), rate(r, (x) => x.s.ending === 'broken'),
    rate(r, (x) => x.s.ending === 'disgraced'), gm(r), rate(r, (x) => x.s.rank >= 4), rate(r, (x) => !!x.s.equestrian),
    rate(r, (x) => x.s.equestrian === 'rank'), rate(r, (x) => x.s.equestrian === 'wealth'), rate(r, (x) => writtenAlive(x.s) >= 2),
    rate(r, (x) => x.s.household && x.s.household.alive), rate(r, (x) => x.s.finale.changed), mean(r.map((x) => x.s.stats.missionsWon)).toFixed(2)]);
}

console.log('\nFAME CURVE: share reaching each tier by a year');
row(['policy    ', 'tier 3 before 47', 'tier 3 by 52', 'tier 4 by 58', 'tier 4 ever', 'tier 5', 'median tier-3 year']);
for (const p of policies) {
  const r = all[p];
  const t3 = r.map((x) => x.s.stats.tierYear[2]).filter((y) => y !== null).sort((a, b) => a - b);
  row([p.padEnd(10), rate(r, (x) => x.s.stats.tierYear[2] !== null && x.s.stats.tierYear[2] < 47), rate(r, (x) => x.s.stats.tierYear[2] !== null && x.s.stats.tierYear[2] <= 52),
    rate(r, (x) => x.s.stats.tierYear[3] !== null && x.s.stats.tierYear[3] <= 58), rate(r, (x) => x.s.stats.tierYear[3] !== null),
    rate(r, (x) => x.s.stats.tierYear[4] !== null), t3.length ? String(t3[Math.floor(t3.length / 2)]) : '-']);
}

console.log('\nBACKGROUNDS: every policy pooled, then the best-grade policy');
const best = policies.reduce((a, p) => (mean(all[p].map((x) => x.g)) > mean(all[a].map((x) => x.g)) ? p : a), policies[0]);
row(['background', 'alive 69 (all)', 'grade (all)', `alive 69 (${best})`, `grade (${best})`]);
for (const bg of bgs) {
  const r = policies.flatMap((p) => all[p].filter((x) => x.bg === bg)), b = all[best].filter((x) => x.bg === bg);
  row([bg.padEnd(10), rate(r, (x) => x.s.ending === 'alive'), gm(r), rate(b, (x) => x.s.ending === 'alive'), gm(b)]);
}

console.log('\nSTYLES: win rate by kind of fight (fights won / fought), specialist by focus vs generalist');
const kindRate = (r, k) => { const f = r.reduce((a, x) => a + x.s.stats.fought[k], 0), w = r.reduce((a, x) => a + x.s.stats.won[k], 0); return f ? pct(w, f) : '-'; };
row(['policy           ', ...KINDS.map((k) => k.padEnd(9)), 'alive 69', 'grade']);
const spec = {};
for (const st of STYLES) spec[st] = st === 'drill' ? all.specialist : batch({ policy: 'specialist', focus: st });
for (const st of STYLES) row([`specialist ${st}`.padEnd(17), ...KINDS.map((k) => kindRate(spec[st], k)), rate(spec[st], (x) => x.s.ending === 'alive'), gm(spec[st])]);
row(['generalist       ', ...KINDS.map((k) => kindRate(all.generalist, k)), rate(all.generalist, (x) => x.s.ending === 'alive'), gm(all.generalist)]);

console.log('\nA TRAINED MAN IN HIS OWN KIND OF FIGHT (style level 3+, native kind): fights won (story mode target 75-80%)');
for (const p of policies) {
  const r = all[p], f = r.reduce((a, x) => a + x.s.stats.trainedFought, 0), w = r.reduce((a, x) => a + x.s.stats.trainedWon, 0);
  row([p.padEnd(10), f ? pct(w, f) : '-', `${f} fights`, `${mean(r.map((x) => x.s.stats.turned)).toFixed(1)} fights a career changed kind`]);
}

console.log('\nCOVERING THE LADS: each policy as written, then forced always and never (same seeds)');
row(['policy    ', 'cover as written: alive / 2+ lads / grade', 'always: alive / 2+ lads / grade', 'never: alive / 2+ lads / grade']);
for (const p of policies) {
  const cells = [all[p], batch({ policy: p, force: { cover: 'always' } }), batch({ policy: p, force: { cover: 'never' } })]
    .map((r) => `${rate(r, (x) => x.s.ending === 'alive')} / ${rate(r, (x) => writtenAlive(x.s) >= 2)} / ${gm(r)}`);
  row([p.padEnd(10), ...cells]);
}

console.log('\nCHAPTER 7: history changed, by policy and candidate (same seeds; no switching counted as switching)');
row(['policy    ', 'otho: changed / alive', 'patron: changed / alive', 'vespasian: part / alive', 'as written: changed / switched']);
for (const p of policies) {
  const c = ['otho', 'patron', 'vespasian'].map((cand) => batch({ policy: p, cand }));
  row([p.padEnd(10), `${rate(c[0], (x) => x.s.finale.changed)} / ${rate(c[0], (x) => x.s.ending === 'alive')}`,
    `${rate(c[1], (x) => x.s.finale.changed)} / ${rate(c[1], (x) => x.s.ending === 'alive')}`,
    `${rate(c[2], (x) => x.s.finale.part)} / ${rate(c[2], (x) => x.s.ending === 'alive')}`,
    `${rate(all[p], (x) => x.s.finale.changed)} / ${rate(all[p], (x) => x.s.finale.switched)}`]);
}

console.log('\nMISSIONS: chosen and won (every policy pooled)');
const pooled = policies.flatMap((p) => all[p]);
for (const id of Object.keys(MISSIONS)) {
  const ch = MISSIONS[id].ch;
  const took = pooled.filter((x) => x.s.chosen[ch] === id), done = took.filter((x) => x.s.stats.missions >= ch - 1);
  const won = done.filter((x) => x.s.log.some((l) => l.includes(`${id}: the real objective met`)));
  console.log(`${id.padEnd(10)} chapter ${ch}: chosen in ${pct(took.length, pooled.length)}; objective met in ${pct(won.length, done.length)} of those who finished it`);
}

console.log('\nTHE READER BOT: every move played as a careful player reads the shown read (DESIGN 14, question 3)');
console.log('(the rows above play each move by the model\'s rule: counter a sure read, otherwise blind)');
row(['policy    ', 'trained man: model / reader', 'alive 69: model / reader', 'grade: model / reader']);
for (const p of policies) {
  const r = all[p], q = batch({ policy: p, reader: true });
  const tw = (x) => { const f = x.reduce((a, y) => a + y.s.stats.trainedFought, 0), w = x.reduce((a, y) => a + y.s.stats.trainedWon, 0); return f ? pct(w, f) : '-'; };
  row([p.padEnd(10), `${tw(r)} / ${tw(q)}`, `${rate(r, (x) => x.s.ending === 'alive')} / ${rate(q, (x) => x.s.ending === 'alive')}`, `${gm(r)} / ${gm(q)}`]);
}
