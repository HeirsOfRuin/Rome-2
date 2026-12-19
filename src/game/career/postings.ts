// The postings of chapters 2-5 (SPEC section 4, DESIGN 6.4): the choice of posting, the way
// through it (FRAME-ways-and-threads 1), and its real objective. The kill gate had one score per
// posting; there are now three, one per way, each against the posting's difficulty.

import {
  MISSIONS, MISSION_PAIRS, OBJECTIVE, MONEY, FAME, BACKGROUNDS, STYLES, FIT, WAY, WAY_SHIFT, WAYS,
  PLAN, BRIEF, INTO, STEPS, EDGE, CLIMAX, AFTER, SECTION, RESULT, MASTER_RISK,
  type Key, type Kind, type Style, type Way, type Approach, type FightFx,
} from './data';
import { ask, lvl, off, say, purse, tell, sectionStrength, addFame, logistic, disgrace, patronFavour, warm, thread, alive, runFx, type Run, type Lad, type Query } from './state';
import { fight, openOf, gradeOf, beatChance, bestStyle } from './fight';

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

// ---- the plan (FRAME-decisions-and-prose 4, rules 6) -----------------------------------------

/** The kind of fight the posting brings most: what a beat reading his style reads. */
export const postingKind = (id: string) => (Object.entries(MISSIONS[id]!.kinds) as [Kind, number][]).sort((a, b) => b[1] - a[1])[0]![0];
/** The plan's standing, and how far it is ahead of what its beats would give on average (none:
 *  as it would be without the plan). */
const standingOf = (s: Run) => (s.plan && !off(s, 'plan') ? s.plan.standing : 0);
const aheadOf = (s: Run) => (s.plan && !off(s, 'plan') ? s.plan.standing - (PLAN.perBeat[s.ch] ?? PLAN.perBeat[5]!) * s.plan.beats : 0);
/** The chance the real objective is met: the way's margin, the plan's standing, the climax's. */
export function planChance(s: Run, id: string, way: Way, climax = 0) {
  return logistic((fitOf(s, id, way) + PLAN.weight * aheadOf(s) + climax) * OBJECTIVE.slope);
}

/** A beat gone wrong brings a complication, by the way the plan has taken: by force one more
 *  fight; by craft suspicion (standing down again); through people money; before a way, a man hurt. */
function complicate(s: Run, id: string, way: Way | null): string {
  s.stats.complications++;
  const m = MISSIONS[id]!;
  if (way === 'force') { fight(s, postingKind(id), m.danger, -1); return 'fight'; }
  if (way === 'craft') { s.plan!.standing += PLAN.complication.suspicion; return 'suspicion'; }
  if (way === 'people') {
    if (s.money >= PLAN.complication.money) { purse(s, -PLAN.complication.money, 'plan'); return 'money'; }
    s.plan!.standing += PLAN.complication.suspicion; return 'suspicion';
  }
  const l = alive(s);
  if (l.length) { const man = l[s.rng.plan.int(l.length)]!; man.skill = Math.max(0, man.skill - PLAN.complication.hurt); }
  return 'hurt';
}

/** One beat of the plan: the approaches open to him, asked, graded, applied. Returns the outcome. */
function planBeat(s: Run, q: 'brief' | 'into' | 'step', id: string, list: Approach[], way: Way | null = null, n = 0): FightFx {
  const { options, shut } = openOf(s, list);
  const standing = s.plan!.standing;
  const a = q === 'brief' ? ask(s, { q, id, options, shut })
    : q === 'into' ? ask(s, { q, id, standing, options, shut })
    : ask(s, { q, id, way: way!, n, standing, options, shut });
  const ap = list.find((x) => x.id === a)!;
  if (ap.cost) purse(s, -ap.cost, 'plan');
  const kind = postingKind(id);
  const g = gradeOf(s, beatChance(s, ap, kind, bestStyle(s, kind), MISSIONS[id]!.danger), 'plan');
  const fx = ap[g];
  s.plan!.standing += fx.standing ?? 0;
  s.plan!.beats++;
  if (q === 'brief' && g === 'clean' && EDGE[a]) s.plan!.edge = a; // a clean briefing opens its edge
  if (q === 'step' && s.plan!.edge && EDGE[s.plan!.edge]!.id === a) s.plan!.edge = null; // used once
  runFx(s, fx, 'plan', undefined, 'plan');
  const comp = fx.complication ? complicate(s, id, way) : undefined;
  s.stats.planBeats++;
  tell(s, { e: 'plan', q, id, a, grade: g, way: way ?? undefined, n, standing: s.plan!.standing, comp });
  return fx;
}
/** Beat 1, before the first season: returns the footing the first fight starts at. */
export function brief(s: Run, id: string): number {
  s.plan = { id, standing: 0, beats: 0, climax: null, edge: null };
  if (off(s, 'plan')) return 0;
  return planBeat(s, 'brief', id, BRIEF).next ?? 0;
}
/** Beat 2, in each season before the last. */
export function into(s: Run, id: string) { if (!off(s, 'plan')) planBeat(s, 'into', id, INTO); }
/** Beats 4 and 5, inside the way. */
export function step(s: Run, id: string, way: Way, n: 1 | 2) {
  if (off(s, 'plan')) return;
  planBeat(s, 'step', id, stepList(s, way, n), way, n);
}
/** A step's approaches: the way's, and the briefing's edge while it is unused. */
export const stepList = (s: Run, way: Way, n: number) =>
  (s.plan?.edge && !off(s, 'plan') ? [...STEPS[way][n - 1]!, EDGE[s.plan.edge]!] : STEPS[way][n - 1]!);
/** Beat 6: how to finish it. */
export function climax(s: Run, id: string, way: Way) {
  if (off(s, 'plan')) return;
  const options = Object.keys(CLIMAX);
  const chances = Object.fromEntries(options.map((c) => [c, planChance(s, id, way, CLIMAX[c]!.margin)]));
  const a = ask(s, { q: 'climax', id, way, standing: s.plan!.standing, chances, options });
  s.plan!.climax = a;
  s.stats.planBeats++;
  tell(s, { e: 'plan', q: 'climax', id, a, way, standing: s.plan!.standing });
}
/** Beat 7, after a met objective: who gets the credit. */
function after(s: Run, id: string) {
  if (off(s, 'plan')) return;
  const a = ask(s, { q: 'after', id, options: Object.keys(AFTER) });
  const fx = AFTER[a]!;
  if (fx.favour) patronFavour(s, fx.favour);
  if (fx.warmth) { warm(s, MISSIONS[id]!.contact, fx.warmth); thread(s, 'contact:credit'); }
  if (fx.bond) for (const l of alive(s)) l.bond = Math.min(SECTION.bondMax, l.bond + fx.bond);
  s.stats.planBeats++;
  tell(s, { e: 'plan', q: 'after', id, a, standing: s.plan?.standing ?? 0 });
}

export function resolveMission(s: Run, id: string, way: Way) {
  const m = MISSIONS[id]!, r = s.rng.mission;
  s.stats.missions++;
  const cl = s.plan?.climax && !off(s, 'plan') ? CLIMAX[s.plan.climax]! : { margin: 0, fame: 1, favour: 0 };
  s.stats.standingSum += standingOf(s);
  const p = planChance(s, id, way, cl.margin);
  if (way === 'people') spend(s, id);
  // which master (rules 16): kept out of it, the objective is met at most in part, and nothing
  // can be laid at his door; a failure with Narcissus or Geta can (data.ts MASTER_RISK)
  const master = m.intrigue && !off(s, 'chapter2') ? s.said.master : undefined;
  const met = r.chance(p);
  if (met && master === 'out') {
    s.stats.missionsPart++;
    addFame(s, m.fame * FAME.missionWin * WAY[way].fame * cl.fame * RESULT.part.fame);
    patronFavour(s, RESULT.part.favour);
    purse(s, Math.round(m.money * RESULT.part.money), 'missionPart');
    tell(s, { e: 'mission', id, result: 'part', year: s.year });
    say(s, `${id}: met in part, kept out of it, by ${way} (p ${p.toFixed(2)})`);
  } else if (met) {
    s.stats.missionsWon++;
    addFame(s, m.fame * FAME.missionWin * WAY[way].fame * cl.fame);
    patronFavour(s, RESULT.met.favour + cl.favour);
    if (m.patron === 'corbulo') s.favour.corbulo += RESULT.met.favour;
    tell(s, { e: 'mission', id, result: 'met', year: s.year });
    if ((s.warmth[m.contact] ?? 0) < 1) warm(s, m.contact, 1 - (s.warmth[m.contact] ?? 0));
    thread(s, `contact:${m.contact}`);
    purse(s, m.money + MONEY.patronGift * s.fameTier, 'mission');
    if (r.chance(m.wall ? 0.3 : 0.15)) s.decorations++;
    say(s, `${id}: the real objective met by ${way} (p ${p.toFixed(2)})`);
    after(s, id);
  } else if (r.chance(RESULT.partOfMisses)) {
    // met in part (rules 8): a little of the name and the pay, a little of the patron's favour
    s.stats.missionsPart++;
    addFame(s, m.fame * FAME.missionWin * WAY[way].fame * cl.fame * RESULT.part.fame);
    patronFavour(s, RESULT.part.favour);
    if (m.patron === 'corbulo') s.favour.corbulo += RESULT.part.favour;
    purse(s, Math.round(m.money * RESULT.part.money), 'missionPart');
    tell(s, { e: 'mission', id, result: 'part', year: s.year });
    say(s, `${id}: met in part by ${way} (p ${p.toFixed(2)})`);
  } else {
    addFame(s, FAME.missionLose);
    s.favour.patron = Math.max(0, s.favour.patron + RESULT.failed.favour);
    if (m.patron === 'corbulo') s.favour.corbulo = Math.max(0, s.favour.corbulo + RESULT.failed.favour);
    tell(s, { e: 'mission', id, result: 'failed', year: s.year });
    purse(s, Math.round(m.money * 0.3), 'missionFailed');
    say(s, `${id}: failed by ${way} (p ${p.toFixed(2)})`);
    if (m.intrigue && (master !== undefined || off(s, 'chapter2'))) {
      const pd = Math.max(0, m.intrigue - 0.03 * s.favour.patron - 0.03 * lvl(s, 'presence')) * (master ? MASTER_RISK[master] ?? 1 : 1);
      if (r.chance(pd)) disgrace(s, `${id}: on the wrong side when it fell`);
    }
  }
  s.plan = null;
}

/** The people way spends what it leaned on: the contact back to nothing, the patron's favour,
 *  or the man's bond (FRAME question 3). */
function spend(s: Run, id: string) {
  const top = peopleLevers(s, id)[0]!;
  if (top.by === 'contact') { s.warmth[MISSIONS[id]!.contact] = 0; thread(s, 'contact:spent'); }
  else if (top.by === 'patron') s.favour.patron = Math.max(0, s.favour.patron - WAY.people.spendFavour);
  else if (top.lad) { top.lad.bond -= WAY.people.spendBond; top.lad.owed = false; thread(s, 'lad:link'); }
}
