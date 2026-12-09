// The verdict on `npm run choices` (DESIGN 9): is every choice best somewhere, and none best
// everywhere? Reads the ablation's --json. Variants are grouped by the name before "_":
//   - forced each way (cover_always / cover_never): each answer should be the better of the two
//     on the grade in some cell, and not in every cell
//   - an option taken away (move_nofeint, winter_notrain): taking it away should cost grade
//     beyond the noise in some cell, or the option is decoration
//   - a lone forcing (style_drill): its best and worst cell, against the policy's own play
// The grade is the measure: it is what the SPEC scores a life by. Gaps are in grade points;
// "noise" is two standard errors of the difference (the same seeds, so this is cautious).
//   npm run best -- out/choices.json
import { readFileSync } from 'node:fs';

type Num = { mean: number; se: number; n: number };
interface Cell { label: string; n: number; base: Record<string, Num>; variants: Record<string, { metrics: Record<string, Num>; gaps: Record<string, { gap: number; floor: number; real: boolean }> }> }

const file = process.argv[2] ?? 'out/choices.json';
const j = JSON.parse(readFileSync(file, 'utf8')) as { cells: Cell[]; runs: number };
const metric = process.argv[3] ?? 'grade';
const cells = j.cells.filter((c) => c.label !== 'all');
const names = Object.keys(cells[0]!.variants);
const groups = new Map<string, string[]>();
for (const v of names) { const g = v.split('_')[0]!; groups.set(g, [...(groups.get(g) ?? []), v]); }

const m = (c: Cell, v: string | null) => (v ? c.variants[v]!.metrics[metric]! : c.base[metric]!);
const noise = (a: Num, b: Num) => 2 * Math.sqrt(a.se ** 2 + b.se ** 2);
const f = (x: number) => `${x >= 0 ? '+' : ''}${x.toFixed(1)}`;
const faults: string[] = [];
/** Decisions whose obvious answer the author accepted, with where. */
const ACCEPTED: Record<string, string> = {
  cover: 'kill gate answer 2, 2026-12-08: always covering may tie covering selectively; never covering must clearly lose',
};

console.log(`${file}: ${metric}, ${cells.length} cells of ${cells[0]!.n} careers each (${cells.map((c) => c.label).join(', ')})\n`);
for (const [g, vs] of groups) {
  const ban = vs.every((v) => v.split('_')[1]!.startsWith('no'));
  if (ban) {
    for (const v of vs) {
      const drops = cells.map((c) => ({ c: c.label, d: m(c, v).mean - m(c, null).mean, nz: noise(m(c, v), m(c, null)) }));
      const hurt = drops.filter((x) => x.d < -x.nz);
      const worst = drops.reduce((a, b) => (b.d < a.d ? b : a));
      const line = `${v.padEnd(18)} costs grade in ${hurt.length}/${cells.length} cells; worst ${worst.c} ${f(worst.d)}`;
      console.log(hurt.length ? `  ok   ${line}` : `  FAULT ${line}: taking it away costs nothing anywhere`);
      if (!hurt.length) faults.push(`${v}: never worth having`);
    }
  } else if (vs.length >= 2) {
    const kind = g.replace(/\d+$/, '');
    // a chapter's posting is asked once, if he lives to it: the count is over all four
    const rate = kind !== g ? NaN : cells.reduce((x, c) => x + (c.base[`q_${kind}`]?.mean ?? NaN), 0) / cells.length;
    const asked = Number.isNaN(rate) ? '' : `, asked ${rate.toFixed(1)} times a career`;
    const wins = Object.fromEntries(vs.map((v) => [v, [] as string[]]));
    let ties = 0;
    for (const c of cells) {
      const sorted = [...vs].sort((x, y) => m(c, y).mean - m(c, x).mean);
      const [top, next] = [sorted[0]!, sorted[1]!];
      if (m(c, top).mean - m(c, next).mean <= noise(m(c, top), m(c, next))) { ties++; continue; }
      wins[top]!.push(c.label);
    }
    // a side never worse than the policy's own play anywhere, and better somewhere: the obvious answer
    const obvious = vs.filter((v) => cells.every((c) => m(c, v).mean >= m(c, null).mean - noise(m(c, v), m(c, null)))
      && cells.some((c) => m(c, v).mean > m(c, null).mean + noise(m(c, v), m(c, null))));
    const parts = vs.map((v) => `${v.split('_')[1]} best in ${wins[v]!.length}`).join(', ');
    let verdict: string;
    if (ties === cells.length) verdict = `no difference in any cell${asked}`;
    else if (obvious.length) verdict = `obvious: ${obvious.join(', ')} is never worse than the policies' own play, and better somewhere`;
    else if (vs.some((v) => wins[v]!.length === cells.length - ties && ties < cells.length && vs.filter((x) => wins[x]!.length).length === 1)) verdict = `one answer wins every cell that differs`;
    else verdict = '';
    // what else the decision moves: a choice that trades one thing for another is not decoration
    if (verdict) {
      const moved = new Map<string, number>();
      for (const v of vs) for (const c of cells) for (const [k, x] of Object.entries(c.variants[v]!.gaps ?? {})) {
        if (!x.real || k.startsWith('q_') || ['killed', 'broken', 'disgraced'].includes(k)) continue;
        const key = `${v.split('_')[1]} ${k}`;
        if (Math.abs(x.gap) > Math.abs(moved.get(key) ?? 0)) moved.set(key, x.gap);
      }
      const top = [...moved].sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 4);
      if (top.length) verdict += `; it moves ${top.map(([k, x]) => `${k} ${f(x)}`).join(', ')} (points, largest cell)`;
    }
    const accepted = ACCEPTED[g];
    const tag = !verdict ? '  ok ' : accepted ? ' kept' : 'READ ';
    console.log(`  ${tag} ${g.padEnd(10)} ${parts}, ${ties} within noise${asked}${verdict ? `: ${verdict}` : ''}${accepted ? ` (accepted: ${accepted})` : ''}`);
    if (verdict && !accepted) faults.push(`${g}: ${verdict}`);
  } else {
    const v = vs[0]!;
    const d = cells.map((c) => ({ c: c.label, d: m(c, v).mean - m(c, null).mean }));
    const hi = d.reduce((a, b) => (b.d > a.d ? b : a)), lo = d.reduce((a, b) => (b.d < a.d ? b : a));
    console.log(`  note ${v.padEnd(18)} against each policy's own play: best ${hi.c} ${f(hi.d)}, worst ${lo.c} ${f(lo.d)}`);
  }
}
console.log(faults.length ? `\n${faults.length} to read: ${faults.join('; ')}` : '\nEvery choice best somewhere, none everywhere.');
