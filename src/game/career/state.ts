// The career's state, and the one way a rule asks the player (or a bot) to decide: ask().
//
// A career is saved as its start and the answers given (Career). Replaying them through the
// rules rebuilds the run exactly, so a save holds no rule state and cannot drift from the rules.
// A rule that needs a decision calls ask(); with no answer recorded and none from the source,
// the replay stops there (Pause) and the run as it stands is what the screen shows.
//
// Pure: no DOM, no clock, no Math.random. The run is rebuilt per call; nothing here is global.

import { makeRng, hashString, type Rng } from './rng';
import { NAMED, NAME_POOL, VOICES } from './names';
import { KIT, SLOTS, type Slot, LADS, CONTACT, RIVAL, LOSS, WOMAN, MISSIONS, type Lang, type Way, type LossCost, type Grade, type FightFx } from './data';
import {
  STYLES, SKILLS, LANGS, SECTION, SERVICE, FAME, CAP, TRAIN, BACKGROUNDS, DEED,
  type Key, type Kind, type Cand, type Style,
} from './data';

export const STREAMS = ['fight', 'section', 'career', 'mission', 'finale', 'money', 'home', 'loss', 'beat', 'season', 'plan', 'thread', 'service'] as const;
/** The model's seven streams; `read`: what the player is shown of a read that is not sure;
 *  `names`: each new man's name and voice. No rule draws from `read` or `names`. */
export type StreamName = (typeof STREAMS)[number] | 'read' | 'names';

/** A man of the section. The rules read alive, skill, bond and written (one of the three he
 *  started with). The rest is story: who he is, and the rules never read it. */
export interface Lad {
  alive: boolean; skill: number; bond: number; written: boolean;
  /** a language he brings (his home's): opens the people way where it is spoken (FRAME 1) */
  link: Lang | null;
  /** his own thread (FRAME 2): 'open' from bond 2 until met by tending him; then owed, once */
  want: 'open' | 'met' | null; owed: boolean; grudge: boolean;
  name: string;
  /** index into NAMED for a named man (a story of his own); null for the others */
  named: number | null;
  /** how a man who is not a named man speaks in the shared scenes */
  voice: string | null;
  /** the year he joined the section */
  joined: number;
  /** the year he took the oath (rules 23): his years in the legions count from it */
  enlisted: number;
  /** the hero pressed him to sign on, and he did, for the term he is serving */
  pressed: boolean;
  /** his time is up and he would go, and he is not released (rules 24) */
  held?: boolean;
}
export type Lean = 'go' | 'torn' | 'stay';
/** A man who served his time and left the section alive (rules 23). */
export interface Retired { name: string; named: number | null; written: boolean; skill: number; joined: number; year: number; served: number }
/** A man of the section who fell: for the record and the continuity rules. */
export interface Fallen { name: string; named: number | null; year: number }
/** A woman he lives with, unofficially (SPEC section 9). One at a time; `alive` while kept. */
export type Region = 'britain' | 'rhine' | 'east' | 'italy';
export interface Household {
  alive: boolean; children: number;
  /** the region she is in; the children's birth years; given up on him while he was away */
  where: Region; born: number[]; estranged: boolean;
  /** where she lives: a posting's id, or 'britain' or 'civilwar' (data.ts SAFE_CITY); whether she
   *  followed him there (rules 8) or made her home there */
  post: string; follows: boolean;
  /** slights from the threads' beats (data.ts THREAD): each makes her likelier to give him up */
  slights: number;
  /** the year he took up with her */
  since: number;
}
export interface FinaleState { cand: Cand | null; impact: number; won: boolean; changed: boolean; part: boolean; switched: boolean; final?: Cand;
  /** what Otho's man swore to after him (rules 25): Vespasian, or home to Britain with the legion */
  oath?: 'vespasian' | 'home';
  /** what the night at Brixellum added (rules 26) */
  spoke?: number;
  /** he took his own discharge in June (rules 26) */
  walked?: true;
  /** the year was played in its order (rules 25) */
  order?: true }
export interface Stats {
  fought: Record<Kind, number>; won: Record<Kind, number>;
  downs: number; covers: number; coveredBack: number; turned: number; trainedFought: number; trainedWon: number;
  ignored: number; matesLost: number; missions: number; missionsWon: number; deeds: number; extras: number;
  /** postings met in part (rules 8) */
  missionsPart: number;
  /** lost fights' costs, by kind of cost (data.ts LOSS) */
  losses: Record<LossCost, number>;
  /** the fight's beats (FRAME-decisions-and-prose 6): grades drawn, fights ended without a blow,
   *  covers by strike and shout and how many came too late, new men in front, routs followed up */
  beats: Record<Grade, number>; quiet: number; strikes: number; shouts: number; late: number; newMen: number; endings: number;
  /** the season's beats (FRAME 5): duties done, fights they spared, ambushes they brought, nights in camp */
  duties: number; avoided: number; ambushes: number; nights: number; moments: number;
  /** the posting's plan (FRAME 4): beats answered, complications, standing at the climaxes summed */
  planBeats: number; complications: number; standingSum: number;
  /** the threads' beats (FRAME 7): asked, by kind and stage (`contact_want`...), and contacts estranged */
  threadBeats: Record<string, number>; estranged: number;
  tierYear: (number | null)[]; centurionYear: number | null; householdLost: boolean;
}

/** Measurement only: a choice forced for every run (the kill gate's choice ablations). */
export interface Force { cover?: 'always' | 'never'; extras?: 'always' | 'never'; mission?: 'A' | 'B'; cand?: Cand }

export interface CareerOptions {
  background: string;
  /** a bot's policy (src/game/career/policies.ts); none for the player */
  policy?: string;
  /** the specialist policy's style */
  focus?: Style;
  /** a bot's candidate in 69 (default: its policy's) */
  cand?: Cand;
  /** measurement only: mechanisms and keys switched off (the inert check) */
  off?: string[];
  force?: Force;
}

/** What is saved: the start, every answer given, and the loads that gave new luck. */
export interface Career {
  seed: number;
  opts: CareerOptions;
  answers: string[];
  /** a load from a save at answer `at` reseeds every stream with `salt` from there (DESIGN 8) */
  reseeds: { at: number; salt: number }[];
  /** the rules it was begun under (data.ts RULES); absent in saves from before the stamp: 1 */
  rules?: number;
}

export type Move = 'press' | 'guard' | 'feint' | 'special';
/** Why money moved: every change to the purse goes through purse() with one of these. */
export type MoneyWhy = 'pay' | 'plunder' | 'mission' | 'missionFailed' | 'upkeep' | 'court' | 'courtRival' | 'trade' | 'bribe' | 'kit' | 'spoils' | 'duty' | 'camp' | 'plan' | 'thread' | 'missionPart' | 'move' | 'arms';
/** What the player is told beside the rules' log (DESIGN 10): each exchange's result, every
 *  sesterce in or out, every man lost by name. The rules never read it, and the golden set leaves
 *  it out of its hash, so nothing written here can move a number (the author's playtest,
 *  2026-12-09: the fights could not be followed, the money could not be followed, and the
 *  section's dead went unnoticed). */
export type Told =
  | { e: 'ex'; mine: Move; theirs: 'press' | 'guard' | 'feint'; won: boolean; big: boolean;
      /** a lad took the blow for him: his name, or 'a mate' */
      saved: string | null; footing: number; blood: number; breath: number; i: number; n: number;
      /** the kind as it now is and his style: only the telling reads them (fragments.ts) */
      kind?: Kind; style?: Style }
  /** `kind` and `i` (the exchange) only vary the telling (words.ts) */
  /** `how` the cover (step across, strike, shout) and its `grade`; `late` the blow landed on him */
  | { e: 'cover'; name: string; wounded: number; kind?: Kind; i?: number; year?: number; fight?: number; how?: 'cover' | 'strike' | 'shout'; grade?: Grade; late?: boolean; died?: boolean }
  /** a beat of the fight answered (FRAME-decisions-and-prose 6): `q` which, `id` the event, `a` the answer */
  | { e: 'beat'; q: 'open' | 'event' | 'end'; kind: Kind; id: string; a: string; grade: Grade; /** among Romans (rules 27) */ latin?: boolean }
  /** a duty of the season or a night in camp answered (FRAME 5); `man` the one the night is about */
  /** a beat of a posting's plan (FRAME 4): `id` the posting; `standing` after it; `comp` the complication */
  | { e: 'thread'; id: string; who: string; a: string; grade: Grade; year: number }
  | { e: 'plan'; q: 'brief' | 'into' | 'step' | 'climax' | 'after'; id: string; a: string; grade?: Grade; way?: Way; n?: number; standing: number; comp?: string }
  | { e: 'duty'; q: 'duty' | 'camp' | 'moment'; id: string; a: string; grade: Grade; man?: string; place?: string | null; year?: number; nofavour?: boolean }
  /** the man in front was driven off; a new one with his own temper */
  | { e: 'newman'; temper: string }
  /** a fight begins, and another job was asked: told to nobody, they let the words take their tellings in
   *  turn (fights.ts). `place`: the posting or, at home, the part of the story */
  | { e: 'fight'; kind: Kind; key: string | null; place: string }
  | { e: 'job' }
  /** a key fight's end (data.ts KEYFIGHTS): its written after, by result; `rescued` a man of the
   *  section dragged him out when he went down */
  | { e: 'key'; name: string; result: 'decisive' | 'won' | 'lost' | 'down'; rescued: boolean; men: (string | null)[]; year?: number }
  /** his kit (rules 28): the armourer's offer answered; `piece` what he has now, `kept` if it is what he had */
  | { e: 'kit'; slot: Slot; piece: string; kept: boolean; year: number }
  | { e: 'money'; delta: number; why: MoneyWhy; balance: number; year: number }
  /** a posting's result (rules 8): the objective met, met in part, or failed */
  | { e: 'mission'; id: string; result: 'met' | 'part' | 'failed'; year: number }
  /** the women (rules 8): one met, one gone who waited, and where she went at a change of posting */
  | { e: 'service'; name: string; named: boolean; stage: 'due' | 'signed' | 'retired' | 'held' | 'sealed' | 'stayed'; a?: 'stay' | 'go' | 'leave'; served: number; year: number }
  | { e: 'woman'; stage: 'met' | 'gone' | 'follow' | 'home'; post: string; n: number; year: number }
  /** `place` (where the season was) and `year` only vary the telling of how he died (words.ts) */
  | { e: 'fallen'; name: string; named: boolean; how: 'uncovered' | 'campaign' | 'late' | 'executed' | 'deserted'; kind?: Kind; place?: string | null; year?: number }
  /** what a lost fight cost him (data.ts LOSS); `n` the amount: bond, fame, blood or sesterces */
  | { e: 'loss'; cost: LossCost; n: number }
  /** a friend spoke for him and saved him from disgrace, once a career, and was spent (FRAME 2);
   *  told so the player knows the friend is gone (2026-12-22: it was silent) */
  /** a turn of the year 69 told as it falls (chapter7.ts fateTold): what became of Otho, the list of
   *  centurions, the oath, the horse at the bridge; `a` the answer it follows */
  | { e: 'fate'; id: string; a?: string; year: number }
  | { e: 'saved'; contact: string; why: string; year: number };
export interface ReadShown { how: 'sure' | 'likely' | 'two'; moves: Move[] }
/** Where a fight stands, as the screens show it. `marks` are the beats' lasting effects (FightFx). */
export interface ExchangeState { blood: number; breath: number; footing: number; i: number; n: number; marks?: FightMarks }
export interface FightMarks { guard: number; press: number; enemy: number; second: boolean; mates: number }

/** A question the rules ask. `options` is every answer allowed; a move also takes 'auto' (the
 *  model's own rule: counter a sure read, else the special move, else blind). */
export type Query =
  | { q: 'style'; kind: Kind; best: Style; options: Style[] }
  | { q: 'move'; kind: Kind; style: Style; temper: string; read: ReadShown; ex: ExchangeState; options: Move[] }
  /** 'keep' fights on in the style he is in */
  | { q: 'turn'; from: Kind; to: Kind; style: Style; options: ('keep' | Style)[] }
  /** cover: step across; strike his man; shout a warning; hold your own ground */
  | { q: 'cover'; kind: Kind; lad: number; strike: number; shout: number; options: ('cover' | 'strike' | 'shout' | 'hold')[] }
  /** how he goes into the fight (data.ts OPENINGS): the approach ids open to him; `shut` those
   *  that are not, with why */
  | { q: 'open'; kind: Kind; style: Style; danger: number; options: string[]; shut: Record<string, string> }
  /** a turn of events (data.ts EVENTS) */
  | { q: 'event'; kind: Kind; style: Style; danger: number; id: string; ex: ExchangeState; options: string[]; shut: Record<string, string> }
  /** the enemy broke: what next (data.ts ENDINGS) */
  | { q: 'end'; kind: Kind; danger: number; options: string[] }
  /** a duty of the season (data.ts DUTIES), at `place` (SEGMENTS key); `n` the first or second */
  | { q: 'duty'; id: string; place: string; n: number; danger: number; options: string[]; shut: Record<string, string> }
  /** the posting's plan (data.ts BRIEF, INTO, STEPS, CLIMAX, AFTER): `chance` the objective met,
   *  as it stands; for the climax, by each answer */
  | { q: 'brief'; id: string; options: string[]; shut: Record<string, string> }
  | { q: 'into'; id: string; standing: number; options: string[]; shut: Record<string, string> }
  | { q: 'step'; id: string; way: Way; n: number; standing: number; options: string[]; shut: Record<string, string> }
  | { q: 'climax'; id: string; way: Way; standing: number; chances: Record<string, number>; options: string[] }
  | { q: 'after'; id: string; options: string[] }
  /** a thread's beat (FRAME 7): `who` a contact's id, a man's index, 'woman' or 'rival' */
  | { q: 'thread'; id: string; who: string; options: string[]; shut: Record<string, string> }
  /** a night in camp (data.ts NIGHTS) about the man `lad` */
  | { q: 'camp'; id: string; lad: number; options: string[]; shut: Record<string, string> }
  /** a moment of the story (data.ts MOMENTS: the crossing, the river): `n` its place in the crossing,
   *  1-4, or 0; `lad` the man it
   *  is about, or -1 */
  | { q: 'moment'; id: string; n: number; lad: number; danger: number; options: string[]; shut: Record<string, string> }
  | { q: 'extras'; options: ['go', 'stay'] }
  /** A the first posting of the chapter's pair, B the second (`ids`) */
  | { q: 'posting'; ch: number; ids: [string, string]; options: ['A', 'B'] }
  | { q: 'family'; options: ['go', 'stay'] }
  /** a woman met, in a scene of her own (rules 8): speak with her, or let it pass */
  | { q: 'woman'; post: string; options: ['speak', 'pass'] }
  /** tie the woman he met to him: `last` this is the last winter she waits (rules 8) */
  | { q: 'household'; post: string; last: boolean; options: ['take', 'not'] }
  /** a change of posting, with her: follow him to `to`'s safe city, or make her home where she is */
  | { q: 'follow'; from: string; to: string; options: ['follow', 'home'] }
  | { q: 'winter'; a: number; of: number; options: string[] }
  /** a man's term is up (rules 23): `lad` who, `served` his years, `lean` how he leans; press him to
   *  sign on, tell him to go, or leave it to him */
  | { q: 'service'; lad: number; served: number; lean: Lean; options: ['stay', 'go', 'leave'] }
  /** the armourer (rules 28): one slot a winter; `options` 'keep' or another piece's id (data.ts KIT) */
  | { q: 'kit'; slot: Slot; now: string; options: string[] }
  | { q: 'bribe'; cost: number; options: ['pay', 'not'] }
  | { q: 'buyin'; options: ['buy', 'not'] }
  | { q: 'candidate'; options: Cand[] }
  | { q: 'switch'; cand: Cand; est: number; need: number; options: ['switch', 'stay'] }
  /** the second oath (rules 25): Otho is dead, and his men choose */
  /** the seal (rules 26): `held` the men held back in 67; let them go, ask them to stay, or walk out himself */
  | { q: 'seal'; held: number[]; options: ('let' | 'ask' | 'on' | 'walk')[] }
  | { q: 'oath'; options: ['vespasian', 'home'] }
  /** the way through a posting (FRAME 1): the ways open to him now */
  | { q: 'way'; id: string; options: Way[] };

export type QueryKind = Query['q'];
/** Where answers come from when none is recorded: a bot's policy, or nothing (the player). */
export type Source = (q: Query, s: Run) => string | undefined;

export interface Run {
  seed: number; background: string; policy: string | null; focus: Style; cand: Cand;
  off: string[]; force: Force;
  lv: Record<Key, number>; year: number; ch: number; lang: string | null; abroad: boolean; ala: boolean;
  rank: number; rankSince: number; fame: number; fameTier: number;
  favour: { patron: number; corbulo: number; rival: number }; money: number; contacts: string[]; decorations: number;
  /** each contact's warmth, 0-3 (FRAME 2); `contacts` lists every one ever made */
  warmth: Record<string, number>;
  /** the way taken through each chapter's posting */
  ways: Record<number, Way>;
  /** the households before this one (estranged or lost): their children are still his */
  pastHouseholds: Household[];
  rivalActive: boolean; rescued: boolean;
  /** each thread step reached, counted: what the story engine queues scenes from, and what the
   *  reach report reads (DESIGN 7.2) */
  threads: Record<string, number>;
  /** the threads' beats waiting (FRAME 7, at most THREAD.queue): the beat and whose it is; each
   *  beat already asked, by `id:who`, with the year; the year the rival appeared */
  tqueue: { id: string; who: string }[]; tdone: Record<string, number>; rivalSince: number | null;
  /** what he wears and carries in a fight, a piece a slot (rules 28, data.ts KIT) */
  kit: Record<Slot, string>;
  /** each moment's answer, by its id (rules 13): what a later moment reads back (data.ts Moment `after`) */
  said: Record<string, string>;
  /** rules 17: the allied levies' footing in the Bosporus's line fights (data.ts CHAPTER3.levies) */
  levies: number;
  lasting: number; outNow: boolean; fights: number; chosen: Record<number, string>;
  /** the duties done at each place since its deck was last spent (data.ts DUTIES) */
  dutiesDone: Record<string, string[]>;
  /** the posting under way: its plan's standing and the climax chosen (FRAME 4) */
  plan: { id: string; standing: number; beats: number; climax: string | null; edge: string | null } | null;
  /** fights fought in each kind: his experience of it (data.ts KINDX) */
  kx: Record<Kind, number>;
  /** blood off each fight for the rest of the season: a lost fight's wound (data.ts LOSS) */
  hurt: number;
  /** a wound taken at the season's end (a section moment, rules 13), carried into the next
   *  season's fights: the season's own wounds close when it begins */
  hurtOver: number;
  lads: Lad[];
  household: Household | null; equestrian: 'rank' | 'wealth' | null;
  /** the woman met and not yet tied to him (rules 8): the winter met, where; the year the next
   *  may be met; the posting he was last at */
  woman: { met: number; where: Region; post: string } | null; nextWoman: number; post: string | null;
  /** the women met over the career, taken or not (at most HOUSEHOLD.women) */
  womenMet: number;
  ending: 'alive' | 'killed' | 'broken' | 'disgraced' | null; endYear: number | null;
  finale: FinaleState;
  stats: Stats;
  log: string[];
  /** what the player is told; the rules never read it (Told) */
  told: Told[];
  rng: Record<StreamName, Rng>;
  /** the replay: questions asked so far, the saved career, where unrecorded answers come from */
  asked: number; career: Career; src: Source;
  /** what the run is doing now, for the screen: the season's place and the fight under way */
  where: { seg: string | null; mission: string | null };
  /** the last fight ended: for the screen; the rules never read it */
  lastFight: { kind: Kind; result: 'decisive' | 'won' | 'lost' | 'down'; style: Style } | null;
  /** the key fight being fought (data.ts KEYFIGHTS), for the screens' words; no rule reads it */
  keyFight: string | null;
  /** every fight ended, as "kind:result": for the screen's news; the rules never read it */
  results: string[];
  /** where in the year the run is: for the date line; the rules never read it */
  phase: 'enlist' | 'spring' | 'campaign' | 'autumn' | 'winter' | 'finale'; // spring and autumn: dates only, no rule reads them
  /** the men who fell, and the newcomers among the named men: story, never read by the rules */
  fallen: Fallen[];
  /** the men who served their time and went home */
  retired: Retired[];
  /** the year each of the first named men fell: each makes room for one newcomer */
  namedDue: number[];
  namedJoined: number;
}

export class Pause { constructor(public q: Query) {} }
export class AnswerError extends Error {}

function seedStreams(seed: number): Record<StreamName, Rng> {
  const rng = {} as Record<StreamName, Rng>;
  for (const l of [...STREAMS, 'read', 'names'] as StreamName[]) rng[l] = makeRng(hashString(`${seed}|${l}`));
  return rng;
}

export function newRun(career: Career, src: Source, cand: Cand): Run {
  const { seed, opts } = career;
  const B = BACKGROUNDS[opts.background];
  if (!B) throw new Error(`unknown background ${opts.background}`);
  const lv = Object.fromEntries([...STYLES, ...SKILLS, ...LANGS].map((k) => [k, 0])) as Record<Key, number>;
  Object.assign(lv, B.start);
  const zero = () => ({ line: 0, single: 0, close: 0, skirmish: 0, mounted: 0 });
  const s: Run = {
    seed, background: opts.background, policy: opts.policy ?? null, focus: opts.focus || 'drill', cand,
    off: opts.off || [], force: opts.force || {},
    lv, year: 42, ch: 0, lang: 'germanic', abroad: false, ala: false,
    rank: 0, rankSince: 42, fame: 0, fameTier: 1,
    favour: { patron: B.favour || 0, corbulo: 0, rival: 0 }, money: 0, contacts: [], decorations: 0,
    warmth: {}, ways: {}, pastHouseholds: [], rivalActive: false, rescued: false, threads: {}, tqueue: [], tdone: {}, rivalSince: null, said: {}, levies: 0,
    kit: Object.fromEntries(SLOTS.map((x) => [x, KIT[x][0]!.id])) as Record<Slot, string>,
    lasting: 0, outNow: false, fights: 0, chosen: {}, dutiesDone: {}, plan: null, kx: { line: 0, single: 0, close: 0, skirmish: 0, mounted: 0 }, hurt: 0, hurtOver: 0,
    lads: [],
    household: null, equestrian: null, woman: null, nextWoman: WOMAN.from, post: null, womenMet: 0,
    ending: null, endYear: null,
    finale: { cand: null, impact: 0, won: false, changed: false, part: false, switched: false },
    stats: {
      fought: zero(), won: zero(),
      downs: 0, covers: 0, coveredBack: 0, turned: 0, trainedFought: 0, trainedWon: 0, ignored: 0, matesLost: 0, missions: 0, missionsWon: 0, missionsPart: 0, deeds: 0, extras: 0,
      losses: { trust: 0, fame: 0, wound: 0, kit: 0 },
      beats: { clean: 0, price: 0, wrong: 0 }, quiet: 0, strikes: 0, shouts: 0, late: 0, newMen: 0, endings: 0,
      duties: 0, avoided: 0, ambushes: 0, nights: 0, moments: 0, planBeats: 0, complications: 0, standingSum: 0, threadBeats: {}, estranged: 0,
      tierYear: [42, null, null, null, null], centurionYear: null, householdLost: false,
    },
    log: [], told: [], rng: seedStreams(seed),
    asked: 0, career, src, where: { seg: null, mission: null }, lastFight: null, keyFight: null, results: [], phase: 'enlist',
    fallen: [], retired: [], namedDue: [], namedJoined: 0,
  };
  for (let i = 0; i < SECTION.size; i++) {
    const written = i < SECTION.written;
    const vet = SECTION.startVeterans.includes(i);
    s.lads.push({
      alive: true, skill: vet ? SECTION.veteranSkill : SECTION.startSkill, bond: i === SECTION.rival ? SECTION.rivalBond : SECTION.startBond,
      written, ...newLink(s), ...newMan(s, written ? i : null), pressed: false,
      enlisted: SERVICE.enlisted[i] ?? 42 - s.rng.service.int(SERVICE.founding[1] - SERVICE.founding[0] + 1) - SERVICE.founding[0],
    });
    // the unnamed veteran speaks as one (a voice is story: no rule reads it)
    if (vet && !written) s.lads[i]!.voice = 'the old hand';
  }
  return s;
}

/** A new man's own rule state: his link (from the section stream: the rules read it) and no
 *  thread yet. */
export function newLink(s: Run): Pick<Lad, 'link' | 'want' | 'owed' | 'grudge'> {
  const r = s.rng.section.float(0, 1);
  let acc = 0, link: Lang | null = null;
  for (const [l, p] of Object.entries(LADS.links) as [Lang, number][]) { acc += p; if (r < acc) { link = l; break; } }
  return { link, want: null, owed: false, grudge: false };
}

/** Who a new man is: a named man's name, or a name and a voice drawn from the `names` stream,
 *  not shared with a living man or one who fell (until the pool runs out). Never read by a rule. */
export function newMan(s: Run, named: number | null): Pick<Lad, 'name' | 'named' | 'voice' | 'joined'> {
  if (named !== null) return { name: NAMED[named]!, named, voice: null, joined: s.year };
  const r = s.rng.names;
  const living = s.lads.filter((l) => l.alive);
  const used = new Set<string>([...NAMED, ...living.map((l) => l.name), ...s.fallen.map((f) => f.name), ...s.retired.map((f) => f.name)]);
  const free = NAME_POOL.filter((n) => !used.has(n));
  const pool = free.length ? free : NAME_POOL.filter((n) => !living.some((l) => l.name === n));
  const heard = new Set(living.map((l) => l.voice));
  const voices = VOICES.filter((v) => !heard.has(v));
  return { name: pool[r.int(pool.length)]!, named: null, voice: (voices.length ? voices : VOICES)[r.int((voices.length ? voices : VOICES).length)]!, joined: s.year };
}

/** The rules ask; the recorded answer, else the source's, else the replay stops here. */
export function ask(s: Run, q: Query): string {
  const i = s.asked;
  // in place: a rule may hold a stream across a question (the fight holds rng.fight)
  for (const r of s.career.reseeds) if (r.at === i) for (const l of Object.keys(s.rng) as StreamName[]) s.rng[l].state = hashString(`${s.seed}|${l}|${r.at}|${r.salt}`);
  let a = s.career.answers[i];
  if (a === undefined) {
    a = s.src(q, s);
    if (a === undefined) throw new Pause(q);
    s.career.answers.push(a);
  }
  if (!(q.options as string[]).includes(a) && !(q.q === 'move' && a === 'auto')) {
    throw new AnswerError(`answer ${i} "${a}" is not one of ${q.q}: ${q.options.join(', ')}`);
  }
  s.asked++;
  return a;
}

// ---- reading the run (the model's own helpers) ---------------------------------------------

export const off = (s: Run, k: string) => s.off.includes(k);
export const lvl = (s: Run, k: Key) => (off(s, k) ? 0 : s.lv[k]);
export const say = (s: Run, msg: string) => { s.log.push(`${s.year} | ${msg}`); };
/** Tell the player something the rules did (Told); never read back by the rules. */
/** Where he is posted this season: the posting's id, or 'britain' (every season in the province)
 *  or 'civilwar' (68-69). A woman lives at one (data.ts SAFE_CITY). */
export function postOf(s: Run): string {
  return s.where.mission ?? (s.where.seg === 'civilwar' || s.where.seg === 'transit' ? 'civilwar' : 'britain');
}
/** A posting's region: Britain, the Rhine, the East or Italy. */
export function regionOf(post: string): Region {
  const m = MISSIONS[post];
  return post === 'civilwar' ? 'italy' : !m ? 'britain' : m.lang === 'germanic' ? 'rhine' : 'east';
}
/** A household ends (lost or estranged): the next woman may be met `WOMAN.gap` winters on. */
export function householdEnds(s: Run) { s.nextWoman = Math.max(s.nextWoman, s.year + WOMAN.gap); }

export const tell = (s: Run, t: Told) => { s.told.push(t); };
/** The one place money changes: the purse, and the line the player is told. */
export const purse = (s: Run, delta: number, why: MoneyWhy) => { s.money += delta; tell(s, { e: 'money', delta, why, balance: s.money, year: s.year }); };
export const alive = (s: Run) => s.lads.filter((l) => l.alive);
export const writtenAlive = (s: Run) => s.lads.filter((l) => l.alive && l.written).length;
/** The named men alive: the first three and any of the later three who joined (FRAME question 7). */
export const namedAlive = (s: Run) => s.lads.filter((l) => l.alive && l.named !== null).length;
/** A man's years in the legions. */
export const served = (s: Run, l: Lad) => s.year - l.enlisted;
/** His term is up this winter: 25 years, and every 5 after. */
export const termUp = (s: Run, l: Lad) => l.alive && !off(s, 'service') && (!off(s, 'quietyears') || s.year < SERVICE.heldFrom + 1) && served(s, l) >= SERVICE.term && (served(s, l) - SERVICE.term) % SERVICE.more === 0;
/** The named men who lived: with him still, or home with their time served (rules 23). */
export const namedLived = (s: Run) => namedAlive(s) + s.retired.filter((l) => l.named !== null).length;
export const writtenLived = (s: Run) => writtenAlive(s) + s.retired.filter((l) => l.written).length;
export const veterans = (s: Run) => s.lads.filter((l) => l.alive && l.skill >= SECTION.veteranSkill).length;
export const bondFactor = (l: Lad) => 0.5 + 0.25 * Math.min(l.bond, 2);
export const sectionStrength = (s: Run) => alive(s).reduce((a, l) => a + l.skill * bondFactor(l), 0) / SECTION.size;
export const age = (s: Run) => s.year - 25;
export const kindOf = (k: Key): 'style' | 'skill' | 'lang' => ((STYLES as string[]).includes(k) ? 'style' : (SKILLS as string[]).includes(k) ? 'skill' : 'lang');
export const usable = (s: Run, st: Style) => st !== 'horse' || s.ala;
export const logistic = (x: number) => 1 / (1 + Math.exp(-x));

export function end(s: Run, kind: NonNullable<Run['ending']>, why: string) {
  if (s.ending) return;
  s.ending = kind; s.endYear = s.year;
  say(s, `ENDING ${kind}: ${why}`);
}

/** Disgrace, unless a warm contact speaks for him: once a career, and it spends the contact
 *  (FRAME 2). Returns true if he is disgraced. */
export function disgrace(s: Run, why: string): boolean {
  if (s.ending) return false;
  const c = s.rescued ? undefined : Object.keys(s.warmth).find((k) => s.warmth[k]! >= CONTACT.rescueFrom);
  if (c) {
    s.rescued = true; s.warmth[c] = 0; thread(s, 'rescue');
    tell(s, { e: 'saved', contact: c, why, year: s.year });
    say(s, `saved from disgrace by his friend in ${c} (${why})`);
    return false;
  }
  end(s, 'disgraced', why);
  return true;
}

/** A thread step reached (story only: the rules never read `threads`). */
export const thread = (s: Run, id: string) => { s.threads[id] = (s.threads[id] ?? 0) + 1; };

/** Favour with the patron, at the rival's cost once he has appeared (FRAME question 6). */
export function patronFavour(s: Run, n: number) {
  s.favour.patron += n;
  if (n > 0 && s.rivalActive) s.favour.rival = Math.max(0, s.favour.rival - RIVAL.seesaw * n);
}

/** A contact warmer (met on a posting, a letter, an extra job), up to CONTACT.max. */
export function warm(s: Run, c: string, n: number) {
  if (!s.contacts.includes(c)) s.contacts.push(c);
  s.warmth[c] = Math.min(CONTACT.max, (s.warmth[c] ?? 0) + n);
}

export function addFame(s: Run, n: number) {
  s.fame = Math.max(0, s.fame + n);
  if (s.year < 68) s.fame = Math.min(s.fame, FAME.capBefore68);
  let t = 1;
  for (let i = 1; i < FAME.tiers.length; i++) if (s.fame >= FAME.tiers[i]!) t = i + 1;
  for (let i = s.fameTier; i < t; i++) if (s.stats.tierYear[i] === null) s.stats.tierYear[i] = s.year;
  s.fameTier = t;
}

export function grow(s: Run, k: Key, n: number) {
  const fast = BACKGROUNDS[s.background]!.fast.includes(k) ? TRAIN.bgMult : 1;
  s.lv[k] = Math.min(CAP[kindOf(k)], s.lv[k] + n * fast);
}

/** A season's or a posting's beat outcome on the run (FRAME-decisions-and-prose 4 and 5). What it does to the season's
 *  fights (next, avoid, ambush) the season reads itself. */
export function runFx(s: Run, fx: FightFx, why: MoneyWhy, man?: Lad, stream: 'season' | 'plan' | 'thread' = 'season') {
  if (fx.fame) addFame(s, fx.fame);
  if (fx.money) purse(s, Math.round(fx.money), why);
  if (fx.bond) for (const l of alive(s)) l.bond = Math.min(SECTION.bondMax, Math.max(0, l.bond + fx.bond));
  if (fx.favour) patronFavour(s, fx.favour);
  if (fx.hurt) s.hurt = Math.min(LOSS.woundMax, s.hurt + fx.hurt);
  if (fx.mateHurt) { const l = alive(s); if (l.length) { const m = l[s.rng[stream].int(l.length)]!; m.skill = Math.max(0, m.skill - fx.mateHurt); } }
  if (fx.learn) for (const [k, v] of Object.entries(fx.learn)) grow(s, k as Key, v!);
  if (man && fx.man) man.bond = Math.min(SECTION.bondMax, Math.max(0, man.bond + fx.man));
  if (man && fx.manSkill) man.skill = Math.min(SECTION.skillCap, Math.max(0, man.skill + fx.manSkill));
  if (fx.deed) { s.stats.deeds++; addFame(s, FAME.deed); if (s.rng[stream].chance(DEED.decoration)) { s.decorations++; say(s, 'decorated for a deed'); } }
}
