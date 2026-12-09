// The postings of chapters 2-5 (SPEC section 4, DESIGN 6.4): the choice of posting and its real
// objective. A port of the kill-gate model's objectiveScore, chooseMission and resolveMission.

import { MISSIONS, MISSION_PAIRS, OBJECTIVE, MONEY, FAME, BACKGROUNDS, type Key } from './data';
import { ask, lvl, say, sectionStrength, end, addFame, logistic, type Run } from './state';

export function objectiveScore(s: Run, id: string) {
  const m = MISSIONS[id]!;
  let score = 0;
  for (const [k, w] of Object.entries(m.obj)) score += w! * lvl(s, k as Key);
  score += OBJECTIVE.sectionWeight * sectionStrength(s) + OBJECTIVE.rankWeight * s.rank;
  score += (BACKGROUNDS[s.background]!.missionBonus || {})[id] || 0;
  return score;
}
/** The objective's expected margin: what the posting screen's "what it will need" is drawn from. */
export const fitOf = (s: Run, id: string) => objectiveScore(s, id) - MISSIONS[id]!.diff;
/** The chance the real objective is met, if the posting ended now. */
export const objectiveChance = (s: Run, id: string) => logistic(fitOf(s, id) * OBJECTIVE.slope);

export function chooseMission(s: Run, ch: number) {
  const ids = MISSION_PAIRS[ch]!;
  const f = s.force.mission;
  const pick = f || ask(s, { q: 'posting', ch, ids: [ids[0], ids[1]], options: ['A', 'B'] });
  const id = pick === 'A' ? ids[0] : ids[1];
  s.chosen[ch] = id;
  say(s, `chapter ${ch}: posted to ${id}`);
  return id;
}

export function resolveMission(s: Run, id: string) {
  const m = MISSIONS[id]!, r = s.rng.mission;
  s.stats.missions++;
  const p = logistic((objectiveScore(s, id) - m.diff) * OBJECTIVE.slope);
  if (r.chance(p)) {
    s.stats.missionsWon++;
    addFame(s, m.fame * FAME.missionWin);
    s.favour.patron += 1.5;
    if (m.patron === 'corbulo') s.favour.corbulo += 1.5;
    if (!s.contacts.includes(m.contact)) s.contacts.push(m.contact);
    s.money += m.money + MONEY.patronGift * s.fameTier;
    if (r.chance(m.wall ? 0.3 : 0.15)) s.decorations++;
    say(s, `${id}: the real objective met (p ${p.toFixed(2)})`);
  } else {
    addFame(s, FAME.missionLose);
    s.favour.patron = Math.max(0, s.favour.patron - 1);
    s.money += Math.round(m.money * 0.3);
    say(s, `${id}: failed (p ${p.toFixed(2)})`);
    if (m.intrigue) {
      const pd = Math.max(0, m.intrigue - 0.03 * s.favour.patron - 0.03 * lvl(s, 'presence'));
      if (r.chance(pd)) end(s, 'disgraced', `${id}: on the wrong side when it fell`);
    }
  }
}
