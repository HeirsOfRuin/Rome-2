// Determinism and invariants for the career layer (the kill gate's check, on the game's rules).
// Exits 1 on any failure.
//   npm run gate:check [runsPerCell=30]
// @ts-nocheck  (a port of check.js, line for line)
// Every policy x background x specialist focus x candidate: the same seed twice gives a
// byte-identical end state; every run progresses; the books balance.

import { POLICIES, BACKGROUNDS, STYLES, CAP, SECTION, FAME } from '../src/game/career/index';
import { digest, progress, play } from './adapter';

const runs = Number(process.argv[2] || 30);
const fails = [];
let n = 0;
const fail = (where, why) => { if (fails.length < 20) fails.push(`${where}: ${why}`); };

for (const policy of Object.keys(POLICIES)) for (const background of Object.keys(BACKGROUNDS))
  for (const focus of policy === 'specialist' ? STYLES : ['drill']) for (const cand of ['otho', 'vespasian', 'patron'])
    for (let i = 0; i < runs; i++) {
      const seed = 1000 + i * 104729, opts = { policy, background, focus, cand };
      const a = play(seed, opts), b = play(seed, opts);
      const where = `${policy}/${background}/${focus}/${cand} seed ${seed}`;
      n++;
      if (digest(a) !== digest(b)) fail(where, 'not deterministic');
      for (const m of progress(a)) fail(where, m);
      if (a.money < 0) fail(where, `money ${a.money}`);
      if (a.lads.length !== SECTION.size) fail(where, `${a.lads.length} lads`);
      for (const [k, v] of Object.entries(a.lv)) {
        const cap = STYLES.includes(k) ? CAP.style : ['greek', 'celtic', 'germanic', 'aramaic'].includes(k) ? CAP.lang : CAP.skill;
        if (v < 0 || v > cap + 1e-9) fail(where, `${k} ${v}`);
      }
      if (a.lads.some((l) => l.bond > SECTION.bondMax + 1e-9)) fail(where, 'bond over the cap');
      if (a.stats.tierYear[4] !== null && a.stats.tierYear[4] < 68) fail(where, `tier 5 in ${a.stats.tierYear[4]}`);
      if (a.fameTier < 1 || a.fameTier > FAME.tiers.length) fail(where, `fame tier ${a.fameTier}`);
      if (a.finale.changed && a.finale.final === 'vespasian') fail(where, 'history "changed" with Vespasian');
      if (a.equestrian === 'rank' && a.rank < 5) fail(where, 'equestrian by rank below primus pilus');
      if (a.ending === 'alive' && a.lasting >= 5) fail(where, 'alive with a crippling count of wounds');
    }

console.log(`${n} runs (each played twice).`);
if (fails.length) { console.log(`FAILED:\n  ${fails.join('\n  ')}`); process.exit(1); }
console.log('deterministic; every run progressed; invariants hold');
