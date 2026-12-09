// Connects the career layer (src/game/career/) to the game-measure kit (run.js, ablate.js).
// The same play the kill gate measured, now on the game's own rules: each policy answers the
// career's questions through ask(), as the player does.
//   npx tsx sim/run.js --adapter=sim/adapter.ts --runs=200 --by=policy --pool=background
//   reader: true plays every move as a careful player reading the shown read (DESIGN 14, question 3)

import { playPolicy, policySource, grade, writtenAlive, veterans, POLICIES, BACKGROUNDS, STYLES, KINDS, type Run, type CareerOptions } from '../src/game/career/index';

export const axes = {
  policy: Object.keys(POLICIES), background: Object.keys(BACKGROUNDS),
  focus: STYLES, cand: ['otho', 'vespasian', 'patron'], reader: [false, true],
};
export const defaults = { policy: 'generalist', background: 'farmer' };

export const play = (seed: number, opts: CareerOptions & { reader?: boolean }) => {
  const policy = opts.policy || 'generalist';
  const { reader, ...rest } = opts;
  return playPolicy(seed, { ...rest, background: opts.background || 'farmer', policy }, policySource(policy, !!reader));
};

export function progress(s: Run) {
  const missing: string[] = [];
  if (!s.ending) missing.push('never ended');
  if (s.year < 43) missing.push('never reached 43');
  if (s.ending === 'alive' && s.year !== 69) missing.push(`alive but stopped in ${s.year}`);
  if (s.ending === 'alive' && !s.finale.final) missing.push('alive without a chapter 7');
  return missing;
}

export function metrics(s: Run) {
  const m: Record<string, number | boolean> = {
    alive69: s.ending === 'alive',
    killed: s.ending === 'killed', broken: s.ending === 'broken', disgraced: s.ending === 'disgraced',
    grade: Math.round(grade(s) * 10) / 10,
    rank: s.rank, centurion: s.rank >= 4, equestrian: !!s.equestrian,
    eqRank: s.equestrian === 'rank', eqWealth: s.equestrian === 'wealth',
    tier3Before47: s.stats.tierYear[2] !== null && s.stats.tierYear[2]! < 47,
    tier4By58: s.stats.tierYear[3] !== null && s.stats.tierYear[3]! <= 58,
    tier5: s.stats.tierYear[4] !== null,
    writtenHalf: writtenAlive(s) >= 2, writtenAlive: writtenAlive(s), veterans: veterans(s),
    household: !!(s.household && s.household.alive), householdLost: s.stats.householdLost,
    changedHistory: s.finale.changed, throneWon: s.finale.won, part: s.finale.part, switched: s.finale.switched,
    impact: Math.round(s.finale.impact * 10) / 10,
    missionsWon: s.stats.missionsWon, decorations: s.decorations, money: s.money, fame: Math.round(s.fame),
    trainedFought: s.stats.trainedFought, trainedWon: s.stats.trainedWon, turned: s.stats.turned,
    downs: s.stats.downs, covers: s.stats.covers, matesLost: s.stats.matesLost, lasting: s.lasting,
  };
  for (const k of KINDS) { m[`f_${k}`] = s.stats.fought[k]; m[`w_${k}`] = s.stats.won[k]; }
  return m;
}

export function digest(s: Run) {
  return JSON.stringify([s.ending, s.endYear, s.rank, s.fame.toFixed(4), s.money, s.lasting, s.decorations,
    Object.values(s.lv).map((v) => v.toFixed(4)), s.lads.map((l) => [l.alive, l.skill.toFixed(3), l.bond.toFixed(3)]),
    s.contacts, s.chosen, s.household, s.equestrian, s.finale, s.stats]);
}

export function trace(s: Run) {
  return [`${s.background} / ${s.policy}${s.policy === 'specialist' ? ` (${s.focus})` : ''} / seed ${s.seed}`, ...s.log,
    `grade ${grade(s).toFixed(1)}, rank ${s.rank}, fame ${s.fame.toFixed(0)}, money ${s.money}, written lads alive ${writtenAlive(s)}, veterans ${veterans(s)}`,
    `levels ${Object.entries(s.lv).filter(([, v]) => v > 0).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ')}`].join('\n');
}
