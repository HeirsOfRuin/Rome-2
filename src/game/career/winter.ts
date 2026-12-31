// Winter quarters (SPEC section 5, DESIGN 6.5): pay, the legion's drill, the household, the
// winter actions, promotion, envy, buying in, and replacements. A port of the kill-gate model's
// winter(). Where the model's policy chose (the household, each action, a bribe, buying in), the
// player is asked; a bot answers as the policy did (policies.ts).

import { ARMOURER, KIT, pieceOf, STYLES, SKILLS, LANGS, CAP, MONEY, HOUSEHOLD, TRAIN, SECTION, SERVICE, QUIET, PROMOTION, ENVY, CONTACT, RIVAL, MISSIONS, WOMAN, SAFE_CITY, type Key } from './data';
import { served, termUp, type Lean, ask, lvl, off, say, purse, grow, kindOf, newMan, newLink, disgrace, patronFavour, warm, thread, tell, postOf, regionOf, householdEnds, type Lad, type Run } from './state';
import { ladThreads, moment } from './season';
import { threadBeat } from './threads';

/** Where he is this year, as the household reads it. */
export const region = (s: Run) => regionOf(postOf(s));
/** Every woman he has lived with, this one included. */
export const women = (s: Run) => s.pastHouseholds.length + (s.household ? 1 : 0);
import { NAMED_START, NAMED_DELAY } from './names';
import { meets, promote } from './growth';

/** Every winter action open now (DESIGN 6.5). `traded`: trade is once a winter. */
export function winterOptions(s: Run, traded: boolean): string[] {
  const o: string[] = [];
  s.lads.forEach((l, i) => { if (l.alive && (l.bond < SECTION.bondMax || l.want === 'open')) o.push(`tend:${i}`); });
  if (s.lang && s.lv[s.lang as Key] < CAP.lang) o.push('lang');
  if (!traded && !off(s, 'trade') && s.money >= MONEY.trade.min && lvl(s, 'letters') >= 1) o.push('trade');
  if (s.money >= MONEY.courtCost * (1 + s.rank) && s.favour.patron < 6) o.push('court');
  if (s.rivalActive && s.money >= MONEY.courtCost * (1 + s.rank) && s.favour.rival < 6) o.push('court:rival');
  for (const c of s.contacts) if ((s.warmth[c] ?? 0) < CONTACT.max) o.push(`write:${c}`);
  for (const k of [...STYLES, ...SKILLS, ...LANGS] as Key[]) {
    if (k === 'horse' && !s.ala) continue;
    if (s.lv[k] < CAP[kindOf(k)]) o.push(`train:${k}`);
  }
  o.push('rest');
  return o;
}

export function winter(s: Run) {
  const r = s.rng.career;
  purse(s, MONEY.savedPerYear[s.rank]!, 'pay');
  if (s.lv.drill < TRAIN.legionDrillTo) grow(s, 'drill', TRAIN.legionDrill); // the legion drills every man

  // the household
  if (!off(s, 'household')) {
    // one woman at a time, up to three over the career (FRAME question 4). Each is met first, and
    // can be tied to him in the two winters after, when he is where she is; then she is gone
    // (the author, 2026-12-10). None before the winter of 45.
    const free = !s.household || !s.household.alive, here = postOf(s);
    if (free && !s.woman && s.womenMet < HOUSEHOLD.women && s.year >= s.nextWoman) {
      s.womenMet++;
      thread(s, 'woman:met');
      if (ask(s, { q: 'woman', post: here, options: ['speak', 'pass'] }) === 'speak') {
        s.woman = { met: s.year, where: region(s), post: here };
        thread(s, 'woman:spoke');
        tell(s, { e: 'woman', stage: 'met', post: here, n: women(s) + 1, year: s.year });
        say(s, `meets a woman at ${here}`);
      } else { s.nextWoman = s.year + WOMAN.gap; thread(s, 'woman:passed'); }
    } else if (free && s.woman && s.year > s.woman.met) {
      const w = s.woman, last = s.year >= w.met + WOMAN.offers;
      if (here === w.post && ask(s, { q: 'household', post: w.post, last, options: ['take', 'not'] }) === 'take') {
        if (s.household) s.pastHouseholds.push(s.household);
        s.household = { alive: true, children: 0, where: w.where, post: w.post, follows: false, born: [], estranged: false, slights: 0, since: s.year };
        s.woman = null;
        thread(s, `household:${women(s)}`);
        say(s, `takes a woman in ${SAFE_CITY[w.post] ?? 'the town'} (unofficial; soldiers cannot marry)`);
      } else if (last) {
        s.woman = null; s.nextWoman = s.year + WOMAN.gap;
        thread(s, 'woman:gone');
        tell(s, { e: 'woman', stage: 'gone', post: w.post, n: women(s) + 1, year: s.year });
      }
    }
    const h = s.household;
    if (h && h.alive) {
      // apart: she made her home where he is not. No child is born while he is away.
      const apart = h.post !== here;
      if (!apart && h.children < HOUSEHOLD.maxChildren && s.rng.home.chance(HOUSEHOLD.childPerYear)) { h.born.push(s.year); h.children++; thread(s, 'household:child'); }
      const owed = Math.round((MONEY.upkeep + MONEY.perChild * h.children) * (h.follows ? WOMAN.follow.upkeep : 1)), short = s.money < owed;
      purse(s, -Math.min(owed, s.money), 'upkeep');
      if (short) { if (s.rng.home.chance(HOUSEHOLD.lostIfBroke)) { h.alive = false; s.stats.householdLost = true; householdEnds(s); say(s, 'his household gone: no money'); } }
      // left behind by a posting, she may give him up (estranged; the children are still his);
      // beside him, only if he has slighted her
      const leave = apart ? HOUSEHOLD.estrangedAbroad * (1 + h.slights) : HOUSEHOLD.estrangedNear * h.slights;
      if (h.alive && leave > 0 && s.rng.home.chance(leave)) {
        h.alive = false; h.estranged = true; s.stats.householdLost = true; householdEnds(s); thread(s, 'household:estranged');
        say(s, 'his woman gives him up while he is away');
      }
    }
  }

  // a thread's beat (FRAME-decisions-and-prose 7): one a winter, before the winter's actions
  threadBeat(s);
  if (s.ending) return;

  armourer(s);

  // whose time is up this winter: said before the actions, so he can still be sat with (rules 23)
  for (const l of s.lads) if (termUp(s, l)) tell(s, { e: 'service', name: l.name, named: l.named !== null, stage: 'due', served: served(s, l), year: s.year });

  // winter actions
  const actions = s.rank >= 1 ? TRAIN.actionsImmunis : TRAIN.actions;
  let traded = false;
  for (let a = 0; a < actions; a++) {
    const act = ask(s, { q: 'winter', a, of: actions, options: winterOptions(s, traded) });
    if (act.startsWith('tend:')) {
      const l = s.lads[Number(act.slice(5))]!;
      l.bond = Math.min(SECTION.bondMax, l.bond + SECTION.bondTend);
      if (l.want === 'open') { l.want = 'met'; l.owed = true; thread(s, 'lad:owed'); } // his want met: he owes you
      continue;
    }
    if (act.startsWith('write:')) { warm(s, act.slice(6), CONTACT.letter); thread(s, 'contact:letter'); continue; }
    if (act === 'court:rival') { purse(s, -MONEY.courtCost * (1 + s.rank), 'courtRival'); s.favour.rival += 1; s.favour.patron = Math.max(0, s.favour.patron - RIVAL.seesaw); thread(s, 'rival:courted'); continue; }
    if (act === 'lang') { grow(s, s.lang as Key, TRAIN.languageLocal); continue; }
    if (act === 'trade') {
      traded = true;
      const stake = Math.min(MONEY.trade.maxStake, s.money * MONEY.trade.share);
      const ret = s.rng.money.normal(MONEY.trade.mean + MONEY.trade.perContact * s.contacts.length, MONEY.trade.sd);
      purse(s, Math.round(s.money + stake * ret) - s.money, 'trade');
      continue;
    }
    if (act === 'court') { purse(s, -MONEY.courtCost * (1 + s.rank), 'court'); patronFavour(s, 1); continue; }
    if (act.startsWith('train:')) grow(s, act.slice(6) as Key, TRAIN.perAction);
  }

  // promotion
  const next = s.rank + 1, need = PROMOTION.needs[next];
  if (meets(s, need)) {
    let p = need!.chance ?? (PROMOTION.base + PROMOTION.perCommand * lvl(s, 'command') + PROMOTION.perFavour * s.favour.patron);
    const cost = PROMOTION.bribeCost * next;
    if (s.money >= cost && ask(s, { q: 'bribe', cost, options: ['pay', 'not'] }) === 'pay') { purse(s, -cost, 'bribe'); p += PROMOTION.bribe; }
    if (r.chance(p)) promote(s, 'winter');
  }

  // the rival patron appears once the patron's favour is worth envying (FRAME question 6)
  if (!s.rivalActive && s.favour.patron >= RIVAL.appears) { s.rivalActive = true; s.rivalSince = s.year; thread(s, 'rival:appears'); say(s, "a rival of his patron's takes notice"); }

  // envy: fame draws jealous officers; the rival's men keep some of them off
  if (!off(s, 'envy') && s.fameTier >= ENVY.fromTier && r.chance(ENVY.perTier * s.fameTier * Math.max(0, 1 - ENVY.rivalShield * s.favour.rival))) {
    s.favour.patron = Math.max(0, s.favour.patron - 1);
    if (s.favour.patron < 1 && r.chance(Math.max(0, ENVY.disgrace * (1 - ENVY.presence * lvl(s, 'presence')))) && disgrace(s, 'a jealous officer broke him')) return;
  }

  // buying into the equestrian order
  if (!s.equestrian && s.money >= MONEY.census && s.favour.patron >= MONEY.buyInFavour
    && ask(s, { q: 'buyin', options: ['buy', 'not'] }) === 'buy') {
    s.equestrian = 'wealth';
    for (const l of s.lads) l.bond -= 1;
    say(s, 'bought into the equestrian order; the lads see a man leaving them');
  }

  ladThreads(s);
  terms(s);

  // replacements: green men in dead men's places
  // Story only (the rules never read who he is): each of the first named men to fall makes room
  // for one of the three later named men, who joins at a replacement at least NAMED_DELAY years
  // after that death, one a winter (the author, 2026-12-09).
  for (const l of s.lads) if (!l.alive) {
    s.fallen.push({ name: l.name, named: l.named, year: s.year });
    if (l.pressed) for (const o of s.lads) if (o !== l && o.alive) o.bond += SERVICE.pressedFell; // he stayed because he was asked to
    if (l.named !== null && l.named < NAMED_START) s.namedDue.push(s.year);
  }
  let newcomer = false;
  for (const l of s.lads) if (!l.alive) {
    const due = !newcomer && s.namedJoined < s.namedDue.length && s.year >= s.namedDue[s.namedJoined]! + NAMED_DELAY;
    if (due) newcomer = true;
    replace(s, l, due ? NAMED_START + s.namedJoined++ : null);
  }
}

/** The armourer (rules 28): one slot a winter, the pieces he does not have and can pay for. */
function armourer(s: Run) {
  const slot = off(s, 'equipment') ? undefined : ARMOURER[s.year];
  if (!slot) return;
  const now = s.kit[slot], open = KIT[slot].filter((x) => x.id !== now && x.cost <= s.money);
  if (!open.length) return;
  const a = ask(s, { q: 'kit', slot, now, options: ['keep', ...open.map((x) => x.id)] });
  if (a !== 'keep') {
    s.kit[slot] = a;
    const { cost } = pieceOf(a);
    if (cost) purse(s, -cost, 'arms');
  }
  tell(s, { e: 'kit', slot, piece: s.kit[slot], kept: a === 'keep', year: s.year });
}

/** A new man in a place left empty: a green recruit, or a man transferred in with years behind him. */
export function replace(s: Run, l: Lad, named: number | null) {
  const r = s.rng.service;
  const back = !off(s, 'service') && named === null && r.chance(SERVICE.transfer) ? SERVICE.transferYears[0] + r.int(SERVICE.transferYears[1] - SERVICE.transferYears[0] + 1) : 0;
  Object.assign(l, { alive: true, skill: Math.min(SERVICE.transferSkillCap, back * SECTION.skillPerSeason), bond: 0, written: false }, newLink(s));
  Object.assign(l, newMan(s, named), { enlisted: s.year - back, pressed: false, held: false });
}

/** How likely a man is to sign on, given how he leans and what the hero says to him. */
export function signChance(s: Run, l: Lad, lean: Lean, a: 'stay' | 'go' | 'leave') {
  const later = (served(s, l) - SERVICE.term) / SERVICE.more;
  const word = a === 'leave' ? 0 : (a === 'stay' ? 1 : -1) * SERVICE.perBond * l.bond;
  return Math.max(SERVICE.floor, Math.min(1 - SERVICE.floor, SERVICE.signs[lean] - SERVICE.tired * later + word));
}

/** The men whose time is up sign on for five years or go home (rules 23). */
function terms(s: Run) {
  const r = s.rng.service, held: Lad[] = [];
  for (const [i, l] of s.lads.entries()) {
    if (!termUp(s, l)) continue;
    const roll = r.float(0, 1);
    const lean: Lean = roll < SERVICE.leans.go ? 'go' : roll < SERVICE.leans.go + SERVICE.leans.torn ? 'torn' : 'stay';
    const n = served(s, l);
    const a = ask(s, { q: 'service', lad: i, served: n, lean, options: ['stay', 'go', 'leave'] }) as 'stay' | 'go' | 'leave';
    const signs = r.chance(signChance(s, l, lean, a));
    if (!signs && s.year >= SERVICE.heldFrom && !off(s, 'quietyears')) { // he would go, and is not let (rules 24)
      tell(s, { e: 'service', name: l.name, named: l.named !== null, stage: 'held', a, served: n, year: s.year });
      l.held = true; l.pressed = false; held.push(l);
      continue;
    }
    tell(s, { e: 'service', name: l.name, named: l.named !== null, stage: signs ? 'signed' : 'retired', a, served: n, year: s.year });
    if (signs) {
      l.pressed = a === 'stay';
      if (a === 'leave') l.bond = Math.min(SECTION.bondMax, l.bond + SERVICE.ownChoice);
      continue;
    }
    s.retired.push({ name: l.name, named: l.named, written: l.written, skill: l.skill, joined: l.joined, year: s.year, served: n });
    if (a === 'go') for (const o of s.lads) if (o !== l && o.alive) o.bond = Math.min(SECTION.bondMax, o.bond + SERVICE.wentHome);
    replace(s, l, null);
  }
  // what the hero does about it: one scene a winter, about the first of them, for them all
  if (held.length) {
    const lead = held.find((l) => l.named !== null) ?? held[0]!;
    s.said.heldWith = held.filter((l) => l !== lead).map((l) => l.name).join(', ');
    const fx = moment(s, QUIET.held!, 0, lead);
    for (const l of held) {
      if (l !== lead && fx.man) l.bond = Math.min(SECTION.bondMax, Math.max(0, l.bond + fx.man));
      if (s.said.held === 'promise') l.pressed = true; // he gave his word: broken, the others remember
    }
  }
}
