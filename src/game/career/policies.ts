// The kill gate's seven fixed policies (SPEC section 14), ported, and how each answers the
// career's questions. Each answer is the choice the model's policy made at the same point, so a
// policy playing the career ends exactly where the model ended (tests/equivalence.test.ts).
//
// One rule for the player and the bots (game-building rule 7): a bot answers the same questions
// the player is asked, through the same ask(), and the career is the same code for both.

import { KINDS, FIGHT, pieceOf, type Piece, MISSIONS, MONEY, CONTACT, OPENINGS, EVENTS, ENDINGS, DUTIES, NIGHTS, MOMENTS, BRIEF, INTO, STEPS, BEAT, type Key, type Cand, type Style, type Kind, type Way, type Reads, type Approach, type FightFx } from './data';
import { counter, rpsOf, turnStyle, beatChance, bestStyle, BEATS } from './fight';
import { fitOf, postingKind, stepList } from './postings';
import { beatOf } from './threads';
import type { Run, Lad, Query, Source, Move } from './state';

export interface Policy {
  /** what he says to a man whose term is up (rules 23) */
  term: 'stay' | 'go' | 'leave';
  train: (s: Run) => [Key, number][];
  langFirst: boolean;
  cover: (s: Run, mate: Lad, kind: Kind) => boolean;
  extras: (s: Run) => boolean;
  mission: (s: Run, ids: [string, string], fit: (id: string) => number) => string;
  style: (s: Run, kind: Kind, best: Style) => Style;
  household: number | null; goToFamily: boolean;
  /** at a change of posting, with a woman (rules 8): she follows him, or makes her home where she is */
  follow: (s: Run) => 'follow' | 'home';
  candidate: Cand; switch: (s: Run, est: number, need: number) => boolean;
  buyIn: boolean; trade: boolean; court: boolean; bribe: boolean; tend: boolean;
  /** writes to his contacts in winter (FRAME 2); courts the rival patron (FRAME question 6) */
  write: boolean; courtRival: boolean;
  /** the way he leans to, when two are close (FRAME 1): every policy takes the best chance */
  lean: Way;
  /** in a fight's beats (FRAME-decisions-and-prose 6): what he leans on when two approaches are
   *  close; how he covers a mate he chooses to cover; what he does when the enemy breaks */
  leans: Reads[];
  coverHow: (s: Run, q: Extract<Query, { q: 'cover' }>) => 'cover' | 'strike' | 'shout';
  rout: (s: Run) => 'pursue' | 'tend' | 'strip' | 'best';
  /** a posting's climax (FRAME 4): make sure, go for all of it, or hand it on; and who gets the
   *  credit after */
  climax: (s: Run, q: Extract<Query, { q: 'climax' }>) => string;
  credit: (s: Run, id: string) => string;
  /** the threads' wants and tests (FRAME-decisions-and-prose 7): the answer his character gives
   *  to a beat, by its id; a beat not named is answered by the best expected outcome. The test
   *  is "where the player decides who he is": without this every policy gave the same answer in
   *  five beats of seven, and eleven answers were never reached (KILLGATE round 8). */
  threads: Partial<Record<string, string>>;
}

// The written rule for most men: cover a mate who does not yet owe him, or one of the named men
// (all six alike, FRAME question 7), while his own body can take it.
const sometimes = (s: Run, mate: Lad) => (mate.named !== null || mate.bond < 2) && s.lasting < 3;
const fitPick = (_s: Run, ids: [string, string], fit: (id: string) => number) => (fit(ids[0]) >= fit(ids[1]) ? ids[0] : ids[1]);
const careful = (s: Run) => s.lasting < 2 && !s.outNow;
const lowEstimate = (_s: Run, est: number, need: number) => est < need - 1;

const base: Omit<Policy, 'train'> = {
  langFirst: true, cover: sometimes, extras: careful, mission: fitPick,
  style: (_s, _kind, best) => best, household: 46, goToFamily: true, follow: () => 'follow',
  candidate: 'vespasian', switch: () => false,
  buyIn: false, trade: false, court: false, bribe: false, tend: false,
  write: true, courtRival: false, lean: 'craft',
  leans: [], coverHow: (_s, q) => (q.strike >= 0.75 ? 'strike' : 'cover'), rout: () => 'best',
  // the safer finish unless the objective is near sure either way
  climax: (_s, q) => (q.chances.all! >= 0.8 ? 'all' : 'sure'),
  // credit to the friend there until he would count in 69, then the patron
  credit: (s, id) => ((s.warmth[MISSIONS[id]!.contact] ?? 0) < CONTACT.impactFrom ? 'friend' : 'patron'),
  threads: {}, term: 'leave',
};

export const POLICIES: Record<string, Policy> = {
  // One style, all the way. Which style is opts.focus (default drill).
  specialist: {
    ...base, term: 'stay', langFirst: false, lean: 'force', leans: ['style'], rout: (s) => (s.hurt ? 'tend' : 'pursue'),
    train: (s) => [[s.focus, 2], ['letters', 1], [s.focus, 3], ['command', 1], [s.focus, 4], ['command', 2], [s.focus, 5], ['letters', 2], ['command', 3], ['presence', 2], ['command', 5]],
    mission: (s, ids, fit) => {
      const lean = (id: string) => MISSIONS[id]!.kinds[s.focus as Kind] ?? 0;
      return lean(ids[0]) === lean(ids[1]) ? fitPick(s, ids, fit) : lean(ids[0]) > lean(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'otho', switch: lowEstimate,
  },
  // Training spread over three styles and the skills. Otho's man since rules 26: the patron's cap and
  // mark make Otho his better road (25% against 14%), and he had been leaving the patron in July 6 times in 10
  generalist: {
    ...base,
    train: () => [['drill', 1.5], ['swimming', 1], ['knife', 1.5], ['sling', 1], ['fieldcraft', 1], ['letters', 1], ['horse', 1.5], ['drill', 2.5], ['knife', 2.5], ['sling', 2], ['command', 1],
      ['engineering', 2], ['drill', 3.5], ['knife', 3], ['sling', 3], ['command', 2], ['letters', 2], ['presence', 2], ['command', 3], ['drill', 4.5], ['knife', 4], ['command', 4], ['presence', 3]],
    candidate: 'otho', switch: lowEstimate,
  },
  // The lads first: always covers, learns medicine, tends to them.
  mates: {
    ...base, term: 'go', cover: () => true, tend: true, lean: 'people', leans: ['section', 'medicine'], coverHow: () => 'cover', rout: () => 'tend', credit: () => 'section',
    // the section first: its secret is not told, a man owed is lied for
    threads: { contact_test: 'refuse', man_test: 'lie' },
    train: () => [['medicine', 2], ['drill', 2], ['letters', 1], ['medicine', 3], ['drill', 3], ['command', 2], ['letters', 2], ['knife', 2], ['command', 3], ['drill', 4], ['presence', 2], ['command', 4]],
    candidate: 'otho', switch: lowEstimate,
  },
  // Never covers; trains to win his own fights.
  loneblade: {
    ...base, term: 'stay', langFirst: false, cover: () => false, household: null, goToFamily: false, write: false, lean: 'force',
    leans: ['style', 'knife', 'drill'], rout: (s) => (s.hurt ? 'best' : 'pursue'),
    // owes no one and keeps no one: a friend's want refused, a man's put off, his own word to
    // both patrons
    threads: { contact_want: 'refuse', contact_test: 'tell', man_want: 'later', man_test: 'report', rival_test: 'both' },
    train: () => [['drill', 2], ['knife', 2], ['fieldcraft', 1], ['drill', 3], ['knife', 3], ['letters', 1], ['command', 1], ['drill', 4], ['knife', 4], ['command', 2], ['fieldcraft', 3], ['drill', 5], ['command', 4]],
    candidate: 'patron', switch: lowEstimate,
  },
  // Covers where officers can see it; seeks the most dangerous posting; bribes and courts.
  climber: {
    ...base, term: 'stay', cover: (_s, _mate, kind) => kind === 'line', extras: () => true, household: 50, goToFamily: false, follow: () => 'home',
    leans: ['presence', 'command'], coverHow: (_s, q) => (q.kind === 'line' ? 'cover' : 'shout'), rout: () => 'pursue',
    climax: (_s, q) => (q.chances.all! >= 0.5 ? 'all' : 'hand'), credit: () => 'patron',
    // the patron first: he pays rather than spend his name, goes on the errand, gives up the man
    threads: { contact_want: 'pay', contact_test: 'tell', woman_test: 'go', man_want: 'give', man_test: 'report', rival_test: 'give' },
    train: () => [['letters', 2], ['drill', 2], ['command', 2], ['presence', 2], ['drill', 3], ['command', 3], ['letters', 3], ['presence', 3], ['command', 4], ['drill', 4], ['command', 5]],
    mission: (_s, ids) => {
      const w = (id: string) => MISSIONS[id]!.fame * MISSIONS[id]!.danger;
      return w(ids[0]) >= w(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'patron', switch: lowEstimate, buyIn: true, court: true, bribe: true, courtRival: true, lean: 'people',
  },
  // Declines the extras; takes the safer posting; saves.
  quiet: {
    ...base, term: 'go', extras: () => false, leans: ['drill', 'fieldcraft', 'section'], rout: () => 'tend', climax: () => 'sure',
    // keeps out of it: something true and useless, money where money ends a matter, none for
    // her family's (he saves)
    threads: { contact_test: 'half', woman_want: 'refuse', man_test: 'pay' },
    train: () => [['engineering', 2], ['letters', 2], ['drill', 2], ['medicine', 1], ['command', 1], ['drill', 3], ['engineering', 3], ['command', 2], ['letters', 3], ['command', 3]],
    mission: (_s, ids) => (MISSIONS[ids[0]]!.danger <= MISSIONS[ids[1]]!.danger ? ids[0] : ids[1]),
    candidate: 'vespasian',
  },
  // Takes the paying postings; trades; buys into the equestrian order if he can.
  moneymaker: {
    ...base, extras: (s) => s.fameTier < 3 && careful(s), trade: true, buyIn: true, rout: () => 'strip', follow: () => 'home',
    // pays: what money settles he settles with money
    threads: { contact_want: 'pay', woman_want: 'pay', man_want: 'give', man_test: 'pay' },
    train: () => [['letters', 2], ['drill', 2], ['presence', 2], ['command', 1], ['drill', 3], ['letters', 3], ['presence', 3], ['command', 2], ['knife', 2], ['command', 3]],
    mission: (_s, ids) => (MISSIONS[ids[0]]!.money >= MISSIONS[ids[1]]!.money ? ids[0] : ids[1]),
    candidate: 'vespasian',
  },
};

/** The model's winter action for action `a`, in its order: tend, the local language, trade,
 *  court, train. */
function winterAnswer(p: Policy, s: Run, a: number, options: string[]): string {
  const wanting = s.lads.filter((l) => l.alive && l.want === 'open');
  const weak = s.lads.filter((l) => l.alive && l.named !== null && l.bond < 2);
  if (p.tend && a === 0 && (wanting.length || weak.length)) return `tend:${s.lads.indexOf((wanting[0] ?? weak[0])!)}`;
  // a letter to the friend most nearly warm enough to count in 69 (once a winter)
  const cold = s.contacts.filter((c) => (s.warmth[c] ?? 0) < CONTACT.impactFrom).sort((x, y) => (s.warmth[y] ?? 0) - (s.warmth[x] ?? 0));
  if (p.write && a === 1 && cold.length && options.includes(`write:${cold[0]}`)) return `write:${cold[0]}`;
  if (p.courtRival && options.includes('court:rival') && s.favour.rival < s.favour.patron - 2) return 'court:rival';
  if (p.langFirst && s.lang && s.lv[s.lang as Key] < 2) return 'lang';
  if (p.trade && options.includes('trade')) return 'trade';
  if ((p.court || (p.trade && s.money >= MONEY.courtWhenRich)) && options.includes('court')) return 'court';
  for (const [k, cap] of p.train(s)) {
    if (k === 'horse' && !s.ala) continue;
    if (s.lv[k] < cap) return `train:${k}`;
  }
  return 'rest';
}

/** How a policy answers each question. `reader`: play the shown read as a careful player
 *  would (DESIGN 14, question 3); otherwise every move is the model's own rule ('auto'). */
export function answerFor(p: Policy, q: Query, s: Run, reader = false): string {
  switch (q.q) {
    case 'style': return p.style(s, q.kind, q.best);
    case 'move': return reader ? readerMove(q) : 'auto';
    case 'turn': { const t = turnStyle(s, q.style, q.to); return t === q.style ? 'keep' : t; }
    case 'cover': {
      if (p.cover(s, s.lads[q.lad]!, q.kind)) { const h = p.coverHow(s, q); return q.options.includes(h) ? h : 'cover'; }
      // not covering: a shout costs him nothing, if it has a fair chance (the loneblade never helps)
      return p.leans.includes('knife') || !q.options.includes('shout') || q.shout < 0.5 ? 'hold' : 'shout';
    }
    case 'open': return bestApproach(p, s, q.kind, q.style, q.danger, OPENINGS[q.kind], q.options);
    case 'event': return bestApproach(p, s, q.kind, q.style, q.danger, EVENTS.find((e) => e.id === q.id)!.answers, q.options, q.ex.footing);
    case 'end': { const r = p.rout(s); return r === 'best' ? bestApproach(p, s, q.kind, s.lastFight?.style ?? 'drill', q.danger, ENDINGS, q.options) : r; }
    case 'duty': return bestApproach(p, s, 'line', bestStyle(s, 'line'), q.danger, DUTIES.find((d) => d.id === q.id)!.answers, q.options);
    // a man who means to back the patron in 69 does not hand over his letter (rules 24)
    case 'moment': return bestApproach(p, s, 'line', bestStyle(s, 'line'), q.danger, MOMENTS[q.id]!.answers, q.id === 'patronletter' && s.cand === 'patron' ? q.options.filter((x) => x !== 'give') : q.options, 0, false, q.lad >= 0 ? s.lads[q.lad] : undefined);
    case 'camp': return bestApproach(p, s, 'line', bestStyle(s, 'line'), 1, NIGHTS.find((d) => d.id === q.id)!.answers, q.options, 0, false, s.lads[q.lad]);
    case 'brief': return bestApproach(p, s, postingKind(q.id), bestStyle(s, postingKind(q.id)), MISSIONS[q.id]!.danger, BRIEF, q.options);
    case 'into': return bestApproach(p, s, postingKind(q.id), bestStyle(s, postingKind(q.id)), MISSIONS[q.id]!.danger, INTO, q.options);
    case 'step': return bestApproach(p, s, postingKind(q.id), bestStyle(s, postingKind(q.id)), MISSIONS[q.id]!.danger, stepList(s, q.way, q.n), q.options);
    case 'thread': {
      const b = beatOf(q.id), man = b.kind === 'man' ? s.lads.find((l) => l.alive && l.name === q.who) : undefined;
      const own = p.threads[q.id];
      if (own && q.options.includes(own)) return own;
      return bestApproach(p, s, 'line', bestStyle(s, 'line'), 1, b.answers, q.options, 0, false, man);
    }
    case 'climax': return p.climax(s, q);
    case 'after': return p.credit(s, q.id);
    case 'extras': return p.extras(s) ? 'go' : 'stay';
    case 'posting': return p.mission(s, q.ids, (id) => fitOf(s, id)) === q.ids[0] ? 'A' : 'B';
    case 'family': return p.goToFamily ? 'go' : 'stay';
    case 'follow': return p.follow(s);
    case 'woman': return p.household !== null ? 'speak' : 'pass';
    case 'household': return p.household !== null && s.year >= p.household ? 'take' : 'not';
    case 'winter': return winterAnswer(p, s, q.a, q.options);
    case 'service': return p.term;
    case 'kit': return kitAnswer(s, q);
    case 'bribe': return p.bribe ? 'pay' : 'not';
    case 'buyin': return p.buyIn ? 'buy' : 'not';
    case 'candidate': return s.cand;
    // he keeps his word if he gave it, and the men who rest on their mates let them go; the quiet man,
    // worn out, goes with them
    case 'seal': return p === POLICIES.quiet && s.lasting >= 2 ? 'walk' : q.options.includes('on') ? 'on' : s.said.held === 'promise' || p === POLICIES.mates ? 'let' : 'ask';
    // Otho's man goes on to Vespasian while his body can take it; two lasting wounds and he goes home
    case 'oath': return s.lasting >= 2 ? 'home' : 'vespasian';
    case 'switch': return p.switch(s, q.est, q.need) ? 'switch' : 'stay';
    case 'way': { // the best chance, leaning to his own way when it is within a tenth
      const score = (w: Way) => fitOf(s, q.id, w) + (w === p.lean ? 0.1 : 0);
      return [...q.options].sort((a, b) => score(b) - score(a))[0]!;
    }
  }
}

/** The piece that serves the kinds of fight he has had most, and the way he moves (press, guard and
 *  feint about equally often): a man with no taste of his own in it. */
function kitAnswer(s: Run, q: Extract<Query, { q: 'kit' }>): string {
  const all = KINDS.reduce((n, k) => n + s.kx[k], 0) || 1;
  const worth = ({ fx }: Piece) => KINDS.reduce((n, k) => n + ((fx.kinds?.[k] ?? 0) * s.kx[k]) / all, 0) + ((fx.press ?? 0) + (fx.guard ?? 0) + (fx.feint ?? 0)) / 3 + (fx.read ?? 0) * FIGHT.rps;
  let best = 'keep', bv = worth(pieceOf(q.now)) + 0.01;
  for (const id of q.options.slice(1)) { const v = worth(pieceOf(id)); if (v > bv) { bv = v; best = id; } }
  return best;
}

/** What an outcome is worth to a careful player, roughly in steps of ground (the bots' rule; the
 *  rules never read it). */
function fxValue(fx: FightFx, s: Run, footing = 0): number {
  return (fx.footing ?? 0) + 0.8 * (fx.edge1 ?? 0) + 0.3 * (fx.breath ?? 0) + 1.2 * (fx.blood ?? 0) + 0.8 * (fx.readNext ?? 0)
    + 1.5 * (fx.guard ?? 0) + 1.2 * (fx.press ?? 0) + 10 * (1 - (fx.enemy ?? 1)) + (fx.second === true ? -1 : fx.second === false ? 1 : 0)
    + 0.5 * (1 - (fx.mates ?? 1)) + (fx.end === 'won' ? 3 - footing : fx.end === 'quiet' ? 2.5 : 0)
    + 0.3 * (fx.fame ?? 0) + (fx.money ?? 0) / 200 + 3 * (fx.bond ?? 0) + 0.5 * (fx.favour ?? 0) - (fx.hurt ?? 0) * (s.hurt ? 1.5 : 1) - (fx.mateHurt ?? 0)
    // the season's beats: a fight spared or begun a step up; an ambush; a key learned; one man
    + 0.8 * (fx.next ?? 0) + (fx.avoid ? 1 : 0) - (fx.ambush ? 1.5 : 0)
    + 3 * Object.values(fx.learn ?? {}).reduce((a, b) => a + (b ?? 0), 0) + 0.6 * (fx.man ?? 0) + 0.5 * (fx.manSkill ?? 0)
    // the posting's plan: a point of standing is worth about a step; a complication costs one
    + 0.8 * (fx.standing ?? 0) - (fx.complication ? 1 : 0)
    // the threads: a contact's warmth, a slight to the woman, the rival's favour, a man owed
    + 0.5 * (fx.warmth ?? 0) - 0.4 * (fx.slight ?? 0) + 0.2 * (fx.rival ?? 0) + (fx.owed ? 1.2 : 0)
    // a man of the section gone (rules 20): about what a man's trust and skill are worth together
    - (fx.manGone ? 2 : 0)
    // his household warned (rules 22): her loss halved, near half of it to nothing
    + (fx.warned ? 2 : 0) + 3 * (fx.impact ?? 0);
}
/** What a policy cares for in the threads, on top of fxValue: the letter-writers their friends,
 *  the men who keep a woman her, the rival's courtiers the rival. */
const threadLean = (p: Policy, fx: FightFx) => (p.write ? 0.4 : 0) * (fx.warmth ?? 0)
  - (p.household !== null ? 0.5 : 0) * (fx.slight ?? 0) + (p.courtRival ? 0.5 : 0) * (fx.rival ?? 0);
/** The approach with the best expected outcome, leaning a little to what the policy leans on. */
export function bestApproach(p: Policy, s: Run, kind: Kind, st: Style, danger: number, list: Approach[], options: string[], footing = 0, worst = false, man?: Lad): string {
  let best = options[0]!, bv = -Infinity;
  for (const id of options) {
    const a = list.find((x) => x.id === id)!;
    const c = beatChance(s, a, kind, st, danger), w = (1 - c) * BEAT.wrong;
    // losing the woman (rules 14) costs a policy that means to make a home within a year
    const ev = (fx: FightFx) => fxValue(fx, s, footing) + threadLean(p, fx) - (fx.gone && p.household !== null && p.household <= s.year + 1 ? 3 : 0);
    const v = c * ev(a.clean) + w * ev(a.wrong) + (1 - c - w) * ev(a.price) + (p.leans.includes(a.reads) ? 0.3 : 0)
      - (a.cost ?? 0) / 200 + (man && p.tend ? 0.3 * ((a.clean.man ?? 0) > 0 ? 1 : 0) : 0);
    const vv = worst ? -v : v;
    if (vv > bv) { bv = vv; best = id; }
  }
  return best;
}

type Basic = 'press' | 'guard' | 'feint';
/** A careful player's move: counter a sure or likely read; against one of two, the move that
 *  loses to neither; the special move when it is there and nothing is read. */
function readerMove(q: Extract<Query, { q: 'move' }>): Move {
  const list = q.options.filter((m) => m !== 'special') as Basic[];
  const { how, moves } = q.read;
  if (how === 'sure' || how === 'likely') return counter(moves[0] as Basic, list);
  if (q.options.includes('special')) return 'special';
  const safe = list.find((m) => moves.every((e) => rpsOf(m, e as Basic) >= 0));
  return safe ?? (q.ex.breath <= 1 ? 'guard' : list[0]!);
}

/** A policy as an answer source for the replay. */
export function policySource(name: string, reader = false): Source {
  const p = POLICIES[name];
  if (!p) throw new Error(`unknown policy ${name}`);
  return (q, s) => answerFor(p, q, s, reader);
}

export { BEATS };
