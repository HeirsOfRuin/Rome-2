// The replay (src/game/career/machine.ts): answering one question at a time is the same career as
// a policy playing straight through; a load gives new luck from the load on, and none before it.
import { describe, it, expect } from 'vitest';
import { play, answer, reseed, newCareer, playPolicy, policySource, answerFor, POLICIES, AnswerError, type Career } from '../src/game/career/index';

const step = (c: Career, policy: string) => {
  const p = POLICIES[policy]!;
  let n = 0;
  for (let out = play(c); out.pending; out = play(c)) { c = answer(c, answerFor(p, out.pending, out.run)); if (++n > 2000) throw new Error('no end'); }
  return c;
};

describe('the replay', () => {
  it('one question at a time ends where a policy playing straight through ends', () => {
    for (const [seed, policy, background] of [[3, 'mates', 'gaul'], [8, 'climber', 'farmer'], [21, 'moneymaker', 'freedman']] as const) {
      const straight = playPolicy(seed, { policy, background }, policySource(policy));
      const c = step(newCareer(seed, { background, policy }), policy);
      const end = play(c).run;
      expect(end.log).toEqual(straight.log);
      expect(end.ending).toBe(straight.ending);
      expect(c.answers).toEqual(straight.career.answers);
    }
  });

  it('asks the player every kind of question over a few careers', () => {
    const kinds = new Set<string>();
    for (let seed = 1; seed <= 30; seed++) for (const policy of ['climber', 'moneymaker', 'mates']) {
      const src = policySource(policy);
      playPolicy(seed, { policy, background: 'camp' }, (q, s) => { kinds.add(q.q); return src(q, s); });
    }
    expect([...kinds].sort()).toEqual(['bribe', 'buyin', 'candidate', 'cover', 'extras', 'family', 'household', 'move', 'posting', 'style', 'switch', 'turn', 'winter']);
  });

  it('refuses an answer that is not on offer', () => {
    const c = newCareer(5, { background: 'gaul' });
    expect(() => answer(c, 'nonsense')).toThrow(AnswerError);
  });

  it('a load: the same question again, new luck after it', () => {
    let changed = 0;
    for (let seed = 1; seed <= 20; seed++) {
      let c = newCareer(seed, { background: 'farmer', policy: 'quiet' });
      const src = policySource('quiet');
      for (let i = 0; i < 60; i++) { const o = play(c); if (!o.pending) break; c = answer(c, src(o.pending, o.run)!); }
      const before = play(c);
      if (!before.pending) { changed++; continue; } // ended before the 60th question: nothing to load
      const loaded = reseed(c, 1);
      const after = play(loaded);
      expect(after.pending).toEqual(before.pending);          // the screen he loaded is the same
      expect(after.run.log).toEqual(before.run.log);
      const endA = play(c, src).run, endB = play(loaded, src).run;
      if (JSON.stringify(endA.log) !== JSON.stringify(endB.log)) changed++;
      expect(play(loaded, src).run.log).toEqual(endB.log);   // the same load twice is the same game
    }
    expect(changed).toBeGreaterThanOrEqual(18);
  });
});
