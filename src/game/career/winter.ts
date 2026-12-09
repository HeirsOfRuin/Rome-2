// Winter quarters (SPEC section 5, DESIGN 6.5): pay, the legion's drill, the household, the
// winter actions, promotion, envy, buying in, and replacements. A port of the kill-gate model's
// winter(). Where the model's policy chose (the household, each action, a bribe, buying in), the
// player is asked; a bot answers as the policy did (policies.ts).

import { STYLES, SKILLS, LANGS, CAP, MONEY, HOUSEHOLD, TRAIN, SECTION, PROMOTION, ENVY, type Key } from './data';
import { ask, lvl, off, say, end, grow, kindOf, newMan, type Run } from './state';
import { NAMED_START, NAMED_DELAY } from './names';
import { meets, promote } from './growth';

/** Every winter action open now (DESIGN 6.5). `traded`: trade is once a winter. */
export function winterOptions(s: Run, traded: boolean): string[] {
  const o: string[] = [];
  s.lads.forEach((l, i) => { if (l.alive && l.bond < SECTION.bondMax) o.push(`tend:${i}`); });
  if (s.lang && s.lv[s.lang as Key] < CAP.lang) o.push('lang');
  if (!traded && !off(s, 'trade') && s.money >= MONEY.trade.min && lvl(s, 'letters') >= 1) o.push('trade');
  if (s.money >= MONEY.courtCost * (1 + s.rank) && s.favour.patron < 6) o.push('court');
  for (const k of [...STYLES, ...SKILLS, ...LANGS] as Key[]) {
    if (k === 'horse' && !s.ala) continue;
    if (s.lv[k] < CAP[kindOf(k)]) o.push(`train:${k}`);
  }
  o.push('rest');
  return o;
}

export function winter(s: Run) {
  const r = s.rng.career;
  s.money += MONEY.savedPerYear[s.rank]!;
  if (s.lv.drill < TRAIN.legionDrillTo) grow(s, 'drill', TRAIN.legionDrill); // the legion drills every man

  // the household
  if (!off(s, 'household')) {
    if (!s.household && ask(s, { q: 'household', options: ['take', 'not'] }) === 'take') { s.household = { alive: true, children: 0 }; say(s, 'takes a woman (unofficial; soldiers cannot marry)'); }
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
    const act = ask(s, { q: 'winter', a, of: actions, options: winterOptions(s, traded) });
    if (act.startsWith('tend:')) { const l = s.lads[Number(act.slice(5))]!; l.bond = Math.min(SECTION.bondMax, l.bond + SECTION.bondTend); continue; }
    if (act === 'lang') { grow(s, s.lang as Key, TRAIN.languageLocal); continue; }
    if (act === 'trade') {
      traded = true;
      const stake = Math.min(MONEY.trade.maxStake, s.money * MONEY.trade.share);
      const ret = s.rng.money.normal(MONEY.trade.mean + MONEY.trade.perContact * s.contacts.length, MONEY.trade.sd);
      s.money = Math.round(s.money + stake * ret);
      continue;
    }
    if (act === 'court') { s.money -= MONEY.courtCost * (1 + s.rank); s.favour.patron += 1; continue; }
    if (act.startsWith('train:')) grow(s, act.slice(6) as Key, TRAIN.perAction);
  }

  // promotion
  const next = s.rank + 1, need = PROMOTION.needs[next];
  if (meets(s, need)) {
    let p = need!.chance ?? (PROMOTION.base + PROMOTION.perCommand * lvl(s, 'command') + PROMOTION.perFavour * s.favour.patron);
    const cost = PROMOTION.bribeCost * next;
    if (s.money >= cost && ask(s, { q: 'bribe', cost, options: ['pay', 'not'] }) === 'pay') { s.money -= cost; p += PROMOTION.bribe; }
    if (r.chance(p)) promote(s, 'winter');
  }

  // envy: fame draws jealous officers
  if (!off(s, 'envy') && s.fameTier >= ENVY.fromTier && r.chance(ENVY.perTier * s.fameTier)) {
    s.favour.patron = Math.max(0, s.favour.patron - 1);
    if (s.favour.patron < 1 && r.chance(Math.max(0, ENVY.disgrace * (1 - ENVY.presence * lvl(s, 'presence'))))) return end(s, 'disgraced', 'a jealous officer broke him');
  }

  // buying into the equestrian order
  if (!s.equestrian && s.money >= MONEY.census && s.favour.patron >= MONEY.buyInFavour
    && ask(s, { q: 'buyin', options: ['buy', 'not'] }) === 'buy') {
    s.equestrian = 'wealth';
    for (const l of s.lads) l.bond -= 1;
    say(s, 'bought into the equestrian order; the lads see a man leaving them');
  }

  // replacements: green men in dead men's places
  // Story only (the rules never read who he is): each of the first named men to fall makes room
  // for one of the three later named men, who joins at a replacement at least NAMED_DELAY years
  // after that death, one a winter (the author, 2026-12-09).
  for (const l of s.lads) if (!l.alive) {
    s.fallen.push({ name: l.name, named: l.named, year: s.year });
    if (l.named !== null && l.named < NAMED_START) s.namedDue.push(s.year);
  }
  let newcomer = false;
  for (const l of s.lads) if (!l.alive) {
    const due = !newcomer && s.namedJoined < s.namedDue.length && s.year >= s.namedDue[s.namedJoined]! + NAMED_DELAY;
    if (due) newcomer = true;
    Object.assign(l, { alive: true, skill: 0, bond: 0, written: false });
    Object.assign(l, newMan(s, due ? NAMED_START + s.namedJoined++ : null));
  }
}
