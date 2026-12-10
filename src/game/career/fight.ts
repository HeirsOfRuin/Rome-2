// The fight (SPEC section 7, DESIGN 6.1): 3-5 exchanges; press, guard, feint, and a level-3
// style's own move (level 4 in the kill gate). A port of the kill-gate model's fight() and down(), draw for draw. Where the
// model's policy chose (the style, covering a mate) and where the model chose for him (each
// move, the style to turn to), the player is asked; a bot answers as the model did.

import {
  STYLES, FIT, FIGHT, DOWN, ENEMY, TURNS, FAME_WIN, FAME, SECTION, TRAIN, BACKGROUNDS, READ, KINDX, LOSS,
  type Kind, type Style, type LossCost,
} from './data';
import {
  ask, lvl, off, say, tell, purse, alive, age, sectionStrength, usable, end, addFame, grow, thread,
  type Run, type Move, type ReadShown,
} from './state';

export const TEMPERS: { name: string; w: Record<'press' | 'guard' | 'feint', number> }[] = [
  { name: 'aggressive', w: { press: 0.55, guard: 0.25, feint: 0.20 } },
  { name: 'steady', w: { press: 0.25, guard: 0.55, feint: 0.20 } },
  { name: 'cunning', w: { press: 0.30, guard: 0.30, feint: 0.40 } },
];
/** key beats value */
export const BEATS: Record<'press' | 'guard' | 'feint', 'press' | 'guard' | 'feint'> = { guard: 'press', press: 'feint', feint: 'guard' };
type Basic = keyof typeof BEATS;

/** His experience of a kind of fight, 0 to KINDX.cap: a point per KINDX.per fights of it. */
export const kindExp = (s: Run, kind: Kind) => (off(s, 'kindx') ? 0 : Math.min(KINDX.cap, s.kx[kind] / KINDX.per));

export function power(s: Run, st: Style, kind: Kind) {
  const l = lvl(s, st), eff = l <= FIGHT.depthFrom ? l : FIGHT.depthFrom + (l - FIGHT.depthFrom) * FIGHT.depthRate;
  let p = (1 + eff) * FIT[kind][st] + KINDX.power * kindExp(s, kind);
  p -= FIGHT.lastingPower * s.lasting + FIGHT.agePower * Math.max(0, age(s) - 35);
  if (kind === 'line') p += FIGHT.lineSupport * sectionStrength(s);
  return p;
}

export function bestStyle(s: Run, kind: Kind): Style {
  let best: Style = 'drill', bp = -Infinity;
  for (const st of STYLES) if (usable(s, st)) { const p = power(s, st, kind); if (p > bp) { bp = p; best = st; } }
  return best;
}

export function moves(s: Run, st: Style) {
  const l = Math.floor(lvl(s, st));
  return { list: (l >= 2 ? ['press', 'guard', 'feint'] : ['press', 'guard']) as Basic[], special: l >= FIGHT.specialLevel };
}

export function readChance(s: Run, st: Style, kind: Kind) {
  let p = FIGHT.readBase + KINDX.read * kindExp(s, kind) + (Math.floor(lvl(s, st)) >= 3 ? FIGHT.readStyle3 : 0);
  if (kind === 'skirmish') p += FIGHT.readFieldcraft * lvl(s, 'fieldcraft');
  p += FIGHT.readBreadth * STYLES.filter((o) => o !== st && lvl(s, o) >= 2).length;
  return Math.min(FIGHT.readCap, p);
}

export const rpsOf = (a: Basic, b: Basic) => (a === b ? 0 : BEATS[a] === b ? 1 : BEATS[b] === a ? -1 : 0);
export const counter = (em: Basic, list: Basic[]): Basic => { const c = (Object.keys(BEATS) as Basic[]).find((k) => BEATS[k] === em)!; return list.includes(c) ? c : 'guard'; };

function enemy(s: Run, danger: number, r: Run['rng']['fight'], pw: number) {
  const burden = off(s, 'fameBurden') ? 1 : 1 + s.fame / ENEMY.fameBurden;
  const e = (ENEMY.base + ENEMY.perYear * (s.year - 43)) * danger * burden + r.float(-ENEMY.spread, ENEMY.spread);
  return e + ENEMY.match * Math.max(0, pw - e);
}

/** The styles he may turn to when the fight changes kind: the one he is in, and any he knows at
 *  ENEMY.breadthLevel (a man with one style fights the new fight in it). */
export function turnOptions(s: Run, st: Style): ('keep' | Style)[] {
  return ['keep', ...STYLES.filter((o) => o !== st && usable(s, o) && lvl(s, o) >= ENEMY.breadthLevel)];
}
/** The model's turn: the strongest of those for the new kind. */
export function turnStyle(s: Run, st: Style, kind: Kind): Style {
  let best = st, bp = power(s, st, kind);
  for (const o of STYLES) if (usable(s, o) && lvl(s, o) >= ENEMY.breadthLevel) { const p = power(s, o, kind); if (p > bp) { bp = p; best = o; } }
  return best;
}

/** What he is shown of the enemy's next move. A sure read is the move; otherwise drawn from the
 *  `read` stream, which the rules never read (READ in data.ts). */
function shownRead(s: Run, em: Basic, isRead: boolean): ReadShown {
  if (isRead) return { how: 'sure', moves: [em] };
  const r = s.rng.read;
  const others = (Object.keys(BEATS) as Basic[]).filter((m) => m !== em);
  if (r.chance(READ.likely)) return { how: 'likely', moves: [r.chance(READ.likelyRight) ? em : r.pick(others)] };
  const other = r.pick(others);
  return { how: 'two', moves: (['press', 'guard', 'feint'] as Basic[]).filter((m) => m === em || m === other) };
}

export type Result = 'decisive' | 'won' | 'lost' | 'down';

export function fight(s: Run, kind: Kind, danger: number): Result {
  const r = s.rng.fight;
  const best = bestStyle(s, kind);
  let st = ask(s, { q: 'style', kind, best, options: STYLES.filter((o) => usable(s, o)) }) as Style;
  if (!usable(s, st)) st = bestStyle(s, kind);
  let k = kind;
  let pw = power(s, st, k);
  const E = enemy(s, danger, r, pw);
  let mv = moves(s, st);
  const temper = r.pick(TEMPERS);
  let read = readChance(s, st, k);
  const N = 3 + r.int(3);
  const turnAt = !off(s, 'turns') && r.chance(ENEMY.turn) ? 1 + r.int(N - 1) : -1;
  const lads = alive(s);
  const mateAt = (kind === 'line' || kind === 'close') && lads.length && r.chance(FIGHT.mateDanger) ? r.int(N) : -1;
  const endurance = BACKGROUNDS[s.background]!.endurance || 0;
  // a lost fight's wound stays the season (LOSS), never below the floor
  let blood = Math.max(LOSS.bloodFloor, FIGHT.blood + (endurance && r.chance(endurance) ? 1 : 0) - s.hurt), breath = FIGHT.breath, footing = 0, usedSpecial = false;
  let result: Result | null = null;
  s.fights++; s.stats.fought[kind]++; s.kx[kind]++;
  const trained = FIT[kind][st] === 1 && lvl(s, st) >= 3;
  if (trained) s.stats.trainedFought++;

  for (let i = 0; i < N && !result; i++) {
    if (i === turnAt) {
      k = TURNS[kind];
      const turn = ask(s, { q: 'turn', from: kind, to: k, style: st, options: turnOptions(s, st) }) as 'keep' | Style;
      if (turn !== 'keep') st = turn;
      pw = power(s, st, k); mv = moves(s, st); read = readChance(s, st, k);
      s.stats.turned++;
    }
    if (i === mateAt) {
      const mate = lads[s.rng.section.int(lads.length)]!;
      const f = s.force.cover;
      const cover = !off(s, 'cover') && (f === 'always' ? true : f === 'never' ? false
        : ask(s, { q: 'cover', kind, lad: s.lads.indexOf(mate), options: ['cover', 'hold'] }) === 'cover');
      if (cover) {
        s.stats.covers++;
        const was = blood;
        if (r.chance(FIGHT.coverHit)) blood -= k === 'close' ? 2 : 1;
        tell(s, { e: 'cover', name: mate.name, wounded: was - blood, kind: k, i, year: s.year, fight: s.fights });
        footing -= FIGHT.coverFooting;
        mate.bond = Math.min(SECTION.bondMax, mate.bond + SECTION.bondCover); addFame(s, FAME.cover);
        if (r.chance(0.06)) { s.decorations++; say(s, 'the civic crown: he saved a citizen'); }
        if (blood <= 0) { result = 'down'; break; }
      } else {
        s.stats.ignored++;
        mate.bond += SECTION.bondIgnored;
        const pd = FIGHT.mateDeath * danger * (1 - FIGHT.mateMedicine * lvl(s, 'medicine'));
        const sr = s.rng.section;
        if (sr.chance(pd)) { mate.alive = false; s.stats.matesLost++; say(s, `a mate killed beside him (${kind}), uncovered`); tell(s, { e: 'fallen', name: mate.name, named: mate.named !== null, how: 'uncovered', kind, place: s.where.mission ?? s.where.seg, year: s.year }); }
        else if (sr.chance(FIGHT.mateWound)) mate.skill = Math.max(0, mate.skill - 0.3);
      }
    }
    const em = r.weighted(Object.entries(temper.w).map(([m, weight]) => ({ m: m as Basic, weight }))).m;
    let m: Move, bonus = 0;
    const isRead = r.chance(read);
    const canSpecial = mv.special && !usedSpecial && breath >= 2;
    const answer = ask(s, {
      q: 'move', kind: k, style: st, temper: temper.name, read: shownRead(s, em, isRead),
      ex: { blood, breath, footing, i, n: N },
      options: canSpecial ? [...mv.list, 'special'] : [...mv.list],
    }) as Move | 'auto';
    if (answer === 'auto') { // the model's own rule
      if (isRead) m = counter(em, mv.list);
      else if (canSpecial) { m = 'special'; usedSpecial = true; bonus = FIGHT.special; }
      else m = breath <= 1 ? 'guard' : r.pick(mv.list);
    } else {
      m = answer;
      if (m === 'special') { usedSpecial = true; bonus = FIGHT.special; }
    }
    const rps = rpsOf(m === 'special' ? 'press' : m, em);
    const mine = (pw - (breath <= 0 ? FIGHT.breathPenalty : 0)) * (1 + r.float(-FIGHT.noise, FIGHT.noise));
    const theirs = E * (1 + r.float(-FIGHT.noise, FIGHT.noise));
    // the pilum volley before contact: the first exchange of a line fight, whatever his style (FRAME 4)
    const volley = kind === 'line' && i === 0 ? FIGHT.pilum * lvl(s, 'spear') : 0;
    const edge = mine - theirs + rps * FIGHT.rps + bonus + volley;
    let saved: string | null = null;
    if (edge > 0) footing += edge > FIGHT.bigEdge ? 2 : 1;
    else {
      footing -= 1;
      const owed = (k === 'line' || k === 'close') && !off(s, 'cover')
        ? Math.min(FIGHT.coveredBackCap, FIGHT.coveredBack * alive(s).filter((l) => l.bond >= FIGHT.coveredBackBond).length) : 0;
      const debtor = (k === 'line' || k === 'close') ? alive(s).find((l) => l.owed) : undefined;
      if (owed && s.rng.section.chance(owed)) { s.stats.coveredBack++; saved = 'a mate'; }
      else if (debtor) { debtor.owed = false; saved = debtor.name; s.stats.coveredBack++; thread(s, 'lad:paid'); say(s, `${debtor.name} takes a blow meant for him: the debt paid`); }
      else blood -= edge < -FIGHT.bigEdge ? 2 : 1;
    }
    breath = Math.min(FIGHT.breath, breath + ({ press: -1, feint: -0.5, guard: 0.5, special: -1.5 })[m]);
    tell(s, { e: 'ex', mine: m, theirs: em, won: edge > 0, big: Math.abs(edge) > FIGHT.bigEdge, saved, footing, blood, breath, i, n: N });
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
  s.lastFight = { kind, result, style: st }; s.results.push(`${kind}:${result}`);
  if (result === 'down') down(s, kind, danger);
  if (result === 'lost') lose(s, kind);
  return result;
}

/** A lost fight he walked away from costs one thing, drawn (FRAME-experience-and-loss): felt,
 *  never crippling. Its own stream, so the fights' draws are untouched. */
export function lose(s: Run, kind: Kind) {
  if (off(s, 'loss')) return;
  const cost = s.rng.loss.weighted((Object.keys(LOSS.weights) as LossCost[]).map((c) => ({ c, weight: LOSS.weights[c] }))).c;
  s.stats.losses[cost]++;
  if (off(s, `loss:${cost}`)) return; // measurement: one cost switched off (the inert check)
  if (cost === 'trust') { for (const l of alive(s)) l.bond -= LOSS.trust; tell(s, { e: 'loss', cost, n: LOSS.trust }); }
  else if (cost === 'fame') { const was = s.fame; addFame(s, -FAME_WIN[kind]); tell(s, { e: 'loss', cost, n: was - s.fame }); }
  else if (cost === 'wound') { s.hurt = Math.min(LOSS.woundMax, s.hurt + 1); tell(s, { e: 'loss', cost, n: s.hurt }); }
  else { const c = Math.min(s.money, s.rank >= 2 ? LOSS.kitHigh : LOSS.kit); tell(s, { e: 'loss', cost, n: c }); if (c > 0) purse(s, -c, 'kit'); }
}

/** Going down (DESIGN 6.1): death by kind, unless the lads drag him out; else a lasting wound,
 *  discharge unfit, or out for the rest of the season. */
export function down(s: Run, kind: Kind, danger: number) {
  const r = s.rng.fight;
  s.stats.downs++;
  const rescuers = alive(s).filter((l) => l.bond >= DOWN.rescueBond).length;
  const rescue = off(s, 'rescue') ? 0 : Math.min(DOWN.rescueCap, DOWN.rescuePerLad * rescuers);
  if (r.chance(DOWN.death[kind] * danger * (1 - rescue))) return end(s, 'killed', `down in a ${kind} fight, ${rescuers} lads near enough to drag him out`);
  if (r.chance(DOWN.lasting)) { s.lasting++; say(s, `a lasting wound (${s.lasting})`); }
  if (s.lasting >= DOWN.lastingMax || r.chance(DOWN.crippling)) return end(s, 'broken', 'discharged unfit');
  s.outNow = true;
}
