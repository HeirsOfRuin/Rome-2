// His kit (rules 28, data.ts KIT): every piece trades one thing for another, the player is told the
// trade the rules make, and the army's issue leaves a fight as it was.
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { career as C } from '../src/game/index';
import { jumpTo, PREMADES } from '../src/game/playtest';
import { playedOf } from '../src/game/module';
import { view, choose } from '../src/game/index';
import { KIT, SLOTS, ARMOURER, pieceOf, KINDS, type Slot, type KitFx } from '../src/game/career/data';
import { kitEdge, kitSum, readChance } from '../src/game/career/fight';
import { PIECES, KIT_YEARS, tradeOf, kitRows, kitLine, kitTotal } from '../src/game/kit';
import { sheet } from '../src/game/sheet';

const content = loadContent();
const extras = SLOTS.flatMap((x) => KIT[x].slice(1).map((p) => [x, p] as const));
const numbers = (f: KitFx) => [...Object.values(f.kinds ?? {}), f.press, f.guard, f.feint, f.read].filter((v): v is number => v !== undefined);
const career = (off: string[] = []) => C.playPolicy(5, { policy: 'generalist', background: 'farmer', off }, C.policySource('generalist'));

describe('his kit', () => {
  it('has an issue in every slot that does nothing, and two others that each give and take', () => {
    for (const x of SLOTS) { expect(KIT[x]).toHaveLength(3); expect(KIT[x][0]).toMatchObject({ cost: 0, fx: {} }); }
    for (const [, p] of extras) { const n = numbers(p.fx); expect(Math.max(...n), p.id).toBeGreaterThan(0); expect(Math.min(...n), p.id).toBeLessThan(0); }
  });
  it('comes up twice for every slot, and the armourer has words for each of his winters', () => {
    for (const x of SLOTS) expect(Object.values(ARMOURER).filter((y) => y === x), x).toHaveLength(2);
    expect(KIT_YEARS).toEqual(Object.keys(ARMOURER).map(Number));
    expect(Object.keys(PIECES).sort()).toEqual(SLOTS.flatMap((x) => KIT[x].map((p) => p.id)).sort());
  });
  it('gives something in every kind of fight, and takes something in every kind', () => {
    for (const k of KINDS.filter((x) => x !== 'mounted')) for (const sign of [1, -1]) expect(extras.some(([, p]) => (p.fx.kinds?.[k] ?? 0) * sign > 0), `${k} ${sign}`).toBe(true);
  });
  it('changes an exchange by what the piece says, and nothing with the army\'s issue or the switch', () => {
    const s = career(), issue = { ...s, kit: Object.fromEntries(SLOTS.map((x) => [x, KIT[x][0]!.id])) as Record<Slot, string> };
    for (const k of KINDS) for (const m of ['press', 'guard', 'feint', 'special'] as const) expect(kitEdge(issue, k, m)).toBe(0);
    const w = { ...issue, kit: { ...issue.kit, shield: 'thick', sword: 'long' } };
    expect(kitEdge(w, 'line', 'guard')).toBeCloseTo(0.15);
    expect(kitEdge(w, 'single', 'press')).toBeCloseTo(0.2 - 0.12);
    expect(kitEdge(w, 'single', 'special')).toBeCloseTo(0.2 - 0.12); // a style's special is pressed too
    expect(kitSum({ ...w, off: ['equipment'] }, (f) => f.guard)).toBe(0);
    const cap = { ...issue, kit: { ...issue.kit, helmet: 'cap' } };
    expect(readChance(cap, 'drill', 'line')).toBeGreaterThanOrEqual(readChance(issue, 'drill', 'line'));
  });
  it('is bought once, paid for, and kept', () => {
    const src = C.policySource('generalist'); let paid = 0;
    const s = C.playPolicy(5, { policy: 'generalist', background: 'farmer' }, (q, r) => {
      if (q.q !== 'kit') return src(q, r);
      expect(q.options[0]).toBe('keep'); expect(q.options).not.toContain(q.now);
      for (const id of q.options.slice(1)) expect(pieceOf(id).cost).toBeLessThanOrEqual(r.money);
      const a = q.options[1]!; paid += pieceOf(a).cost; return a;
    });
    const told = s.told.filter((t) => t.e === 'kit');
    expect(told.length).toBeGreaterThan(0);
    for (const x of SLOTS) { const last = told.filter((t) => t.e === 'kit' && t.slot === x).pop(); if (last?.e === 'kit') expect(s.kit[x]).toBe(last.piece); }
    expect(-s.told.reduce((n, t) => n + (t.e === 'money' && t.why === 'arms' ? t.delta : 0), 0)).toBe(paid);
  });
  it('is never asked about with the switch', () => {
    const s = career(['equipment']);
    expect(s.told.some((t) => t.e === 'kit')).toBe(false);
  });
});

describe('his kit in words', () => {
  it('says of every piece both what it gives and what it takes', () => {
    for (const [, p] of extras) { expect(tradeOf(p.id), p.id).toMatch(/^(Better|A little better) .*; (a little )?worse /); }
    expect(tradeOf('long')).toBe('Better in single combat, a little better in a skirmish and on a horse; a little worse in close work');
  });
  it('is put to the player with its price, and shows on the Soldier page once bought', () => {
    const s0 = jumpTo(content, 'armourer', PREMADES[0]!)!.state;
    const v = view(content, s0);
    expect(v.title).toBe('Heads');
    const pick = v.choices.find((c) => /neck-guard/.test(c.text))!;
    expect(pick.text).toBe('Take a helmet with a deep neck-guard. A little better when you guard; a little worse at reading his next move. 90 sesterces.');
    const s1 = choose(content, s0, pick.id).state, run = playedOf(s1.career).run;
    expect(run.kit.helmet).toBe('deep');
    expect(kitRows(run).find(([n]) => n === 'Helmet')![1]).toMatch(/^a helmet with a deep neck-guard\. A little better/);
    expect(kitTotal(run)).toMatch(/guard/);
    expect(sheet(s1).soldier.map((b) => b.title)).toContain('Arms and armour');
  });
  it('says before a fight whether the kit suits it, and nothing if it makes no odds', () => {
    const s = career(), kit = Object.fromEntries(SLOTS.map((x) => [x, KIT[x][0]!.id])) as Record<Slot, string>;
    expect(kitLine({ ...s, kit }, 'close')).toBe('');
    expect(kitLine({ ...s, kit: { ...kit, sword: 'long' } }, 'close')).toMatch(/against/);
    expect(kitLine({ ...s, kit: { ...kit, sword: 'long' } }, 'single')).toMatch(/right/);
  });
});
