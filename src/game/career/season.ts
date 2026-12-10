// A campaign season (SPEC section 5): the fights, the deeds, the rumours of 60, the household in
// the revolt, the posting's objective, plunder, and the lads. A port of the kill-gate model's
// campaign() and ladsSeason().

import {
  SEGMENTS, MISSIONS, DEEDS, DEED, RUMOURS, HOUSEHOLD, MONEY, CAP, TRAIN, SECTION, FAME, PROMOTION,
  WAY, EXTRAS, LADS,
  type Kind, type Key, type Segment, type Step, type Way,
} from './data';
import { ask, lvl, off, say, purse, tell, logistic, addFame, grow, patronFavour, warm, thread, type Run } from './state';
import { fight, down } from './fight';
import { chooseMission, chooseWay, resolveMission } from './postings';

/** The men's own threads (FRAME 2): a want opens at bond LADS.wantFrom; a grudge below
 *  LADS.grudgeBelow, gone again when he is trusted. */
export function ladThreads(s: Run) {
  for (const l of s.lads) {
    if (!l.alive) continue;
    if (l.want === null && l.bond >= LADS.wantFrom) { l.want = 'open'; thread(s, 'lad:want'); }
    if (!l.grudge && l.bond < LADS.grudgeBelow) { l.grudge = true; thread(s, 'lad:grudge'); }
    else if (l.grudge && l.bond >= 1) l.grudge = false;
  }
}
import { meets, promote } from './growth';

function ladsSeason(s: Run, danger: number) {
  const r = s.rng.section;
  for (const l of s.lads) {
    if (!l.alive) continue;
    if (r.chance(SECTION.attrition * danger * (1 - SECTION.attritionCommand * lvl(s, 'command')))) {
      l.alive = false; s.stats.matesLost++; say(s, 'a mate lost on campaign');
      tell(s, { e: 'fallen', name: l.name, named: l.named !== null, how: 'campaign', place: s.where.mission ?? s.where.seg, year: s.year });
      continue;
    }
    l.skill = Math.min(SECTION.skillCap, l.skill + SECTION.skillPerSeason);
    l.bond = Math.min(SECTION.bondMax, l.bond + SECTION.bondPerSeason);
  }
  ladThreads(s);
}

function weightedKind(r: Run['rng']['fight'], kinds: Segment['kinds']): Kind {
  return r.weighted(Object.entries(kinds).map(([k, weight]) => ({ k: k as Kind, weight: weight! }))).k;
}

function fieldPromotion(s: Run) {
  const need = PROMOTION.needs[s.rank + 1];
  if (meets(s, need) && s.rng.career.chance(PROMOTION.fieldAfterBattle)) promote(s, 'in the field');
}

export function campaign(s: Run, t: Step) {
  let seg: Segment, missionId: string | null = null, last = false;
  if (t.mission) {
    if (t.mission === 1) { chooseMission(s, t.ch); if (t.ch === 2) s.favour.patron += 1; } // the patron asked for them
    missionId = s.chosen[t.ch]!;
    seg = MISSIONS[missionId]!;
    last = t.mission === (t.ch === 5 ? 3 : 2);
    s.abroad = true;
    if (MISSIONS[missionId]!.ala) s.ala = true;
    s.where = { seg: null, mission: missionId };
  } else {
    seg = SEGMENTS[t.seg!]!;
    s.abroad = false;
    s.where = { seg: t.seg!, mission: null };
  }
  const danger = seg.danger;
  s.lang = seg.lang;
  s.outNow = false; s.hurt = 0; // a new season: last season's wounds have closed
  const r = s.rng.fight;

  if (t.deed) {
    const k = DEEDS[t.deed]!;
    if (lvl(s, k) >= 1) {
      if (r.chance(DEED.risk)) down(s, 'skirmish', danger);
      else if (r.chance(DEED.chanceAt1 + DEED.perLevel * (lvl(s, k) - 1))) {
        s.stats.deeds++; addFame(s, FAME.deed); if (r.chance(0.3)) s.decorations++;
        say(s, `the ${t.deed}: across the water first`);
      }
    }
  }

  let warned = false;
  if (t.revolt) {
    let score = 0;
    for (const [k, w] of Object.entries(RUMOURS.obj)) score += w! * lvl(s, k as Key);
    if (s.rng.mission.chance(logistic((score - RUMOURS.diff) * RUMOURS.slope))) {
      warned = true; addFame(s, RUMOURS.fame); s.favour.patron += RUMOURS.favour;
      say(s, 'heard the rumours in the Britons\' own words, and in time');
    }
  }
  if (t.revolt && s.household && s.household.alive && !off(s, 'household')) {
    const go = ask(s, { q: 'family', options: ['go', 'stay'] }) === 'go';
    let lost = HOUSEHOLD.revoltLost;
    if (go) { const res = fight(s, 'close', 1.4); lost = res === 'down' || res === 'lost' ? HOUSEHOLD.revoltLost : HOUSEHOLD.revoltGoLost; }
    if (warned) lost *= RUMOURS.warned;
    if (!s.ending && s.rng.home.chance(lost)) { s.household.alive = false; s.stats.householdLost = true; say(s, 'his household lost at Camulodunum'); }
  }

  let n = Math.floor(seg.fights) + (r.chance(seg.fights % 1) ? 1 : 0);
  let extraAt = -1;
  if (r.chance(0.3 + 0.1 * s.fameTier)) {
    const f = s.force.extras;
    if (f === 'always' || (f !== 'never' && ask(s, { q: 'extras', options: ['go', 'stay'] }) === 'go')) { extraAt = n; n++; s.stats.extras++; }
  }
  // the posting's last season: the real objective is known after its first fight; then the way
  let way: Way | null = null;
  const chooseNow = () => { if (missionId && last && !way && !s.ending) { way = chooseWay(s, t.ch, missionId); if (way === 'force') n += WAY.extraFight; } };
  for (let i = 0; i < n && !s.ending && !s.outNow; i++) {
    const res = fight(s, weightedKind(r, seg.kinds), danger);
    // an extra job done well pays in favour and a friend, not only in fame (FRAME 4)
    if (i === extraAt && (res === 'won' || res === 'decisive')) {
      patronFavour(s, EXTRAS.favour);
      if (missionId) { warm(s, MISSIONS[missionId]!.contact, EXTRAS.contact); thread(s, 'contact:extra'); }
    }
    if (i === 0) chooseNow();
  }
  chooseNow(); // he went down in the first fight: the section still chooses

  if (t.battle && !s.ending && !s.outNow) {
    const res = fight(s, 'line', 1.5);
    if (res !== 'down') { addFame(s, 4); fieldPromotion(s); }
  }
  if (s.ending) return;
  if (missionId && last) resolveMission(s, missionId, way!);
  if (s.ending) return;
  if (seg.plunder) purse(s, Math.round(s.rng.money.int(MONEY.plunder) * danger), 'plunder');
  if (s.lang && s.lv[s.lang as Key] < CAP.lang) grow(s, s.lang as Key, TRAIN.languagePassive);
  if (s.rank >= 2) grow(s, 'command', TRAIN.commandPerSeason);
  ladsSeason(s, danger);
}
