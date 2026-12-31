// What he has kept (src/game/keepsakes.ts): each thing tied to a real scene and answer, in the pack only
// after it, and never read by a rule (it is worked out from the record, so there is nothing to read).
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { loadContent } from '../tools/content-loader';
import { newGame, choose, choiceIdFor, career as C } from '../src/game/index';
import { jumpTo, PREMADES } from '../src/game/playtest';
import { playedOf } from '../src/game/module';
import { MOMENTS, KEYFIGHTS, BACKGROUNDS } from '../src/game/career/data';
import { FROM_HOME, FROM_MOMENTS, FROM_FIGHTS, keepsakesOf, packOf, type Icon } from '../src/game/keepsakes';
import { icon, ICONS } from '../src/ui/portrait/icons';

const content = loadContent();
type Run = ReturnType<typeof playedOf>['run'];
const start = (bg = 'gaul') => newGame(content, { start: bg, seed: 77, name: 'Marcus' });
const base = playedOf(start().career).run;
const ids = (r: Run) => keepsakesOf(r).map((k) => k.id);
const told = (...t: object[]) => ({ ...base, told: t as Run['told'] });

describe('what he has kept', () => {
  it('starts with the one thing he brought from home, whoever he was', () => {
    expect(Object.keys(FROM_HOME).sort()).toEqual(Object.keys(BACKGROUNDS).sort());
    for (const bg of Object.keys(BACKGROUNDS)) expect(ids(playedOf(start(bg).career).run)).toEqual(['home']);
  });
  it('ties every other thing to an answer or a fight there is', () => {
    for (const k of FROM_MOMENTS) expect(MOMENTS[k.at]!.answers.map((x) => x.id), `${k.at} ${k.a}`).toContain(k.a);
    for (const k of FROM_FIGHTS) expect(KEYFIGHTS).toHaveProperty(k.key);
  });
  it('gives each for its own answer and result, and for no other', () => {
    for (const at of new Set(FROM_MOMENTS.map((k) => k.at))) for (const { id: a } of MOMENTS[at]!.answers) for (const grade of ['clean', 'price', 'wrong']) {
      const want = FROM_MOMENTS.find((k) => k.at === at && k.a === a && (!k.grade || k.grade.includes(grade)));
      expect(ids(told({ e: 'duty', q: 'moment', id: at, a, grade, year: 50 })), `${at} ${a} ${grade}`).toEqual(want ? ['home', want.id] : ['home']);
    }
    for (const k of FROM_FIGHTS) for (const result of ['decisive', 'won', 'lost', 'down']) expect(ids(told({ e: 'key', name: k.key, result, year: 43 })).includes(k.id)).toBe(result === 'won' || result === 'decisive');
  });
  it('gives him Celer\'s knife only from a dead Celer who had taught him', () => {
    const r = told({ e: 'fallen', name: 'Celer', named: true, how: 'campaign', year: 55 });
    expect(ids(r)).toEqual(['home']);
    expect(ids({ ...r, said: { knife: 'learn' } })).toEqual(['home', 'oldknife']);
    expect(ids({ ...told({ e: 'fallen', name: 'Celer', named: true, how: 'deserted', year: 55 }), said: { knife: 'learn' } })).toEqual(['home']);
  });
  it('gives him Silvanus\'s horse once they have served together, and it loses a leg when Silvanus is dead', () => {
    const lad = { ...base.lads[0]!, name: 'Silvanus', alive: true, joined: 48 };
    expect(ids({ ...base, year: 49, lads: [lad] })).toEqual(['home']);
    expect(keepsakesOf({ ...base, year: 50, lads: [lad] }).at(-1)!.icon).toBe('peghorse');
    expect(keepsakesOf({ ...base, year: 60, fallen: [{ name: 'Silvanus', named: base.lads[0]!.named, year: 58 } as Run['fallen'][number]] }).at(-1)!.icon).toBe('brokenhorse');
  });
  it('gives the stone only to a man who walked out with his section at the gate', () => {
    const out = { ...base, finale: { ...base.finale, walked: true as const } };
    expect(ids(out)).toContain('stone');
    expect(ids({ ...out, lads: [] })).not.toContain('stone');
  });
  it('takes away what ruined him, and only that', () => {
    const ring = { e: 'duty', q: 'moment', id: 'groves', a: 'take', grade: 'price', year: 60 }, coin = { e: 'duty', q: 'moment', id: 'silver', a: 'keep', grade: 'price', year: 51 };
    expect(ids(told(coin, ring))).toEqual(['home', 'silver', 'ring']);
    expect(ids({ ...told(coin, ring), ending: 'disgraced' })).toEqual(['home', 'silver']);
  });
  it('draws every one, each different, and none that is not a keepsake', () => {
    const src = readFileSync('src/game/keepsakes.ts', 'utf8');
    for (const k of ICONS) expect(src.includes(`icon: '${k}'`), k).toBe(true);
    const used = new Set<Icon>([...Object.values(FROM_HOME), ...FROM_MOMENTS, ...FROM_FIGHTS].map((k) => k.icon));
    for (const k of used) expect(ICONS).toContain(k);
    expect(new Set(ICONS.map((k) => icon(k).c.join())).size).toBe(ICONS.length);
  });
  it('tells a new one once, under the answer that brought it, and loses nothing on the way', () => {
    expect(packOf(start()).fresh).toEqual([]);
    let s = jumpTo(content, 'strait', PREMADES[4]!)!.state, had = packOf(s).items.map((k) => k.id), fresh = 0;
    for (let i = 0; i < 400 && !s.ended; i++) {
      const { run, pending } = playedOf(s.career);
      if (s.scene === 's_arrival') { // a newcomer's scene: nothing new, and what came before it not told twice
        s = choose(content, s, 'go').state;
        expect(packOf(s)).toEqual({ items: packOf(s).items, fresh: [] });
        expect(packOf(s).items.map((k) => k.id)).toEqual(had);
        continue;
      }
      s = choose(content, s, choiceIdFor(pending!, C.answerFor(C.POLICIES.moneymaker!, pending!, run, true))).state;
      const p = packOf(s), now = p.items.map((k) => k.id);
      expect(p.fresh.length).toBe(now.filter((k) => !had.includes(k)).length);
      for (const k of had) expect(now).toContain(k);
      expect(new Set(now).size).toBe(now.length);
      fresh += p.fresh.length; had = now;
    }
    expect(fresh).toBeGreaterThan(0);
  }, 60_000);
  it('is read by no rule', () => {
    for (const f of readdirSync('src/game/career')) expect(readFileSync(`src/game/career/${f}`, 'utf8'), f).not.toMatch(/keepsakes/);
  });
});
