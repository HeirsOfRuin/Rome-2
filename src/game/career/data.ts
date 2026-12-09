// The career layer's numbers: every tunable number in one place. Copied value for value from
// the kill-gate model (prototypes/killgate/data.js, round 2), then changed by the frame of
// 2026-12-09 (docs/FRAME-ways-and-threads.md; KILLGATE round 3), when the prototype was retired
// as the record. Numbers are TUNED, not sourced (docs/SPEC.md section 15
// lists what to check). The career layer reads nothing else.

/** The rules a career was begun under. A save is its answers, replayed: under other rules they
 *  answer other questions, so a career is only continued under the rules it began with
 *  (src/game/save.ts). 1: the kill gate's (Phase 1); 2: the frame of 2026-12-09. */
export const RULES = 3;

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
export interface Step { y: number; ch: number; seg?: string | null; mission?: number; deed?: string; revolt?: boolean; battle?: boolean; corbuloFalls?: boolean; finale?: boolean }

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

export const ENEMY = { base: 1.2, perYear: 0.06, fameBurden: 190, spread: 0.3, match: 0.7, turn: 0.25, breadthLevel: 2 };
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

export const HOUSEHOLD = { childPerYear: 0.2, maxChildren: 3, lostIfBroke: 0.25,
  // a posting abroad can leave her behind: each winter he is away from her, she may give him up
  // (estranged, not lost: her children are still his). Was lostAbroad 0.05 (lost) in the kill gate.
  // 0.10 left the first woman his at 69 in 13-26% of careers; 0.04 gives 33-44% (target 35-55%,
  // npm run reach, 800 careers a policy).
  estrangedAbroad: 0.04,
  revoltLost: 0.75, revoltGoLost: 0.25,
  women: 3,             // over the career, one at a time (FRAME-ways-and-threads question 4)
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
export const CONTACT_IDS = ['corbulo', 'rome', 'bosporus', 'germany', 'armenia', 'judaea'];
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
  freedman: { start: { greek: 1, knife: 1, presence: 0.5 }, fast: ['knife', 'presence'], missionBonus: { messalina: 0.8 } },
};

// Campaign segments: where the section is, what the fighting is like.
export const SEGMENTS: Record<string, Segment> = {
  britannia: { lang: 'celtic', danger: 0.9, fights: 3, kinds: { line: 0.45, single: 0.15, close: 0.15, skirmish: 0.15, mounted: 0.10 }, plunder: true },
  garrison:  { lang: 'celtic', danger: 0.8, fights: 1.5, kinds: { line: 0.3, close: 0.2, skirmish: 0.4, single: 0.1 } },
  revolt:    { lang: 'celtic', danger: 1.3, fights: 3, kinds: { line: 0.6, close: 0.2, single: 0.1, skirmish: 0.1 }, plunder: true },
  quiet:     { lang: 'celtic', danger: 0.5, fights: 0.5, kinds: { close: 0.4, skirmish: 0.4, line: 0.2 } },
  civilwar:  { lang: null, danger: 1.1, fights: 2, kinds: { line: 0.6, close: 0.3, single: 0.1 } },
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
  { y: 43, ch: 1, seg: 'britannia', deed: 'medway' },
  { y: 44, ch: 1, seg: 'britannia' }, { y: 45, ch: 1, seg: 'britannia' }, { y: 46, ch: 1, seg: 'britannia' },
  { y: 47, ch: 2, mission: 1 }, { y: 48, ch: 2, mission: 2 },
  { y: 49, ch: 3, mission: 1 }, { y: 50, ch: 3, mission: 2 },
  { y: 51, ch: 4, mission: 1 }, { y: 52, ch: 4, mission: 2 },
  { y: 53, ch: 4, seg: 'garrison' }, { y: 54, ch: 4, seg: 'garrison' }, { y: 55, ch: 4, seg: 'garrison' }, { y: 56, ch: 4, seg: 'garrison' },
  { y: 57, ch: 5, mission: 1 }, { y: 58, ch: 5, mission: 2 }, { y: 59, ch: 5, mission: 3 },
  { y: 60, ch: 6, seg: 'revolt', deed: 'mona', revolt: true }, { y: 61, ch: 6, seg: 'revolt', battle: true },
  { y: 62, ch: 6.5, seg: 'quiet' }, { y: 63, ch: 6.5, seg: 'quiet' }, { y: 64, ch: 6.5, seg: 'quiet' },
  { y: 65, ch: 6.5, seg: 'quiet' }, { y: 66, ch: 6.5, seg: 'quiet' }, { y: 67, ch: 6.5, seg: 'quiet', corbuloFalls: true },
  { y: 68, ch: 7, seg: 'civilwar' }, { y: 69, ch: 7, seg: 'civilwar', finale: true },
];
export const DEEDS: Record<string, Key> = { medway: 'swimming', mona: 'swimming' };
export const DEED = { chanceAt1: 0.5, perLevel: 0.15, risk: 0.04 };

// The rumours of 60 (chapter 6): who hears what the Iceni and Trinovantes are saying, and in time.
// Success: fame, the household warned (its loss chance halved), the governor's thanks.
export const RUMOURS: { obj: Partial<Record<Key, number>>; diff: number; slope: number; fame: number; warned: number; favour: number } = { obj: { celtic: 1.0, fieldcraft: 0.5, presence: 0.5 }, diff: 2.5, slope: 1.2, fame: 6, warned: 0.5, favour: 1 };

// Corbulo's fall (67): his men are watched.
export const CORBULO_FALL = { favourFrom: 3, risk: 0.15, patronShield: 0.10, presence: 0.02 };

// Chapter 7 (SPEC section 11): the impact that can change history.
export const FINALE: {
  impact: Record<'famePer' | 'veteran' | 'rank' | 'contact' | 'keyFight' | 'patronFavour' | 'presence' | 'command' | 'owed' | 'grownChild', number>;
  contacts: Record<Cand, string[]>; threshold: { otho: number; patron: number; vespasianPart: number }; slope: number;
  keyFight: Record<Cand, [Kind, number]>; switchRisk: number; switchImpact: number;
  loserDeath: Record<'otho' | 'patron', number>; loserDisgrace: Record<'otho' | 'patron', number>; contactShield: number;
} = {
  impact: { famePer: 40, veteran: 0.45, rank: 0.35, contact: 1.0, keyFight: 1.0, patronFavour: 0.35, presence: 0.3, command: 0.2, owed: 0.4, grownChild: 0.5 },
  contacts: { otho: ['rome'], vespasian: ['judaea', 'bosporus'], patron: ['corbulo', 'armenia'] },
  threshold: { otho: 8.5, patron: 12.0, vespasianPart: 7.0 }, slope: 1.5,
  keyFight: { otho: ['line', 1.4], vespasian: ['line', 1.3], patron: ['close', 1.5] },
  switchRisk: 0.10, switchImpact: -1,
  loserDeath: { otho: 0.12, patron: 0.40 }, loserDisgrace: { otho: 0.05, patron: 0.30 }, contactShield: 0.10,
};

// The grade at the end of 69 (or at death or discharge).
export const GRADE = {
  alive: 20, throneWon: 15, throneChanged: 25, partPlayed: 5,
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
