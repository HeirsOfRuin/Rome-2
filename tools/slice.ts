// The vertical slice's soak (DESIGN 13, Phase 3 exit: "the bot runs 2,000 slices with no
// softlocks"): every play style and every background played scene by scene through the story
// engine, from the oath in 42 to the first posting in 47 (or the end of the career), the way a
// player plays it. Every screen it passes is checked:
//   - no token left unfilled ({name}), and no "undefined", "NaN" or "null" in its words;
//   - a choice to take (or the career's end), never a dead end;
//   - a question scene has the question the career is asking.
// It reports how many slices reach the posting, how the rest end, the kinds of fight each man met
// (the slice is to meet all five), and the moments, duties and nights seen.
//   npm run slice -- [--runs 72]     (runs per play style and background; 72 is 2,016 slices)
import { loadContent } from './content-loader';
import { newGame, view, choose, playedOf, choiceIdFor, career as C } from '../src/game/index';

const a = process.argv.slice(2);
const runs = Number(a[a.indexOf('--runs') + 1]) || 72;
const content = loadContent();
const BAD = /\{[a-z_0-9.]+\}|\bundefined\b|\bNaN\b|\bnull\b/;
const KINDS = ['line', 'single', 'close', 'skirmish', 'mounted'] as const;

let n = 0, reached = 0, faults = 0, screens = 0;
const ends: Record<string, number> = {}, metKind: Record<string, number> = {}, seen: Record<string, number> = {};
let allFive = 0;
const fault = (msg: string) => { faults++; if (faults <= 12) console.log(`!! ${msg}`); };
const t0 = Date.now();

for (const policy of Object.keys(C.POLICIES)) for (const bg of Object.keys(content.starts)) for (let i = 0; i < runs; i++) {
  const seed = 50001 + i * 7919, p = C.POLICIES[policy]!;
  let s = newGame(content, { start: bg, seed, name: 'Slice' });
  n++;
  const where = () => `${policy}/${bg} seed ${seed} at ${s.scene}`;
  let done = false;
  for (let step = 0; step < 3000 && !done; step++) {
    const v = view(content, s);
    screens++;
    const words = [v.title, v.text, ...v.choices.map((c) => c.text), ...(v.outcome?.changes ?? []), v.outcome?.text ?? ''].join(' \u2016 ');
    const m = words.match(BAD);
    if (m) fault(`${where()}: "${m[0]}" in "${words.slice(Math.max(0, words.indexOf(m[0]) - 60), words.indexOf(m[0]) + 40)}"`);
    const { run, pending } = playedOf(s.career);
    if (v.ended) { ends[v.ended.ending] = (ends[v.ended.ending] ?? 0) + 1; done = true; break; }
    if (s.scene === 'q_posting' && run.year >= 47) { reached++; done = true; break; }
    if (v.deadEnd) { fault(`${where()}: a dead end`); done = true; break; }
    const avail = v.choices.filter((c) => c.available);
    let id = avail[0]?.id;
    if (s.scene.startsWith('q_')) {
      if (!pending) { fault(`${where()}: a question scene with no question`); done = true; break; }
      if (pending.q === 'moment' || pending.q === 'duty' || pending.q === 'camp') seen[`${pending.q}:${pending.id}`] = (seen[`${pending.q}:${pending.id}`] ?? 0) + 1;
      id = choiceIdFor(pending, C.answerFor(p, pending, run, true));
    }
    if (!id || !avail.some((c) => c.id === id)) { fault(`${where()}: no choice "${id}" among ${avail.map((c) => c.id).join(', ') || 'none'}`); done = true; break; }
    s = choose(content, s, id).state;
    if (step === 2999) fault(`${where()}: still going after 3,000 steps`);
  }
  const fought = playedOf(s.career).run.stats.fought;
  let five = true;
  for (const k of KINDS) { if (fought[k] > 0) metKind[k] = (metKind[k] ?? 0) + 1; else five = false; }
  if (five) allFive++;
}

const pc = (x: number) => `${(100 * x / n).toFixed(1)}%`;
console.log(`slice: ${n} slices (${runs} a play style and background), 42 to the first posting in 47, ${screens.toLocaleString('en-GB')} screens, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
console.log(`  reached the first posting: ${reached} (${pc(reached)}); ended before it: ${Object.entries(ends).map(([k, v]) => `${k} ${v} (${pc(v)})`).join(', ') || 'none'}`);
console.log(`  met each kind of fight: ${KINDS.map((k) => `${k} ${pc(metKind[k] ?? 0)}`).join(', ')}; all five: ${pc(allFive)}`);
console.log(`  moments seen: ${Object.entries(seen).filter(([k]) => k.startsWith('moment:')).map(([k, v]) => `${k.slice(7)} ${pc(v)}`).join(', ')}`);
console.log(`  duties seen: ${Object.keys(seen).filter((k) => k.startsWith('duty:')).length} of the deck; nights in camp seen: ${Object.keys(seen).filter((k) => k.startsWith('camp:')).length}`);
console.log(faults ? `${faults} faults` : 'no faults: no softlock, no dead end, no token or undefined on any screen');
process.exit(faults ? 1 : 0);
