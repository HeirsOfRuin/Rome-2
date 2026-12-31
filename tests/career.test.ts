// The replay (src/game/career/machine.ts): answering one question at a time is the same career as
// a policy playing straight through; a load gives new luck from the load on, and none before it.
import { SERVICE } from '../src/game/career/data';
import { signChance } from '../src/game/career/winter';
import { describe, it, expect } from 'vitest';
import { play, answer, reseed, newCareer, playPolicy, policySource, answerFor, POLICIES, AnswerError, NAMED_START, impactOf, type Career } from '../src/game/career/index';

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
    expect([...kinds].sort()).toEqual(['after', 'bribe', 'brief', 'buyin', 'camp', 'candidate', 'climax', 'cover', 'duty', 'end', 'event', 'extras', 'family', 'follow', 'household', 'into', 'kit', 'moment', 'move', 'oath', 'open', 'posting', 'seal', 'service', 'step', 'style', 'switch', 'thread', 'turn', 'way', 'winter', 'woman']);
  });

  // rules 25 (FRAME-chapter7 5): until then a man chose Otho in the autumn, six months after Otho died
  it('69 runs in the order it happened: the choice, Bedriacum, Otho\'s fate, the last oath, the last fight', () => {
    const run = (seed: number, cand: 'otho' | 'vespasian' | 'patron', oath = 'vespasian') => {
      const seen: string[] = [], src = policySource('generalist');
      const s = playPolicy(seed, { policy: 'generalist', background: 'farmer', force: {}, off: [] }, (q, r) => {
        if (r.year === 69 && ['candidate', 'oath', 'switch', 'seal'].includes(q.q)) seen.push(q.q);
        if (r.year === 69 && q.q === 'style' && r.keyFight && seen.at(-1) !== r.keyFight) seen.push(r.keyFight);
        return q.q === 'candidate' ? cand : q.q === 'oath' ? oath : q.q === 'switch' ? 'stay' : src(q, r);
      });
      return { s, seen };
    };
    let held = 0, fell = 0, home = 0, rome = 0, cremona = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const o = run(seed, 'otho');
      if (o.s.year === 69 && o.s.ending === 'alive') {
        if (o.s.finale.changed) { held++; expect(o.seen).toEqual(['candidate', 'bedriacum']); expect(o.s.finale.final).toBe('otho'); }
        else { fell++; expect(o.seen).toEqual(['candidate', 'bedriacum', 'seal', 'oath', 'cremona']); expect(o.s.finale.final).toBe('vespasian'); }
      }
      const h = run(seed, 'otho', 'home');
      if (h.s.finale.oath === 'home') { home++; expect(h.seen).toEqual(['candidate', 'bedriacum', 'seal', 'oath']); expect(h.s.finale.won).toBe(false); expect(h.s.finale.part).toBe(false); }
      const p = run(seed, 'patron');
      if (p.s.ending === 'alive') { rome++; expect(p.seen).toEqual(['candidate', 'bedriacum', 'seal', 'switch', 'guardcamp']); }
      const v = run(seed, 'vespasian');
      if (v.s.ending === 'alive') { cremona++; expect(v.seen).toEqual(['candidate', 'bedriacum', 'seal', 'cremona']); }
    }
    expect(Math.min(held, fell, home, rome, cremona), JSON.stringify({ held, fell, home, rome, cremona })).toBeGreaterThan(0);
  });

  // rules 26 (FRAME-chapter7 S4): the men held back in 67 are paid what they were owed
  it('the seal: let go, the held men go home alive; asked, some stay; walking out ends it, alive and with no part', () => {
    let let_ = 0, stayed = 0, walked = 0;
    for (let seed = 1; seed <= 80; seed++) for (const a of ['let', 'ask', 'walk']) {
      const src = policySource('mates'); let held: string[] = [];
      const s = playPolicy(seed, { policy: 'mates', background: 'camp', force: { cand: 'vespasian' }, off: [] }, (q, r) => {
        if (q.q !== 'seal') return src(q, r);
        held = q.held.map((i) => r.lads[i]!.name);
        expect(q.options).toEqual(held.length ? ['let', 'ask', 'walk'] : ['on', 'walk']);
        return (q.options as string[]).includes(a) ? a : 'on';
      });
      const home = s.retired.filter((x) => x.year === 69).map((x) => x.name);
      if (held.length && a === 'let') { let_++; expect(home).toEqual(held); }
      if (a === 'ask') stayed += held.filter((n) => !home.includes(n)).length;
      if (s.finale.walked) { walked++; expect(s.ending).toBe('alive'); expect(s.finale.part || s.finale.won).toBe(false); }
    }
    expect(Math.min(let_, stayed, walked), JSON.stringify({ let_, stayed, walked })).toBeGreaterThan(0);
  });
  it('favour alone does not make an emperor: no more than FINALE.favourCap of it counts', () => {
    const s = playPolicy(3, { policy: 'climber', background: 'farmer', force: {}, off: [] }, policySource('climber'));
    s.favour.patron = 10; const at = impactOf(s, 'patron'); s.favour.patron = 40;
    expect(impactOf(s, 'patron')).toBe(at);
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

  it('every man\'s years are counted; at 25, and every 5 after, he signs on or goes home (rules 23)', () => {
    let signed = 0, home = 0, transfers = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const src = policySource('generalist');
      const r = playPolicy(seed, { policy: 'generalist', background: 'gaul' }, (q, s) => {
        if (q.q === 'service') {
          expect((q.served - SERVICE.term) % SERVICE.more).toBe(0);
          expect(q.served).toBe(s.year - s.lads[q.lad]!.enlisted);
        }
        return src(q, s);
      });
      const terms = r.told.filter((t) => t.e === 'service');
      for (const t of terms) if (t.e === 'service' && t.stage === 'signed') signed++;
      home += r.retired.length;
      expect(r.retired.length).toBe(terms.filter((t) => t.e === 'service' && (t.stage === 'retired' || t.stage === 'sealed')).length);
      for (const m of r.retired) if (m.year !== 69) expect(m.year).toBeLessThan(SERVICE.heldFrom); // from 67 no one is released (rules 24) // but for the seal of June 69 (rules 26)
      for (const l of r.lads) { expect(l.enlisted).toBeLessThanOrEqual(l.joined); if (l.joined > 42 && l.enlisted < l.joined) transfers++; }
      const fell = new Set(r.fallen.map((f) => `${f.name}:${f.year}`));
      for (const m of r.retired) expect(fell.has(`${m.name}:${m.year}`)).toBe(false);
    }
    expect(signed).toBeGreaterThan(0); expect(home).toBeGreaterThan(0); expect(transfers).toBeGreaterThan(0);
  });

  it('the hero\'s word moves a man by how far he trusts him, and against him if he holds a grudge', () => {
    const r = playPolicy(3, { policy: 'mates', background: 'farmer' }, policySource('mates'));
    const l = { ...r.lads[0]!, enlisted: r.year - 25 };
    const p = (bond: number, a: 'stay' | 'go' | 'leave') => signChance(r, { ...l, bond }, 'torn', a);
    expect(p(3, 'stay')).toBeGreaterThan(p(1, 'stay')); expect(p(1, 'stay')).toBeGreaterThan(p(1, 'leave'));
    expect(p(1, 'go')).toBeLessThan(p(1, 'leave')); expect(p(0, 'stay')).toBe(p(0, 'leave'));
    expect(p(-1, 'stay')).toBeLessThan(p(-1, 'leave'));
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
