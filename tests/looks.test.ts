// What he looks like (src/game/looks.ts, src/ui/portrait/): no rule may read it, a save keeps it,
// and his picture follows what the career did to him.
import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { loadContent } from '../tools/content-loader';
import { newGame, view, choose } from '../src/game/index';
import { toSave, fromSave } from '../src/game/save';
import { PARTS, PART_LIST, LATER_PARTS, rollLooks, looksOf, lifeOf, step, artFor, RECRUIT, laterAt, type Looks, type Life } from '../src/game/looks';
import { jumpTo, PREMADES } from '../src/game/playtest';
import { playedOf } from '../src/game/module';
import { portrait, smallOf, FACE } from '../src/ui/portrait/portrait';

const content = loadContent();
const plain: Looks = { skin: 1, face: 1, hair: 1, cut: 1, beard: 2, eyes: 0, build: 1 };
const other: Looks = { skin: 3, face: 2, hair: 0, cut: 2, beard: 3, eyes: 1, build: 2 };
const pic = (l: Looks, f: Life) => portrait(l, f).c.join();
/** The first open choice, `n` times. */
const walk = (looks: Looks | undefined, n: number) => {
  let s = newGame(content, { start: 'gaul', seed: 77, name: 'Marcus', looks });
  for (let i = 0; i < n && !s.ended; i++) s = choose(content, s, view(content, s).choices.find((c) => c.available)!.id).state;
  return s;
};

describe('what he looks like', () => {
  it('changes nothing in the career: two faces, the same life', () => {
    const [a, b, none] = [walk(plain, 40), walk(other, 40), walk(undefined, 40)];
    expect(b.career).toEqual(a.career);
    expect(none.career).toEqual(a.career);
    expect(playedOf(b.career).run.told).toEqual(playedOf(a.career).run.told);
    expect(b.looks).toEqual(other); // and forty answers later it is still his face
  });
  it('is kept by a save, and a save from before the editor gets a face of its own, always the same', () => {
    const s = walk(other, 5);
    expect(looksOf(fromSave(JSON.parse(JSON.stringify(toSave(s, content))), content).state)).toEqual(other);
    const old = walk(undefined, 5);
    expect(old.looks).toBeUndefined();
    expect(looksOf(old)).toEqual(looksOf(walk(undefined, 9)));
  });
  it('every value of every part draws, and draws a different man', () => {
    for (const p of PART_LIST) {
      const n = PARTS[p].names.length;
      const seen = new Set(Array.from({ length: n }, (_, i) => pic({ ...plain, [p]: i }, laterAt(30))));
      expect(seen.size, p).toBe(n);
      expect(step({ ...plain, [p]: n - 1 }, p, 1)[p]).toBe(0);
      expect(step({ ...plain, [p]: 0 }, p, -1)[p]).toBe(n - 1);
    }
    expect(LATER_PARTS).toEqual(['cut', 'beard']);
    for (let i = 0; i < 200; i++) { const l = rollLooks(i * 7919, ['farmer', 'gaul', 'camp', 'freedman'][i % 4]!); for (const p of PART_LIST) expect(PARTS[p].names[l[p]], `${p} ${l[p]}`).toBeTruthy(); }
  });
  it('ages: his face at 17, 24, 30, 36, 40 and 44 is never the same twice', () => {
    const face = (y: number) => { const p = portrait({ ...plain, beard: 0 }, laterAt(y)); return p.c.filter((_, i) => { const x = i % p.w, r = Math.floor(i / p.w); return x >= FACE.x && x < FACE.x + FACE.w && r >= FACE.y && r < FACE.y + 36; }).join(); };
    const ys = [17, 24, 30, 36, 40, 44];
    expect(new Set(ys.map(face)).size).toBe(ys.length);
  });
  it('shows what the career did: dress by year and rank, wounds and decorations', () => {
    const run = playedOf(walk(plain, 0).career).run;
    expect(lifeOf(run)).toEqual({ ...RECRUIT, kit: run.kit });
    expect(lifeOf({ ...run, year: 50, rank: 0 }).dress).toBe('soldier');
    expect(lifeOf({ ...run, year: 50, rank: 3 }).dress).toBe('optio');
    expect(lifeOf({ ...run, year: 60, rank: 4, lasting: 2, decorations: 3 })).toMatchObject({ age: 35, dress: 'centurion', scars: 2, decorations: 3 });
    const base = laterAt(30), a = pic(plain, base);
    for (const f of [{ scars: 1 }, { hurt: true }, { decorations: 1 }, { dress: 'optio' }, { dress: 'centurion' }, { dress: 'recruit' }] as Partial<Life>[]) expect(pic(plain, { ...base, ...f }), JSON.stringify(f)).not.toBe(a);
  });
  it('gives the strip\'s small man his skin, and his beard once he can grow one', () => {
    expect(smallOf(plain, laterAt(18)).beard).toBeUndefined();
    expect(smallOf(plain, laterAt(30)).beard).toBeTruthy();
    expect(smallOf(other, laterAt(30)).tone).not.toEqual(smallOf(plain, laterAt(30)).tone);
  });
  it('shows a picture only where it belongs', () => {
    let s = walk(plain, 0); const seen = new Set<string>();
    for (let i = 0; i < 120 && !s.ended; i++) { const a = artFor(s); if (a) seen.add(a.key); if (a?.key === 'winter_camp') expect(s.scene).toBe('q_winter'); s = choose(content, s, view(content, s).choices.find((c) => c.available)!.id).state; }
    for (const k of ['winter_camp', 'channel_beach']) expect(seen).toContain(k);
  });
  it.each([['river', 'medway', true], ['strait', 'strait', undefined], ['mona', 'mona', true], ['cremona', 'cremona', true], ['cloisters', 'cloisters', true], ['volandum', 'volandum', true], ['battle', 'battle', true], ['queen', 'queen', true], ['raiders', 'raiders', true],
      ['bedriacum', 'bedriacum', true], ['road', 'road', undefined], ['market', 'market', undefined], ['caesarea', 'caesarea', undefined]] as const)('has its picture: %s', (jump, key, first) => {
    expect(artFor(jumpTo(content, jump, PREMADES[0]!)!.state), jump).toMatchObject({ key, ...(first ? { first } : {}) });
    expect(existsSync(`src/art/${key}.png`), key).toBe(true);
  });
});
