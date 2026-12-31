// The fight (SPEC section 7, DESIGN 6.1): 3-5 exchanges; press, guard, feint, and a level-3
// style's own move (level 4 in the kill gate). A port of the kill-gate model's fight() and down(), draw for draw. Where the
// model's policy chose (the style, covering a mate) and where the model chose for him (each
// move, the style to turn to), the player is asked; a bot answers as the model did.

import {
  STYLES, FIT, FIGHT, DOWN, ENEMY, TURNS, FAME_WIN, FAME, SECTION, TRAIN, BACKGROUNDS, READ, KINDX, LOSS,
  SLOTS, pieceOf, type KitFx,
  BEAT, OPENINGS, EVENTS, ENDINGS, END, COVER, NEWMAN, MISSIONS, PLAN, WAY,
  type Kind, type Style, type LossCost, type Key, type Reads, type Grade, type Approach, type FightFx,
} from './data';
import {
  ask, lvl, off, say, tell, purse, alive, age, sectionStrength, usable, end, addFame, grow, thread, logistic, patronFavour,
  type Run, type Move, type ReadShown, type Lad,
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

/** What his six pieces add up to on one thing (rules 28). */
export const kitSum = (s: Run, of: (f: KitFx) => number | undefined) => (off(s, 'equipment') ? 0 : SLOTS.reduce((n, x) => n + (of(pieceOf(s.kit[x]).fx) ?? 0), 0));
/** What his kit is worth in an exchange: the kind of fight, and the move he makes. */
export const kitEdge = (s: Run, kind: Kind, m: Move) => kitSum(s, (f) => (f.kinds?.[kind] ?? 0) + ((m === 'special' ? f.press : f[m]) ?? 0));

export function readChance(s: Run, st: Style, kind: Kind) {
  let p = FIGHT.readBase + KINDX.read * kindExp(s, kind) + (Math.floor(lvl(s, st)) >= 3 ? FIGHT.readStyle3 : 0);
  if (kind === 'skirmish') p += FIGHT.readFieldcraft * lvl(s, 'fieldcraft');
  p += FIGHT.readBreadth * STYLES.filter((o) => o !== st && lvl(s, o) >= 2).length;
  return Math.min(FIGHT.readCap, p + kitSum(s, (f) => f.read));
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

/** Italy, 67 to 69 (rules 27): the other side are Romans, so talk leans on presence. Until rules 27
 *  every such answer was shut there, "you have no word of the tongue they speak here". */
export const latinHere = (s: Run) => !s.lang && (s.where.seg === 'civilwar' || s.where.seg === 'transit') && !off(s, 'latin');
/** What an approach leans on, where he is. */
export const readsHere = (s: Run, reads: Reads): Reads => (reads === 'lang' && latinHere(s) ? 'presence' : reads);

/** The level an approach reads, on a style's 0-5 scale (data.ts Reads). */
export function readsLevel(s: Run, reads: Reads, kind: Kind, st: Style): number {
  switch (readsHere(s, reads)) {
    case 'none': return Infinity;
    case 'style': return lvl(s, st);
    case 'exp': return kindExp(s, kind);
    case 'section': return BEAT.sectionScale * sectionStrength(s);
    case 'lang': return s.lang ? BEAT.langScale * lvl(s, s.lang as Key) : 0;
    case 'craft1': case 'craft2': { const k = craftKeys(s)[reads === 'craft1' ? 0 : 1] ?? craftKeys(s)[0]; return k ? lvl(s, k) : 0; }
    case 'contact': { const m = s.where.mission ? MISSIONS[s.where.mission] : null; return m ? PLAN.contactScale * (s.warmth[m.contact] ?? 0) : 0; }
    case 'favour': return PLAN.favourScale * s.favour.patron;
    default: return lvl(s, readsHere(s, reads) as Key);
  }
}
/** The posting's own skills and languages, weightiest first (MISSIONS obj, styles left out). */
export function craftKeys(s: Run): Key[] {
  const m = s.where.mission ? MISSIONS[s.where.mission] : null;
  if (!m) return [];
  return (Object.entries(m.obj) as [Key, number][]).filter(([k]) => !(STYLES as string[]).includes(k)).sort((a, b) => b[1] - a[1]).map(([k]) => k);
}
/** The chance an approach comes out clean (data.ts BEAT). */
export function beatChance(s: Run, a: Pick<Approach, 'reads' | 'hard'>, kind: Kind, st: Style, danger: number) {
  if (a.reads === 'none') return 1;
  return logistic(BEAT.slope * (readsLevel(s, a.reads, kind, st) - BEAT.mid - (a.hard ?? 0) - BEAT.danger * (danger - 1)));
}
/** Clean, done at a price, or gone wrong: drawn from the `beat` stream (the season's beats: `season`). */
export function gradeOf(s: Run, p: number, stream: 'beat' | 'season' | 'plan' | 'thread' = 'beat'): Grade {
  const u = s.rng[stream].float(0, 1);
  const g: Grade = u < p ? 'clean' : u < p + (1 - p) * BEAT.wrong ? 'wrong' : 'price';
  s.stats.beats[g]++;
  return g;
}
/** Why an approach is shut, or null (rule 6: a shut way says why). Only talk needs a thing he
 *  may not have at all: some of the tongue spoken where he is. */
export function shutWhy(s: Run, a: Approach): string | null {
  // the Guard's camp, 69: they shut the gates to die there (Histories 3.84), and will not be talked out of it
  if (a.id === 'talk' && s.keyFight === 'guardcamp') return 'nobody in there is going to come out';
  if (readsHere(s, a.reads) === 'lang' && (!s.lang || lvl(s, s.lang as Key) < 1)) return 'you have no word of the tongue they speak here';
  if (a.cost && s.money < a.cost) return 'you have not the money';
  if (a.needFavour !== undefined && s.favour.patron < a.needFavour) return 'the tribune does not know your face';
  if (a.reads === 'contact') { const m = s.where.mission ? MISSIONS[s.where.mission] : null; if (!m || !(s.warmth[m.contact] ?? 0)) return 'no one here remembers you'; }
  if (a.reads === 'favour' && s.favour.patron < WAY.people.needFavour) return "the patron's favour is not enough to lean on";
  return null;
}
export const openOf = (s: Run, list: Approach[]) => {
  const options: string[] = [], shut: Record<string, string> = {};
  for (const a of list) { const w = shutWhy(s, a); if (w) shut[a.id] = w; else options.push(a.id); }
  return { options, shut };
};
/** The cover's two new ways (data.ts COVER): the chance his strike is in time, and his shout. */
export const strikeChance = (pw: number, e: number) => logistic(COVER.strikeSlope * (pw - e) + COVER.strikeBase);
export const shoutChance = (s: Run, mate: Lad) => logistic(COVER.shoutSlope * (lvl(s, 'command') + mate.skill) - COVER.shoutMid);

/** A beat's outcome on the run itself (fame, money, the men, the patron, a wound for the season). */
function onRun(s: Run, fx: FightFx) {
  if (fx.fame) addFame(s, fx.fame);
  if (fx.money) purse(s, Math.round(fx.money), 'spoils');
  if (fx.bond) for (const l of alive(s)) l.bond = Math.min(SECTION.bondMax, l.bond + fx.bond);
  if (fx.favour) patronFavour(s, fx.favour);
  if (fx.hurt) s.hurt = Math.min(LOSS.woundMax, s.hurt + fx.hurt);
  if (fx.mateHurt) { const l = alive(s); if (l.length) { const m = l[s.rng.beat.int(l.length)]!; m.skill = Math.max(0, m.skill - fx.mateHurt); } }
}

export type Result = 'decisive' | 'won' | 'lost' | 'down';

/** `start`: the footing it begins at (a season's duty done well, or an ambush). `key`: a key fight's
 *  name (data.ts KEYFIGHTS): its turn of events comes at the middle exchange, always, and its
 *  written after is told at its end. */
export function fight(s: Run, kind: Kind, danger: number, start = 0, key: string | null = null): Result {
  const r = s.rng.fight;
  const best = bestStyle(s, kind);
  s.keyFight = key;
  tell(s, { e: 'fight', kind, key, place: s.where.mission ?? s.where.seg ?? '' });
  let st = ask(s, { q: 'style', kind, best, options: STYLES.filter((o) => usable(s, o)) }) as Style;
  if (!usable(s, st)) st = bestStyle(s, kind);
  let k = kind;
  let pw = power(s, st, k);
  const E = enemy(s, danger, r, pw);
  let mv = moves(s, st);
  let temper = r.pick(TEMPERS);
  let read = readChance(s, st, k);
  let N = 3 + r.int(3);
  const drawnTurn = !off(s, 'turns') && r.chance(ENEMY.turn) ? 1 + r.int(N - 1) : -1;
  const turnAt = key && !off(s, 'turns') ? Math.max(1, Math.floor(N / 2)) : drawnTurn;
  const lads = alive(s);
  const endurance = BACKGROUNDS[s.background]!.endurance || 0;
  // a lost fight's wound stays the season (LOSS), never below the floor
  let blood = Math.max(LOSS.bloodFloor, FIGHT.blood + (endurance && r.chance(endurance) ? 1 : 0) - s.hurt), breath = FIGHT.breath, footing = start, usedSpecial = false;
  let result: Result | null = null;
  s.fights++; s.stats.fought[kind]++; s.kx[kind]++;
  const trained = FIT[kind][st] === 1 && lvl(s, st) >= 3;
  if (trained) s.stats.trainedFought++;

  // the beats' marks on this fight (data.ts FightFx): they last until it ends
  const F = { edge1: 0, readNext: 0, guard: 0, press: 0, enemy: 1, second: false, mates: 1 };
  const markNow = () => ({ guard: F.guard, press: F.press, enemy: F.enemy, second: F.second, mates: F.mates });
  let endNow: 'won' | 'quiet' | null = null;
  let i = 0;
  const apply = (fx: FightFx | undefined) => {
    if (!fx) return;
    if (fx.footing) footing += fx.footing;
    if (fx.breath) breath = Math.min(FIGHT.breath, breath + fx.breath);
    if (fx.blood) blood += fx.blood;
    if (fx.edge1) F.edge1 += fx.edge1;
    if (fx.readNext) F.readNext += fx.readNext;
    if (fx.guard) F.guard += fx.guard;
    if (fx.press) F.press += fx.press;
    if (fx.enemy) F.enemy *= fx.enemy;
    if (fx.second !== undefined) F.second = fx.second;
    if (fx.mates) F.mates *= fx.mates;
    if (fx.exchanges) N = Math.max(i + 1, N + fx.exchanges);
    if (fx.end) endNow = fx.end;
    onRun(s, fx);
  };
  /** One beat: the approaches of `list` open to him, asked, graded, applied. */
  const beat = (q: 'open' | 'event', list: Approach[], id: string) => {
    const { options, shut } = openOf(s, list);
    const a = q === 'open'
      ? ask(s, { q, kind: k, style: st, danger, options, shut })
      : ask(s, { q, kind: k, style: st, danger, id, ex: { blood, breath, footing, i, n: N, marks: markNow() }, options, shut });
    const ap = list.find((x) => x.id === a)!;
    const g = gradeOf(s, beatChance(s, ap, k, st, danger));
    tell(s, { e: 'beat', q, kind: k, id, a, grade: g, ...(latinHere(s) ? { latin: true } : {}) });
    apply(ap[g]);
  };

  // the opening (FRAME-decisions-and-prose 6.1), before the mate's danger is drawn: keeping the
  // man beside you close lowers it
  if (!off(s, 'open')) beat('open', OPENINGS[kind], kind);
  const mateAt = (kind === 'line' || kind === 'close') && lads.length && r.chance(Math.min(1, FIGHT.mateDanger * F.mates)) ? r.int(N) : -1;
  const eventAt = !off(s, 'event') ? 1 + s.rng.beat.int(N - 1) : -1;
  if (endNow) result = 'won';
  if (blood <= 0) result = 'down';

  for (i = 0; i < N && !result; i++) {
    if (i === turnAt) {
      k = TURNS[kind];
      const turn = ask(s, { q: 'turn', from: kind, to: k, style: st, options: turnOptions(s, st) }) as 'keep' | Style;
      if (turn !== 'keep') st = turn;
      pw = power(s, st, k); mv = moves(s, st); read = readChance(s, st, k);
      s.stats.turned++;
    }
    if (i === mateAt) {
      const mate = lads[s.rng.section.int(lads.length)]!;
      if (mate.alive) {
        const f = s.force.cover;
        const ways = off(s, 'coverways') ? ['cover', 'hold'] as const : ['cover', 'strike', 'shout', 'hold'] as const;
        const how = off(s, 'cover') ? 'hold' : f === 'always' ? 'cover' : f === 'never' ? 'hold'
          : ask(s, { q: 'cover', kind, lad: s.lads.indexOf(mate), strike: strikeChance(pw, E * F.enemy), shout: shoutChance(s, mate), options: [...ways] }) as 'cover' | 'strike' | 'shout' | 'hold';
        if (how === 'hold') {
          s.stats.ignored++;
          mate.bond += SECTION.bondIgnored;
          const pd = FIGHT.mateDeath * danger * (1 - FIGHT.mateMedicine * lvl(s, 'medicine'));
          const sr = s.rng.section;
          if (sr.chance(pd)) { mate.alive = false; s.stats.matesLost++; say(s, `a mate killed beside him (${kind}), uncovered`); tell(s, { e: 'fallen', name: mate.name, named: mate.named !== null, how: 'uncovered', kind, place: s.where.mission ?? s.where.seg, year: s.year }); }
          else if (sr.chance(FIGHT.mateWound)) mate.skill = Math.max(0, mate.skill - 0.3);
        } else {
          s.stats.covers++;
          const was = blood;
          let g: Grade = 'clean', late = false;
          if (how === 'cover') { // step across: sure for him, at a price to you
            if (r.chance(FIGHT.coverHit)) blood -= k === 'close' ? 2 : 1;
            footing -= FIGHT.coverFooting;
            g = was - blood === 0 ? 'clean' : was - blood === 1 ? 'price' : 'wrong';
          } else {
            const p = how === 'strike' ? strikeChance(pw, E * F.enemy) : shoutChance(s, mate);
            const u = s.rng.beat.float(0, 1);
            if (how === 'strike') { s.stats.strikes++; g = u < p * COVER.strikeClean ? 'clean' : u < p ? 'price' : 'wrong'; if (g === 'price') footing -= FIGHT.coverFooting; }
            else { s.stats.shouts++; g = u < p ? 'clean' : u < p + (1 - p) * BEAT.wrong ? 'wrong' : 'price'; if (g === 'price') mate.skill = Math.max(0, mate.skill - COVER.lightWound); }
            late = g === 'wrong';
          }
          let died = false;
          if (late) { // too late: the blow lands on him
            s.stats.late++;
            mate.bond = Math.min(SECTION.bondMax, mate.bond + COVER.lateBond);
            const pd = FIGHT.mateDeath * danger * COVER.lateDeath * (1 - FIGHT.mateMedicine * lvl(s, 'medicine'));
            if (s.rng.beat.chance(pd)) { died = true; mate.alive = false; s.stats.matesLost++; say(s, `a mate killed beside him (${kind}), too late`); }
            else mate.skill = Math.max(0, mate.skill - COVER.lateWound);
          } else {
            mate.bond = Math.min(SECTION.bondMax, mate.bond + SECTION.bondCover * (how === 'shout' ? COVER.shoutBond : 1));
            if (how !== 'shout') addFame(s, FAME.cover);
            if (how !== 'shout' && g === 'clean' && r.chance(0.06)) { s.decorations++; say(s, 'the civic crown: he saved a citizen'); }
          }
          tell(s, { e: 'cover', name: mate.name, wounded: was - blood, kind: k, i, year: s.year, fight: s.fights, how, grade: g, late, died });
          if (died) tell(s, { e: 'fallen', name: mate.name, named: mate.named !== null, how: 'late', kind, place: s.where.mission ?? s.where.seg, year: s.year });
          if (blood <= 0) { result = 'down'; break; }
        }
      }
    }
    if (i === eventAt) {
      const deck = EVENTS.filter((e) => e.kinds.includes(k) && (e.when?.footingAtLeast === undefined || footing >= e.when.footingAtLeast));
      if (deck.length) {
        const ev = deck[s.rng.beat.int(deck.length)]!;
        apply(ev.fx);
        beat('event', ev.answers, ev.id);
        if (endNow) { result = 'won'; break; }
        if (blood <= 0) { result = 'down'; break; }
        if (footing >= FIGHT.footingToWin) { result = 'decisive'; break; }
      }
    }
    const em = r.weighted(Object.entries(temper.w).map(([m, weight]) => ({ m: m as Basic, weight }))).m;
    let m: Move, bonus = 0;
    const isRead = r.chance(Math.min(1, read + F.readNext));
    F.readNext = 0;
    const canSpecial = mv.special && !usedSpecial && breath >= 2;
    const answer = ask(s, {
      q: 'move', kind: k, style: st, temper: temper.name, read: shownRead(s, em, isRead),
      ex: { blood, breath, footing, i, n: N, marks: markNow() },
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
    const theirs = E * F.enemy * (1 + r.float(-FIGHT.noise, FIGHT.noise));
    // the pilum volley before contact: the first exchange of a line fight, whatever his style (FRAME 4)
    const volley = kind === 'line' && i === 0 ? FIGHT.pilum * lvl(s, 'spear') : 0;
    const marks = F.edge1 + (m === 'guard' ? F.guard : 0) + (m === 'press' || m === 'special' ? F.press : 0);
    F.edge1 = 0;
    const edge = mine - theirs + rps * FIGHT.rps + bonus + volley + marks + kitEdge(s, k, m);
    let saved: string | null = null;
    if (edge > 0) footing += edge > FIGHT.bigEdge ? 2 : 1;
    else {
      footing -= 1;
      const owed = (k === 'line' || k === 'close') && !off(s, 'cover')
        ? Math.min(FIGHT.coveredBackCap, FIGHT.coveredBack * alive(s).filter((l) => l.bond >= FIGHT.coveredBackBond).length) : 0;
      const debtor = (k === 'line' || k === 'close') ? alive(s).find((l) => l.owed) : undefined;
      if (owed && s.rng.section.chance(owed)) { s.stats.coveredBack++; saved = 'a mate'; }
      else if (debtor) { debtor.owed = false; saved = debtor.name; s.stats.coveredBack++; thread(s, 'lad:paid'); say(s, `${debtor.name} takes a blow meant for him: the debt paid`); }
      else blood -= (edge < -FIGHT.bigEdge ? 2 : 1) + (F.second ? 1 : 0);
    }
    breath = Math.min(FIGHT.breath, breath + ({ press: -1, feint: -0.5, guard: 0.5, special: -1.5 })[m]);
    tell(s, { e: 'ex', mine: m, theirs: em, won: edge > 0, big: Math.abs(edge) > FIGHT.bigEdge, saved, footing, blood, breath, i, n: N, kind: k, style: st });
    if (footing >= FIGHT.footingToWin) result = 'decisive';
    else if (blood <= 0) result = 'down';
    // the man in front driven off two steps: a new man comes, with his own temper (FRAME 6.2)
    else if (edge > FIGHT.bigEdge && footing >= NEWMAN.from && i < N - 1 && !off(s, 'newman')) {
      temper = s.rng.beat.pick(TEMPERS); s.stats.newMen++;
      tell(s, { e: 'newman', temper: temper.name });
    }
  }
  if (!result) result = footing > 0 ? 'won' : 'lost';
  const quiet = endNow === 'quiet';
  if (quiet) s.stats.quiet++;

  if (!quiet) grow(s, st, TRAIN.fightXp + (result === 'won' || result === 'decisive' ? TRAIN.winXp : 0)); // talked down: nothing learned of the style
  if (kind === 'skirmish') grow(s, 'fieldcraft', TRAIN.fieldcraftSkirmish);
  if (result === 'won' || result === 'decisive') {
    s.stats.won[kind]++;
    if (trained) s.stats.trainedWon++;
    if (!quiet) addFame(s, FAME_WIN[kind] * (result === 'decisive' ? FAME.decisive : 1));
    if (kind === 'single' && result === 'decisive' && r.chance(0.25)) { s.decorations++; say(s, 'decorated for a single combat'); }
  }
  s.lastFight = { kind, result, style: st }; s.results.push(`${kind}:${quiet ? 'quiet' : result}`);
  const rescued = alive(s).some((l) => l.bond >= DOWN.rescueBond);
  if (result === 'down') down(s, kind, danger);
  if (result === 'lost') lose(s, kind);
  if (key && !s.ending) tell(s, { e: 'key', name: key, result, rescued, men: s.lads.map((l) => (l.alive ? l.name : null)), year: s.year });
  s.keyFight = null;
  // the enemy broke: what next (FRAME 6.4)
  if (result === 'decisive' && !off(s, 'end') && s.rng.beat.chance(END.chance)) {
    const a = ask(s, { q: 'end', kind, danger, options: ENDINGS.map((x) => x.id) });
    const ap = ENDINGS.find((x) => x.id === a)!;
    const g = gradeOf(s, beatChance(s, ap, kind, st, danger));
    s.stats.endings++;
    tell(s, { e: 'beat', q: 'end', kind, id: 'end', a, grade: g });
    onRun(s, ap[g]);
  }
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
  if (r.chance(DOWN.death[kind] * danger * (1 - rescue))) {
    const who = rescuers === 0 ? 'no man of the section trusted him enough to come for him'
      : rescuers === 1 ? 'the one man of the section who would have come for him was not near enough'
        : 'the men of the section who would have come for him were not near enough';
    return end(s, 'killed', `down in a ${kind} fight; ${who}`);
  }
  if (r.chance(DOWN.lasting)) { s.lasting++; say(s, `a lasting wound (${s.lasting})`); }
  if (s.lasting >= DOWN.lastingMax || r.chance(DOWN.crippling)) return end(s, 'broken', 'discharged unfit');
  s.outNow = true;
}
