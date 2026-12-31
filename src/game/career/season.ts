// A campaign season (SPEC section 5): the fights, the deeds, the rumours of 60, the household in
// the revolt, the posting's objective, plunder, and the lads. A port of the kill-gate model's
// campaign() and ladsSeason().

import {
  SEGMENTS, MISSIONS, DEEDS, DEED, RUMOURS, HOUSEHOLD, MONEY, CAP, TRAIN, SECTION, FAME, PROMOTION,
  WAY, EXTRAS, LADS, DUTIES, DUTY, NIGHTS, NIGHT, LOSS, WOMAN, CROSSING, RIVER, SECTION_MOMENTS, BRITAIN_MOMENTS, CHAPTER2, CHAPTER3, CHAPTER4, GARRISON, GARRISON_FARM, CHAPTER5, CHAPTER6, CHAPTER7, QUIET, CORBULO_FALL, BATTLE, KEYFIGHTS, type Moment,
  type Kind, type Key, type Segment, type Step, type Way, type FightFx,
} from './data';
import { type Lad, ask, lvl, off, say, purse, tell, logistic, addFame, grow, patronFavour, warm, thread, alive, runFx, postOf, regionOf, householdEnds, disgrace, type Run } from './state';
import { fight, down, openOf, gradeOf, beatChance, bestStyle } from './fight';
import { chooseMission, chooseWay, resolveMission, brief, into, step, climax } from './postings';
import { threadBeat } from './threads';
import { spring69, wentHome } from './sixtynine';

/** A change of posting (the author, 2026-12-10): she follows him, to the new posting's safe city
 *  (data.ts SAFE_CITY), never apart from him but dearer kept, or makes her home where she is. Asked
 *  when he leaves the posting where she is, or goes on from one to another while she follows. */
function moved(s: Run) {
  const to = postOf(s), from = s.post;
  s.post = to;
  const h = s.household;
  if (from === null || from === to || !h || !h.alive || off(s, 'household') || h.post === to) {
    if (h && h.alive && h.post === to) h.follows = false; // back where her home is
    return;
  }
  const a = ask(s, { q: 'follow', from: h.post, to, options: ['follow', 'home'] }) as 'follow' | 'home';
  if (a === 'follow') {
    purse(s, -Math.min(WOMAN.follow.move, s.money), 'move');
    h.post = to; h.where = regionOf(to); h.follows = true;
  } else h.follows = false;
  thread(s, `household:${a}`);
  tell(s, { e: 'woman', stage: a, post: a === 'follow' ? to : h.post, n: 0, year: s.year });
}

/** The men's own threads (FRAME 2): a want opens at bond LADS.wantFrom; a grudge below
 *  LADS.grudgeBelow, gone again when he is trusted. */
/** Another job, and a mark that it was asked (fights.ts takes its words in turn). */
const askJob = (s: Run) => { const a = ask(s, { q: 'extras', options: ['go', 'stay'] }); tell(s, { e: 'job' }); return a; };

export function ladThreads(s: Run) {
  for (const l of s.lads) {
    if (!l.alive) continue;
    if (l.want === null && l.bond >= LADS.wantFrom) { l.want = 'open'; thread(s, 'lad:want'); }
    if (!l.grudge && l.bond < LADS.grudgeBelow) { l.grudge = true; thread(s, 'lad:grudge'); }
    else if (l.grudge && l.bond >= 1) l.grudge = false;
  }
}
import { meets, promote } from './growth';

/** A year told, not played (rules 24, FRAME-quiet R1): no duty and no fight, but the season's own rules in
 *  bulk (DESIGN 4: a skip never changes the odds): the lads grow, and one may be lost. 65 ends with
 *  the patron's letter. */
export function toldYear(s: Run, seg: string) {
  s.where = { seg, mission: null };
  s.outNow = false; s.hurt = s.hurtOver; s.hurtOver = 0;
  s.lang = SEGMENTS[seg]!.lang;
  if (s.lang && s.lv[s.lang as Key] < CAP.lang) grow(s, s.lang as Key, TRAIN.languagePassive);
  if (s.rank >= 2) grow(s, 'command', TRAIN.commandPerSeason);
  ladsSeason(s, SEGMENTS[seg]!.danger);
  if (s.year === 65 && alive(s).length) moment(s, QUIET.letter!);
}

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

/** A duty of the season at `place` (data.ts DUTIES): drawn from the place's deck, none again
 *  until the deck is spent; answered, graded and applied. Returns what it does to the fights. */
function duty(s: Run, place: string, danger: number, n: number): FightFx {
  const deck = DUTIES.filter((d) => d.places.includes(place));
  let done = s.dutiesDone[place] ?? [];
  let left = deck.filter((d) => !done.includes(d.id));
  if (!left.length) { done = []; left = deck; }
  const d = left[s.rng.season.int(left.length)]!;
  s.dutiesDone[place] = [...done, d.id];
  const { options, shut } = openOf(s, d.answers);
  const a = ask(s, { q: 'duty', id: d.id, place, n, danger, options, shut });
  const ap = d.answers.find((x) => x.id === a)!;
  const g = gradeOf(s, beatChance(s, ap, 'line', bestStyle(s, 'line'), danger), 'season');
  s.stats.duties++;
  tell(s, { e: 'duty', q: 'duty', id: d.id, a, grade: g, place, year: s.year });
  runFx(s, ap[g], 'duty');
  return ap[g];
}

/** A night in camp (data.ts NIGHTS), about one man of the section. */
function night(s: Run) {
  const live = alive(s);
  if (!live.length) return;
  const man = live[s.rng.season.int(live.length)]!;
  const nt = NIGHTS[s.rng.season.int(NIGHTS.length)]!;
  const { options, shut } = openOf(s, nt.answers);
  const a = ask(s, { q: 'camp', id: nt.id, lad: s.lads.indexOf(man), options, shut });
  const ap = nt.answers.find((x) => x.id === a)!;
  if (ap.cost) purse(s, -ap.cost, 'camp');
  const g = gradeOf(s, beatChance(s, ap, 'line', bestStyle(s, 'line'), 1), 'season');
  s.stats.nights++;
  // where the night fell, for its words (the posting under way, if any); no rule reads it
  tell(s, { e: 'duty', q: 'camp', id: nt.id, a, grade: g, man: man.name, year: s.year, place: s.where.mission });
  runFx(s, ap[g], 'camp', man);
}

/** A moment of the story (data.ts MOMENTS): asked once, graded and applied as a duty is. `n` its
 *  place in the crossing (1-4), or 0. Returns what it did; an ambush is fought then and there. */
export function moment(s: Run, m: Moment, n = 0, who?: Lad): FightFx {
  const live = alive(s);
  const rival = s.lads[SECTION.rival], friend = s.lads[0], vet = s.lads[SECTION.startVeterans[0]!];
  const man = who ? who : m.man === 'rival' ? (rival?.alive ? rival : m.orAny && live.length ? live[s.rng.season.int(live.length)] : undefined)
    : m.man === 'friend' ? (friend?.alive ? friend : undefined)
    : m.man === 'vet' ? (vet?.alive ? vet : undefined)
    : m.man === 'any' && live.length ? live[s.rng.season.int(live.length)] : undefined;
  const { options, shut } = openOf(s, m.answers);
  for (const x of m.answers) if (x.needsMan && !man && options.includes(x.id)) { options.splice(options.indexOf(x.id), 1); shut[x.id] = `${friend?.name ?? 'he'} is dead`; }
  for (const x of m.answers) if (x.needsContact && !s.contacts.includes(x.needsContact)) { const i = options.indexOf(x.id); if (i >= 0) { options.splice(i, 1); shut[x.id] = 'you have no friend left among them'; } }
  const danger = m.danger + (m.after && s.said[m.after.id] === m.after.a ? m.after.danger : 0);
  if (m.favourFrom !== undefined) s.said[`${m.id}:known`] = s.favour.patron >= m.favourFrom ? 'yes' : 'no'; // whose errand it is, for the words
  const a = ask(s, { q: 'moment', id: m.id, n, lad: man ? s.lads.indexOf(man) : -1, danger, options, shut });
  s.said[m.id] = a;
  const ap = m.answers.find((x) => x.id === a)!;
  if (ap.cost) purse(s, -ap.cost, 'duty');
  const g = gradeOf(s, beatChance(s, ap, 'line', bestStyle(s, 'line'), danger), 'season');
  s.stats.moments++;
  const known = m.favourFrom === undefined || s.favour.patron >= m.favourFrom;
  tell(s, { e: 'duty', q: 'moment', id: m.id, a, grade: g, man: man?.name, year: s.year, ...(known ? {} : { nofavour: true }) });
  const fx = ap[g];
  runFx(s, known ? fx : { ...fx, favour: undefined }, 'duty', man);
  if (m.contact && fx.warmth) { const had = s.contacts.includes(m.contact); warm(s, m.contact, fx.warmth); thread(s, had ? 'contact:moment' : `contact:${m.contact}`); }
  if (fx.standing && s.plan && !off(s, 'plan')) s.plan.standing += fx.standing; // a posting's moment moves its plan (rules 16)
  if (fx.levies) s.levies += fx.levies; // the levies' footing in the posting's line fights (rules 17)
  if (fx.rival) s.favour.rival += fx.rival; // rules 24
  if (m === QUIET.letter) s.favour.patron = Math.max(0, s.favour.patron);
  if (fx.disgrace && s.rng.season.chance(Math.max(0, fx.disgrace - (m.shielded && s.favour.patron >= 4 ? CORBULO_FALL.patronShield : 0)))) disgrace(s, `${m.id}: seen doing it`);
  if (fx.gone && s.woman) { s.woman = null; s.nextWoman = s.year + WOMAN.gap; thread(s, 'woman:gone'); }
  if (fx.hurt && s.phase === 'autumn') s.hurtOver = Math.min(LOSS.woundMax, s.hurtOver + fx.hurt);
  if (fx.ambush && !s.ending) { s.stats.ambushes++; fight(s, 'skirmish', danger, DUTY.ambushFooting); }
  // the moment's man leaves the section (rules 20): put to death, or gone over the snow
  if (fx.manGone && man?.alive) {
    man.alive = false; s.stats.matesLost++; say(s, `${m.id}: a mate ${fx.manGone}`);
    tell(s, { e: 'fallen', name: man.name, named: man.named !== null, how: fx.manGone, place: s.where.mission ?? s.where.seg, year: s.year });
  }
  return fx;
}

/** The section's moments of a year (data.ts SECTION_MOMENTS, rules 13): at the season's end, each
 *  only while its man lives. */
function sectionMoments(s: Run) {
  for (const m of SECTION_MOMENTS[s.year] ?? []) {
    if (s.ending) return;
    if (off(s, 'section')) break;
    const idx = m.man === 'rival' ? SECTION.rival : m.man === 'vet' ? SECTION.startVeterans[0]! : 0;
    if (m.alone && !s.lads[idx]?.alive) continue;
    s.phase = 'autumn'; moment(s, m);
  }
  // the slice's last threads (rules 14): the tribune's errand, Camulorix, Velvinna's want
  for (const m of BRITAIN_MOMENTS[s.year] ?? []) {
    if (s.ending || off(s, 'threads1')) return;
    if (m.woman && !(s.woman && s.woman.post === m.woman && (!s.household || !s.household.alive))) continue;
    s.phase = 'autumn'; moment(s, m);
  }
}

/** The crossing, spring 43 (data.ts CROSSING, FRAME-prologue P3-P6): from the Rhine to the beach,
 *  four moments in order. Returns the footing the season's first fight starts at. */
function crossing(s: Run): number {
  let next = 0;
  CROSSING.forEach((c, i) => {
    if (s.ending || s.outNow) return;
    next += moment(s, c, i + 1).next ?? 0;
  });
  return next;
}

/** The river, 43 (data.ts RIVER, FRAME-chapter1 C2-C4): the night before, the river itself (the
 *  first key fight, begun a step up if the section was made ready), and the marsh after the Thames. */
function river(s: Run, start: number) {
  const night = moment(s, RIVER.night);
  if (s.ending || s.outNow) return;
  const k = KEYFIGHTS.river!;
  fight(s, k.kind, k.danger, start + (night.next ?? 0), 'river');
  if (s.ending || s.outNow) return;
  moment(s, RIVER.marsh);
}

/** A season's fight, by its kinds. A mounted fight is one he fights attached to a cavalry wing
 *  (SPEC section 6); a man not yet attached meets the riders on foot, as a skirmish (rules 9: a
 *  foot soldier in Britain in 43 fought "mounted" fights, with a horse he did not have). */
function weightedKind(s: Run, r: Run['rng']['fight'], kinds: Segment['kinds']): Kind {
  const k = r.weighted(Object.entries(kinds).map(([k, weight]) => ({ k: k as Kind, weight: weight! }))).k;
  return k === 'mounted' && !s.ala ? 'skirmish' : k;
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
    // 61, the reckoning (rules 22): the revolt's place, its own numbers
    const id = t.seg === 'transit' && off(s, 'quietyears') ? 'quiet' : t.seg!; // 67 (rules 24)
    seg = SEGMENTS[t.seg === 'revolt' && t.battle && !off(s, 'chapter6') ? 'reckoning' : id]!;
    s.abroad = false;
    // the last evening in Britain (rules 24, FRAME-quiet R4): before the legion, and the household, move
    if (id === 'transit' && alive(s).length) { s.phase = 'spring'; s.outNow = false; moment(s, QUIET.evening!); s.phase = 'campaign'; if (s.ending) return; }
    s.where = { seg: id, mission: null };
  }
  moved(s);
  const danger = seg.danger;
  s.lang = seg.lang;
  s.outNow = false; s.hurt = s.hurtOver; s.hurtOver = 0; // a new season: last season's wounds have closed, but for one taken at its end
  const r = s.rng.fight;
  // the posting's plan (FRAME-decisions-and-prose 4): the briefing before its first season
  let next = 0;
  if (missionId && t.mission === 1) next += brief(s, missionId);
  // the crossing (rules 11): the road to the sea, the refusal, the Ocean, the beach
  if (t.crossing && !off(s, 'crossing')) { s.phase = 'spring'; next += crossing(s); s.phase = 'campaign'; if (s.ending) return; }

  // chapter 6 (rules 22, FRAME-chapter6): 60 is the war, Mona to the battle, in the order Tacitus
  // tells it; 61 is the reckoning (the timeline's `battle` of 61 is fought only with it off)
  const ch6 = t.seg === 'revolt' && !off(s, 'chapter6');
  const war = ch6 && !!t.revolt;
  if (t.deed && !war) {
    const k = DEEDS[t.deed]!;
    if (lvl(s, k) >= 1) {
      if (r.chance(DEED.risk)) down(s, 'skirmish', danger);
      else if (r.chance(DEED.chanceAt1 + DEED.perLevel * (lvl(s, k) - 1))) {
        s.stats.deeds++; addFame(s, FAME.deed); if (r.chance(DEED.decoration)) s.decorations++;
        say(s, `the ${t.deed}: across the water first`);
      }
    }
  }

  let warned = false;
  if (t.revolt) {
    let score = 0;
    for (const [k, w] of Object.entries(RUMOURS.obj)) score += w! * lvl(s, k as Key);
    score += RUMOURS.contact * (s.warmth.britain ?? 0); // a Briton who trusts him tells him (rules 14)
    if (s.rng.mission.chance(logistic((score - RUMOURS.diff) * RUMOURS.slope))) {
      warned = true; addFame(s, RUMOURS.fame); s.favour.patron += RUMOURS.favour;
      say(s, 'heard the rumours in the Britons\' own words, and in time');
    }
  }
  if (war) {
    const home = !!s.household?.alive && s.household.post === 'britain' && !off(s, 'household');
    s.phase = 'spring';
    if (warned && home) warned = !!moment(s, CHAPTER6.warning).warned;
    if (s.ending) return;
    next += moment(s, CHAPTER6.strait).next ?? 0;
    if (s.ending) return;
    s.phase = 'campaign';
    fight(s, KEYFIGHTS.mona!.kind, KEYFIGHTS.mona!.danger, next, 'mona'); next = 0;
    if (s.ending) return;
    if (!s.outNow && alive(s).length) { moment(s, CHAPTER6.groves); if (s.ending) return; }
  }
  // the revolt reaches a household in the province: one that followed him there, or made its
  // home there (rules 8), not one he left in the East
  if (t.revolt && s.household && s.household.alive && s.household.post === 'britain' && !off(s, 'household')) {
    // a man carried off the shore of Mona rides nowhere (rules 22)
    const go = !s.outNow && ask(s, { q: 'family', options: ['go', 'stay'] }) === 'go';
    if (war) s.said.rode = go ? 'go' : 'stay'; // for the words of Londinium
    let lost = HOUSEHOLD.revoltLost;
    if (go) { const res = fight(s, 'close', 1.4); lost = res === 'down' || res === 'lost' ? HOUSEHOLD.revoltLost : HOUSEHOLD.revoltGoLost; }
    if (warned) lost *= RUMOURS.warned;
    // the farm (rules 19, FRAME-garrison G6): the family he stood in front of in 56 hides his
    // household, warned or not (a warning alone moved 60 by under two points: most are warned)
    if (s.said.farm === 'stop' && !off(s, 'garrison')) { lost *= GARRISON_FARM.hidden; say(s, 'his household hidden by the family at the farm'); }
    if (!s.ending && s.rng.home.chance(lost)) { s.household.alive = false; s.stats.householdLost = true; householdEnds(s); say(s, 'his household lost at Camulodunum'); }
    else if (war && !s.ending) say(s, 'his household got out of Camulodunum before the end'); // rules 22: told either way
  }

  // the Batavians leave (rules 26, FRAME-chapter7 S1): the spring of 68
  if (t.seg === 'civilwar' && !t.finale && !off(s, 'roads') && alive(s).length) { s.phase = 'spring'; next += moment(s, CHAPTER7.batavians!).next ?? 0; s.phase = 'campaign'; if (s.ending) return; }
  // 69 in its order (rules 25, FRAME-chapter7 5): January's choice, Bedriacum, Otho's fate and the
  // last oath, before the summer's fights. A man gone home to Britain is out of the rest of it
  const year69 = !!t.finale && !off(s, 'chapter7');
  if (year69) {
    spring69(s, next); next = 0;
    if (s.ending) return;
    s.phase = 'campaign';
    if (wentHome(s)) { ladsSeason(s, SEGMENTS.quiet!.danger); return; }
  }

  if (war && !s.ending && !s.outNow && alive(s).length) { next += moment(s, CHAPTER6.londinium).next ?? 0; }
  if (s.ending) return;

  // the garrison years (rules 19, FRAME-garrison G4): the oath on 1 January 55, the year's first beat
  const gar = t.seg === 'garrison' && !off(s, 'garrison');
  if (gar && t.y === 55 && !s.ending && alive(s).length) { s.phase = 'spring'; moment(s, GARRISON.oath); s.phase = 'campaign'; if (s.ending) return; }
  // chapter 5 (rules 20, FRAME-chapter5 A3): the deserter on the snow, before the fights of 58
  const ch5 = (missionId === 'felix' || missionId === 'artaxata') && !off(s, 'chapter5');
  if (ch5 && missionId === 'artaxata' && t.mission === 2 && !s.ending && alive(s).length) { s.phase = 'spring'; moment(s, CHAPTER5.deserter); s.phase = 'campaign'; if (s.ending) return; }

  let n = Math.floor(seg.fights) + (r.chance(seg.fights % 1) ? 1 : 0);
  if (war || year69) n--; // Mona, or Bedriacum, was one of the season's fights
  let extraAt = -1;
  if (r.chance(0.3 + 0.1 * s.fameTier)) {
    const f = s.force.extras;
    if (f === 'always' || (f !== 'never' && askJob(s) === 'go')) { extraAt = n; n++; s.stats.extras++; }
  }
  // the posting's last season: the real objective is known after its first fight; then the way
  let way: Way | null = null;
  const chooseNow = () => { if (missionId && last && !way && !s.ending) { way = chooseWay(s, t.ch, missionId); if (way === 'force') n += WAY.extraFight; } };
  // the season's duties (FRAME-decisions-and-prose 5): outside a posting, one before the fights
  // and one between them; done well, a fight spared or the next begun a step up; gone wrong, an ambush
  let dutiesLeft = t.seg && !off(s, 'duty') ? DUTY.perSeason : 0, fought = 0;
  const onDuty = () => {
    if (!dutiesLeft || s.ending || s.outNow) return;
    const fx = duty(s, s.where.seg!, danger, DUTY.perSeason - dutiesLeft + 1);
    dutiesLeft--;
    if (fx.next) next += fx.next;
    if (fx.avoid && n - (extraAt >= 0 ? 1 : 0) > fought) { n--; if (extraAt >= 0) extraAt--; s.stats.avoided++; }
    if (fx.ambush && !s.ending) { s.stats.ambushes++; fight(s, 'skirmish', danger, DUTY.ambushFooting); }
  };
  onDuty();
  const dutyAt = Math.ceil(n / 2);
  // into the place, in a posting's first season (only: a second footing in chapter 5's three
  // seasons put its standing 2.5 above the others, KILLGATE round 7); the way's two steps in the last
  let intoLeft = missionId && t.mission === 1 && !last ? 1 : 0, stepsDone = 0;
  const onInto = () => { if (intoLeft && !s.ending) { intoLeft--; into(s, missionId!); } };
  const onStep = () => { if (way && stepsDone < 2 && !s.ending) { stepsDone++; step(s, missionId!, way, stepsDone as 1 | 2); } };
  // the river (rules 12): the season's second fight, fixed, in place of one drawn; the first if
  // the season has one fight; after the fights if they ended before it (a fight spared by a duty)
  const riverOn = !!t.river && !off(s, 'river');
  let riverAt = riverOn ? Math.min(1, n - 1) : -1, riverDone = false;
  if (riverAt >= 0 && riverAt === extraAt) riverAt--; // the extra job is its own fight
  // the raiders at dawn (rules 16, FRAME-chapter2 G3): Lower Germany's first fight of 47, fixed,
  // in place of one drawn; it starts at the footing the briefing gave
  const raidersAt = missionId === 'gannascus' && t.mission === 1 && !off(s, 'chapter2') && extraAt !== 0 ? 0 : -1;
  // the Bosporus (rules 17, FRAME-chapter3 B2-B3): the levies before the first fight of 49, then
  // the ride with the Aorsi, fixed, in place of one drawn
  const ch3 = missionId === 'bosporus' && !off(s, 'chapter3');
  if (ch3 && t.mission === 1 && !s.ending && !s.outNow) { s.levies = 0; moment(s, CHAPTER3.levies); }
  const aorsiAt = ch3 && t.mission === 1 && extraAt !== 0 ? 0 : -1;
  // Gorneae and Judaea (rules 18, FRAME-chapter4 A3, J3): the wall and the cloisters, fixed, the
  // first fight of 51, in place of one drawn
  const ch4 = (missionId === 'gorneae' || missionId === 'cumanus') && !off(s, 'chapter4');
  const ch4At = ch4 && t.mission === 1 && extraAt !== 0 ? 0 : -1;
  // the queen's war (rules 19, FRAME-garrison G5): the first fight of 55, in place of one drawn
  const queenAt = gar && t.y === 55 && extraAt !== 0 ? 0 : -1;
  // the Mount of Olives and Volandum (rules 20, FRAME-chapter5 J3, A5): the first fight of 57 in
  // Judaea and of 58 in Armenia, in place of one drawn
  const ch5At = ch5 && t.mission === (missionId === 'felix' ? 1 : 2) && extraAt !== 0 ? 0 : -1;
  for (let i = 0; i < n && !s.ending && !s.outNow; i++) {
    if (i === dutyAt && i > 0) { onDuty(); if (s.ending || s.outNow || i >= n) break; }
    if (i === dutyAt && i > 0) onInto();
    if (i === n - 1 && i >= 2) onStep();
    if (i === riverAt) { riverDone = true; river(s, next); next = 0; fought++; continue; }
    const key = i === raidersAt ? 'raiders' : i === aorsiAt ? 'aorsi' : i === ch4At ? (missionId === 'gorneae' ? 'wall' : 'cloisters') : i === queenAt ? 'queen' : i === ch5At ? (missionId === 'felix' ? 'olives' : 'volandum') : null;
    const kf = key ? KEYFIGHTS[key]! : null;
    const kind = kf ? kf.kind : weightedKind(s, r, seg.kinds);
    // the levies stand in the line beside the section on the Bosporus (rules 17)
    const levies = ch3 && kind === 'line' ? s.levies : 0;
    const res = fight(s, kind, kf ? kf.danger : danger, next + levies, key);
    next = 0; fought++;
    // an extra job done well pays in favour and a friend, not only in fame (FRAME 4)
    if (i === extraAt && (res === 'won' || res === 'decisive')) {
      patronFavour(s, EXTRAS.favour);
      if (missionId) { warm(s, MISSIONS[missionId]!.contact, EXTRAS.contact); thread(s, 'contact:extra'); }
    }
    if (i === 0) { chooseNow(); onStep(); }
  }
  if (riverOn && !riverDone && !s.ending && !s.outNow) { riverDone = true; river(s, next); next = 0; }
  chooseNow(); // he went down in the first fight: the section still chooses
  onDuty(); // a season with one fight or none: the second duty after it
  onInto(); onStep(); onStep(); // the plan's beats the fights left no room for
  // the scroll (rules 18, FRAME-chapter4 J5): Judaea, after the fights of 51
  if (ch4 && missionId === 'cumanus' && t.mission === 1 && !s.ending && !s.outNow && alive(s).length) { s.phase = 'autumn'; moment(s, CHAPTER4.scroll); }
  // the farm at Camulodunum (rules 19, FRAME-garrison G6): after the fights of 56
  if (gar && t.y === 56 && !s.ending && !s.outNow && alive(s).length) { s.phase = 'autumn'; moment(s, GARRISON.farm); }
  // the escort to Caesarea (rules 20, FRAME-chapter5 J5): Judaea, after the fights of 58
  if (ch5 && missionId === 'felix' && t.mission === 2 && !s.ending && !s.outNow && alive(s).length) { s.phase = 'autumn'; moment(s, CHAPTER5.prisoner); }

  if (war && !s.ending) {
    // the battle (rules 22, R1-R2): the war's last fight, a key fight; then the wagons. Every man who
    // can stand is in the line: one put down earlier in the season fights it a wound worse (left
    // out of it, 310 of 666 careers missed the battle the career leads to)
    s.said.battle = s.outNow ? 'hurt' : 'whole';
    if (s.outNow) { s.outNow = false; s.hurt = Math.min(LOSS.woundMax, s.hurt + 1); }
    const res = fight(s, KEYFIGHTS.battle!.kind, KEYFIGHTS.battle!.danger, next, 'battle'); next = 0;
    if (res !== 'down') { addFame(s, BATTLE.fame); fieldPromotion(s); }
    if (BATTLE.warmth[res]) { const had = s.contacts.includes('paulinus'); warm(s, 'paulinus', BATTLE.warmth[res]!); thread(s, had ? 'contact:moment' : 'contact:paulinus'); }
    if (!s.ending && res !== 'down' && alive(s).length) moment(s, CHAPTER6.wagons);
  } else if (t.battle && !ch6 && !s.ending && !s.outNow) {
    const res = fight(s, 'line', 1.5);
    if (res !== 'down') { addFame(s, 4); fieldPromotion(s); }
  }
  // Camulorix (rules 22, R4): after the fights of 61. Handed over, he is nobody's friend any more
  if (ch6 && t.battle && !s.ending && !s.outNow && alive(s).length) {
    s.phase = 'autumn'; moment(s, CHAPTER6.hunted);
    if (s.said.hunted === 'hand') { s.contacts = s.contacts.filter((c) => c !== 'britain'); s.warmth.britain = 0; }
  }
  if (s.ending) return;
  // a night in camp, every second year (FRAME 5)
  // (dated the season's end, autumn, as every beat after it this season is: no rule reads the date)
  if (s.year % NIGHT.every === 0 && !s.outNow && !off(s, 'camp')) { s.phase = 'autumn'; night(s); }
  // a thread's beat in a garrison or quiet season (FRAME 7): one, if one is due
  if (!missionId && (t.seg === 'garrison' || t.seg === 'quiet' || t.seg === 'transit') && !s.outNow) threadBeat(s);
  // Corbulo (rules 24, FRAME-quiet R5): asked of the men who served him; told to every man in the winter
  if (t.corbuloFalls && !off(s, 'quietyears') && !s.ending && alive(s).length && (s.contacts.includes('corbulo') || s.favour.corbulo >= CORBULO_FALL.favourFrom)) { s.phase = 'autumn'; moment(s, QUIET.corbulo!); }
  if (missionId && last) {
    // which master (rules 16, FRAME-chapter2 R4): in Rome, before the climax
    if (missionId === 'messalina' && !off(s, 'chapter2')) { s.phase = 'autumn'; moment(s, CHAPTER2.master); }
    // Caesarea's market and the caves (rules 20, FRAME-chapter5 J7, A7): before the climax of 59
    if (ch5 && !s.ending && alive(s).length) { s.phase = 'autumn'; moment(s, missionId === 'felix' ? CHAPTER5.caesarea : CHAPTER5.caves); }
    if (!s.ending) climax(s, missionId, way!);
    if (!s.ending) resolveMission(s, missionId, way!);
    // the talks (rules 16, G5): in Lower Germany, what you tell the section, whatever the result
    if (missionId === 'gannascus' && !s.ending && !off(s, 'chapter2') && alive(s).length) { s.phase = 'autumn'; moment(s, CHAPTER2.talks); }
    // Uspe and the men of Varus (rules 17, FRAME-chapter3 B5, C5): whatever the result
    if (missionId === 'bosporus' && !s.ending && !off(s, 'chapter3') && alive(s).length) { s.phase = 'autumn'; moment(s, CHAPTER3.uspe); }
    if (missionId === 'chatti' && !s.ending && !off(s, 'chapter3')) { s.phase = 'autumn'; moment(s, CHAPTER3.varus); }
    // the prefect's silver (rules 18, FRAME-chapter4 A6): Gorneae, whatever the result
    if (missionId === 'gorneae' && !s.ending && !off(s, 'chapter4')) { s.phase = 'autumn'; moment(s, CHAPTER4.silver); }
  }
  if (s.ending) return;
  // Camulodunum (FRAME-chapter1 C5): the emperor's day, the season's last, in the autumn. A man who
  // went down in the summer is on his feet by then, and it is a parade, not a fight: he is asked
  // too (a fifth of careers go down at the river, and the refusal's favour would go unread for them)
  if (t.river && !off(s, 'river')) { s.phase = 'autumn'; moment(s, RIVER.emperor); if (s.ending) return; }
  sectionMoments(s); if (s.ending) return;
  if (seg.plunder) purse(s, Math.round(s.rng.money.int(MONEY.plunder) * danger), 'plunder');
  if (s.lang && s.lv[s.lang as Key] < CAP.lang) grow(s, s.lang as Key, TRAIN.languagePassive);
  if (s.rank >= 2) grow(s, 'command', TRAIN.commandPerSeason);
  ladsSeason(s, danger);
}
