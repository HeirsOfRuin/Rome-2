// The career layer's numbers: every tunable number in one place. Copied value for value from
// the kill-gate model (prototypes/killgate/data.js, round 2), then changed by the frame of
// 2026-12-09 (docs/FRAME-ways-and-threads.md; KILLGATE round 3), when the prototype was retired
// as the record. Numbers are TUNED, not sourced (docs/SPEC.md section 15
// lists what to check). The career layer reads nothing else.

/** The rules a career was begun under. A save is its answers, replayed: under other rules they
 *  answer other questions, so a career is only continued under the rules it began with
 *  (src/game/save.ts). 1: the kill gate's (Phase 1); 2: the frame of 2026-12-09; 3: experience by kind and the
 *  lost fight's cost (2026-12-09); 4: the fight's beats (2026-12-10); 5: the season's duties and the
 *  night in camp (2026-12-10); 6: the posting's plan in beats (2026-12-10); 7: the threads in
 *  beats (2026-12-10); 8: a posting's result in the patron's favour, and the women met, tied and
 *  following (2026-12-10); 9: a mounted fight only for a man attached to a cavalry wing
 *  (2026-12-12); 10: Celer and one other man start as veterans, Varro the rival starts cool
 *  (2026-12-15); 11: the crossing, four beats in the spring of 43 (2026-12-15); 12: the river,
 *  chapter 1's moments and its first key fight (2026-12-15); 13: the section's six moments in
 *  44-46, and the freedman's endurance (2026-12-17); 14: the slice's last threads, the tribune's
 *  errand, Camulorix the Briton and Velvinna's want, and the rumours of 60 heard through him
 *  (2026-12-18); 15: Camulorix's weight toward the rumours halved (2026-12-18); 16: chapter 2's raiders at dawn, the
 *  talks and which master in Rome (2026-12-19); 17: chapter 3's levies, the Aorsi, Uspe and the men
 *  of Varus (2026-12-22). */
export const RULES = 28;
// 28: his kit: six pieces, each trading one thing in a fight for another; the armourer, one slot a winter (2026-12-31)
// 27: among Romans, in Italy, an answer that leans on the tongue leans on presence (2026-12-31)
// 18: chapter 4's wall at Gorneae, the prefect's silver, the cloisters and the scroll (2026-12-22)
// 19: the garrison years' oath, the queen's war and the farm at Camulodunum (2026-12-23)
// 20: chapter 5: the Mount of Olives and Volandum; the escort, the market, the deserter and the caves (2026-12-23)
// 21: reporting the deserter pays in favour: the patron's favour 2 / 1.2 / 0.6, Corbulo's warmth 2 / 1.5 / 1 (2026-12-23)
// 22: chapter 6: Mona and the battle as key fights, the battle in 60 and the reckoning in 61, six moments, Paulinus a contact for Otho (2026-12-23)
// 23: every man's years in the legions counted; at 25, and every 5 after, he signs on or retires; men transferred in with years behind them (2026-12-24)
// 24: the quiet years: 63-65 told, not played; the patron's letter, the last evening in Britain, Corbulo's death as moments (his hidden roll gone); a man who would retire from 67 on is held back (2026-12-24)

export type Style = 'drill' | 'spear' | 'knife' | 'sling' | 'horse';
export type Skill = 'fieldcraft' | 'swimming' | 'engineering' | 'medicine' | 'letters' | 'command' | 'presence';
export type Lang = 'greek' | 'celtic' | 'germanic' | 'aramaic';
export type Key = Style | Skill | Lang;
export type Kind = 'line' | 'single' | 'close' | 'skirmish' | 'mounted';
export type Cand = 'otho' | 'vespasian' | 'patron';
export interface Background { start: Partial<Record<Key, number>>; fast: Key[]; endurance?: number; favour?: number; missionBonus?: Record<string, number> }
export interface Segment { lang: Lang | null; danger: number; fights: number; kinds: Partial<Record<Kind, number>>; plunder?: boolean }
export interface Mission extends Segment { ch: number; lang: Lang; obj: Partial<Record<Key, number>>; diff: number; contact: string; money: number; fame: number; patron?: string; intrigue?: number; ala?: boolean; wall?: boolean }
export interface Need { all?: [Key, number][]; anyOf?: [Key, number][]; fame?: number; orFavour?: number; favour?: number; years?: number; chance?: number }
export interface Step { y: number; ch: number; seg?: string | null; mission?: number; deed?: string; revolt?: boolean; battle?: boolean; corbuloFalls?: boolean; told?: boolean; finale?: boolean; crossing?: boolean; river?: boolean }

export const STYLES: Style[] = ['drill', 'spear', 'knife', 'sling', 'horse'];
export const SKILLS: Skill[] = ['fieldcraft', 'swimming', 'engineering', 'medicine', 'letters', 'command', 'presence'];
export const LANGS: Lang[] = ['greek', 'celtic', 'germanic', 'aramaic'];
export const KINDS: Kind[] = ['line', 'single', 'close', 'skirmish', 'mounted'];

export const CAP = { style: 5, skill: 5, lang: 3 };

// How well a style serves a kind of fight (SPEC section 7). Each style is native (1.0)
// somewhere and poor somewhere; spear is the all-rounder with no native kind of its own
// except single combat, where reach tells.
export const FIT: Record<Kind, Record<Style, number>> = {
  line:     { drill: 1.00, spear: 0.85, knife: 0.40, sling: 0.55, horse: 0.40 },
  single:   { drill: 0.85, spear: 0.95, knife: 0.75, sling: 0.30, horse: 0.60 },
  close:    { drill: 0.60, spear: 0.45, knife: 1.00, sling: 0.35, horse: 0.25 },
  skirmish: { drill: 0.45, spear: 0.50, knife: 0.55, sling: 1.00, horse: 0.85 },
  mounted:  { drill: 0.55, spear: 0.85, knife: 0.30, sling: 0.70, horse: 1.00 },
};

// The fight (SPEC section 7): 3-5 exchanges; press, guard, feint; each beats one and loses to one.
export const FIGHT = {
  blood: 4,            // wounds he can take before he goes down
  breath: 3,
  footingToWin: 3,     // the enemy breaks
  rps: 0.8,            // what reading the enemy is worth in an exchange
  noise: 0.15,         // chance moves numbers by about +-15% (both sides)
  bigEdge: 1.2,        // an exchange won or lost by this much counts double
  breathPenalty: 0.6,
  special: 1.25,       // a style's own move at specialLevel, once a fight; a guard still beats it as it
                       // beats a press. Was 0.6 at level 4, never countered: taking it away cost grade
                       // nowhere beyond the noise (choices, 2026-12-09). Now 6 of 7 policies. Costs the
                       // trained man 0.7-4.6 points of win rate above the kill gate (KILLGATE round 3)
  specialLevel: 3,     // was 4 in the kill gate: it came too late to matter (FRAME-ways-and-threads 4)
  pilum: 0.15,         // the pilum volley before contact: first exchange of a line fight, per spear level (FRAME 4)
  readBase: 0.30, readStyle3: 0.10, readFieldcraft: 0.05, readCap: 0.65, // experience: KINDX
  readBreadth: 0.05,   // per other style at level 2+: he knows how other men fight
  mateDanger: 0.40,    // chance a mate is in danger in a line or close fight
  coverHit: 0.5,       // chance covering him costs a wound (two in close work and single combat)
  coverFooting: 1,     // and he gives ground: he turned from his own man
  coveredBack: 0.10,   // per lad who owes him (bond >= coveredBackBond): a mate takes the blow for him (line, close)
  coveredBackCap: 0.5, coveredBackBond: 2,
  mateDeath: 0.30, mateWound: 0.25, mateMedicine: 0.10,
  lineSupport: 0.15,   // the section at his shoulder in the line, per point of section strength (skill x bond)
  lastingPower: 0.25,  // each lasting wound
  depthFrom: 3, depthRate: 0.5, // a style's levels past 3 count half: depth pays, but less than breadth
  agePower: 0.05,      // a year past 35
};

// Going down: death by kind, before the lads drag him out.
export const DOWN = {
  // story mode (2026-12-08): falls kill less often, so the dead are the story's, not attrition
  death: { line: 0.09, single: 0.135, close: 0.11, skirmish: 0.075, mounted: 0.10 },
  rescuePerLad: 0.20, rescueCap: 0.85, rescueBond: 1.5,
  lasting: 0.25, crippling: 0.03, lastingMax: 5,
};

// Enemy strength: rises with the years (better enemies, harder jobs) and with fame
// (the burden: a famous section is sent where it is hardest).
// match: the share of the gap between his strength and the enemy's that the enemy closes. A
// trained man is sent against trained men (veterans, champions, other legions): his own kind
// of fight stays a fight (story mode: a trained man wins 75-80% of them; decided 2026-12-08).
// turn: the chance a fight changes kind halfway (an ambush turns the line into close work);
// TURNS says into what. He may change style then only to one he knows at level 2 or more.
/** Experience by kind of fight (FRAME-experience-and-loss): "Fighting experience should play into
 *  it" (the author, 2026-12-09). A point per `per` fights of the kind, up to `cap`; each point
 *  adds `read` to his read of that kind and `power` to his strength in it, whatever his style. */
// Set so that, with a lost fight's costs off, every policy's survival is within 3 points of the
// rules before (mean 1.7; 800 careers a policy, +-1.7): experience changes who is strong where,
// not how hard the game is. A point per 6 fights: full experience in a kind after about 30.
export const KINDX = { per: 6, cap: 5, read: 0.06, power: 0.04 };
/** What a lost fight costs when he stays on his feet: one, drawn (FRAME-experience-and-loss).
 *  "It shouldn't be crippling, but it should have an effect" (the author, 2026-12-09).
 *  trust: bond off every man; fame: a win of the kind undone; wound: blood off each fight for the
 *  rest of the season (at most woundMax, never below bloodFloor); kit: sesterces from savings,
 *  kitHigh from tesserarius up. Pay deductions for arms are attested; the sums are tuned. */
export const LOSS = {
  weights: { trust: 0.30, fame: 0.25, wound: 0.25, kit: 0.20 },
  trust: 0.2, woundMax: 2, bloodFloor: 2, kit: 150, kitHigh: 225,
};
export type LossCost = keyof typeof LOSS.weights;

// ---- The fight's beats (FRAME-decisions-and-prose §6, approved 2026-12-10) ----------------------
// "I also want fights to have more story and choices in it. Right now it feels too boring and too
// straight forward. Nothing changes really" (the author). Every fight now opens with a choice of
// approach and has a turn of events; a rout asks what to do next; covering a mate has three ways.
// Each approach reads one thing he has and ends clean, done at a price, or gone wrong (BEAT).

/** What an approach reads: a style, skill or language; `style` the style he is fighting in;
 *  `exp` his experience of this kind of fight; `section` the section's strength; `lang` the
 *  language spoken where he is; `none` always clean. */
/** What an approach reads. The posting's own: `craft1`, `craft2` its first and second skill or
 *  language (MISSIONS obj, styles left out); `contact` his friend there; `favour` the patron's. */
export type Reads = Key | 'style' | 'exp' | 'section' | 'lang' | 'none' | 'craft1' | 'craft2' | 'contact' | 'favour';
export type Grade = 'clean' | 'price' | 'wrong';
/** What one outcome of a fight beat does. Now: footing, breath, blood; the next exchange only:
 *  edge1, readNext; the rest of the fight (shown as marks): guard, press, enemy, second, mates;
 *  exchanges: the fight lengthened or shortened; end: the fight ends now ('won': normal fame,
 *  'quiet': won with no fame, no blow struck); and on the run: fame, money, bond (every man),
 *  favour (the patron), hurt (a wound for the season), mateHurt (one man's skill). */
export interface FightFx {
  footing?: number; breath?: number; blood?: number; edge1?: number; readNext?: number;
  guard?: number; press?: number; enemy?: number; second?: boolean; mates?: number; exchanges?: number;
  end?: 'won' | 'quiet'; fame?: number; money?: number; bond?: number; favour?: number; hurt?: number; mateHurt?: number;
  /** the season's beats only (FRAME-decisions-and-prose 5): `next` the footing the next fight of
   *  the season starts at; `avoid` one fight fewer this season; `ambush` a skirmish now, begun a
   *  step down; `learn` a little of a key; `man` and `manSkill` the trust and the skill of the one
   *  man the night is about */
  next?: number; avoid?: boolean; ambush?: boolean; learn?: Partial<Record<Key, number>>; man?: number; manSkill?: number;
  /** the posting's beats only (FRAME 4): the plan's standing; a complication (PLAN.complication) */
  standing?: number; complication?: boolean;
  /** the threads' beats only (FRAME-decisions-and-prose 7): the contact's warmth; a slight to the
   *  woman (each makes her likelier to give him up while he is away); the rival patron's favour;
   *  the man's want met, and he owes him */
  warmth?: number; slight?: number; rival?: number; owed?: boolean;
  /** a moment's only (rules 12): a deed of note, fame and a chance of a decoration (FAME.deed, DEED) */
  deed?: boolean;
  /** a moment's only (rules 14): the woman he has met is gone (data.ts WOMAN, winter.ts) */
  gone?: boolean;
  /** a moment's only (rules 17): the allied levies' footing in the posting's line fights
   *  (CHAPTER3.levies); a chance of disgrace (CHAPTER3.uspe) */
  levies?: number; disgrace?: number;
  /** a moment's only (rules 20): the moment's man leaves the section, put to death for deserting
   *  (Annals 13.35) or gone over the snow */
  manGone?: 'executed' | 'deserted';
  /** a moment's only (rules 22): his household at Camulodunum warned in time (RUMOURS.warned) */
  warned?: boolean;
  /** a moment's only (rules 26): weight in 69 behind the man he backs (FINALE.impact) */
  impact?: number;
}
/** `hard`: added to BEAT.mid for this approach (talking a man down is harder than drawing first).
 *  `cost`: sesterces it needs (shut without them); it is paid whatever the grade. */
/** `needFavour`: shut unless the patron's favour is at least this (he must know your face);
 *  `needsMan`: shut unless the moment's man is alive (data.ts Moment `man`). */
export interface Approach { id: string; reads: Reads; hard?: number; cost?: number; needFavour?: number; needsMan?: boolean; needsContact?: string; clean: FightFx; price: FightFx; wrong: FightFx }
/** A turn of events: `when` the footing it needs (a man begs only when he is losing); `fx`
 *  applied whatever he answers (a second man arrives). */
export interface FightEvent { id: string; kinds: Kind[]; when?: { footingAtLeast?: number }; fx?: FightFx; answers: Approach[] }

/** The chance of a clean outcome: logistic(slope x (level - mid - danger x (danger - 1))). Of the
 *  rest, `wrong` goes wrong and the remainder is done at a price. A level 2 man is clean about
 *  two times in three in an ordinary fight; level 0 about one time in seven. */
export const BEAT = { slope: 1.2, mid: 1.5, danger: 1.0, wrong: 0.5, sectionScale: 1.5, langScale: 1.0 };

/** How he goes into a fight, three ways for each kind (FRAME 6.1). */
export const OPENINGS: Record<Kind, Approach[]> = {
  line: [
    { id: 'shields', reads: 'drill', clean: { edge1: 0.5 }, price: { breath: -0.5 }, wrong: { footing: -1 } },
    { id: 'volley', reads: 'spear', clean: { footing: 1, breath: -1 }, price: { breath: -1 }, wrong: { breath: -1, footing: -1 } },
    { id: 'shoulder', reads: 'section', clean: { mates: 0.7, edge1: 0.2 }, price: { mates: 0.9, edge1: -0.3 }, wrong: { footing: -1 } },
  ],
  single: [
    { id: 'measure', reads: 'exp', clean: { readNext: 1 }, price: { readNext: 0.3, breath: -0.5 }, wrong: { footing: -1 } },
    { id: 'boast', reads: 'presence', clean: { fame: 0.5, enemy: 0.96 }, price: {}, wrong: { enemy: 1.06 } },
    { id: 'straight', reads: 'style', clean: { footing: 1, breath: -1 }, price: { breath: -1 }, wrong: { breath: -1, blood: -1 } },
  ],
  close: [
    { id: 'talk', reads: 'lang', hard: 1.5, clean: { end: 'quiet' }, price: { edge1: 0.3 }, wrong: { footing: -1, edge1: -0.3 } },
    { id: 'first', reads: 'knife', clean: { footing: 1, breath: -0.5 }, price: { footing: 1, blood: -1 }, wrong: { blood: -1 } },
    { id: 'wall', reads: 'fieldcraft', clean: { guard: 0.3, exchanges: -1 }, price: { exchanges: -1 }, wrong: { footing: -1 } },
  ],
  skirmish: [
    { id: 'ground', reads: 'fieldcraft', clean: { readNext: 0.4 }, price: { breath: -0.5 }, wrong: { footing: -1 } },
    { id: 'high', reads: 'sling', clean: { edge1: 0.6 }, price: { breath: -1 }, wrong: { breath: -1, footing: -1 } },
    { id: 'rush', reads: 'style', clean: { footing: 1, breath: -1 }, price: { footing: 1, blood: -1 }, wrong: { blood: -1, breath: -1 } },
  ],
  mounted: [
    { id: 'flank', reads: 'horse', clean: { footing: 1, breath: -1 }, price: { breath: -1 }, wrong: { footing: -1 } },
    { id: 'wing', reads: 'command', clean: { enemy: 0.95, mates: 0.85 }, price: {}, wrong: { enemy: 1.04 } },
    { id: 'standard', reads: 'section', clean: { mates: 0.7, edge1: 0.2 }, price: { breath: -0.5 }, wrong: { footing: -1 } },
  ],
};

/** The turns of events, once a fight between exchanges (FRAME 6.2). Their marks stay until the
 *  fight ends. Drawn from those of the fight's kind as it now is. */
export const EVENTS: FightEvent[] = [
  { id: 'gap', kinds: ['line'], answers: [
    { id: 'push', reads: 'style', clean: { footing: 2 }, price: { footing: 1, blood: -1 }, wrong: { blood: -1, second: true } },
    { id: 'close', reads: 'drill', clean: { guard: 0.3 }, price: {}, wrong: { footing: -1 } },
    { id: 'call', reads: 'command', clean: { footing: 1, fame: 1, bond: 0.1 }, price: { footing: 1 }, wrong: { mates: 1.5 } },
  ] },
  { id: 'shield', kinds: ['line', 'close'], answers: [
    { id: 'take', reads: 'exp', clean: { breath: -0.5 }, price: { footing: -1 }, wrong: { footing: -1, guard: -0.3 } },
    { id: 'half', reads: 'drill', clean: { guard: -0.2 }, price: { guard: -0.4 }, wrong: { guard: -0.4, blood: -1 } },
    { id: 'back', reads: 'section', clean: { breath: 1, footing: -1 }, price: { footing: -1 }, wrong: { footing: -2 } },
  ] },
  { id: 'centurion', kinds: ['line'], answers: [
    { id: 'place', reads: 'command', clean: { fame: 2, favour: 0.5, enemy: 1.05 }, price: { fame: 1, enemy: 1.1 }, wrong: { enemy: 1.1, blood: -1 } },
    { id: 'drag', reads: 'section', clean: { favour: 1, footing: -1 }, price: { favour: 0.5, footing: -1 }, wrong: { footing: -1, blood: -1 } },
    { id: 'on', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  { id: 'second', kinds: ['close', 'skirmish'], fx: { second: true }, answers: [
    { id: 'turn', reads: 'style', clean: { second: false }, price: { second: false, blood: -1 }, wrong: { blood: -1 } },
    { id: 'wall', reads: 'fieldcraft', clean: { second: false, exchanges: -1 }, price: { exchanges: -1 }, wrong: {} },
    { id: 'shout', reads: 'section', clean: { second: false, bond: 0.1 }, price: { second: false, mateHurt: 0.3 }, wrong: {} },
  ] },
  { id: 'begs', kinds: ['close', 'single', 'skirmish'], when: { footingAtLeast: 1 }, answers: [
    { id: 'spare', reads: 'presence', clean: { end: 'won', favour: 0.5 }, price: { end: 'won' }, wrong: { footing: -1, blood: -1 } },
    { id: 'kill', reads: 'none', clean: { end: 'won', bond: -0.05 }, price: { end: 'won', bond: -0.05 }, wrong: { end: 'won', bond: -0.05 } },
  ] },
  { id: 'crowd', kinds: ['close'], answers: [
    { id: 'calm', reads: 'lang', clean: { enemy: 0.9 }, price: {}, wrong: { enemy: 1.05 } },
    { id: 'force', reads: 'style', clean: { footing: 1 }, price: { footing: 1, blood: -1 }, wrong: { blood: -1 } },
    { id: 'wait', reads: 'section', clean: { guard: 0.3 }, price: { exchanges: 1 }, wrong: { footing: -1 } },
  ] },
  { id: 'slinger', kinds: ['skirmish', 'line'], answers: [
    { id: 'after', reads: 'fieldcraft', clean: { footing: 1, enemy: 0.95 }, price: { breath: -1 }, wrong: { blood: -1 } },
    { id: 'shoot', reads: 'sling', clean: { enemy: 0.9 }, price: { enemy: 0.95 }, wrong: {} },
    { id: 'cover', reads: 'drill', clean: { breath: 1 }, price: {}, wrong: { footing: -1 } },
  ] },
  { id: 'trees', kinds: ['skirmish'], when: { footingAtLeast: 0 }, answers: [
    { id: 'pursue', reads: 'fieldcraft', clean: { footing: 2 }, price: { footing: 1, blood: -1 }, wrong: { blood: -1, second: true } },
    { id: 'hold', reads: 'none', clean: { breath: 1 }, price: {}, wrong: {} },
  ] },
  { id: 'slips', kinds: ['single'], when: { footingAtLeast: 0 }, answers: [
    { id: 'finish', reads: 'style', clean: { footing: 2 }, price: { footing: 1 }, wrong: {} },
    { id: 'up', reads: 'presence', clean: { fame: 2 }, price: { fame: 1 }, wrong: { fame: 1, enemy: 1.05 } },
  ] },
  { id: 'army', kinds: ['single'], answers: [
    { id: 'answer', reads: 'presence', clean: { enemy: 0.95, fame: 1 }, price: {}, wrong: { enemy: 1.05 } },
    { id: 'ignore', reads: 'exp', clean: { readNext: 0.3 }, price: {}, wrong: {} },
  ] },
  { id: 'horse', kinds: ['mounted'], answers: [
    { id: 'jump', reads: 'exp', clean: { footing: -1 }, price: { footing: -1, breath: -1 }, wrong: { footing: -1, blood: -1 } },
    { id: 'hold', reads: 'horse', clean: {}, price: { blood: -1 }, wrong: { blood: -2 } },
  ] },
  { id: 'scatter', kinds: ['mounted'], when: { footingAtLeast: 0 }, answers: [
    { id: 'ride', reads: 'horse', clean: { footing: 2 }, price: { footing: 1 }, wrong: { blood: -1 } },
    { id: 'rally', reads: 'command', clean: { mates: 0.5, fame: 1 }, price: {}, wrong: {} },
  ] },
];

/** When the enemy breaks (a decisive win): what next (FRAME 6.4). Asked after `END.chance` of
 *  decisive wins: at every one it came 37 times a career, and its small bonds added up to a
 *  whole point of trust (2026-12-10, 160 careers). */
export const ENDINGS: Approach[] = [
  { id: 'pursue', reads: 'fieldcraft', clean: { fame: 1, money: 60 }, price: { fame: 0.6 }, wrong: { hurt: 1 } },
  { id: 'tend', reads: 'medicine', clean: { bond: 0.03 }, price: { bond: 0.02 }, wrong: { bond: 0.01 } },
  { id: 'strip', reads: 'exp', clean: { money: 120, bond: -0.03 }, price: { money: 60, bond: -0.03 }, wrong: { money: 30, bond: -0.03 } },
];
export const END = { chance: 0.4 };

/** Covering a mate three ways (FRAME 6.3; the author: "block the blow, or kill his man from the
 *  side, or are too late"). Step across is as before. Strike: clean his man is down and no ground
 *  given; at a price he backs off and a step is given; gone wrong he is too late, and the blow
 *  lands on the mate (lateDeath x the uncovered death chance). Shout: no ground given ever; clean
 *  the mate turns it himself; at a price a light wound; gone wrong too late. */
export const COVER = {
  strikeSlope: 1.6, strikeBase: 0.4, strikeClean: 0.7,
  shoutMid: 2.0, shoutSlope: 1.0, shoutBond: 0.5, lightWound: 0.15, lateWound: 0.3, lateDeath: 0.5, lateBond: 0.1,
};
/** When a man is driven back two steps, a new man takes his place, with his own temper. */
export const NEWMAN = { from: 2 };

export const ENEMY = { base: 1.2, perYear: 0.06, fameBurden: 190, spread: 0.3, match: 0.7, turn: 0.25, breadthLevel: 2 };
/** His kit (rules 28): "affects fights slightly, each piece trading one thing for another" (the
 *  author, 2026-12-31, "Yes to both"). Six slots; the first piece of each is the army's issue and
 *  does nothing, the other two each give one thing and take another. The numbers go on an exchange's
 *  edge, not on his strength: the enemy closes ENEMY.match of any gap in strength, so a bonus there
 *  would mostly vanish. A tenth is small beside the noise of an exchange (about half a point) and
 *  FIGHT.rps. `kinds`: in that kind of fight; `press`, `guard`, `feint`: when he makes that move;
 *  `read`: on the chance of a sure read. */
export type Slot = 'helmet' | 'body' | 'shield' | 'sword' | 'dagger' | 'boots';
export interface KitFx { kinds?: Partial<Record<Kind, number>>; press?: number; guard?: number; feint?: number; read?: number }
export interface Piece { id: string; cost: number; fx: KitFx }
export const KIT: Record<Slot, Piece[]> = {
  helmet: [{ id: 'helmet', cost: 0, fx: {} },
    { id: 'deep', cost: 90, fx: { guard: 0.15, read: -0.06 } },
    { id: 'cap', cost: 60, fx: { read: 0.06, guard: -0.12 } }],
  body: [{ id: 'mail', cost: 0, fx: {} },
    { id: 'plates', cost: 200, fx: { kinds: { close: 0.12, skirmish: -0.2 } } },
    { id: 'short', cost: 120, fx: { feint: 0.15, guard: -0.12 } }],
  shield: [{ id: 'scutum', cost: 0, fx: {} },
    { id: 'thick', cost: 60, fx: { guard: 0.15, press: -0.12 } },
    { id: 'oval', cost: 60, fx: { kinds: { skirmish: 0.15, mounted: 0.1, line: -0.1 } } }],
  sword: [{ id: 'gladius', cost: 0, fx: {} },
    { id: 'shortsword', cost: 150, fx: { kinds: { close: 0.1, line: -0.1 } } },
    { id: 'long', cost: 180, fx: { kinds: { single: 0.2, mounted: 0.1, skirmish: 0.1, close: -0.1 } } }],
  dagger: [{ id: 'pugio', cost: 0, fx: {} },
    { id: 'broad', cost: 50, fx: { kinds: { close: 0.1, single: -0.3 } } },
    { id: 'thin', cost: 50, fx: { kinds: { single: 0.3, close: -0.1 } } }],
  boots: [{ id: 'boots', cost: 0, fx: {} },
    { id: 'nails', cost: 30, fx: { kinds: { line: 0.12, skirmish: -0.1 } } },
    { id: 'soft', cost: 30, fx: { kinds: { skirmish: 0.15, close: -0.1 } } }],
};
export const SLOTS = Object.keys(KIT) as Slot[];
export const pieceOf = (id: string): Piece => SLOTS.flatMap((x) => KIT[x]).find((x) => x.id === id)!;
/** The winters the armourer has something: each slot twice. */
export const ARMOURER: Record<number, Slot> = {
  44: 'boots', 45: 'helmet', 46: 'shield', 47: 'dagger', 48: 'sword', 49: 'body',
  52: 'boots', 54: 'shield', 56: 'body', 58: 'helmet', 60: 'sword', 62: 'dagger',
};
export const TURNS: Record<Kind, Kind> = { line: 'close', single: 'close', close: 'single', skirmish: 'close', mounted: 'skirmish' };

// What a fight is worth to the section's name.
// Raised by a fifth in round 2: matched enemies mean fewer fights won, and fame had fallen behind.
export const FAME_WIN: Record<Kind, number> = { line: 0.72, single: 3.0, close: 1.44, skirmish: 0.96, mounted: 1.44 };
export const FAME = {
  tiers: [0, 20, 45, 80, 120], decisive: 1.5, cover: 0.3,
  capBefore68: 119, // tier 5 only in chapter 7 (SPEC section 8)
  missionWin: 1.0, missionLose: -4, deed: 5,
};

export const SECTION = {
  size: 7, written: 3, startSkill: 0.5, startBond: 1, skillPerSeason: 0.15, skillCap: 3,
  bondMax: 3, bondPerSeason: 0.1, bondCover: 1, bondIgnored: -0.5, bondTend: 0.5,
  attrition: 0.045, attritionCommand: 0.08, veteranSkill: 2,
  /** Rules 10 (the author, 2026-12-15: "Yes, and at least 1 other vet in the section"): the men
   *  he starts with by place in the section. Celer (2) and the first unnamed man (3, "the old
   *  hand") start as veterans; Varro (1), the rival, starts cool ("barely knows you"). */
  startVeterans: [2, 3], rival: 1, rivalBond: 0,
};

/** Years in the legions (rules 23; the author, 2026-12-24: "a counter for the length of time served in
 *  the legions for every soldier in the section ... anytime one hits 25, he gets the choice to sign on
 *  for 5 more years, or retire, and that is something you can help influence, depending how much trust
 *  you have with him"). Drawn from their own stream (`service`). Tuned, not sourced. */
export const SERVICE = {
  term: 25, more: 5,
  /** the year each founding man enlisted, by place in the section: Kaeso and Varro with the hero;
   *  Celer with "twenty years on the Rhine" by 43; the old hand; the rest 1 to 6 years in, drawn */
  enlisted: <(number | null)[]>[42, 42, 23, 27, null, null, null], founding: [1, 6] as [number, number],
  /** a replacement is a transfer, not a recruit, this often; the years behind him; the skill they
   *  brought him (as SECTION.skillPerSeason would, to a cap) */
  transfer: 0.5, transferYears: [2, 16] as [number, number], transferSkillCap: 2,
  /** how he leans when his term is up, and how likely he is then to sign on if left to himself */
  leans: { go: 0.4, torn: 0.35, stay: 0.25 } as Record<'go' | 'torn' | 'stay', number>,
  signs: { go: 0.2, torn: 0.5, stay: 0.8 } as Record<'go' | 'torn' | 'stay', number>,
  /** the hero's word moves it by this for each point of the man's trust (below nothing, against him) */
  perBond: 0.15, floor: 0.05,
  /** each later term, he is this much less likely to sign */
  tired: 0.15,
  /** left to choose and he stays: his trust; pressed to stay and he then falls: every
   *  other man's; told to go, and he goes home: every other man's (they see it can be done) */
  ownChoice: 0.5, pressedFell: -0.25, wentHome: 0.25,
  /** years beside the hero that make a retired man count, as a living one does, in the grade */
  stood: 5,
  /** from this winter a man who would go is not released (rules 24; the author, 2026-12-24: "Have any trying
   *  to retire at 25 years in the years 67 onward get held back, so it's a story point"): QUIET.held */
  heldFrom: 67,
};

// Rank (SPEC section 8): miles, immunis, tesserarius, optio, centurion, primus pilus.
export const RANKS = ['miles', 'immunis', 'tesserarius', 'optio', 'centurion', 'primus pilus'];
export const PROMOTION: { base: number; perCommand: number; perFavour: number; bribe: number; bribeCost: number; needs: (Need | null)[]; fieldAfterBattle: number } = {
  base: 0.25, perCommand: 0.05, perFavour: 0.02, bribe: 0.15, bribeCost: 2000,
  // what each step needs: [skill, level] pairs (any one of `anyOf`, all of `all`)
  needs: [
    null,
    { anyOf: [['engineering', 2], ['medicine', 2], ['letters', 2], ['fieldcraft', 2]] },
    { all: [['letters', 1], ['command', 1]] },
    { all: [['letters', 1], ['command', 2]], fame: 20 },
    { all: [['letters', 2], ['command', 3]], fame: 60, orFavour: 5, chance: 0.08 },
    { all: [['command', 4]], fame: 100, favour: 5, years: 8, chance: 0.10 },
  ],
  fieldAfterBattle: 0.12, // an officer falls and he is stepped up
};

// Money, in sesterces (tuned; SPEC section 15 lists the real figures to check).
export const MONEY = {
  savedPerYear: [300, 300, 450, 600, 6000, 25000],
  patronGift: 1500, // per fame tier, on a mission's success
  plunder: 300, census: 400000, courtCost: 1500, upkeep: 120, perChild: 60,
  trade: { min: 1000, share: 0.6, maxStake: 150000, mean: 0.20, sd: 0.25, perContact: 0.03 }, // once a winter
  buyInFavour: 3, // the census and a patron to vouch for him
  courtWhenRich: 100000, // a trader with money to spare courts a patron too
};

/** A posting's result, for the patron who asked for it (the author, 2026-12-10: "a mission done
 *  for a patron should give favour if successful; a partial success, minor favour; a failure
 *  loses favour"). Of the postings whose objective is missed, `partOfMisses` are met in part:
 *  `part.fame` and `part.money` are shares of what meeting it pays. Every posting is the patron's
 *  (he asked for them, chapter 2); Corbulo's own (`patron: 'corbulo'`) move his favour the same
 *  way. Tuned, not sourced. */
export const RESULT = { partOfMisses: 0.4, met: { favour: 1.5 }, part: { favour: 0.5, fame: 0.4, money: 0.6 }, failed: { favour: -1 } };

/** The women (the author, 2026-12-10). None in his first three years (`from`: the winter of 45).
 *  Each is met first, in a winter (told, a scene of its own), and can be tied to him only in the
 *  `offers` winters after, when he is where she is; then she is gone. The next is met `gap`
 *  winters after the last was gone or the last household ended. At every change of posting she
 *  follows him (to the posting's safe city: `follow.move` the journey, her keep `follow.upkeep`
 *  times dearer in a city, never apart from him) or makes a home where she is (her keep as it was;
 *  while he is away she may give him up, and no child is born). Tuned, not sourced. */
export const WOMAN = { from: 45, offers: 2, gap: 2, follow: { move: 200, upkeep: 1.5 } };
/** Where a woman who follows him waits: the nearest safe place to each posting. From memory,
 *  unchecked (SPEC section 15): Ara Ubiorum before it was a colony (50); Mogontiacum, the Rhine
 *  legions' base; Ostia, for a posting in Rome; Byzantium, for the Bosporan war of 49; Antioch, the
 *  governor of Syria's city; Caesarea, the procurator's. Britain's is Camulodunum, the colony,
 *  which was not safe in 60. */
export const SAFE_CITY: Record<string, string> = {
  britain: 'Camulodunum', gannascus: 'Ara Ubiorum', messalina: 'Ostia', bosporus: 'Byzantium',
  chatti: 'Mogontiacum', gorneae: 'Antioch', cumanus: 'Caesarea', felix: 'Caesarea', artaxata: 'Antioch',
  civilwar: 'Verona',
};

export const HOUSEHOLD = { childPerYear: 0.2, maxChildren: 3, lostIfBroke: 0.25,
  // a posting abroad can leave her behind: each winter he is away from her, she may give him up
  // (estranged, not lost: her children are still his). Was lostAbroad 0.05 (lost) in the kill gate.
  // 0.10 left the first woman his at 69 in 13-26% of careers; 0.04 gives 33-44% (target 35-55%,
  // npm run reach, 800 careers a policy).
  estrangedAbroad: 0.04,
  // beside him (she followed, or he is posted where her home is), only the threads' slights can
  // drive her off: this, per slight, each winter. Without it a woman who followed was never
  // estranged, and the slights meant nothing to her (reach, rules 8: the first woman his at 69 in
  // 56-75% of the careers that followed)
  estrangedNear: 0.04,
  revoltLost: 0.75, revoltGoLost: 0.25,
  women: 3,             // met over the career, taken or not; one household at a time (FRAME-ways-and-threads question 4; rules 8)
  grownBy: 50,          // a child born by then is grown in 69
};

// fightXp and winXp: what a fight teaches the style he fought in. Halving them with the
// experience by kind (FRAME-experience-and-loss) was tried and taken back: drill stayed the best
// style in 51% of the generalist's fights either way, and the climber and moneymaker, who grow
// drill in the field, lost 7 and 9 points of survival (800 careers each).
export const TRAIN = { legionDrill: 0.5, legionDrillTo: 2, actions: 2, actionsImmunis: 3, perAction: 0.45, bgMult: 1.3, languageLocal: 0.5, languagePassive: 0.2, fightXp: 0.04, winXp: 0.02,
  commandPerSeason: 0.05, fieldcraftSkirmish: 0.05 };

export const ENVY = { perTier: 0.02, fromTier: 3, disgrace: 0.05, presence: 0.15,
  rivalShield: 0.15 };  // per point of the rival's favour: his men keep the jealous officers off

// ---- the frame of 2026-12-09 (docs/FRAME-ways-and-threads.md): ways through a mission and the
// threads' effects. Tuned, not sourced.

export type Way = 'force' | 'craft' | 'people';
export const WAYS: Way[] = ['force', 'craft', 'people'];
/** The three ways through a posting (FRAME 1). Each way's score is set against the posting's
 *  difficulty plus its WAY_SHIFT; `fame` scales the posting's fame when met. */
export const WAY = {
  force: { fame: 1.25, kindWeight: 1.0, sectionWeight: 0.6 },
  craft: { fame: 1.0 },
  people: { fame: 0.6, contact: 1.2, favour: 0.6, favourFrom: 2, lad: 1.2, presence: 0.6,
    needFavour: 3, needBond: 1.5, spendFavour: 1.5, spendBond: 1 },
  extraFight: 1,         // by force: one more fight in the posting's last season
};
/** Per posting and way: a shift of the difficulty, so the missions are not made easier for
 *  everyone (FRAME question 2) and each way is the best for some builds and not most (FRAME 1).
 *  Set by measurement (KILLGATE, round 3; tools/_calib.mjs is not kept: the gate re-measures). */
export const WAY_SHIFT: Record<string, Record<Way, number>> = {
  gannascus: { force: -0.59, craft: 0.53, people: -0.32 }, messalina: { force: 0.75, craft: 0.86, people: 0.86 },
  bosporus: { force: 0.67, craft: 0.31, people: 0.46 }, chatti: { force: 0.10, craft: 0.47, people: -0.11 },
  gorneae: { force: 2.16, craft: 0.40, people: 1.08 }, cumanus: { force: 0.61, craft: -0.07, people: -0.16 },
  felix: { force: -0.15, craft: 1.10, people: -0.02 }, artaxata: { force: 1.07, craft: 1.12, people: 1.48 },
};

/** Contacts (FRAME 2): warmth 0-3. A met objective makes him 1; a winter letter +1; used for a
 *  way, back to 0. In 69 a contact counts at warmth >= impactFrom. Once a career a warm contact
 *  saves him from disgrace, and is spent. */
/** The places a posting goes, each with one man who can open a door there. */
export const CONTACT_IDS = ['corbulo', 'rome', 'bosporus', 'germany', 'armenia', 'judaea', 'paulinus'];
export const CONTACT = { met: 1, letter: 1, max: 3, impactFrom: 2, rescueFrom: 2 };

/** The men's own threads (FRAME 2): a man at bond wantFrom wants something of him; tending him
 *  while it is open meets it, and he is owed: once he takes a blow meant for him, and in 69 he
 *  stands with him. A man whose bond falls below grudgeBelow holds a grudge. */
export const LADS = {
  links: { greek: 0.20, celtic: 0.15, germanic: 0.15, aramaic: 0.08 } as Record<Lang, number>,
  wantFrom: 2, grudgeBelow: 0,
};

/** The rival patron (FRAME question 6): he appears when the patron's favour reaches `appears`;
 *  favour with one costs `seesaw` with the other. */
export const RIVAL = { appears: 3, seesaw: 0.5 };

/** Extra jobs pay in favour and contacts, not only fame (FRAME 4). */
export const EXTRAS = { favour: 0.5, contact: 1 };

// The four backgrounds (SPEC section 12). Starting levels and what grows faster.
export const BACKGROUNDS: Record<string, Background> = {
  farmer:   { start: { engineering: 1, drill: 0.5 }, fast: ['engineering', 'drill'], endurance: 0.3 }, // chance a fight finds him with a wound to spare
  gaul:     { start: { celtic: 1, letters: 1 }, fast: ['celtic', 'letters'] },
  camp:     { start: { germanic: 1, drill: 1, spear: 0.5, swimming: 1 }, fast: ['drill', 'germanic'], favour: 1 },
  // the freedman's endurance (rules 13, the author 2026-12-17: "Give him more"): he was alive in 69
  // 56.7% of careers against the camp's 70.4 and the farmer's 64.5 (5,600 careers a background);
  // a wound to spare, as the farmer has, brings him to the farmer's (KILLGATE round 15)
  freedman: { start: { greek: 1, knife: 1, presence: 0.5 }, fast: ['knife', 'presence'], missionBonus: { messalina: 0.8 }, endurance: 0.3 },
};

// Campaign segments: where the section is, what the fighting is like.
// `fights`: the season's fights before its duties (rules 5): raised about a tenth (3 -> 3.4 in
// Britain) so that, with the fights the duties spare and the ambushes they bring, a career fights
// as many as it did under rules 4 (KILLGATE round 6).
export const SEGMENTS: Record<string, Segment> = {
  britannia: { lang: 'celtic', danger: 0.9, fights: 3.4, kinds: { line: 0.45, single: 0.15, close: 0.15, skirmish: 0.15, mounted: 0.10 }, plunder: true },
  garrison:  { lang: 'celtic', danger: 0.8, fights: 1.7, kinds: { line: 0.3, close: 0.2, skirmish: 0.4, single: 0.1 } },
  revolt:    { lang: 'celtic', danger: 1.3, fights: 3.3, kinds: { line: 0.6, close: 0.2, single: 0.1, skirmish: 0.1 }, plunder: true },
  // 61, the season after the battle (rules 22, FRAME-chapter6 R1): fire and sword against tribes that
  // will not come in, and the famine (Annals 14.38). Read in place of `revolt`'s numbers in 61; the
  // place, its duties and its words stay the revolt's
  reckoning: { lang: 'celtic', danger: 1.1, fights: 2.4, kinds: { skirmish: 0.5, close: 0.4, single: 0.1 }, plunder: true },
  quiet:     { lang: 'celtic', danger: 0.5, fights: 0.6, kinds: { close: 0.4, skirmish: 0.4, line: 0.2 } },
  transit:   { lang: null, danger: 0.5, fights: 0.6, kinds: { close: 0.5, skirmish: 0.5 } }, // 67, northern Italy (rules 24)
  civilwar:  { lang: null, danger: 1.1, fights: 2.2, kinds: { line: 0.6, close: 0.3, single: 0.1 } },
};

// The eight postings of chapters 2-5 (SPEC section 4). obj: what the real objective needs
// (style, skill or language levels, weighted). contact: what success leaves behind.
// Felix and Artaxata, 2026-12-09: Judaea under Felix was knife work against the sicarii and
// little glory; Artaxata opened its gates to Corbulo in 58. Danger 1.2/1.3 and fame 12/14 became
// 1.3/1.1 and 8/18: with the old numbers always taking Felix was best for every policy (choices,
// 5,600 careers); now each is best for some. Tuned, not sourced.
export const MISSIONS: Record<string, Mission> = {
  gannascus: { ch: 2, lang: 'germanic', danger: 1.1, fights: 2, kinds: { close: 0.5, skirmish: 0.3, single: 0.2 }, obj: { germanic: 1, fieldcraft: 1, knife: 1 }, diff: 3.0, contact: 'corbulo', money: 2000, fame: 10, patron: 'corbulo' },
  messalina: { ch: 2, lang: 'greek', danger: 0.7, fights: 1, kinds: { close: 0.8, single: 0.2 }, obj: { presence: 1.2, letters: 1, greek: 0.8 }, diff: 2.9, contact: 'rome', money: 5000, fame: 8, intrigue: 0.12 },
  bosporus:  { ch: 3, lang: 'greek', danger: 1.2, fights: 3, kinds: { line: 0.4, mounted: 0.4, skirmish: 0.2 }, obj: { command: 1.2, greek: 0.8, presence: 0.6 }, diff: 3.2, contact: 'bosporus', money: 6000, fame: 10, ala: true },
  chatti:    { ch: 3, lang: 'germanic', danger: 1.1, fights: 3, kinds: { skirmish: 0.45, close: 0.35, single: 0.2 }, obj: { fieldcraft: 1.2, germanic: 1, swimming: 0.4 }, diff: 3.0, contact: 'germany', money: 3000, fame: 10 },
  gorneae:   { ch: 4, lang: 'greek', danger: 1.3, fights: 3, kinds: { line: 0.5, close: 0.3, single: 0.2 }, obj: { engineering: 1, presence: 0.6, greek: 0.4, command: 0.6 }, diff: 3.0, contact: 'armenia', money: 3000, fame: 12, intrigue: 0.08, wall: true },
  cumanus:   { ch: 4, lang: 'aramaic', danger: 1.0, fights: 2, kinds: { close: 0.7, line: 0.3 }, obj: { aramaic: 1.2, greek: 0.6, presence: 0.8 }, diff: 3.2, contact: 'judaea', money: 2500, fame: 9 },
  felix:     { ch: 5, lang: 'aramaic', danger: 1.3, fights: 3, kinds: { close: 0.8, single: 0.2 }, obj: { aramaic: 1.2, fieldcraft: 0.6, knife: 0.8 }, diff: 4.6, contact: 'judaea', money: 4000, fame: 8 },
  artaxata:  { ch: 5, lang: 'greek', danger: 1.1, fights: 3, kinds: { line: 0.4, skirmish: 0.3, single: 0.1, mounted: 0.2 }, obj: { fieldcraft: 1, engineering: 1, swimming: 0.3, command: 0.6 }, diff: 4.2, contact: 'corbulo', money: 12000, fame: 18, patron: 'corbulo', ala: true, wall: true },
};
export const MISSION_PAIRS: Record<number, [string, string]> = { 2: ['gannascus', 'messalina'], 3: ['bosporus', 'chatti'], 4: ['gorneae', 'cumanus'], 5: ['felix', 'artaxata'] };
// sectionWeight multiplies the section's strength: the sum of each living lad's skill times
// his bond factor, over the section's size (about 0.3 for a green section, 3 for veterans).
export const OBJECTIVE = { slope: 1.2, sectionWeight: 0.3, rankWeight: 0.3 };

// The career, season by season (SPEC section 3). A year is a campaign season and a winter.
// Chapters 2-5 are filled with the chosen posting at run time.
export const TIMELINE: Step[] = [
  { y: 42, ch: 0, seg: null },
  { y: 43, ch: 1, seg: 'britannia', crossing: true, river: true },
  { y: 44, ch: 1, seg: 'britannia' }, { y: 45, ch: 1, seg: 'britannia' }, { y: 46, ch: 1, seg: 'britannia' },
  { y: 47, ch: 2, mission: 1 }, { y: 48, ch: 2, mission: 2 },
  { y: 49, ch: 3, mission: 1 }, { y: 50, ch: 3, mission: 2 },
  { y: 51, ch: 4, mission: 1 }, { y: 52, ch: 4, mission: 2 },
  { y: 53, ch: 4, seg: 'garrison' }, { y: 54, ch: 4, seg: 'garrison' }, { y: 55, ch: 4, seg: 'garrison' }, { y: 56, ch: 4, seg: 'garrison' },
  { y: 57, ch: 5, mission: 1 }, { y: 58, ch: 5, mission: 2 }, { y: 59, ch: 5, mission: 3 },
  { y: 60, ch: 6, seg: 'revolt', deed: 'mona', revolt: true }, { y: 61, ch: 6, seg: 'revolt', battle: true },
  // the quiet years (rules 24, FRAME-quiet): 62, 66 and 67 played, 63-65 told
  { y: 62, ch: 6.5, seg: 'quiet' }, { y: 63, ch: 6.5, seg: 'quiet', told: true }, { y: 64, ch: 6.5, seg: 'quiet', told: true },
  { y: 65, ch: 6.5, seg: 'quiet', told: true }, { y: 66, ch: 6.5, seg: 'quiet' }, { y: 67, ch: 6.5, seg: 'transit', corbuloFalls: true },
  { y: 68, ch: 7, seg: 'civilwar' }, { y: 69, ch: 7, seg: 'civilwar', finale: true },
];
/** A deed of the season, a hidden roll on its key (the river's is a choice since rules 12: RIVER.night). */
export const DEEDS: Record<string, Key> = { mona: 'swimming' };
/** `decoration`: the chance a deed brings one (Mona's roll, and the river's night since rules 12: FightFx.deed). */
export const DEED = { chanceAt1: 0.5, perLevel: 0.15, risk: 0.04, decoration: 0.3 };

// The rumours of 60 (chapter 6): who hears what the Iceni and Trinovantes are saying, and in time.
// Success: fame, the household warned (its loss chance halved), the governor's thanks.
/** `contact`: each point of Camulorix's warmth (contact `britain`, rules 14) counts as this much
 *  toward hearing them: a Briton who trusts him tells him. 0.5 made them nearly sure (91.6% heard
 *  in time against 79.0% without him, KILLGATE round 16); halved by the author ("Halve it", rules
 *  15) so they stay a test. Tuned, not sourced. */
export const RUMOURS: { obj: Partial<Record<Key, number>>; diff: number; slope: number; fame: number; warned: number; favour: number; contact: number } = { obj: { celtic: 1.0, fieldcraft: 0.5, presence: 0.5 }, diff: 2.5, slope: 1.2, fame: 6, warned: 0.5, favour: 1, contact: 0.25 };

// Corbulo's fall (67): his men are watched. Since rules 24 the risk is on the answer (QUIET.corbulo): the
// roll is made only with `quietyears` off, and the patron's shield is what the two share.
export const CORBULO_FALL = { favourFrom: 3, risk: 0.15, patronShield: 0.10, presence: 0.02 };

// Chapter 7 (SPEC section 11): the impact that can change history.
export const FINALE: {
  impact: Record<'famePer' | 'veteran' | 'rank' | 'contact' | 'keyFight' | 'patronFavour' | 'presence' | 'command' | 'owed' | 'grownChild', number>;
  contacts: Record<Cand, string[]>; threshold: { otho: number; patron: number; vespasianPart: number }; slope: number;
  keyFight: Record<Cand, [Kind, number]>; switchRisk: number; switchImpact: number;
  loserDeath: Record<'otho' | 'patron', number>; loserDisgrace: Record<'otho' | 'patron', number>; contactShield: number;
  favourCap: number; centurion: number; rivalFrom: number; rivalSpares: number;
} = {
  impact: { famePer: 40, veteran: 0.45, rank: 0.35, contact: 1.0, keyFight: 1.0, patronFavour: 0.35, presence: 0.3, command: 0.2, owed: 0.4, grownChild: 0.5 },
  contacts: { otho: ['rome', 'paulinus'], vespasian: ['judaea', 'bosporus'], patron: ['corbulo', 'armenia'] },
  // otho 8.5 until rules 22: Paulinus made a second contact for him in about nine careers in ten, worth
  // a point, and took the road from 40% to over 50% for its best style; the point is now needed
  // 9.5 and 12 until rules 25: the last fight was never won, so its point was never earned; now it is.
  // 10.5 and 13 in rules 25: Brixellum gives Otho's man up to a point more, and the author's aim is about
  // 20-25% for strong play on its better road ("Yes to all seven, go ahead")
  threshold: { otho: 11.5, patron: 14.0, vespasianPart: 7.0 }, slope: 1.5,
  keyFight: { otho: ['line', 1.4], vespasian: ['line', 1.3], patron: ['close', 1.5] },
  switchRisk: 0.10, switchImpact: -1,
  loserDeath: { otho: 0.12, patron: 0.40 }, loserDisgrace: { otho: 0.05, patron: 0.30 }, contactShield: 0.10,
  // rules 26 (FRAME-chapter7 R8, R9). Favour alone does not make an emperor: no more than this much of it
  // counts. Vitellius has the bravest centurions of Otho's side killed (Histories 2.60): `centurion`
  // times the risk of death, unless the rival patron, his man, thinks this much of him
  favourCap: 10, centurion: 2, rivalFrom: 2, rivalSpares: 0.25,
};

// The grade at the end of 69 (or at death or discharge).
export const GRADE = {
  alive: 20, throneWon: 15, throneLate: 7.5, // throneLate (rules 25): Vespasian's throne, for a man who came to him after another
  throneChanged: 25, partPlayed: 5,
  rank: 4, decoration: 2, decorationsCap: 10,
  writtenLad: 3, otherVeteran: 1, household: 6, child: 1, // writtenLad: each of the six named men (FRAME question 7)
  wealthPer: 40000, wealthCap: 10, equestrian: 12, contact: 1, contactsCap: 6,
  fameTier: 3, // per tier above the first: the section's name is the career
  ending: <Record<string, number>>{ alive: 1.0, broken: 0.7, killed: 0.5, disgraced: 0.2 },
};

// ---- not in the kill-gate model: what the player is shown (no effect on the rules) ----------

// The read of the enemy's next move when it is not sure (DESIGN 6.1). The model either reads the
// move (sure) or does not; the player is shown more. When the read is not sure, it is "likely"
// (one move, right this often) or "one of two" (the true move and another). Drawn from its own
// stream, so the model's draws are untouched. Tuned at calibration, measured by the reader bot.
export const READ = { likely: 0.5, likelyRight: 0.67 };

// ---- the campaign season's beats (FRAME-decisions-and-prose 5, rules 5) ----------------------

/** A duty of the season: drawn from the deck of the place (`places`: SEGMENTS keys), two a season
 *  outside a posting; none repeats until the place's deck is spent. A duty done well can spare
 *  the section a fight (`avoid`) or start the next one a step up (`next`); one gone wrong can
 *  bring an ambush on. The fight count is held near what it was (KILLGATE round 6). */
export interface Duty { id: string; places: string[]; answers: Approach[] }
export const DUTIES: Duty[] = [
  { id: 'ford', places: ['britannia', 'revolt', 'civilwar'], answers: [
    { id: 'rope', reads: 'swimming', clean: { fame: 0.5, next: 1 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'bridge', reads: 'engineering', clean: { fame: 0.3, learn: { engineering: 0.1 } }, price: {}, wrong: { ambush: true } },
    { id: 'upstream', reads: 'fieldcraft', clean: { avoid: true }, price: {}, wrong: { ambush: true } },
  ] },
  { id: 'forage', places: ['britannia', 'garrison', 'revolt', 'quiet', 'transit'], answers: [
    { id: 'barter', reads: 'lang', clean: { avoid: true, money: 30 }, price: {}, wrong: { ambush: true } },
    { id: 'take', reads: 'command', clean: { money: 60, bond: 0.02 }, price: { money: 20 }, wrong: { ambush: true } },
    { id: 'range', reads: 'fieldcraft', clean: { next: 1, learn: { fieldcraft: 0.1 } }, price: {}, wrong: { hurt: 1 } },
  ] },
  { id: 'watch', places: ['britannia', 'garrison', 'revolt', 'quiet', 'transit', 'civilwar'], answers: [
    { id: 'still', reads: 'drill', clean: { next: 1 }, price: {}, wrong: { ambush: true } },
    { id: 'rounds', reads: 'command', clean: { bond: 0.03, next: 1 }, price: {}, wrong: { bond: -0.03 } },
    { id: 'listen', reads: 'fieldcraft', clean: { next: 1, fame: 0.3 }, price: {}, wrong: { ambush: true } },
  ] },
  { id: 'fort', places: ['britannia', 'garrison', 'revolt', 'civilwar'], answers: [
    { id: 'ditch', reads: 'engineering', clean: { next: 1, fame: 0.3 }, price: { learn: { engineering: 0.05 } }, wrong: { hurt: 1 } },
    { id: 'drive', reads: 'command', clean: { fame: 0.3, bond: -0.03 }, price: { bond: -0.03 }, wrong: { ambush: true } },
    { id: 'share', reads: 'section', clean: { bond: 0.05 }, price: {}, wrong: { hurt: 1 } },
  ] },
  { id: 'village', places: ['britannia', 'garrison', 'revolt', 'quiet'], answers: [
    { id: 'headman', reads: 'lang', clean: { avoid: true, fame: 0.5 }, price: {}, wrong: { ambush: true } },
    { id: 'search', reads: 'fieldcraft', clean: { fame: 0.3, money: 40 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'example', reads: 'command', clean: { fame: 0.5, next: 1, bond: -0.03 }, price: { bond: -0.05 }, wrong: { ambush: true, bond: -0.05 } },
  ] },
  { id: 'prisoner', places: ['britannia', 'revolt', 'civilwar'], answers: [
    { id: 'question', reads: 'lang', clean: { fame: 0.3 }, price: {}, wrong: { ambush: true } },
    { id: 'tend', reads: 'medicine', clean: { fame: 0.3, bond: 0.02 }, price: {}, wrong: {} },
    { id: 'hurry', reads: 'drill', clean: { next: 1 }, price: {}, wrong: { hurt: 1 } },
  ] },
  { id: 'march', places: ['britannia', 'revolt', 'civilwar'], answers: [
    { id: 'pace', reads: 'drill', clean: { fame: 0.3 }, price: {}, wrong: { hurt: 1 } },
    { id: 'feet', reads: 'medicine', clean: { bond: 0.04 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'screen', reads: 'fieldcraft', clean: { next: 1 }, price: {}, wrong: { ambush: true } },
  ] },
  { id: 'despatch', places: ['garrison', 'quiet', 'transit', 'civilwar'], answers: [
    { id: 'ride', reads: 'horse', clean: { fame: 0.3 }, price: {}, wrong: { hurt: 1 } },
    { id: 'road', reads: 'fieldcraft', clean: { fame: 0.3, next: 1 }, price: {}, wrong: { ambush: true } },
    { id: 'copy', reads: 'letters', clean: { fame: 0.3, learn: { letters: 0.1 } }, price: {}, wrong: { fame: -0.5 } },
  ] },
  { id: 'fever', places: ['garrison', 'quiet', 'transit'], answers: [
    { id: 'nurse', reads: 'medicine', clean: { bond: 0.05 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'surgeon', reads: 'letters', clean: { bond: 0.03, fame: 0.3 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'move', reads: 'engineering', clean: { bond: 0.03, learn: { engineering: 0.05 } }, price: {}, wrong: { mateHurt: 0.3 } },
  ] },
  { id: 'stores', places: ['garrison', 'quiet', 'transit'], answers: [
    { id: 'ledger', reads: 'letters', clean: { fame: 0.3, money: 50 }, price: {}, wrong: { fame: -0.5 } },
    { id: 'clerk', reads: 'presence', clean: { money: 80 }, price: { money: 20 }, wrong: { fame: -0.5 } },
    { id: 'night', reads: 'knife', clean: { money: 120, bond: 0.03 }, price: { money: 40 }, wrong: { hurt: 1, fame: -1 } },
  ] },
  { id: 'tribute', places: ['garrison', 'quiet'], answers: [
    { id: 'count', reads: 'letters', clean: { fame: 0.3 }, price: {}, wrong: { fame: -0.5 } },
    { id: 'talk', reads: 'lang', clean: { avoid: true, fame: 0.3 }, price: {}, wrong: { ambush: true } },
    { id: 'escort', reads: 'drill', clean: { next: 1 }, price: {}, wrong: { ambush: true } },
  ] },
  { id: 'pickets', places: ['civilwar'], answers: [
    { id: 'hail', reads: 'presence', clean: { avoid: true, fame: 0.5 }, price: {}, wrong: { ambush: true } },
    { id: 'slip', reads: 'fieldcraft', clean: { next: 1 }, price: {}, wrong: { ambush: true } },
    { id: 'drive', reads: 'style', clean: { fame: 0.5, next: 1 }, price: {}, wrong: { hurt: 1 } },
  ] },
];
/** Two duties a season outside a posting; an ambush is a skirmish begun `ambushFooting` down.
 *  A duty never moves the patron's favour (FRAME 5 lists fame, money, trust, a skill, a wound, an
 *  edge): with favour 0.5 to 1, nearly thirty duties a career raised "history changed" in
 *  chapter 7 by 9 to 21 points, and still by 6 to 8 at 0.2 to 0.3 (KILLGATE round 6). */
export const DUTY = { perSeason: 2, ambushFooting: -1 };

/** A night in camp (FRAME 5): every second year, one beat about one man of the section. */
export interface Night { id: string; answers: Approach[] }
export const NIGHTS: Night[] = [
  { id: 'dice', answers: [
    { id: 'settle', reads: 'command', clean: { man: 0.3, bond: 0.02 }, price: { man: 0.1 }, wrong: { man: -0.2 } },
    { id: 'laugh', reads: 'presence', clean: { bond: 0.04 }, price: {}, wrong: { man: -0.2 } },
    { id: 'pay', reads: 'none', cost: 100, clean: { man: 0.4 }, price: { man: 0.4 }, wrong: { man: 0.4 } },
  ] },
  { id: 'letter', answers: [
    { id: 'write', reads: 'letters', clean: { man: 0.5, learn: { letters: 0.05 } }, price: { man: 0.3 }, wrong: { man: 0.1 } },
    { id: 'listen', reads: 'presence', clean: { man: 0.3 }, price: { man: 0.1 }, wrong: {} },
  ] },
  { id: 'fear', answers: [
    { id: 'drill', reads: 'drill', clean: { man: 0.2, manSkill: 0.3 }, price: { manSkill: 0.15 }, wrong: { man: -0.1 } },
    { id: 'talk', reads: 'presence', clean: { man: 0.4 }, price: { man: 0.2 }, wrong: {} },
    { id: 'leave', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  { id: 'fire', answers: [
    { id: 'story', reads: 'presence', clean: { bond: 0.04, fame: 0.2 }, price: { bond: 0.02 }, wrong: {} },
    { id: 'listen', reads: 'section', clean: { bond: 0.03 }, price: { bond: 0.01 }, wrong: {} },
    { id: 'sleep', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  { id: 'sick', answers: [
    { id: 'nurse', reads: 'medicine', clean: { man: 0.4 }, price: { man: 0.2, manSkill: -0.15 }, wrong: { manSkill: -0.3 } },
    { id: 'surgeon', reads: 'letters', clean: { man: 0.2 }, price: { manSkill: -0.15 }, wrong: { manSkill: -0.3 } },
  ] },
  { id: 'theft', answers: [
    { id: 'judge', reads: 'command', clean: { bond: 0.04 }, price: { man: -0.1 }, wrong: { man: -0.3, bond: -0.02 } },
    { id: 'alibi', reads: 'none', clean: { man: 0.5, favour: -0.3 }, price: { man: 0.5, favour: -0.3 }, wrong: { man: 0.5, favour: -0.3 } },
    { id: 'report', reads: 'letters', clean: { favour: 0.2, man: -0.4 }, price: { man: -0.4 }, wrong: { man: -0.4, bond: -0.02 } },
  ] },
];
/** The night comes in even years, at the season's end, about a man drawn from the living. */
export const NIGHT = { every: 2 };

// ---- the crossing (FRAME-prologue P3-P6, rules 11) --------------------------------------------

/** The crossing, spring 43: from the Rhine to a beach in Britain, four beats asked once each, in
 *  order, before the first season's duties (the author, 2026-12-15: "make the crossing choices
 *  rules"). Every career passes through them. `man`: the man the beat is about ('rival' Varro,
 *  SECTION.rival; 'any' one drawn from the living); `danger` sets the odds as a duty's does.
 *  The refusal to sail is where the young tribune, the patron, first sees him (`favour`). A beat's
 *  `next` carries to the season's first fight; `ambush` is a skirmish then and there. Effects are
 *  a duty's size: the crossing moves the start of the career, not the career. */
export interface Moment {
  id: string; man?: 'rival' | 'any' | 'friend' | 'vet'; danger: number; answers: Approach[];
  /** a section moment's (rules 13): asked only while its man lives (a dead man is never in a scene) */
  alone?: boolean;
  /** a read-back (rules 13): if the moment `id` was answered `a`, this one's danger moves by `danger` */
  after?: { id: string; a: string; danger: number };
  /** rules 14: below this patron's favour the tribune does not know his face, and the moment's
   *  favour is not given (the centurion sends him instead) */
  favourFrom?: number;
  /** rules 14: the contact a moment's warmth goes to (made if he has not got it) */
  contact?: string;
  /** rules 14: asked only while the woman he met here is still his to lose (data.ts WOMAN) */
  woman?: string;
  /** rules 24: a patron with favour enough takes this much off the chance of disgrace (CORBULO_FALL) */
  shielded?: boolean;
  /** rules 16: if its man (the rival) is dead, the moment is about any man left */
  orAny?: boolean;
}
export const CROSSING: Moment[] = [
  // P3 the road to the sea: a man's feet have gone, and the column will not wait
  { id: 'road', man: 'any', danger: 1, answers: [
    { id: 'carry', reads: 'drill', clean: { man: 0.4, fame: 0.3 }, price: { man: 0.3 }, wrong: { man: 0.2, hurt: 1 } },
    { id: 'bind', reads: 'medicine', clean: { man: 0.3, learn: { medicine: 0.1 } }, price: { man: 0.1 }, wrong: { manSkill: -0.3 } },
    { id: 'leave', reads: 'none', clean: { fame: 0.3, man: -0.3 }, price: { fame: 0.3, man: -0.3 }, wrong: { fame: 0.3, man: -0.3 } },
  ] },
  // P4 they will not sail (Dio 60.19): the tribune is watching the men go down to the boats
  { id: 'refusal', man: 'rival', danger: 1, answers: [
    { id: 'stand', reads: 'section', clean: { bond: 0.04 }, price: { bond: 0.02 }, wrong: {} },
    { id: 'shout', reads: 'presence', clean: { favour: 0.5, fame: 0.5 }, price: { favour: 0.3 }, wrong: { bond: -0.02, man: -0.3 } },
    { id: 'quiet', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  // P5 the Ocean: a man of the section goes over the side
  { id: 'ocean', man: 'any', danger: 1.2, answers: [
    { id: 'dive', reads: 'swimming', clean: { man: 0.5, fame: 0.5, learn: { swimming: 0.1 } }, price: { man: 0.4, hurt: 1 }, wrong: { manSkill: -0.3, hurt: 1 } },
    { id: 'line', reads: 'command', clean: { man: 0.3, bond: 0.02 }, price: { man: 0.2 }, wrong: { manSkill: -0.3 } },
    { id: 'hold', reads: 'drill', clean: { next: 1, man: -0.2 }, price: { man: -0.2 }, wrong: { man: -0.3 } },
  ] },
  // P6 the beach (Dio 60.19: no one opposed the landing; the Britons were in the marshes and forests)
  { id: 'beach', danger: 1, answers: [
    { id: 'dig', reads: 'engineering', clean: { fame: 0.3, next: 1, learn: { engineering: 0.1 } }, price: { learn: { engineering: 0.05 } }, wrong: { hurt: 1 } },
    { id: 'forage', reads: 'fieldcraft', clean: { fame: 0.3, learn: { celtic: 0.2 } }, price: { learn: { celtic: 0.05 } }, wrong: { ambush: true } },
    { id: 'watch', reads: 'drill', clean: { next: 1, bond: 0.02 }, price: {}, wrong: { fame: -0.3 } },
  ] },
];

// ---- chapter 1: the river (FRAME-chapter1 C2-C5, rules 12) ---------------------------------

/** The river, 43: the night before it, the river itself (the first key fight), the marsh after
 *  the Thames, and Camulodunum. The river is the season's second fight, fixed, in place of one
 *  drawn (the first fight of 43 stays drawn: Dio has two actions before the river). The night's
 *  swim replaces the hidden swimming roll of "the medway" deed. Camulodunum's first answer opens
 *  only if the tribune knows his face (`needFavour`: the refusal's favour, or a camp-born son's
 *  father's name); its second only while Kaeso lives. Effects are a duty's size, as the crossing's. */
export const RIVER: Record<'night' | 'marsh' | 'emperor', Moment> = {
  night: { id: 'night', danger: 1.2, answers: [
    { id: 'swim', reads: 'swimming', clean: { deed: true }, price: { fame: 0.5 }, wrong: { hurt: 1 } },
    { id: 'ready', reads: 'command', clean: { next: 1, bond: 0.02 }, price: { next: 1 }, wrong: {} },
    { id: 'sleep', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  marsh: { id: 'marsh', danger: 1.1, answers: [
    { id: 'follow', reads: 'fieldcraft', clean: { fame: 0.5, learn: { fieldcraft: 0.1 } }, price: { mateHurt: 0.3 }, wrong: { ambush: true } },
    { id: 'hold', reads: 'section', clean: { bond: 0.03 }, price: {}, wrong: { mateHurt: 0.3 } },
    { id: 'report', reads: 'letters', clean: { favour: 0.3, fame: 0.3 }, price: {}, wrong: { fame: -0.3 } },
  ] },
  emperor: { id: 'emperor', man: 'friend', danger: 1, answers: [
    { id: 'forward', reads: 'presence', needFavour: 0.3, clean: { favour: 0.5, fame: 0.5 }, price: { favour: 0.3 }, wrong: { fame: -0.3 } },
    { id: 'friend', reads: 'none', needsMan: true, clean: { man: 0.5 }, price: { man: 0.5 }, wrong: { man: 0.5 } },
    { id: 'ranks', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
};
// ---- the section's first scenes (FRAME-section, approved 2026-12-17, rules 13) ---------------

/** Six moments, two a man, one a season at the season's end, 44-46 (before Camulodunum's place in
 *  43, after the night in camp): Kaeso the friend, Varro the rival, Celer the veteran. A dead
 *  man's is skipped (`alone`). The second of each man's reads the first (`after`): Kaeso tells you
 *  before the men come if you wrote his mother the truth; Varro waits to be reported if you
 *  exposed him to the centurion. Effects are a duty's size, as the crossing's: trust, a skill
 *  learned, money, a wound, a man's skill. Tuned, not sourced. */
export const SECTION_MOMENTS: Record<number, Moment[]> = {
  44: [
    // K1: Kaeso cannot write; his mother is to hear he is well, and he is not
    { id: 'letter', man: 'friend', alone: true, danger: 1, answers: [
      { id: 'says', reads: 'letters', clean: { man: 0.4, learn: { letters: 0.05 } }, price: { man: 0.3 }, wrong: { man: 0.1 } },
      { id: 'truth', reads: 'letters', hard: 0.5, clean: { man: 0.6, learn: { letters: 0.1 } }, price: { man: 0.3 }, wrong: { man: -0.2 } },
      { id: 'clerk', reads: 'none', cost: 20, clean: {}, price: {}, wrong: {} },
    ] },
    // V1: the centurion's runner for the winter, between you and Varro
    { id: 'runner', man: 'rival', alone: true, danger: 1, answers: [
      { id: 'beat', reads: 'drill', clean: { fame: 0.5, man: -0.2 }, price: { man: -0.2 }, wrong: { fame: -0.3, man: -0.1 } },
      { id: 'yield', reads: 'section', clean: { man: 0.3, bond: 0.03 }, price: { man: 0.2, bond: 0.01 }, wrong: { man: 0.1 } },
      { id: 'expose', reads: 'command', hard: 0.3, clean: { fame: 0.6, man: -0.5 }, price: { man: -0.5 }, wrong: { fame: -0.3, man: -0.5, bond: -0.02 } },
    ] },
  ],
  45: [
    // C1: Celer offers the knife, for your winter evenings
    { id: 'knife', man: 'vet', alone: true, danger: 1, answers: [
      { id: 'learn', reads: 'knife', clean: { learn: { knife: 0.25 }, man: 0.2 }, price: { learn: { knife: 0.15 } }, wrong: { learn: { knife: 0.05 } } },
      { id: 'rhine', reads: 'presence', clean: { man: 0.5 }, price: { man: 0.3 }, wrong: { man: 0.1 } },
      { id: 'decline', reads: 'none', clean: {}, price: {}, wrong: {} },
    ] },
    // K2: Kaeso's dice debt, and the men coming to collect it
    { id: 'dice', man: 'friend', alone: true, danger: 1.1, after: { id: 'letter', a: 'truth', danger: -0.4 }, answers: [
      { id: 'pay', reads: 'none', cost: 100, clean: { man: 0.3 }, price: { man: 0.3 }, wrong: { man: 0.3 } },
      { id: 'stand', reads: 'style', clean: { man: 0.6, fame: 0.3 }, price: { man: 0.5, hurt: 1 }, wrong: { man: 0.3, hurt: 1 } },
      { id: 'leave', reads: 'none', clean: { man: -0.3 }, price: { man: -0.3 }, wrong: { man: -0.3 } },
    ] },
  ],
  46: [
    // V2: Varro asleep on the rampart, and you see him first
    { id: 'rampart', man: 'rival', alone: true, danger: 1, after: { id: 'runner', a: 'expose', danger: 0.4 }, answers: [
      { id: 'wake', reads: 'fieldcraft', clean: { man: 0.8 }, price: { man: 0.5 }, wrong: { man: 0.3, fame: -0.3 } },
      { id: 'report', reads: 'none', clean: { fame: 0.5, man: -0.8, bond: -0.02 }, price: { fame: 0.5, man: -0.8, bond: -0.02 }, wrong: { fame: 0.5, man: -0.8, bond: -0.02 } },
      { id: 'rounds', reads: 'none', clean: {}, price: {}, wrong: {} },
    ] },
    // C2: Celer's knee is going, and he hides it on the march
    { id: 'knee', man: 'vet', alone: true, danger: 1, answers: [
      { id: 'carry', reads: 'drill', clean: { man: 0.4, manSkill: -0.1 }, price: { man: 0.3, manSkill: -0.3 }, wrong: { man: 0.2, manSkill: -0.5 } },
      { id: 'surgeon', reads: 'medicine', clean: { man: 0.1 }, price: { man: -0.3 }, wrong: { man: -0.5, manSkill: -0.3 } },
      { id: 'silent', reads: 'none', clean: { manSkill: -0.5 }, price: { manSkill: -0.5 }, wrong: { manSkill: -0.5 } },
    ] },
  ],
};
// ---- the slice's last threads (FRAME-britain-threads, approved 2026-12-18, rules 14) ---------

/** At the season's end, after the section's: 45 the tribune's errand (Publius Volusenus sends his
 *  letters by a man he remembers; a man he does not know is sent by the centurion, and no favour
 *  comes of it); 46 Camulorix, the hide trader at the fort's market (Britain's contact: every man
 *  can make him), then his sister Velvinna's want, if she is the woman he met in the winter of
 *  45 and still his to lose: the army has taken her brother's cattle. Refusing her ends it.
 *  Names: Velvinna and Camulorix are attested in Roman Britain (docs/HISTORY.md). Tuned, not sourced. */
export const BRITAIN_MOMENTS: Record<number, Moment[]> = {
  45: [
    { id: 'errand', danger: 1.1, favourFrom: 0.3, answers: [
      { id: 'ride', reads: 'fieldcraft', clean: { favour: 0.5, fame: 0.3 }, price: { favour: 0.2 }, wrong: { hurt: 1, fame: -0.3 } },
      { id: 'escort', reads: 'command', clean: { favour: 0.3, bond: 0.02 }, price: { favour: 0.1 }, wrong: { fame: -0.3 } },
      { id: 'read', reads: 'letters', hard: 0.3, clean: { favour: 0.5, learn: { letters: 0.1 } }, price: { learn: { letters: 0.05 } }, wrong: { favour: -1 } },
    ] },
  ],
  46: [
    { id: 'market', danger: 1, contact: 'britain', answers: [
      { id: 'talk', reads: 'celtic', clean: { warmth: 2, learn: { celtic: 0.1 } }, price: { warmth: 1 }, wrong: {} },
      { id: 'buy', reads: 'none', cost: 50, clean: { warmth: 1 }, price: { warmth: 1 }, wrong: { warmth: 1 } },
      { id: 'pass', reads: 'none', clean: {}, price: {}, wrong: {} },
    ] },
    { id: 'cattle', danger: 1, contact: 'britain', woman: 'britain', answers: [
      { id: 'speak', reads: 'presence', clean: { warmth: 1 }, price: {}, wrong: { favour: -0.3 } },
      { id: 'pay', reads: 'none', cost: 150, clean: { warmth: 1 }, price: { warmth: 1 }, wrong: { warmth: 1 } },
      { id: 'refuse', reads: 'none', clean: { gone: true }, price: { gone: true }, wrong: { gone: true } },
    ] },
  ],
};
// ---- chapter 2: the first postings (FRAME-chapter2, approved 2026-12-19, rules 16) ----------

/** Two moments, one a posting, both at the posting's end (autumn 48).
 *  - `talks` (G5), Lower Germany: after the climax, whatever its result, for the trap was set
 *    either way (Annals 11.19). What you tell the section about the man who came to talk and did
 *    not go home: the truth, that it was orders, or nothing. Varro, the rival, asks; if he is
 *    dead, any man left (`orAny`).
 *  - `master` (R4), Rome: before the climax. Whom you take word of the wedding to: Narcissus (the
 *    real objective, the harder read: you are nobody to him), the prefect Geta (the proper chain,
 *    easier; but if the posting fails you were seen with the man set aside that day: MASTER_RISK),
 *    or keep out of it (no disgrace, but the objective can be met only in part). It replaces the posting's random disgrace on failure (SPEC section 10:
 *    disgrace "for backing the losing master"). Its standing goes to the plan. */
export const CHAPTER2: Record<'talks' | 'master', Moment> = {
  talks: { id: 'talks', man: 'rival', orAny: true, danger: 1, answers: [
    { id: 'truth', reads: 'section', clean: { bond: 0.04, man: 0.3 }, price: { bond: 0.02 }, wrong: { bond: -0.02, favour: -0.2 } },
    { id: 'orders', reads: 'command', clean: { bond: 0.02, favour: 0.2, man: -0.2 }, price: { man: -0.2 }, wrong: { bond: -0.03, man: -0.3 } },
    { id: 'nothing', reads: 'none', clean: { man: -0.1 }, price: { man: -0.1 }, wrong: { man: -0.1 } },
  ] },
  master: { id: 'master', danger: 1, answers: [
    { id: 'narcissus', reads: 'presence', hard: 0.5, clean: { standing: 2, favour: 0.3 }, price: { standing: 1 }, wrong: { standing: -1 } },
    { id: 'geta', reads: 'command', clean: { standing: 2, favour: 0.2 }, price: { standing: 1 }, wrong: { standing: -1 } },
    { id: 'out', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
};
/** Which master, if the posting fails (rules 16): the posting's `intrigue` chance of disgrace is
 *  multiplied by this. Narcissus's man, if the word came too late, was seen by the Empress's
 *  friends; Geta's was with the prefect set aside that day, twice as bad; a man who kept out of it
 *  has nothing to answer for. Geta is the easier read (command, not presence made harder), so the
 *  choice is odds against risk; keeping out is safety against the objective. */
export const MASTER_RISK: Record<string, number> = { narcissus: 1, geta: 2, out: 0 };
// ---- chapter 3: far from home (FRAME-chapter3, approved 2026-12-22, rules 17) ---------------

/** Three moments, and a key fight (KEYFIGHTS.aorsi).
 *  - `levies` (B2), the Bosporus: summer 49, before the first fight. How the section stiffens
 *    the allied king's levies: the Roman drill, in their ranks their way, or leading from the
 *    front. Its `levies` is the footing they give the posting's line fights (Run.levies): the
 *    SPEC's first "build them up" mission, built up. Warmth goes to the king's steward.
 *  - `uspe` (B5), the Bosporus: after the climax, whatever its result. Uspe offered ten thousand
 *    slaves for its freeborn, was refused, and was put to the sword (Annals 12.17). What the
 *    section does: carries out the order, keeps its men at the gate and out of it, or gets some
 *    out by the back of the town; if that goes wrong he was seen (`disgrace`). The section's
 *    veteran is the man it is about, or any man left.
 *  - `varus` (C5), Upper Germany: after the climax, whatever its result. The old men of Varus's
 *    legions, freed after forty years (Annals 12.27): every man by order, only those who choose
 *    (through his German), or the men and their families too, which slows the column in the
 *    forest (an ambush, if it goes wrong). Warmth goes to the Rhine contact. */
export const CHAPTER3: Record<'levies' | 'uspe' | 'varus', Moment> = {
  levies: { id: 'levies', danger: 1, contact: 'bosporus', answers: [
    { id: 'drill', reads: 'drill', clean: { levies: 1, standing: 1 }, price: { standing: 1 }, wrong: { levies: -1 } },
    { id: 'ranks', reads: 'section', clean: { levies: 1, warmth: 0.5, bond: 0.02 }, price: { warmth: 0.3 }, wrong: { levies: -1, mateHurt: 1 } },
    { id: 'front', reads: 'presence', clean: { levies: 1, fame: 1 }, price: { fame: 0.5 }, wrong: { levies: -1, hurt: 1 } },
  ] },
  uspe: { id: 'uspe', man: 'vet', orAny: true, danger: 1, answers: [
    { id: 'carry', reads: 'command', clean: { favour: 0.3, man: -0.2 }, price: { favour: 0.1, man: -0.3, bond: -0.02 }, wrong: { man: -0.4, bond: -0.03 } },
    { id: 'gate', reads: 'section', clean: { bond: 0.03, man: 0.3 }, price: { bond: 0.01 }, wrong: { favour: -0.2 } },
    { id: 'out', reads: 'knife', hard: 0.3, clean: { man: 0.5, bond: 0.04 }, price: { man: 0.3 }, wrong: { favour: -0.3, disgrace: 0.5 } },
  ] },
  varus: { id: 'varus', man: 'any', danger: 1, contact: 'germany', answers: [
    { id: 'order', reads: 'command', clean: { fame: 1, favour: 0.2 }, price: { fame: 0.5 }, wrong: { man: -0.2 } },
    { id: 'choose', reads: 'germanic', clean: { man: 0.3, warmth: 0.5 }, price: { warmth: 0.2 }, wrong: {} },
    { id: 'families', reads: 'section', clean: { bond: 0.04, fame: 1 }, price: { bond: 0.02 }, wrong: { ambush: true } },
  ] },
};

/** Chapter 4's moments (rules 18, FRAME-chapter4 R1; approved 2026-12-22, "i agree").
 *  - `silver` (A6), Gorneae: after the climax, whatever its result. The camp-prefect Caelius
 *    Pollio "by secret corruption induced the soldiers to demand peace and to threaten that they
 *    would abandon the garrison" (Annals 12.46). The section is offered the silver: refuse it
 *    where the garrison can see; take it, and take it to the centurion Casperius's men as proof
 *    (if Pollio hears first, a report with his name on it: `disgrace`); or take it and keep it.
 *    No answer saves the king. Warmth goes to the Armenian lord.
 *  - `scroll` (J5), Judaea: after the fights of 51. In a village near Beth-horon, during the
 *    punishment for the robbery of Caesar's servant, a soldier of the cohort tears a scroll of the
 *    Law (Josephus, War 2.229, Antiquities 20.115): stop him (a fight with his own side), take it to
 *    the centurion (Cumanus later had the man beheaded), or look away. Warmth goes to the merchant
 *    of Caesarea. */
export const CHAPTER4: Record<'silver' | 'scroll', Moment> = {
  silver: { id: 'silver', man: 'any', danger: 1, contact: 'armenia', answers: [
    { id: 'refuse', reads: 'presence', clean: { bond: 0.03, fame: 1 }, price: { bond: 0.01 }, wrong: { favour: -0.2 } },
    { id: 'proof', reads: 'letters', clean: { favour: 0.4, warmth: 0.5 }, price: { favour: 0.2 }, wrong: { favour: -0.2, disgrace: 0.3 } },
    { id: 'keep', reads: 'none', clean: { money: 500, bond: -0.03 }, price: { money: 500, bond: -0.03 }, wrong: { money: 500, bond: -0.03 } },
  ] },
  scroll: { id: 'scroll', man: 'any', danger: 1, contact: 'judaea', answers: [
    { id: 'stop', reads: 'presence', hard: 0.3, clean: { fame: 1, warmth: 0.5, man: 0.2 }, price: { warmth: 0.3, hurt: 1 }, wrong: { hurt: 1, favour: -0.2 } },
    { id: 'report', reads: 'command', clean: { favour: 0.3, warmth: 0.3 }, price: { favour: 0.1, bond: -0.02 }, wrong: { bond: -0.03 } },
    { id: 'away', reads: 'none', clean: { man: -0.2 }, price: { man: -0.2 }, wrong: { man: -0.2 } }, // warmth cannot go down here: a negative warmth would make the merchant a contact
  ] },
};
/** Every moment by id: the crossing's, the river's, the section's, Britain's threads' and chapters 2 and 3's. */
/** The garrison years (rules 19, FRAME-garrison, approved 2026-12-23: "1. 4 played seasons 2. Yes
 *  3. Yes it should 4. Sure"). Tuned, not sourced.
 *  - oath, 1 January 55: the legion swears its yearly oath (Histories 1.55, "annually
 *    administered on the first of January"), the first to Nero; a man of the section asks aloud
 *    where Britannicus is, as men did at the palace gate (Annals 12.69). Hush him (presence),
 *    take his name to the centurion (command), or let it lie (he is flogged, and nobody spoke).
 *  - farm, 56: at Camulodunum, veterans of the colony put a Trinovantian family off its land
 *    (Annals 14.31: "the lawlessness of the veterans was encouraged by the soldiers"). Help them
 *    (silver), stop it (presence, hard: Camulorix hears of it, and his warmth counts toward the
 *    rumours of 60, RUMOURS.contact), or walk on. Stopped, whatever the grade, the family hides
 *    his household in 60 (GARRISON_FARM; the author: "Yes it should"). Through Camulorix's warmth
 *    alone, stopping it moved the rumours heard in time from 84.5% to 85.3% and the household's
 *    loss not at all; as a second warning, 55.2% to 53.1% (scratch, about 900 careers an answer,
 *    within noise): most households are warned already, and a warned one is lost half the time. */
export const GARRISON: Record<'oath' | 'farm', Moment> = {
  oath: { id: 'oath', man: 'any', danger: 1, answers: [
    { id: 'hush', reads: 'presence', clean: { man: 0.2, bond: 0.02 }, price: { man: 0.1 }, wrong: { man: 0.1, favour: -0.2 } },
    { id: 'name', reads: 'command', clean: { favour: 0.3, bond: -0.03 }, price: { favour: 0.1, bond: -0.03 }, wrong: { bond: -0.05 } },
    { id: 'lie', reads: 'none', clean: { man: -0.1 }, price: { man: -0.1 }, wrong: { man: -0.1 } },
  ] },
  farm: { id: 'farm', man: 'any', danger: 1, contact: 'britain', answers: [
    { id: 'help', reads: 'none', clean: { money: 300, man: -0.1 }, price: { money: 300, man: -0.1 }, wrong: { money: 300, man: -0.1 } },
    { id: 'stop', reads: 'presence', hard: 0.3, clean: { warmth: 1, fame: 1, man: 0.2 }, price: { warmth: 0.5, hurt: 1 }, wrong: { favour: -0.3, hurt: 1 } },
    { id: 'walk', reads: 'none', clean: { man: -0.2 }, price: { man: -0.2 }, wrong: { man: -0.2 } },
  ] },
};

/** `hidden`: the household's loss in 60, multiplied, if he stopped the veterans at the farm. Tuned, not sourced. */
export const GARRISON_FARM = { hidden: 0.5 };

/** Chapter 5's moments (rules 20, FRAME-chapter5 R1; approved 2026-12-23: "1. yes 2. yes 3. escort
 *  as a moment 4. yes"). Tuned, not sourced.
 *  - `prisoner` (J5, the escort), Judaea, after the fights of 58: the prisoner more than forty men swore to kill
 *    sent to Felix at Caesarea by night with 470 men (Acts 23:12-33). Scout the road ahead
 *    (fieldcraft: the sworn men's faces, the plan's standing; wrong, an ambush), keep the column
 *    tight (drill), or ride beside the prisoner and listen (Greek: who in Jerusalem wants him dead,
 *    the plan's standing).
 *  - `caesarea` (J7, the market), Judaea, 59, before the climax: Felix sends the garrison, Syrians of Caesarea and
 *    Sebaste, in on the Jews of the market-place and lets it plunder (Antiquities 20.177). Take
 *    what the others take; stand in a house's door (presence, hard: a fight with his own side);
 *    get word to the leading Jews to ask for the retreat, as they did (Aramaic). Warmth goes to
 *    the merchant of Caesarea, whose people live there.
 *  - `deserter` (A3), Armenia, spring 58, before the fights: the winter under canvas (Annals
 *    13.35), and a man of the section means to go; Corbulo kills deserters on the first offence.
 *    Stop him (the section; gone wrong, he goes and is caught), report him (he is put to death;
 *    favour), or show him the way past the pickets (fieldcraft: he is gone; gone wrong, caught,
 *    and the section seen helping him). Warmth goes to Corbulo's household.
 *  - `caves` (A7), Armenia, 59, before the climax: Corbulo "pitiless towards those who had crept
 *    into hiding-places, burning them out after filling up the entrances and exits with brushwood"
 *    (Annals 14.23). Obey; leave a way out in the dark (fieldcraft, hard: lives saved, an Armenian
 *    lord hears of it; disgrace if seen); or refuse (presence: the centurion's notice). */
export const CHAPTER5: Record<'prisoner' | 'caesarea' | 'deserter' | 'caves', Moment> = {
  prisoner: { id: 'prisoner', man: 'any', danger: 1, answers: [
    { id: 'scout', reads: 'fieldcraft', clean: { fame: 1, standing: 0.6 }, price: { standing: 0.2 }, wrong: { ambush: true } },
    { id: 'close', reads: 'drill', clean: { bond: 0.03, man: 0.2 }, price: { bond: 0.01 }, wrong: { mateHurt: 0.5 } },
    { id: 'talk', reads: 'greek', clean: { standing: 0.8 }, price: { standing: 0.3 }, wrong: { favour: -0.1 } },
  ] },
  caesarea: { id: 'caesarea', man: 'any', danger: 1, contact: 'judaea', answers: [
    { id: 'take', reads: 'none', clean: { money: 600, man: -0.2 }, price: { money: 600, man: -0.2 }, wrong: { money: 600, man: -0.2 } }, // warmth cannot go down: a negative warmth would make the merchant a contact
    { id: 'door', reads: 'presence', hard: 0.3, clean: { warmth: 1, fame: 1, man: 0.2 }, price: { warmth: 0.5, hurt: 1 }, wrong: { hurt: 1, favour: -0.2 } },
    { id: 'word', reads: 'aramaic', clean: { warmth: 0.6, favour: 0.2 }, price: { warmth: 0.3 }, wrong: { favour: -0.1 } },
  ] },
  deserter: { id: 'deserter', man: 'any', danger: 1, contact: 'corbulo', answers: [
    { id: 'hold', reads: 'section', clean: { man: 0.4, bond: 0.02 }, price: { man: 0.1 }, wrong: { manGone: 'executed', bond: -0.02 } },
    { id: 'report', reads: 'command', clean: { favour: 2, warmth: 2, manGone: 'executed', bond: -0.04 }, price: { favour: 1.2, warmth: 1.5, manGone: 'executed', bond: -0.04 }, wrong: { favour: 0.6, warmth: 1, manGone: 'executed', bond: -0.05 } },
    { id: 'let', reads: 'fieldcraft', clean: { manGone: 'deserted', bond: 0.02 }, price: { manGone: 'deserted', favour: -0.2 }, wrong: { manGone: 'executed', disgrace: 0.3 } },
  ] },
  caves: { id: 'caves', man: 'any', danger: 1, contact: 'armenia', answers: [
    { id: 'obey', reads: 'none', clean: { man: -0.2 }, price: { man: -0.2 }, wrong: { man: -0.2 } },
    { id: 'open', reads: 'fieldcraft', hard: 0.3, clean: { warmth: 1, man: 0.3 }, price: { warmth: 0.5, favour: -0.1 }, wrong: { favour: -0.2, disgrace: 0.4 } },
    { id: 'refuse', reads: 'presence', clean: { bond: 0.03, favour: -0.2 }, price: { favour: -0.3 }, wrong: { favour: -0.4, disgrace: 0.2 } },
  ] },
};

/** Chapter 6's moments (rules 22, FRAME-chapter6 R3-R4; approved 2026-12-23: "1. yes 2. yes 3. yes
 *  4. yes"). Tuned, not sourced.
 *  - `warning` (R3), spring 60, only if the rumours were heard in time and his household is in
 *    Britain: send a rider (money, and it is sure), trust a letter to the army's post (letters: gone
 *    wrong, it does not reach her), or give what you know to the governor's staff and no one else.
 *    Warned, her loss is halved (RUMOURS.warned), as the hidden roll alone did before.
 *  - `strait`, 60, before Mona: "the infantry crossed [in flat-bottomed boats], while the cavalry
 *    followed by fording, or ... swam by the side of their horses" (Annals 14.29). The hidden
 *    swimming roll (DEEDS.mona) made a choice, as the river's night was.
 *  - `groves`, 60, after Mona: "their groves, devoted to inhuman superstitions, were destroyed" (14.30).
 *  - `londinium`, 60: the governor gives up the town, "receiving into his army all who would go with
 *    him" (14.33). `next` is the first fight of the march after it.
 *  - `wagons`, 60, after the battle: "our soldiers spared not to slay even the women" (14.37).
 *  - `hunted`, 61: Camulorix among the hungry and the hunted. Handed over, he is no contact any more
 *    (season.ts). */
export const CHAPTER6: Record<'warning' | 'strait' | 'groves' | 'londinium' | 'wagons' | 'hunted', Moment> = {
  warning: { id: 'warning', danger: 1, contact: 'paulinus', answers: [
    { id: 'rider', reads: 'none', cost: 300, clean: { warned: true }, price: { warned: true }, wrong: { warned: true } },
    { id: 'letter', reads: 'letters', clean: { warned: true }, price: { warned: true }, wrong: {} },
    { id: 'staff', reads: 'none', clean: { warmth: 1, favour: 0.3 }, price: { warmth: 1, favour: 0.3 }, wrong: { warmth: 1, favour: 0.3 } },
  ] },
  strait: { id: 'strait', man: 'any', danger: 1.2, answers: [
    { id: 'swim', reads: 'swimming', clean: { deed: true }, price: { fame: 0.5 }, wrong: { hurt: 1 } },
    { id: 'boats', reads: 'command', clean: { next: 1, bond: 0.02 }, price: { next: 1 }, wrong: {} },
    { id: 'steady', reads: 'section', clean: { bond: 0.03, man: 0.3 }, price: { man: 0.2 }, wrong: {} },
  ] },
  groves: { id: 'groves', man: 'any', danger: 1, contact: 'paulinus', answers: [
    { id: 'burn', reads: 'none', clean: { warmth: 0.5, man: -0.2 }, price: { warmth: 0.5, man: -0.2 }, wrong: { warmth: 0.5, man: -0.2 } },
    { id: 'spare', reads: 'presence', hard: 0.3, clean: { fame: 1, bond: 0.03, man: 0.3 }, price: { bond: 0.02, man: 0.2, favour: -0.1 }, wrong: { favour: -0.3, disgrace: 0.2 } },
    { id: 'take', reads: 'fieldcraft', clean: { money: 800, bond: 0.01 }, price: { money: 400 }, wrong: { favour: -0.2, disgrace: 0.3 } },
  ] },
  londinium: { id: 'londinium', man: 'any', danger: 1.1, contact: 'paulinus', answers: [
    { id: 'march', reads: 'drill', clean: { warmth: 0.6, next: 1, man: -0.2 }, price: { warmth: 0.5, man: -0.2 }, wrong: { warmth: 0.3, man: -0.3 } },
    { id: 'gather', reads: 'command', clean: { bond: 0.04, fame: 1, man: 0.3 }, price: { bond: 0.03, man: 0.2, next: -1 }, wrong: { next: -1, mateHurt: 0.5 } },
    { id: 'back', reads: 'fieldcraft', hard: 0.2, clean: { fame: 1.5, man: 0.5 }, price: { man: 0.4, hurt: 1 }, wrong: { ambush: true, favour: -0.2 } },
  ] },
  wagons: { id: 'wagons', man: 'any', danger: 1.1, answers: [
    { id: 'kill', reads: 'none', clean: { fame: 1, man: -0.4 }, price: { fame: 1, man: -0.4 }, wrong: { fame: 1, man: -0.4 } },
    { id: 'stop', reads: 'command', clean: { bond: 0.04, man: 0.4 }, price: { bond: 0.02, man: 0.3, favour: -0.2 }, wrong: { bond: -0.02, favour: -0.3 } },
    { id: 'plunder', reads: 'none', clean: { money: 800, bond: -0.01 }, price: { money: 800, bond: -0.01 }, wrong: { money: 800, bond: -0.01 } },
  ] },
  hunted: { id: 'hunted', man: 'any', danger: 1, contact: 'britain', answers: [
    { id: 'hand', reads: 'none', clean: { favour: 0.5, fame: 0.5, man: -0.3 }, price: { favour: 0.5, fame: 0.5, man: -0.3 }, wrong: { favour: 0.5, fame: 0.5, man: -0.3 } },
    { id: 'hide', reads: 'fieldcraft', hard: 0.2, clean: { warmth: 1.5, bond: 0.02, man: 0.2 }, price: { warmth: 1, favour: -0.1 }, wrong: { favour: -0.3, disgrace: 0.3 } },
    { id: 'buy', reads: 'none', cost: 800, clean: { warmth: 1.5, man: 0.2 }, price: { warmth: 1.5, man: 0.2 }, wrong: { warmth: 1.5, man: 0.2 } },
  ] },
};
/** The quiet years' moments (rules 24, FRAME-quiet R3-R5, and the author's held men). `letter`: a letter
 *  of the patron's after Piso's fall, 65; `evening`: the last night in Britain, spring 67, before the
 *  household is asked to follow; `corbulo`: asked of a man who served him; `held`: men whose time is
 *  up are not released (winter.ts terms), about the first of them, its trust for them all. */
export const QUIET: Record<string, Moment> = {
  letter: { id: 'patronletter', danger: 1, man: 'any', answers: [
    { id: 'burn', reads: 'none', clean: { favour: 1, bond: 0.02 }, price: { favour: 1, bond: 0.02 }, wrong: { favour: 1, bond: 0.02 } },
    { id: 'keep', reads: 'letters', clean: { favour: 2 }, price: { favour: 0.5 }, wrong: { favour: -0.5, disgrace: 0.25 } },
    { id: 'give', reads: 'none', clean: { favour: -2, rival: 1, money: 300 }, price: { favour: -2, rival: 1, money: 300 }, wrong: { favour: -2, rival: 1, money: 300 } },
  ] },
  evening: { id: 'evening', danger: 1, man: 'any', answers: [
    { id: 'graves', reads: 'none', clean: { bond: 0.04 }, price: { bond: 0.04 }, wrong: { bond: 0.04 } },
    { id: 'briton', reads: 'none', needsContact: 'britain', clean: { warmth: 1, fame: 1 }, price: { warmth: 1, fame: 1 }, wrong: { warmth: 1, fame: 1 } },
    { id: 'batavians', reads: 'presence', clean: { bond: 0.05, learn: { germanic: 0.2 } }, price: { bond: 0.02 }, wrong: { hurt: 1, bond: 0.02 } },
  ], contact: 'britain' },
  corbulo: { id: 'corbulo', danger: 1, man: 'any', shielded: true, answers: [
    { id: 'say', reads: 'presence', clean: { fame: 3, favour: 0.5, bond: 0.08 }, price: { fame: 1.5, bond: 0.06, disgrace: 0.12 }, wrong: { bond: 0.06, disgrace: 0.25 } },
    { id: 'silent', reads: 'none', clean: { bond: -0.03 }, price: { bond: -0.03 }, wrong: { bond: -0.03 } },
    { id: 'name', reads: 'none', clean: { money: 300, rival: 2, man: -1, bond: -0.1 }, price: { money: 300, rival: 2, man: -1, bond: -0.1 }, wrong: { money: 300, rival: 2, man: -1, bond: -0.1 } },
  ] },
  held: { id: 'held', danger: 1, answers: [
    { id: 'legate', reads: 'presence', clean: { man: 0.8, bond: 0.03, favour: -0.3 }, price: { man: 0.4, favour: -0.3 }, wrong: { man: 0.2, favour: -1 } },
    { id: 'promise', reads: 'none', clean: { man: 0.6 }, price: { man: 0.6 }, wrong: { man: 0.6 } },
    { id: 'straight', reads: 'command', clean: { bond: 0.05, man: 0.2 }, price: { man: -0.3 }, wrong: { manGone: 'deserted' } },
  ] },
};
/** The battle's thanks (rules 22, FRAME-chapter6 R6): Suetonius Paulinus's warmth by its result. In 69
 *  he is Otho's general (Histories 1.87, 2.24-26), and counts for him (FINALE.contacts). */
export const BATTLE = { fame: 4, warmth: { decisive: 1, won: 1, lost: 0.5, down: 0 } as Record<string, number> };

/** Chapter 7's moments (rules 26, FRAME-chapter7 S1 and S3). `batavians` (68): the eight cohorts leave
 *  the Fourteenth (Histories 2.27), easier for a man who drank with them on the last evening in Britain.
 *  `brixellum` (April 69): the night after the battle, before Otho's fate is decided (2.46-49). */
export const CHAPTER7: Record<string, Moment> = {
  batavians: { id: 'batavians', danger: 1, man: 'any', after: { id: 'evening', a: 'batavians', danger: -0.8 }, answers: [
    { id: 'gate', reads: 'command', clean: { fame: 2, favour: 0.5 }, price: { fame: 1, hurt: 1 }, wrong: { hurt: 1, bond: -0.03 } },
    { id: 'drink', reads: 'germanic', clean: { bond: 0.05, fame: 1 }, price: { bond: 0.03 }, wrong: { hurt: 1 } },
    { id: 'let', reads: 'none', clean: { bond: 0.02 }, price: { bond: 0.02 }, wrong: { bond: 0.02 } },
  ] },
  brixellum: { id: 'brixellum', danger: 1, man: 'any', answers: [
    { id: 'soldier', reads: 'presence', clean: { impact: 1 }, price: { impact: 0.5 }, wrong: {} },
    { id: 'plan', reads: 'letters', hard: -0.5, needsContact: 'paulinus', clean: { impact: 1 }, price: { impact: 0.5 }, wrong: {} },
    { id: 'men', reads: 'section', clean: { impact: 1, bond: 0.03 }, price: { impact: 0.5, bond: 0.03 }, wrong: { bond: 0.03 } },
  ] },
};
/** The seal (rules 26, S4): Vitellius discharges anyone who asks (Histories 2.69), and the men held
 *  back in 67 may go. `kept`: every man's trust when he lets them go after giving his word; `asked`: the
 *  trust of a man given that word and asked to stay all the same; `heard`: the others', who heard it. */
export const SEAL = { kept: 0.1, asked: -0.5, heard: -0.1 };

export const MOMENTS: Record<string, Moment> = Object.fromEntries([...CROSSING, ...Object.values(RIVER), ...Object.values(SECTION_MOMENTS).flat(), ...Object.values(BRITAIN_MOMENTS).flat(), ...Object.values(CHAPTER2), ...Object.values(CHAPTER3), ...Object.values(CHAPTER4), ...Object.values(GARRISON), ...Object.values(CHAPTER5), ...Object.values(CHAPTER6), ...Object.values(QUIET), ...Object.values(CHAPTER7)].map((m) => [m.id, m]));
/** The key fights (DESIGN 6.1): written by exchange. Its turn of events comes at the middle
 *  exchange, always, to the kind TURNS gives (the river: the line, then close work in the reeds). */
// The river's danger: a step above Britain's 0.9. The frame's 1.2 put a fifth more men down than
// 1.0 (28% against 23% of careers, 1,400 careers; an ordinary line fight in 43 is 9%), most of the
// gap the turn into close work, which every key fight takes.
// The raiders at dawn (rules 16, FRAME-chapter2 G3): Lower Germany's first fight of 47, close work
// on the mud, turning to single combat; the posting's own danger.
// With the Aorsi (rules 17, FRAME-chapter3 B3): the Bosporus's first fight of 49, the game's first
// mounted fight, written by exchange. A step below the posting's 1.2: at 1.2 it was decisive or won
// 65% and down 13% (946 postings); at 1.0, 77% and 7% (550), the frame's 70-90%. Eunones's horse "should engage the
// enemy with his cavalry, and the Romans undertake the siege of towns" (Annals 12.15).
export const KEYFIGHTS: Record<string, { kind: Kind; danger: number }> = { river: { kind: 'line', danger: 1.0 }, raiders: { kind: 'close', danger: 1.1 }, aorsi: { kind: 'mounted', danger: 1.0 },
  // rules 18 (FRAME-chapter4 R1): the first fight of 51 at Gorneae and in Judaea, written by exchange.
  // Set by the key-fight rate (70-90% won): the wall 72.5% (245/338) at 1.0 (69% at 1.1); the
  // cloisters 80% (555/690) at 1.5 (97.5% at 0.9, 94.8% at 1.2)
  wall: { kind: 'line', danger: 1.0 }, cloisters: { kind: 'close', danger: 1.5 },
  // rules 19 (FRAME-garrison G5): the cohorts sent to Cartimandua, the first fight of 55. Won or
  // decisive 84.8% (581/685) at 1.1, 81.0% (553/683) at 1.25, down 4.8%: "at first doubtful"
  queen: { kind: 'line', danger: 1.25 },
  // rules 20 (FRAME-chapter5 R1): the Mount of Olives, Judaea's first fight of 57; Volandum,
  // Armenia's first fight of 58. Set by the key-fight rate (70-90% won): the Mount of Olives 84.4%
  // (319/378) at 1.3 (91.3% at 1.0); Volandum 75.5% (277/367) at 1.0
  olives: { kind: 'line', danger: 1.3 }, volandum: { kind: 'line', danger: 1.0 },
  // rules 22 (FRAME-chapter6 R2): the shore of Mona, the first fight of 60; the battle, its last.
  // Won 87.4% (1,982 of 2,267) and 75.8% (1,644 of 2,169); down 2.7% and 10.7%. The battle at 1.5, the
  // old hidden fight's danger, was won 54.9% (344 of 627) and put a man in four down.
  mona: { kind: 'line', danger: 1.2 }, battle: { kind: 'line', danger: 1.2 },
  // rules 25 (FRAME-chapter7 5): Bedriacum in April 69, every man's first fight of the year, one
  // battle and one danger whoever he backs; Cremona in October and the Guard's camp in December,
  // the last fight of Vespasian's road and the patron's. A man of 44 with the enemy at its strongest
  // (ENEMY.perYear) is not the man of 60: at the old dangers (1.4, 1.3, 1.5) the last fight was not a
  // fight at all, Cremona won 18% and the Guard's camp 1% with nine men in ten put down (2,800 careers).
  // Set by the key-fight rate, pooled over the seven styles; survival hardly moves with it
  bedriacum: { kind: 'line', danger: 0.9 }, cremona: { kind: 'line', danger: 0.85 }, guardcamp: { kind: 'close', danger: 0.8 } };

// ---- the posting's plan (FRAME-decisions-and-prose 4, rules 6) -------------------------------

/** A posting is a plan built in beats: the briefing before it, a beat to get into the place in
 *  each season before the last, two steps inside the way chosen, the climax, and the aftermath.
 *  Each beat moves the plan's standing (clean +2, at a price +1, gone wrong -1 and a
 *  complication). At the climax the objective's margin is the way's (as before) plus `weight` x
 *  (standing - `perBeat` x the beats the plan had: four), plus the climax's own. `perBeat` is by
 *  chapter, what is expected of a man's plan at that point in his career: his skills are lower in
 *  chapter 2, his beats go wrong more, and with one centre (1.8) chapter 2's postings were met
 *  6.7 points less often than without the plan. As set, every chapter is within 2 points of the
 *  plan off (gate seeds, 2,800 careers an arm), 63% pooled. At a fixed centre of 5 the rate rose to
 *  75%; with a footing in every season before the last, chapter 5 stood 2.5 higher and rose 6 to
 *  10 points (KILLGATE round 7). Planning well is what moves it, and a plan that goes badly costs
 *  (FRAME question 2, re-centred). A sure finish pays the posting's full fame: at 0.7, the bots'
 *  usual finish cost fame, fewer known men were sent on the dangerous jobs, and survival rose 2.7.
 *  `perSkill`: how many points of a contact's warmth or the patron's favour count as one level. */
export const PLAN = {
  weight: 0.3, perBeat: { 2: 1.5, 3: 1.7, 4: 1.7, 5: 1.8 } as Record<number, number>, contactScale: 1.0, favourScale: 0.5,
  /** what goes wrong, by the way the plan has taken (before a way: a man hurt) */
  complication: { hurt: 0.3, money: 150, suspicion: -1 },
};
const ok2 = { standing: 2 }, ok1 = { standing: 1 }, bad = { standing: -1, complication: true };
/** Beat 1, the briefing: how to make ready. */
export const BRIEF: Approach[] = [
  { id: 'ground', reads: 'craft1', clean: ok2, price: ok1, wrong: {} },
  { id: 'guide', reads: 'lang', clean: { standing: 2, fame: 0.3 }, price: ok1, wrong: { complication: true } },
  { id: 'ready', reads: 'command', clean: { standing: 1, next: 1 }, price: { next: 1 }, wrong: {} },
];
/** What a clean briefing opens: one more approach in the plan's steps, usable once (the frame's
 *  "an extra approach in the steps"). It reads what the briefing read, made easier by what was
 *  prepared (`hard` -1.5), and never brings a complication. Keyed by the briefing's answer. */
export const EDGE: Record<string, Approach> = {
  ground: { id: 'scouted', reads: 'craft1', hard: -1.5, clean: ok2, price: ok1, wrong: {} },
  guide: { id: 'guided', reads: 'lang', hard: -1.5, clean: ok2, price: ok1, wrong: {} },
  ready: { id: 'drilled', reads: 'command', hard: -1.5, clean: ok2, price: ok1, wrong: {} },
};
/** Beat 2, into the place: one approach each of force, skill and people. */
export const INTO: Approach[] = [
  { id: 'force', reads: 'style', clean: { standing: 2, fame: 0.5 }, price: { standing: 1, mateHurt: 0.2 }, wrong: bad },
  { id: 'skill', reads: 'craft2', clean: ok2, price: ok1, wrong: bad },
  { id: 'people', reads: 'presence', clean: ok2, price: ok1, wrong: bad },
];
/** Beats 4 and 5, two steps inside the way: each reads three different things. */
export const STEPS: Record<Way, [Approach[], Approach[]]> = {
  force: [
    [
      { id: 'strike', reads: 'style', clean: { standing: 2, fame: 0.5 }, price: { standing: 1, mateHurt: 0.2 }, wrong: bad },
      { id: 'section', reads: 'section', clean: ok2, price: { standing: 1, mateHurt: 0.2 }, wrong: bad },
      { id: 'lead', reads: 'command', clean: { standing: 2, fame: 0.5 }, price: ok1, wrong: bad },
    ],
    [
      { id: 'ground', reads: 'fieldcraft', clean: ok2, price: ok1, wrong: bad },
      { id: 'drive', reads: 'style', clean: { standing: 2, fame: 0.5 }, price: { standing: 1, mateHurt: 0.2 }, wrong: bad },
      { id: 'show', reads: 'presence', clean: ok2, price: ok1, wrong: bad },
    ],
  ],
  craft: [
    [
      { id: 'pass', reads: 'lang', clean: ok2, price: ok1, wrong: bad },
      { id: 'watch', reads: 'fieldcraft', clean: ok2, price: ok1, wrong: bad },
      { id: 'coin', reads: 'none', cost: 600, clean: ok1, price: ok1, wrong: ok1 },
    ],
    [
      { id: 'read', reads: 'craft1', clean: ok2, price: ok1, wrong: bad },
      { id: 'follow', reads: 'craft2', clean: ok2, price: ok1, wrong: bad },
      { id: 'man', reads: 'section', clean: { standing: 2, bond: -0.02 }, price: { standing: 1, bond: -0.02 }, wrong: bad },
    ],
  ],
  people: [
    [
      { id: 'friend', reads: 'contact', clean: ok2, price: ok1, wrong: bad },
      { id: 'patron', reads: 'favour', clean: ok2, price: ok1, wrong: bad },
      { id: 'talk', reads: 'presence', clean: ok2, price: ok1, wrong: bad },
    ],
    [
      { id: 'tongue', reads: 'lang', clean: ok2, price: ok1, wrong: bad },
      { id: 'bribe', reads: 'none', cost: 1000, clean: ok1, price: ok1, wrong: ok1 },
      { id: 'man', reads: 'section', clean: { standing: 2, bond: -0.02 }, price: { standing: 1, bond: -0.02 }, wrong: bad },
    ],
  ],
};
/** Beat 6, the climax: make sure of it, go for all of it, or hand it to someone else. `margin`
 *  is added to the objective's; `fame` multiplies what meeting it is worth; `favour` the patron's
 *  if it is met. Handing it on is less sure (others finish it their way) and wins the patron
 *  favour. At 0.4 of the fame and +0.2 it was the best answer everywhere for the careful reader
 *  (alive +3.0, grade +1.5, `npm run choices`, 5,600 careers): less fame, fewer of the dangerous
 *  jobs. At the full fame and -0.2: alive +0.6, grade -0.3, postings won -0.39 (1,120 careers,
 *  paired), a trade. */
export const CLIMAX: Record<string, { margin: number; fame: number; favour: number }> = {
  sure: { margin: 0.4, fame: 1, favour: 0 },
  all: { margin: -0.4, fame: 1.5, favour: 0 },
  hand: { margin: -0.2, fame: 1, favour: 0.5 },
};
/** Beat 7, the aftermath of a met objective: who gets the credit. */
export const AFTER: Record<string, { favour?: number; warmth?: number; bond?: number }> = {
  patron: { favour: 0.5 },
  friend: { warmth: 1 },
  section: { bond: 0.05 },
};


/** The threads (FRAME-decisions-and-prose 7): each of the four kinds of thread has a want (they
 *  want something of him) and a test (it costs him something another thread wants). The meeting
 *  is what already begins a thread (an objective met, a woman taken, a man's bond, the rival's
 *  notice); the turn and the payoff are what the threads already do (a door opened, a blow taken,
 *  a rescue from disgrace, impact in 69). Beats are queued in winters and in the garrison and
 *  quiet seasons, at most `queue` waiting, one a winter and one a quiet season; each person's
 *  want and test come once. */
export type ThreadKind = 'contact' | 'woman' | 'man' | 'rival';
export interface ThreadBeat { id: string; kind: ThreadKind; stage: 'want' | 'test'; answers: Approach[] }
export const THREAD = {
  queue: 2,
  /** a contact's want from this warmth; his test from this warmth, a winter after his want */
  contactWant: 2, contactTest: 2,
  /** the woman's want a winter after he takes her; her test when a child is born and the patron
   *  has favour to call on */
  womanTestFavour: 1,
  /** each slight multiplies her chance of giving him up while he is away by (1 + slight) */
  slightMax: 3,
  /** a man's test once he is owed or at this bond */
  manTest: 2.5,
  /** the rival's test from this many winters after he appears */
  rivalAfter: 1,
};
export const THREADS: ThreadBeat[] = [
  { id: 'contact_want', kind: 'contact', stage: 'want', answers: [
    { id: 'pay', reads: 'none', cost: 300, clean: { warmth: 1 }, price: { warmth: 1 }, wrong: { warmth: 1 } },
    // speaking for him spends the patron's name: without a price speaking was never worse than
    // refusing, so refusing was no choice (KILLGATE round 8)
    { id: 'speak', reads: 'presence', clean: { warmth: 1, favour: -0.5 }, price: { favour: -0.5 }, wrong: { warmth: -1, favour: -0.5 } },
    // refusing his want ends the friendship (the frame: "estranged, if he refuses")
    { id: 'refuse', reads: 'none', clean: { warmth: -3 }, price: { warmth: -3 }, wrong: { warmth: -3 } },
  ] },
  { id: 'contact_test', kind: 'contact', stage: 'test', answers: [
    { id: 'tell', reads: 'none', clean: { warmth: 1, bond: -0.15 }, price: { warmth: 1, bond: -0.15 }, wrong: { warmth: 1, bond: -0.15 } },
    { id: 'refuse', reads: 'none', clean: { warmth: -1 }, price: { warmth: -1 }, wrong: { warmth: -1 } },
    { id: 'half', reads: 'presence', hard: 0.5, clean: {}, price: { warmth: -1 }, wrong: { warmth: -1, bond: -0.1 } },
  ] },
  { id: 'woman_want', kind: 'woman', stage: 'want', answers: [
    { id: 'pay', reads: 'none', cost: 300, clean: { slight: -1 }, price: { slight: -1 }, wrong: { slight: -1 } },
    // a promise broken is worse than an honest no (it was the same, so refusing was no choice)
    { id: 'promise', reads: 'presence', clean: { slight: -1 }, price: {}, wrong: { slight: 2 } },
    { id: 'refuse', reads: 'none', clean: { slight: 1 }, price: { slight: 1 }, wrong: { slight: 1 } },
  ] },
  { id: 'woman_test', kind: 'woman', stage: 'test', answers: [
    // the favour swing was 2 (go +1, stay -1): go was the best grade for six policies of seven
    // (KILLGATE round 8); halved
    { id: 'go', reads: 'none', clean: { favour: 0.5, slight: 2 }, price: { favour: 0.5, slight: 2 }, wrong: { favour: 0.5, slight: 2 } },
    { id: 'stay', reads: 'none', clean: { favour: -0.5, slight: -1 }, price: { favour: -0.5, slight: -1 }, wrong: { favour: -0.5, slight: -1 } },
    { id: 'send', reads: 'section', clean: { slight: -1 }, price: { favour: -0.5 }, wrong: { favour: -1, slight: 1 } },
  ] },
  { id: 'man_want', kind: 'man', stage: 'want', answers: [
    { id: 'give', reads: 'none', cost: 200, clean: { owed: true }, price: { owed: true }, wrong: { owed: true } },
    { id: 'write', reads: 'letters', clean: { owed: true, man: 0.2 }, price: { owed: true }, wrong: { man: -0.2 } },
    { id: 'later', reads: 'none', clean: {}, price: {}, wrong: {} },
  ] },
  { id: 'man_test', kind: 'man', stage: 'test', answers: [
    { id: 'lie', reads: 'none', clean: { man: 0.5, favour: -0.5 }, price: { man: 0.5, favour: -0.5 }, wrong: { man: 0.5, favour: -0.5 } },
    { id: 'report', reads: 'none', clean: { man: -1.5, favour: 0.5 }, price: { man: -1.5, favour: 0.5 }, wrong: { man: -1.5, favour: 0.5 } },
    { id: 'pay', reads: 'none', cost: 300, clean: { man: 0.3 }, price: { man: 0.3 }, wrong: { man: 0.3 } },
  ] },
  { id: 'rival_test', kind: 'rival', stage: 'test', answers: [
    { id: 'give', reads: 'none', clean: { rival: 1, favour: -1 }, price: { rival: 1, favour: -1 }, wrong: { rival: 1, favour: -1 } },
    { id: 'refuse', reads: 'none', clean: { rival: -0.5, favour: 0.5 }, price: { rival: -0.5, favour: 0.5 }, wrong: { rival: -0.5, favour: 0.5 } },
    { id: 'both', reads: 'presence', hard: 0.5, clean: { rival: 0.5 }, price: {}, wrong: { rival: -1, favour: -1 } },
  ] },
];
