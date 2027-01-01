// The game through the story engine: the content holds together, the policies played scene by
// scene end where the career layer ends, the date and the side screens read the run, and saves
// keep the game while a load gives new luck (DESIGN 8).
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { validate } from '../tools/validate';
import { playThrough } from '../tools/career-bot';
import { newGame, view, choose, playedOf, choiceIdFor, career as C, type GameState } from '../src/game/index';
import { sheet } from '../src/game/sheet';
import { toSave, fromSave, makeSlot, loadSlot, autosaveDue } from '../src/game/save';

const content = loadContent();

/** Play a policy's answers scene by scene until `stop` says so (or the end). */
function until(seed: number, stop: (s: GameState) => boolean, policy = 'climber', bg = 'gaul') {
  const p = C.POLICIES[policy]!;
  let s = newGame(content, { start: bg, seed, name: 'Test' });
  for (let i = 0; i < 4000 && !s.ended && !stop(s); i++) {
    const v = view(content, s);
    const { run, pending } = playedOf(s.career);
    const id = s.scene.startsWith('q_') && pending
      ? choiceIdFor(pending, C.answerFor(p, pending, run, true))
      : v.choices.find((c) => c.available)!.id;
    s = choose(content, s, id).state;
  }
  return s;
}

describe('the content', () => {
  it('validates with no errors', () => {
    expect(validate(content).filter((i) => i.severity === 'error')).toEqual([]);
  });
});

describe('the policies through the story engine', () => {
  // one test a policy: all 28 careers under one limit ran out of time on a busy machine (2027-01-01)
  it.each(Object.keys(C.POLICIES))('end every career exactly where the career layer ends: %s', (policy) => {
    for (const bg of Object.keys(content.starts)) {
      const seed = 11 + policy.length * 31 + bg.length;
      const end = playThrough(content, bg, policy, seed);
      expect(end.error, `${policy}/${bg}`).toBeUndefined();
      const direct = C.playPolicy(seed, { background: bg, policy }, C.policySource(policy, true));
      const via = playedOf(end.state.career).run;
      expect(via.log, `${policy}/${bg}`).toEqual(direct.log);
      expect(end.ending).toBe(direct.ending);
    }
  }, 120_000); // every choice replays the career from its seed: about half a second a career
});

describe('the date and the side screens', () => {
  it('dates winter questions in winter and campaign questions in summer, in the run\'s year', () => {
    const w = until(5, (s) => playedOf(s.career).pending?.q === 'winter');
    expect(view(content, w).date).toBe(`Winter, AD ${playedOf(w.career).run.year}`);
    const f = until(5, (s) => playedOf(s.career).pending?.q === 'style' && playedOf(s.career).run.year >= 44);
    expect(view(content, f).date).toMatch(/^Summer, AD 4\d$/);
  });

  it('shows the section, the soldier and the home mid-career, and the record at the end', () => {
    const mid = sheet(until(6, (s) => playedOf(s.career).run.year >= 50)); // a career alive in 50 (seed 5's is not since rules 12)
    expect(mid.section[0]!.rows).toHaveLength(7);
    expect(mid.soldier.map((b) => b.title)).toContain('Skills');
    expect(mid.record).toBeNull();
    const end = until(5, () => false);
    expect(end.ended).toBeTruthy();
    expect(sheet(end).record![0]!.rows[0]![0]).toBe('How it ended');
  });
});

describe('saves', () => {
  const mid = until(9, (s) => playedOf(s.career).pending?.q === 'style' && playedOf(s.career).run.year >= 45);

  it('a save round-trips to the same game', () => {
    const back = fromSave(JSON.parse(JSON.stringify(toSave(mid, content))), content).state;
    expect(back.career).toEqual(mid.career);
    expect(view(content, back)).toEqual(view(content, mid));
  });

  it('loading a slot gives new luck; the same slot loaded the same number of times is the same game', () => {
    const slot = makeSlot(mid, content, 'test');
    const a = loadSlot(slot, content), again = loadSlot(slot, content), b = loadSlot(a.slot, content);
    expect(a.slot.loads).toBe(1);
    expect(again.state.career).toEqual(a.state.career);
    const play = (s: GameState) => C.play(s.career, C.policySource('climber', true)).run.log.join('\n');
    expect(play(a.state)).not.toEqual(play(mid));
    expect(play(b.state)).not.toEqual(play(a.state));
    expect(play(again.state)).toEqual(play(a.state));
  });

  it('a load keeps everything before the save', () => {
    const a = loadSlot(makeSlot(mid, content, 'test'), content).state;
    const before = playedOf(mid.career).run.log;
    expect(playedOf(a.career).run.log.slice(0, before.length)).toEqual(before);
  });

  it('the autosave is due before a fight, and not again at the same point after a load', () => {
    expect(autosaveDue(mid, mid, null)).toMatch(/^Before /);
    const auto = makeSlot(mid, content, 'Before a fight');
    expect(autosaveDue(loadSlot(auto, content).state, mid, auto)).toBeNull();
  });
});
