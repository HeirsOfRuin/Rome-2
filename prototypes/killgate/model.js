// Kill-gate model: one legionary's career, AD 42-69, as numbers. No UI, no prose.
// Deterministic: named RNG streams per run, no Math.random, no Date.
// Every style, skill and language is read through lvl(), so an ablation can switch one
// off (opts.off) and the inert check can prove the model reads it. opts.force overrides a
// policy's choice (cover, extras, mission, cand) for the choice ablations.

import { makeRng, hashString } from './rng.js';
import {
  STYLES, SKILLS, LANGS, CAP, FIT, FIGHT, DOWN, ENEMY, FAME_WIN, FAME, SECTION, RANKS, PROMOTION,
  MONEY, HOUSEHOLD, TRAIN, ENVY, BACKGROUNDS, SEGMENTS, MISSIONS, MISSION_PAIRS, OBJECTIVE,
  TIMELINE, DEEDS, DEED, CORBULO_FALL, FINALE, GRADE, KINDS, RUMOURS, TURNS,
} from './data.js';
import { POLICIES } from './policies.js';

const STREAMS = ['fight', 'section', 'career', 'mission', 'finale', 'money', 'home'];
const TEMPERS = [
  { press: 0.55, guard: 0.25, feint: 0.20 }, // aggressive
  { press: 0.25, guard: 0.55, feint: 0.20 }, // steady
  { press: 0.30, guard: 0.30, feint: 0.40 }, // cunning
];
const BEATS = { guard: 'press', press: 'feint', feint: 'guard' }; // key beats value

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const logistic = (x) => 1 / (1 + Math.exp(-x));
const kindOf = (k) => (STYLES.includes(k) ? 'style' : SKILLS.includes(k) ? 'skill' : 'lang');

// ---- state ----------------------------------------------------------------

export function newGame(seed, opts = {}) {
  const background = opts.background || 'farmer';
  const policy = opts.policy || 'generalist';
  const B = BACKGROUNDS[background];
  const lv = Object.fromEntries([...STYLES, ...SKILLS, ...LANGS].map((k) => [k, 0]));
  Object.assign(lv, B.start);
  const rng = {};
  for (const l of STREAMS) rng[l] = makeRng(hashString(`${seed}|${l}`));
  return {
    seed, background, policy, focus: opts.focus || 'drill',
    cand: opts.cand || POLICIES[policy].candidate,
    off: opts.off || [], force: opts.force || {},
    lv, year: 42, ch: 0, lang: 'germanic', abroad: false, ala: false,
    rank: 0, rankSince: 42, fame: 0, fameTier: 1,
    favour: { patron: B.favour || 0, corbulo: 0 }, money: 0, contacts: [], decorations: 0,
    lasting: 0, outNow: false, fights: 0, chosen: {},
    lads: Array.from({ length: SECTION.size }, (_, i) => ({ alive: true, skill: SECTION.startSkill, bond: SECTION.startBond, written: i < SECTION.written })),
    household: null, equestrian: null,
    ending: null, endYear: null,
    finale: { cand: null, impact: 0, won: false, changed: false, part: false, switched: false },
    stats: {
      fought: Object.fromEntries(KINDS.map((k) => [k, 0])), won: Object.fromEntries(KINDS.map((k) => [k, 0])),
      downs: 0, covers: 0, coveredBack: 0, turned: 0, trainedFought: 0, trainedWon: 0, ignored: 0, matesLost: 0, missions: 0, missionsWon: 0, deeds: 0, extras: 0,
      tierYear: [42, null, null, null, null], centurionYear: null, householdLost: false,
    },
    log: [], rng,
  };
}

const P = (s) => POLICIES[s.policy];
const off = (s, k) => s.off.includes(k);
export const lvl = (s, k) => (off(s, k) ? 0 : s.lv[k]);
const say = (s, msg) => s.log.push(`${s.year} | ${msg}`);
const alive = (s) => s.lads.filter((l) => l.alive);
export const writtenAlive = (s) => s.lads.filter((l) => l.alive && l.written).length;
export const veterans = (s) => s.lads.filter((l) => l.alive && l.skill >= SECTION.veteranSkill).length;
const bondFactor = (l) => 0.5 + 0.25 * Math.min(l.bond, 2);
const sectionStrength = (s) => alive(s).reduce((a, l) => a + l.skill * bondFactor(l), 0) / SECTION.size;
const age = (s) => s.year - 25;

function end(s, kind, why) {
  if (s.ending) return;
  s.ending = kind; s.endYear = s.year;
  say(s, `ENDING ${kind}: ${why}`);
}

function addFame(s, n) {
  s.fame = Math.max(0, s.fame + n);
  if (s.year < 68) s.fame = Math.min(s.fame, FAME.capBefore68);
  let t = 1;
  for (let i = 1; i < FAME.tiers.length; i++) if (s.fame >= FAME.tiers[i]) t = i + 1;
  for (let i = s.fameTier; i < t; i++) if (s.stats.tierYear[i] === null) s.stats.tierYear[i] = s.year;
  s.fameTier = t;
}

function grow(s, k, n) {
  const fast = BACKGROUNDS[s.background].fast.includes(k) ? TRAIN.bgMult : 1;
  s.lv[k] = Math.min(CAP[kindOf(k)], s.lv[k] + n * fast);
}

// ---- the fight (SPEC section 7) ------------------------------------------

const usable = (s, st) => st !== 'horse' || s.ala;

export function power(s, st, kind) {
  const l = lvl(s, st), eff = l <= FIGHT.depthFrom ? l : FIGHT.depthFrom + (l - FIGHT.depthFrom) * FIGHT.depthRate;
  let p = (1 + eff) * FIT[kind][st];
  p -= FIGHT.lastingPower * s.lasting + FIGHT.agePower * Math.max(0, age(s) - 35);
  if (kind === 'line') p += FIGHT.lineSupport * sectionStrength(s);
  return p;
}

function bestStyle(s, kind) {
  let best = 'drill', bp = -Infinity;
  for (const st of STYLES) if (usable(s, st)) { const p = power(s, st, kind); if (p > bp) { bp = p; best = st; } }
  return best;
}

function moves(s, st) {
  const l = Math.floor(lvl(s, st));
  return { list: l >= 2 ? ['press', 'guard', 'feint'] : ['press', 'guard'], special: l >= 4 };
}

function readChance(s, st, kind) {
  const exp = Math.min(5, s.fights / FIGHT.expPerFights);
  let p = FIGHT.readBase + FIGHT.readPerExp * exp + (Math.floor(lvl(s, st)) >= 3 ? FIGHT.readStyle3 : 0);
  if (kind === 'skirmish') p += FIGHT.readFieldcraft * lvl(s, 'fieldcraft');
  p += FIGHT.readBreadth * STYLES.filter((o) => o !== st && lvl(s, o) >= 2).length;
  return Math.min(FIGHT.readCap, p);
}

const rpsOf = (a, b) => (a === b ? 0 : BEATS[a] === b ? 1 : BEATS[b] === a ? -1 : 0);
const counter = (em, list) => { const c = Object.keys(BEATS).find((k) => BEATS[k] === em); return list.includes(c) ? c : 'guard'; };

function enemy(s, danger, r, pw) {
  const burden = off(s, 'fameBurden') ? 1 : 1 + s.fame / ENEMY.fameBurden;
  const e = (ENEMY.base + ENEMY.perYear * (s.year - 43)) * danger * burden + r.float(-ENEMY.spread, ENEMY.spread);
  return e + ENEMY.match * Math.max(0, pw - e);
}

// The style he turns to when the fight changes kind: the best he knows at breadthLevel, or
// the one he started in (a man with one style fights the new fight in it).
function turnStyle(s, st, kind) {
  let best = st, bp = power(s, st, kind);
  for (const o of STYLES) if (usable(s, o) && lvl(s, o) >= ENEMY.breadthLevel) { const p = power(s, o, kind); if (p > bp) { bp = p; best = o; } }
  return best;
}

export function fight(s, kind, danger) {
  const r = s.rng.fight;
  let st = P(s).style(s, kind, bestStyle(s, kind));
  if (!usable(s, st)) st = bestStyle(s, kind);
  let k = kind;
  let pw = power(s, st, k);
  let E = enemy(s, danger, r, pw);
  let mv = moves(s, st);
  const temper = r.pick(TEMPERS);
  let read = readChance(s, st, k);
  const N = 3 + r.int(3);
  const turnAt = !off(s, 'turns') && r.chance(ENEMY.turn) ? 1 + r.int(N - 1) : -1;
  const lads = alive(s);
  const mateAt = (kind === 'line' || kind === 'close') && lads.length && r.chance(FIGHT.mateDanger) ? r.int(N) : -1;
  const endurance = BACKGROUNDS[s.background].endurance || 0;
  let blood = FIGHT.blood + (endurance && r.chance(endurance) ? 1 : 0), breath = FIGHT.breath, footing = 0, usedSpecial = false;
  let result = null;
  s.fights++; s.stats.fought[kind]++;
  const trained = FIT[kind][st] === 1 && lvl(s, st) >= 3;
  if (trained) s.stats.trainedFought++;

  for (let i = 0; i < N && !result; i++) {
    if (i === turnAt) {
      k = TURNS[kind];
      st = turnStyle(s, st, k);
      pw = power(s, st, k); mv = moves(s, st); read = readChance(s, st, k);
      s.stats.turned++;
    }
    if (i === mateAt) {
      const mate = lads[s.rng.section.int(lads.length)];
      const f = s.force.cover;
      const cover = !off(s, 'cover') && (f === 'always' ? true : f === 'never' ? false : P(s).cover(s, mate, kind));
      if (cover) {
        s.stats.covers++;
        if (r.chance(FIGHT.coverHit)) blood -= k === 'close' ? 2 : 1;
        footing -= FIGHT.coverFooting;
        mate.bond = Math.min(SECTION.bondMax, mate.bond + SECTION.bondCover); addFame(s, FAME.cover);
        if (r.chance(0.06)) { s.decorations++; say(s, 'the civic crown: he saved a citizen'); }
        if (blood <= 0) { result = 'down'; break; }
      } else {
        s.stats.ignored++;
        mate.bond += SECTION.bondIgnored;
        const pd = FIGHT.mateDeath * danger * (1 - FIGHT.mateMedicine * lvl(s, 'medicine'));
        const sr = s.rng.section;
        if (sr.chance(pd)) { mate.alive = false; s.stats.matesLost++; say(s, `a mate killed beside him (${kind}), uncovered`); }
        else if (sr.chance(FIGHT.mateWound)) mate.skill = Math.max(0, mate.skill - 0.3);
      }
    }
    const em = r.weighted(Object.entries(temper).map(([m, weight]) => ({ m, weight }))).m;
    let m, bonus = 0;
    const isRead = r.chance(read);
    if (isRead) m = counter(em, mv.list);
    else if (mv.special && !usedSpecial && breath >= 2) { m = 'special'; usedSpecial = true; bonus = FIGHT.special; }
    else m = breath <= 1 ? 'guard' : r.pick(mv.list);
    const rps = m === 'special' ? Math.max(0, rpsOf('press', em)) : rpsOf(m, em);
    const mine = (pw - (breath <= 0 ? FIGHT.breathPenalty : 0)) * (1 + r.float(-FIGHT.noise, FIGHT.noise));
    const theirs = E * (1 + r.float(-FIGHT.noise, FIGHT.noise));
    const edge = mine - theirs + rps * FIGHT.rps + bonus;
    if (edge > 0) footing += edge > FIGHT.bigEdge ? 2 : 1;
    else {
      footing -= 1;
      const owed = (k === 'line' || k === 'close') && !off(s, 'cover')
        ? Math.min(FIGHT.coveredBackCap, FIGHT.coveredBack * alive(s).filter((l) => l.bond >= FIGHT.coveredBackBond).length) : 0;
      if (owed && s.rng.section.chance(owed)) s.stats.coveredBack++;
      else blood -= edge < -FIGHT.bigEdge ? 2 : 1;
    }
    breath = Math.min(FIGHT.breath, breath + ({ press: -1, feint: -0.5, guard: 0.5, special: -1.5 })[m]);
    if (footing >= FIGHT.footingToWin) result = 'decisive';
    else if (blood <= 0) result = 'down';
  }
  if (!result) result = footing > 0 ? 'won' : 'lost';

  grow(s, st, TRAIN.fightXp + (result === 'won' || result === 'decisive' ? TRAIN.winXp : 0));
  if (kind === 'skirmish') grow(s, 'fieldcraft', TRAIN.fieldcraftSkirmish);
  if (result === 'won' || result === 'decisive') {
    s.stats.won[kind]++;
    if (trained) s.stats.trainedWon++;
    addFame(s, FAME_WIN[kind] * (result === 'decisive' ? FAME.decisive : 1));
    if (kind === 'single' && result === 'decisive' && r.chance(0.25)) { s.decorations++; say(s, 'decorated for a single combat'); }
  }
  if (result === 'down') down(s, kind, danger);
  return result;
}

function down(s, kind, danger) {
  const r = s.rng.fight;
  s.stats.downs++;
  const rescuers = alive(s).filter((l) => l.bond >= DOWN.rescueBond).length;
  const rescue = off(s, 'rescue') ? 0 : Math.min(DOWN.rescueCap, DOWN.rescuePerLad * rescuers);
  if (r.chance(DOWN.death[kind] * danger * (1 - rescue))) return end(s, 'killed', `down in a ${kind} fight, ${rescuers} lads near enough to drag him out`);
  if (r.chance(DOWN.lasting)) { s.lasting++; say(s, `a lasting wound (${s.lasting})`); }
  if (s.lasting >= DOWN.lastingMax || r.chance(DOWN.crippling)) return end(s, 'broken', 'discharged unfit');
  s.outNow = true;
}

// ---- missions (SPEC section 4) -----------------------------------------------

export function objectiveScore(s, id) {
  const m = MISSIONS[id];
  let score = 0;
  for (const [k, w] of Object.entries(m.obj)) score += w * lvl(s, k);
  score += OBJECTIVE.sectionWeight * sectionStrength(s) + OBJECTIVE.rankWeight * s.rank;
  score += (BACKGROUNDS[s.background].missionBonus || {})[id] || 0;
  return score;
}
const fit = (s) => (id) => objectiveScore(s, id) - MISSIONS[id].diff;

function chooseMission(s, ch) {
  const ids = MISSION_PAIRS[ch];
  const f = s.force.mission;
  const id = f === 'A' ? ids[0] : f === 'B' ? ids[1] : P(s).mission(s, ids, fit(s));
  s.chosen[ch] = id;
  say(s, `chapter ${ch}: posted to ${id}`);
  return id;
}

function resolveMission(s, id) {
  const m = MISSIONS[id], r = s.rng.mission;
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

// ---- seasons -----------------------------------------------------------------

function ladsSeason(s, danger) {
  const r = s.rng.section;
  for (const l of s.lads) {
    if (!l.alive) continue;
    if (r.chance(SECTION.attrition * danger * (1 - SECTION.attritionCommand * lvl(s, 'command')))) {
      l.alive = false; s.stats.matesLost++; say(s, 'a mate lost on campaign');
      continue;
    }
    l.skill = Math.min(SECTION.skillCap, l.skill + SECTION.skillPerSeason);
    l.bond = Math.min(SECTION.bondMax, l.bond + SECTION.bondPerSeason);
  }
}

function weightedKind(r, kinds) {
  return r.weighted(Object.entries(kinds).map(([k, weight]) => ({ k, weight }))).k;
}

function campaign(s, t) {
  let seg, danger, missionId = null, last = false;
  if (t.mission) {
    if (t.mission === 1) { chooseMission(s, t.ch); if (t.ch === 2) s.favour.patron += 1; } // the patron asked for them
    missionId = s.chosen[t.ch];
    seg = MISSIONS[missionId];
    last = t.mission === (t.ch === 5 ? 3 : 2);
    s.abroad = true;
    if (seg.ala) s.ala = true;
  } else {
    seg = SEGMENTS[t.seg];
    s.abroad = false;
  }
  danger = seg.danger;
  s.lang = seg.lang;
  s.outNow = false;
  const r = s.rng.fight;

  if (t.deed) {
    const k = DEEDS[t.deed];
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
    for (const [k, w] of Object.entries(RUMOURS.obj)) score += w * lvl(s, k);
    if (s.rng.mission.chance(logistic((score - RUMOURS.diff) * RUMOURS.slope))) {
      warned = true; addFame(s, RUMOURS.fame); s.favour.patron += RUMOURS.favour;
      say(s, 'heard the rumours in the Britons\' own words, and in time');
    }
  }
  if (t.revolt && s.household && s.household.alive && !off(s, 'household')) {
    const go = P(s).goToFamily;
    let lost = HOUSEHOLD.revoltLost;
    if (go) { const res = fight(s, 'close', 1.4); lost = res === 'down' || res === 'lost' ? HOUSEHOLD.revoltLost : HOUSEHOLD.revoltGoLost; }
    if (warned) lost *= RUMOURS.warned;
    if (!s.ending && s.rng.home.chance(lost)) { s.household.alive = false; s.stats.householdLost = true; say(s, 'his household lost at Camulodunum'); }
  }

  let n = Math.floor(seg.fights) + (r.chance(seg.fights % 1) ? 1 : 0);
  if (r.chance(0.3 + 0.1 * s.fameTier)) {
    const f = s.force.extras;
    if (f === 'always' || (f !== 'never' && P(s).extras(s))) { n++; s.stats.extras++; }
  }
  for (let i = 0; i < n && !s.ending && !s.outNow; i++) fight(s, weightedKind(r, seg.kinds), danger);

  if (t.battle && !s.ending && !s.outNow) {
    const res = fight(s, 'line', 1.5);
    if (res !== 'down') { addFame(s, 4); fieldPromotion(s); }
  }
  if (s.ending) return;
  if (missionId && last) resolveMission(s, missionId);
  if (s.ending) return;
  if (seg.plunder) s.money += Math.round(s.rng.money.int(MONEY.plunder) * danger);
  if (s.lang && s.lv[s.lang] < CAP.lang) grow(s, s.lang, TRAIN.languagePassive);
  if (s.rank >= 2) grow(s, 'command', TRAIN.commandPerSeason);
  ladsSeason(s, danger);
}

// ---- winter ------------------------------------------------------------------

function meets(s, need) {
  if (!need) return false;
  if (need.all && !need.all.every(([k, v]) => lvl(s, k) >= v)) return false;
  if (need.anyOf && !need.anyOf.some(([k, v]) => lvl(s, k) >= v)) return false;
  if (need.fame && s.fame < need.fame && !(need.orFavour && s.favour.patron >= need.orFavour)) return false;
  if (need.favour && s.favour.patron < need.favour) return false;
  if (need.years && s.year - s.rankSince < need.years) return false;
  return true;
}

function promote(s, why) {
  s.rank++; s.rankSince = s.year;
  if (s.rank === 4 && s.stats.centurionYear === null) s.stats.centurionYear = s.year;
  if (s.rank === 5 && !s.equestrian) s.equestrian = 'rank';
  say(s, `promoted ${RANKS[s.rank]} (${why})`);
}

function fieldPromotion(s) {
  const need = PROMOTION.needs[s.rank + 1];
  if (meets(s, need) && s.rng.career.chance(PROMOTION.fieldAfterBattle)) promote(s, 'in the field');
}

function trainOne(s) {
  for (const [k, cap] of P(s).train(s)) {
    if (k === 'horse' && !s.ala) continue;
    if (s.lv[k] < cap) { grow(s, k, TRAIN.perAction); return k; }
  }
  return null;
}

function winter(s) {
  const pol = P(s), r = s.rng.career;
  s.money += MONEY.savedPerYear[s.rank];
  if (s.lv.drill < TRAIN.legionDrillTo) grow(s, 'drill', TRAIN.legionDrill); // the legion drills every man

  // the household
  if (!off(s, 'household')) {
    if (!s.household && pol.household !== null && s.year >= pol.household) { s.household = { alive: true, children: 0 }; say(s, 'takes a woman (unofficial; soldiers cannot marry)'); }
    const h = s.household;
    if (h && h.alive) {
      if (h.children < HOUSEHOLD.maxChildren && s.rng.home.chance(HOUSEHOLD.childPerYear)) h.children++;
      s.money -= MONEY.upkeep + MONEY.perChild * h.children;
      if (s.money < 0) { s.money = 0; if (s.rng.home.chance(HOUSEHOLD.lostIfBroke)) { h.alive = false; s.stats.householdLost = true; say(s, 'his household gone: no money'); } }
      if (h.alive && s.abroad && s.rng.home.chance(HOUSEHOLD.lostAbroad)) { h.alive = false; s.stats.householdLost = true; say(s, 'his household gone while he was abroad'); }
    }
  }

  // winter actions
  const actions = s.rank >= 1 ? TRAIN.actionsImmunis : TRAIN.actions;
  let traded = false;
  for (let a = 0; a < actions; a++) {
    const weak = s.lads.filter((l) => l.alive && l.written && l.bond < 2);
    if (pol.tend && a === 0 && weak.length) { weak[0].bond = Math.min(SECTION.bondMax, weak[0].bond + SECTION.bondTend); continue; }
    if (pol.langFirst && s.lang && s.lv[s.lang] < 2) { grow(s, s.lang, TRAIN.languageLocal); continue; }
    if (pol.trade && !traded && !off(s, 'trade') && s.money >= MONEY.trade.min && lvl(s, 'letters') >= 1) {
      traded = true;
      const stake = Math.min(MONEY.trade.maxStake, s.money * MONEY.trade.share);
      const ret = s.rng.money.normal(MONEY.trade.mean + MONEY.trade.perContact * s.contacts.length, MONEY.trade.sd);
      s.money = Math.round(s.money + stake * ret);
      continue;
    }
    if ((pol.court || (pol.trade && s.money >= MONEY.courtWhenRich)) && s.money >= MONEY.courtCost * (1 + s.rank) && s.favour.patron < 6) { s.money -= MONEY.courtCost * (1 + s.rank); s.favour.patron += 1; continue; }
    trainOne(s);
  }

  // promotion
  const next = s.rank + 1, need = PROMOTION.needs[next];
  if (meets(s, need)) {
    let p = need.chance ?? (PROMOTION.base + PROMOTION.perCommand * lvl(s, 'command') + PROMOTION.perFavour * s.favour.patron);
    if (pol.bribe && s.money >= PROMOTION.bribeCost * next) { s.money -= PROMOTION.bribeCost * next; p += PROMOTION.bribe; }
    if (r.chance(p)) promote(s, 'winter');
  }

  // envy: fame draws jealous officers
  if (!off(s, 'envy') && s.fameTier >= ENVY.fromTier && r.chance(ENVY.perTier * s.fameTier)) {
    s.favour.patron = Math.max(0, s.favour.patron - 1);
    if (s.favour.patron < 1 && r.chance(Math.max(0, ENVY.disgrace * (1 - ENVY.presence * lvl(s, 'presence'))))) return end(s, 'disgraced', 'a jealous officer broke him');
  }

  // buying into the equestrian order
  if (pol.buyIn && !s.equestrian && s.money >= MONEY.census && s.favour.patron >= MONEY.buyInFavour) {
    s.equestrian = 'wealth';
    for (const l of s.lads) l.bond -= 1;
    say(s, 'bought into the equestrian order; the lads see a man leaving them');
  }

  // replacements: green men in dead men's places
  for (const l of s.lads) if (!l.alive) Object.assign(l, { alive: true, skill: 0, bond: 0, written: false });
}

// ---- chapter 7 (SPEC section 11) -----------------------------------------------

export function impactOf(s, cand) {
  const I = FINALE.impact;
  let v = s.fame / I.famePer + I.veteran * veterans(s) + I.rank * s.rank
    + I.contact * FINALE.contacts[cand].filter((c) => s.contacts.includes(c)).length
    + I.presence * lvl(s, 'presence') + I.command * lvl(s, 'command');
  if (cand === 'patron') v += I.patronFavour * s.favour.patron;
  return v;
}

function finale(s) {
  const r = s.rng.finale;
  let cand = s.force.cand || s.cand;
  const need = (c) => (c === 'vespasian' ? FINALE.threshold.vespasianPart : FINALE.threshold[c]);
  s.finale.cand = cand;
  if (cand !== 'vespasian' && P(s).switch(s, impactOf(s, cand) + FINALE.impact.keyFight * 0.5, need(cand))) {
    s.finale.switched = true;
    say(s, `turns from ${cand} to Vespasian while there is time`);
    cand = 'vespasian';
    if (r.chance(FINALE.switchRisk)) return end(s, 'disgraced', 'a turncoat, and seen to be one');
  }
  const [kind, danger] = FINALE.keyFight[cand];
  const res = fight(s, kind, danger);
  if (s.ending) return;
  let impact = impactOf(s, cand) + (res === 'won' || res === 'decisive' ? FINALE.impact.keyFight : 0);
  if (s.finale.switched) impact += FINALE.switchImpact;
  s.finale.impact = impact;
  s.finale.final = cand;
  if (cand === 'vespasian') {
    s.finale.won = true;
    s.finale.part = r.chance(logistic((impact - FINALE.threshold.vespasianPart) * FINALE.slope));
    say(s, `Vespasian takes Rome${s.finale.part ? ', and he was there at the deciding moment' : ''} (impact ${impact.toFixed(1)})`);
    return;
  }
  const won = r.chance(logistic((impact - FINALE.threshold[cand]) * FINALE.slope));
  s.finale.won = won; s.finale.changed = won; s.finale.part = won;
  if (won) { say(s, `HISTORY CHANGED: ${cand} holds the throne (impact ${impact.toFixed(1)})`); return; }
  say(s, `${cand} falls (impact ${impact.toFixed(1)})`);
  const shield = 1 - FINALE.contactShield * s.contacts.length;
  if (r.chance(Math.max(0, FINALE.loserDeath[cand] * shield))) return end(s, 'killed', `killed on ${cand}'s losing side`);
  if (r.chance(Math.max(0, FINALE.loserDisgrace[cand] * shield))) return end(s, 'disgraced', `ruined with ${cand}`);
}

// ---- the run -------------------------------------------------------------------

export function play(seed, opts = {}) {
  const s = newGame(seed, opts);
  for (const t of TIMELINE) {
    s.year = t.y; s.ch = t.ch;
    if (t.seg || t.mission) campaign(s, t);
    if (s.ending) break;
    if (t.corbuloFalls && s.favour.corbulo >= CORBULO_FALL.favourFrom) {
      const p = CORBULO_FALL.risk - (s.favour.patron >= 4 ? CORBULO_FALL.patronShield : 0) - CORBULO_FALL.presence * lvl(s, 'presence');
      if (s.rng.career.chance(Math.max(0, p))) { end(s, 'disgraced', "Corbulo's man, when Nero struck at Corbulo"); break; }
    }
    if (t.finale) { finale(s); break; }
    winter(s);
    if (s.ending) break;
  }
  if (!s.ending) end(s, 'alive', 'the end of 69');
  return s;
}

// ---- the grade (SPEC section 11) -----------------------------------------------------

export function grade(s) {
  const G = GRADE;
  let g = 0;
  if (s.ending === 'alive') g += G.alive;
  if (s.finale.won) g += s.finale.changed ? G.throneChanged : G.throneWon;
  if (s.finale.part) g += G.partPlayed;
  g += G.rank * s.rank;
  g += Math.min(G.decorationsCap, G.decoration * s.decorations);
  g += G.writtenLad * writtenAlive(s) + G.otherVeteran * s.lads.filter((l) => l.alive && !l.written && l.skill >= SECTION.veteranSkill).length;
  if (s.household && s.household.alive) g += G.household + G.child * s.household.children;
  g += Math.min(G.wealthCap, s.money / G.wealthPer);
  if (s.equestrian) g += G.equestrian;
  g += Math.min(G.contactsCap, G.contact * s.contacts.length);
  g += G.fameTier * (s.fameTier - 1);
  return g * G.ending[s.ending];
}
