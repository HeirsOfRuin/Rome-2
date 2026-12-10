// The reach report (FRAME-ways-and-threads 2): every thread step should be reached by some
// policy, and none by all of them in nearly every run (a step everyone reaches is not a thread,
// it is the main line). Also the household target: kept to 69 in 35-55% of the runs that took
// one and lived to 69 (the SPEC's "real stakes").
//   npm run reach [runsPerBackground=200]
// Reads `run.threads`, which the rules write and never read (state.ts `thread`).
import { POLICIES, BACKGROUNDS, CONTACT_IDS, THREADS, type Run } from '../src/game/career/index';
import { play } from './adapter';
import { seRate } from './stats.js';

const runs = Number(process.argv[2] || 200);
const policies = Object.keys(POLICIES), bgs = Object.keys(BACKGROUNDS);
/** Every step the rules can write (grep `thread(s,` in src/game/career/). */
const STEPS = [
  'way:force', 'way:craft', 'way:people',
  ...CONTACT_IDS.map((c) => `contact:${c}`), 'contact:extra', 'contact:letter', 'contact:spent', 'rescue',
  'lad:want', 'lad:owed', 'lad:paid', 'lad:link', 'lad:grudge',
  'woman:met', 'woman:spoke', 'woman:passed', 'woman:gone', 'household:1', 'household:2', 'household:3', 'household:follow', 'household:home', 'household:child', 'household:estranged', 'household:grown',
  'rival:appears', 'rival:courted',
  // the threads' beats (rules 7): every answer to every want and test, and a friendship ended
  ...THREADS.flatMap((b) => b.answers.map((a) => `${b.id}:${a.id}`)), 'contact:estranged',
];
const EVERY = 0.9, NONE = 0.01;
/** Steps that offer a thread rather than follow a choice: that every policy meets them is the
 *  point (a man's want opens when his bond reaches 2; the rival shows himself). What a policy
 *  then does with them is the next step's row. */
const OFFERS = new Set(['lad:want', 'rival:appears', 'household:child', 'woman:met']);

const all: Record<string, Run[]> = {};
for (const policy of policies) {
  all[policy] = [];
  for (const bg of bgs) for (let i = 0; i < runs; i++) all[policy]!.push(play(7 + i * 104729 + bg.charCodeAt(0), { policy, background: bg, reader: true }));
}
const share = (rs: Run[], k: string) => rs.filter((s) => (s.threads[k] ?? 0) > 0).length / rs.length;
const n = runs * bgs.length;
console.log(`${n} careers a policy (${runs} a background), careful-reader moves. Share of careers reaching each step, %.\n`);
console.log(['step'.padEnd(20), ...policies.map((p) => p.slice(0, 10).padStart(10)), '  verdict'].join(' '));
const faults: string[] = [];
for (const k of STEPS) {
  const r = policies.map((p) => share(all[p]!, k));
  const verdict = r.every((x) => x >= EVERY) ? (OFFERS.has(k) ? 'ok (an offer: every policy meets it)' : 'EVERY policy: main line, not a thread') : r.every((x) => x < NONE) ? 'NONE: never reached' : 'ok';
  if (!verdict.startsWith('ok')) faults.push(`${k}: ${verdict}`);
  console.log([k.padEnd(20), ...r.map((x) => (100 * x).toFixed(1).padStart(10)), `  ${verdict}`].join(' '));
}

console.log('\nTHE HOUSEHOLD: careers that took one and lived to 69. The target (35-55%) is on the first woman:');
console.log('he may take another after losing her, so "a household at 69" is near certain and says little');
console.log('policy     | took | first still his at 69 | any still his | women taken | each woman still his');
for (const p of policies) {
  const took = all[p]!.filter((s) => s.ending === 'alive' && (s.household || s.pastHouseholds.length));
  if (!took.length) { console.log(`${p.padEnd(10)} |    0 | never takes one`); continue; }
  const mine = (h: Run['household']) => !!h && h.alive && !h.estranged;
  const first = took.filter((s) => (s.pastHouseholds.length ? false : mine(s.household))).length / took.length;
  const any = took.filter((s) => mine(s.household)).length / took.length;
  const women = took.reduce((a, s) => a + s.pastHouseholds.length + (s.household ? 1 : 0), 0);
  const each = took.filter((s) => mine(s.household)).length / women;
  console.log(`${p.padEnd(10)} | ${String(took.length).padStart(4)} | ${(100 * first).toFixed(1)}±${seRate(first, took.length).toFixed(1)} | ${(100 * any).toFixed(1)} | ${(women / took.length).toFixed(2)} | ${(100 * each).toFixed(1)}`);
}
console.log(faults.length ? `\n${faults.length} to read: ${faults.join('; ')}` : '\nEvery step reached by some policy, none by all.');
