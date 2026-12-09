// The career layer is the kill-gate model, ported: on the same seeds, a policy playing the career
// through ask() ends exactly where the model's play() ended, every log line included. While this
// holds, docs/KILLGATE.md's numbers are this game's numbers (DESIGN 9). It is retired, with the
// prototype, at the first deliberate change to a rule.
import { describe, it, expect } from 'vitest';
import { play as protoPlay, grade as protoGrade } from '../prototypes/killgate/model.js';
import { playPolicy, policySource, grade, POLICIES, type Run } from '../src/game/career/index';

const BACKGROUNDS = ['farmer', 'gaul', 'camp', 'freedman'];
const project = (s: Run | Record<string, unknown>) => {
  const r = s as Run;
  return JSON.stringify({
    ending: r.ending, endYear: r.endYear, year: r.year, ch: r.ch, lv: r.lv, rank: r.rank, fame: r.fame, fameTier: r.fameTier,
    favour: r.favour, money: r.money, contacts: r.contacts, decorations: r.decorations, lasting: r.lasting, fights: r.fights,
    chosen: r.chosen, lads: r.lads.map((l) => ({ alive: l.alive, skill: l.skill, bond: l.bond, written: l.written })), household: r.household, equestrian: r.equestrian, finale: r.finale, stats: r.stats, log: r.log,
    abroad: r.abroad, ala: r.ala,
  });
};

function same(seed: number, opts: Record<string, unknown> & { policy: string; background: string }) {
  const a = protoPlay(seed, opts);
  const b = playPolicy(seed, opts as never, policySource(opts.policy));
  expect(project(b)).toBe(project(a));
  expect(grade(b)).toBe(protoGrade(a));
}

describe('the career is the kill-gate model', () => {
  it('every policy, every background, 40 seeds each (1,120 careers)', () => {
    for (const policy of Object.keys(POLICIES)) for (const background of BACKGROUNDS) for (let seed = 1; seed <= 40; seed++) same(seed, { policy, background });
  });
  it('every specialist focus and every candidate', () => {
    for (const focus of ['spear', 'knife', 'sling', 'horse']) for (let seed = 1; seed <= 30; seed++) same(seed, { policy: 'specialist', background: 'farmer', focus });
    for (const cand of ['otho', 'vespasian', 'patron']) for (let seed = 1; seed <= 30; seed++) same(seed, { policy: 'climber', background: 'camp', cand });
  });
  it('forced choices and switched-off mechanisms (the ablations)', () => {
    const forces = [{ cover: 'always' }, { cover: 'never' }, { extras: 'always' }, { extras: 'never' }, { mission: 'A' }, { mission: 'B' }, { cand: 'patron' }];
    for (const force of forces) for (let seed = 1; seed <= 20; seed++) same(seed, { policy: 'mates', background: 'gaul', force });
    const offs = ['cover', 'rescue', 'fameBurden', 'envy', 'household', 'trade', 'turns', 'drill', 'presence', 'swimming', 'celtic'];
    for (const k of offs) for (let seed = 1; seed <= 15; seed++) same(seed, { policy: 'generalist', background: 'freedman', off: [k] });
  });
});
