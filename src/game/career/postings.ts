// The postings of chapters 2-5 (SPEC section 4, DESIGN 6.4): the choice of posting, the way
// through it (FRAME-ways-and-threads 1), and its real objective. The kill gate had one score per
// posting; there are now three, one per way, each against the posting's difficulty.

import {
  MISSIONS, MISSION_PAIRS, OBJECTIVE, MONEY, FAME, BACKGROUNDS, STYLES, FIT, WAY, WAY_SHIFT, WAYS,
  type Key, type Kind, type Style, type Way,
} from './data';
import { ask, lvl, say, purse, sectionStrength, addFame, logistic, disgrace, patronFavour, warm, thread, type Run, type Lad } from './state';

const isStyle = (k: string): k is Style => (STYLES as string[]).includes(k);

/** The men of the section who could open a door where this posting's language is spoken. */
export const linkedLads = (s: Run, id: string): Lad[] =>
  s.lads.filter((l) => l.alive && l.link === MISSIONS[id]!.lang && l.bond >= WAY.people.needBond);

/** What the people way would lean on, strongest first: a contact, the patron, a man of the section. */
function peopleLevers(s: Run, id: string) {
  const m = MISSIONS[id]!, P = WAY.people;
  const lad = linkedLads(s, id).sort((a, b) => b.bond - a.bond)[0];
  return [
    { by: 'contact' as const, v: P.contact * (s.warmth[m.contact] ?? 0) },
    { by: 'patron' as const, v: s.favour.patron >= P.needFavour ? P.favour * (s.favour.patron - P.favourFrom) : 0 },
    { by: 'lad' as const, v: lad ? P.lad * lad.bond : 0, lad },
  ].sort((a, b) => b.v - a.v);
}

/** Can he take this way here, and if not, why (rule 6: every locked state says why). */
export function wayOpen(s: Run, id: string, way: Way): string | null {
  const m = MISSIONS[id]!;
  if (way === 'force') return null;
  if (way === 'craft') {
    const keys = Object.keys(m.obj).filter((k) => !isStyle(k)) as Key[];
    return keys.some((k) => lvl(s, k) >= 1) ? null : `craft needs one of ${keys.join(', ')} at 1 or more`;
  }
  return peopleLevers(s, id)[0]!.v > 0 ? null
    : `people needs a friend in ${m.contact}, a patron's favour of ${WAY.people.needFavour}, or a man of the section who speaks ${m.lang}, at bond ${WAY.people.needBond}`;
}

export function objectiveScore(s: Run, id: string, way: Way) {
  const m = MISSIONS[id]!;
  let score = OBJECTIVE.rankWeight * s.rank + ((BACKGROUNDS[s.background]!.missionBonus || {})[id] ?? 0);
  if (way === 'force') {
    // his best style for each kind of fight the posting brings, as the kill gate's fit reads it
    for (const [k, w] of Object.entries(m.kinds) as [Kind, number][]) {
      let best = 0;
      for (const st of STYLES) best = Math.max(best, lvl(s, st) * FIT[k][st]);
      score += WAY.force.kindWeight * w * best;
    }
    score += WAY.force.sectionWeight * sectionStrength(s);
  } else if (way === 'craft') {
    // the posting's own skills and languages, scaled up to the weight its styles had
    const all = Object.values(m.obj).reduce((a, b) => a + b!, 0);
    const own = Object.entries(m.obj).filter(([k]) => !isStyle(k));
    const scale = all / own.reduce((a, [, w]) => a + w!, 0);
    for (const [k, w] of own) score += scale * w! * lvl(s, k as Key);
    score += OBJECTIVE.sectionWeight * sectionStrength(s);
  } else {
    score += peopleLevers(s, id)[0]!.v + WAY.people.presence * lvl(s, 'presence');
    score += OBJECTIVE.sectionWeight * sectionStrength(s);
  }
  return score;
}
/** The objective's expected margin by a way: what the posting screen and the way question show. */
export const fitOf = (s: Run, id: string, way: Way = bestWay(s, id)) => objectiveScore(s, id, way) - MISSIONS[id]!.diff - WAY_SHIFT[id]![way];
/** The chance the real objective is met by a way, if the posting ended now. */
export const objectiveChance = (s: Run, id: string, way: Way = bestWay(s, id)) => logistic(fitOf(s, id, way) * OBJECTIVE.slope);
/** The open way with the best chance (the posting offer reads it before any way is chosen). */
export function bestWay(s: Run, id: string): Way {
  let best: Way = 'force', bp = -Infinity;
  for (const w of WAYS) if (!wayOpen(s, id, w)) { const p = objectiveScore(s, id, w) - WAY_SHIFT[id]![w]; if (p > bp) { bp = p; best = w; } }
  return best;
}

export function chooseMission(s: Run, ch: number) {
  const ids = MISSION_PAIRS[ch]!;
  const f = s.force.mission;
  const pick = f || ask(s, { q: 'posting', ch, ids: [ids[0], ids[1]], options: ['A', 'B'] });
  const id = pick === 'A' ? ids[0] : ids[1];
  s.chosen[ch] = id;
  say(s, `chapter ${ch}: posted to ${id}`);
  return id;
}

/** The way through the posting, once the real objective is known (after its first fight). */
export function chooseWay(s: Run, ch: number, id: string): Way {
  const options = WAYS.filter((w) => !wayOpen(s, id, w));
  const way = ask(s, { q: 'way', id, options }) as Way;
  s.ways[ch] = way;
  thread(s, `way:${way}`);
  say(s, `${id}: by ${way}`);
  return way;
}

export function resolveMission(s: Run, id: string, way: Way) {
  const m = MISSIONS[id]!, r = s.rng.mission;
  s.stats.missions++;
  const p = objectiveChance(s, id, way);
  if (way === 'people') spend(s, id);
  if (r.chance(p)) {
    s.stats.missionsWon++;
    addFame(s, m.fame * FAME.missionWin * WAY[way].fame);
    patronFavour(s, 1.5);
    if (m.patron === 'corbulo') s.favour.corbulo += 1.5;
    if ((s.warmth[m.contact] ?? 0) < 1) warm(s, m.contact, 1 - (s.warmth[m.contact] ?? 0));
    thread(s, `contact:${m.contact}`);
    purse(s, m.money + MONEY.patronGift * s.fameTier, 'mission');
    if (r.chance(m.wall ? 0.3 : 0.15)) s.decorations++;
    say(s, `${id}: the real objective met by ${way} (p ${p.toFixed(2)})`);
  } else {
    addFame(s, FAME.missionLose);
    s.favour.patron = Math.max(0, s.favour.patron - 1);
    purse(s, Math.round(m.money * 0.3), 'missionFailed');
    say(s, `${id}: failed by ${way} (p ${p.toFixed(2)})`);
    if (m.intrigue) {
      const pd = Math.max(0, m.intrigue - 0.03 * s.favour.patron - 0.03 * lvl(s, 'presence'));
      if (r.chance(pd)) disgrace(s, `${id}: on the wrong side when it fell`);
    }
  }
}

/** The people way spends what it leaned on: the contact back to nothing, the patron's favour,
 *  or the man's bond (FRAME question 3). */
function spend(s: Run, id: string) {
  const top = peopleLevers(s, id)[0]!;
  if (top.by === 'contact') { s.warmth[MISSIONS[id]!.contact] = 0; thread(s, 'contact:spent'); }
  else if (top.by === 'patron') s.favour.patron = Math.max(0, s.favour.patron - WAY.people.spendFavour);
  else if (top.lad) { top.lad.bond -= WAY.people.spendBond; top.lad.owed = false; thread(s, 'lad:link'); }
}
