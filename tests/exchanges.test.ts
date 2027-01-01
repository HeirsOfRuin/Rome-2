// The images of an exchange (fragments.ts). Of 121 a career, about 87 showed the bare result until 2027-01-01.
import { describe, it, expect } from 'vitest';
import { career as C } from '../src/game/index';
import { THEIRS, MINE, ANY, SPECIAL, SAVED, hisPool, minePool } from '../src/game/fragments';
import { told } from '../src/game/beats';

const RESULTS = ['won', 'big', 'lost'] as const;
const all = (x: unknown): string[] => (typeof x === 'string' ? [x] : Object.values(x as object).flatMap(all));
describe('the images of an exchange', () => {
  it('has words for every kind of fight, style, move and result, watched or not', () => {
    for (const kind of C.KINDS) for (const watched of [true, false]) {
      for (const m of ['press', 'guard', 'feint'] as const) expect(hisPool(kind, m, watched).length, `${kind} ${m}`).toBeGreaterThanOrEqual(3);
      for (const style of C.STYLES) for (const m of ['press', 'guard', 'feint', 'special'] as const) for (const r of RESULTS)
        for (const his of ['press', 'guard', 'feint'] as const) expect(minePool(kind, style, m, r, watched, his).length, `${kind} ${style} ${m} ${r} ${watched} ${his}`).toBeGreaterThanOrEqual(2);
    }
  });
  it('says nothing twice in two places, and nothing that a turned fight would make false', () => {
    const words = all([THEIRS, MINE, ANY, SPECIAL, SAVED]).map((x) => x.replace(/^[@^~]+/, ''));
    expect(new Set(words).size).toBe(words.length);
    // a line in an open field may turn into close work: no walls, doors, lamps or floors in it
    expect(all([THEIRS.close, ANY.close, MINE.close]).join(' ')).not.toMatch(/\b(wall|door|lamp|floor|table|beam|room is|stairs?)\b/);
    // close work may turn into a single combat: nobody is watching that
    const alone = C.STYLES.flatMap((st) => (['press', 'guard', 'feint'] as const).flatMap((m) => [...hisPool('single', m, false), ...RESULTS.flatMap((r) => minePool('single', st, m, r, false))])).join(' ');
    expect(alone).not.toMatch(/arm(y|ies)|his side\b|his people|crowd|roar|whistl|the whole field/);
    expect(all(THEIRS).concat(all(MINE), all(ANY), all(SPECIAL)).join(' ')).not.toMatch(/\d|stirrup/);
  });
  it('gives every exchange of a career its image, and repeats none until its list is used up', () => {
    let n = 0;
    for (const policy of ['generalist', 'mates', 'quiet']) for (let seed = 1; seed <= 4; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'camp' }, C.policySource(policy, true)), seen: Record<string, string[]> = {};
      let from = '';
      for (const t of run.told) {
        if (t.e === 'fight') from = t.kind;
        if (t.e !== 'ex') continue;
        n++;
        const line = told(t, run), watched = from === 'single', r = t.won ? (t.big ? 'big' : 'won') : 'lost';
        expect(line).not.toMatch(/undefined|[@^~]/);
        const his = hisPool(t.kind!, t.theirs, watched).find((x) => line.startsWith(`${x} `));
        const mine = (t.saved !== null ? SAVED : minePool(t.kind!, t.style!, t.mine, r, watched, t.theirs)).find((x) => line.includes(` ${x} **Exchange`));
        expect(his, line).toBeTruthy(); expect(mine, line).toBeTruthy();
        const key = `${t.kind} ${t.theirs}`, list = (seen[key] ??= []);
        if (t.kind !== 'single') { // single combat has two lists, watched and not
          expect(list.slice(-(hisPool(t.kind!, t.theirs, false).length - 1)), `${policy} ${seed} ${key}`).not.toContain(his!); list.push(his!); }
      }
    }
    expect(n).toBeGreaterThan(900);
  });
});
