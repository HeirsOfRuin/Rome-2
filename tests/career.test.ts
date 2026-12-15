// The replay (src/game/career/machine.ts): answering one question at a time is the same career as
// a policy playing straight through; a load gives new luck from the load on, and none before it.
import { describe, it, expect } from 'vitest';
import { play, answer, reseed, newCareer, playPolicy, policySource, answerFor, POLICIES, AnswerError, NAMED_START, type Career } from '../src/game/career/index';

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
    expect([...kinds].sort()).toEqual(['after', 'bribe', 'brief', 'buyin', 'camp', 'candidate', 'climax', 'cover', 'crossing', 'duty', 'end', 'event', 'extras', 'family', 'follow', 'household', 'into', 'move', 'open', 'posting', 'step', 'style', 'switch', 'thread', 'turn', 'way', 'winter', 'woman']);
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

// Every man has a name; three named men start, three more may join after they fall (the author,
// 2026-12-09). Story only: tests/equivalence.test.ts holds that the rules did not move.
describe('the named men', () => {
  it('every man has a name, never shared with a living man, and a voice unless he is a named man', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const r = playPolicy(seed, { policy: 'loneblade', background: 'gaul' }, policySource('loneblade'));
      const living = r.lads.filter((l) => l.alive);
      expect(new Set(living.map((l) => l.name)).size).toBe(living.length);
      for (const l of r.lads) {
        expect(l.name).toBeTruthy();
        expect(l.voice === null).toBe(l.named !== null);
      }
    }
  });

  it('a later named man joins only after one of the first three falls, a year on at least, one a winter, in order', () => {
    let joined = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const r = playPolicy(seed, { policy: 'loneblade', background: 'farmer' }, policySource('loneblade'));
      const later = [...r.lads.filter((l) => l.named !== null && l.named >= NAMED_START).map((l) => ({ named: l.named!, year: l.joined })),
        ...r.fallen.filter((f) => f.named !== null && f.named >= NAMED_START).map((f) => ({ named: f.named!, year: -1 }))];
      expect(later.length).toBe(r.namedJoined);
      expect(r.namedJoined).toBeLessThanOrEqual(Math.min(3, r.namedDue.length));
      expect(new Set(later.map((x) => x.named)).size).toBe(later.length);
      const years = r.lads.filter((l) => l.named !== null && l.named >= NAMED_START).map((l) => [l.named!, l.joined] as const);
      for (const [n, y] of years) expect(y).toBeGreaterThanOrEqual(r.namedDue[n - NAMED_START]! + 1);
      expect(new Set(years.map(([, y]) => y)).size).toBe(years.length);
      joined += r.namedJoined;
    }
    expect(joined).toBeGreaterThan(0);
  });
});
