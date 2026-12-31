// The three later named men joined without a word until 2026-12-31: a name in a list. Each now has a scene,
// shown once, before the next question, and the career never hears of it.
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { choose, view, playedOf } from '../src/game/index';
import { toSave, fromSave } from '../src/game/save';
import { jumpTo, PREMADES } from '../src/game/playtest';
import { ARRIVALS, GONE, arrivalScene } from '../src/game/arrivals';
import { NAMED, NAMED_START } from '../src/game/career/names';

const content = loadContent();
describe('a named man joins', () => {
  it('has a scene for each later man, and a line for each of the first three', () => {
    expect(Object.keys(ARRIVALS)).toEqual(NAMED.slice(NAMED_START));
    expect(Object.keys(GONE)).toEqual(NAMED.slice(0, NAMED_START));
    for (const [n, a] of Object.entries(ARRIVALS)) { expect(a.text, n).toContain('{gone}\n\n'); expect(a.text, n).not.toMatch(/\d/); }
  });
  it('is met once, with the man he follows remembered, and nothing about the career moves', () => {
    const s0 = jumpTo(content, 'pudens', PREMADES[0]!)!.state, v = view(content, s0), run = playedOf(s0.career).run;
    expect(v.title).toBe(ARRIVALS.Pudens!.title);
    expect(v.text).not.toMatch(/\{|undefined/);
    const first = run.fallen.find((f) => f.named !== null && f.named < NAMED_START)!.name;
    expect(v.text).toContain(GONE[first]!);
    expect(v.choices).toHaveLength(1);
    // the scene lives through a save
    const back = fromSave(JSON.parse(JSON.stringify(toSave(s0, content))), content).state;
    expect(view(content, back)).toEqual(v);
    const s1 = choose(content, s0, v.choices[0]!.id).state;
    expect(s1.career).toEqual(s0.career);
    expect(s1.arrivals).toBeUndefined();
    expect(s1.scene).toMatch(/^q_/);
  });
  it('follows the second man gone, not the first, when he is the second to join', () => {
    const run = { ...playedOf(jumpTo(content, 'fronto', PREMADES[0]!)!.state.career).run, fallen: [{ name: 'Celer', named: 2, year: 50 }, { name: 'Aper', named: null, year: 50 }, { name: 'Kaeso', named: 0, year: 52 }] };
    expect(arrivalScene(run, 'Pudens').text).toContain(GONE.Celer!);
    expect(arrivalScene(run, 'Fronto').text).toContain(GONE.Kaeso!);
  });
});
