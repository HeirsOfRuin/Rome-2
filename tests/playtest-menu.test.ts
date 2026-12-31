// The playtest menu (the author, 2026-12-16; src/game/playtest.ts): every point of the story it
// offers is reached, lands on its own scene, and is an ordinary game from there: it saves, loads
// and plays on, and the same man at the same point is the same game every time.
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { view, choose, playedOf } from '../src/game/index';
import { toSave, fromSave } from '../src/game/save';
import { JUMPS, PREMADES, jumpTo, rollWho, whoLine } from '../src/game/playtest';

const content = loadContent();

describe('the playtest menu', () => {
  // one test a point: forty points in one test ran past its minute on a busy machine
  it.each(JUMPS.map((j) => [j.id, j] as const))('reaches %s, on a question or the opening scene, and plays on from it', (_id, j) => {
    const out = jumpTo(content, j.id, PREMADES[0]!);
    expect(out, j.id).not.toBeNull();
    const s = out!.state, p = playedOf(s.career);
    expect(s.ended, j.id).toBeFalsy();
    expect(j.at(s, p), j.id).toBe(true);
    if (j.by !== undefined) expect(p.run.year, j.id).toBeLessThanOrEqual(j.by);
    expect(view(content, s).text, j.id).not.toMatch(/\{[a-z_0-9]+\}/);
    const c = view(content, s).choices.find((x) => x.available);
    expect(c, j.id).toBeTruthy();
    choose(content, s, c!.id);
  }, 60000);
  it('is an ordinary game: the same man at the same point is the same game, and it saves', () => {
    const a = jumpTo(content, 'river', PREMADES[1]!)!, b = jumpTo(content, 'river', PREMADES[1]!)!;
    expect(b.state).toEqual(a.state);
    const back = fromSave(JSON.parse(JSON.stringify(toSave(a.state, content))), content).state;
    expect(view(content, back)).toEqual(view(content, a.state));
  });
  it('rolls a man from the starts and the play styles, and says who he is', () => {
    let x = 0.1;
    const w = rollWho(content, () => (x = (x * 7.3) % 1));
    expect(Object.keys(content.starts)).toContain(w.background);
    expect(whoLine(content, w)).toMatch(new RegExp(`^${w.name}, `));
    for (const p of PREMADES) expect(whoLine(content, p)).not.toMatch(/undefined/);
  });
});

describe('the points of the menu', () => {
  it('no two share an id: the second could never be reached (69\'s oath was once hidden by 55\'s)', () => {
    expect(new Set(JUMPS.map((j) => j.id)).size).toBe(JUMPS.length);
  });
});
