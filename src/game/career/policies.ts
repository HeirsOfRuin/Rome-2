// The kill gate's seven fixed policies (SPEC section 14), ported, and how each answers the
// career's questions. Each answer is the choice the model's policy made at the same point, so a
// policy playing the career ends exactly where the model ended (tests/equivalence.test.ts).
//
// One rule for the player and the bots (game-building rule 7): a bot answers the same questions
// the player is asked, through the same ask(), and the career is the same code for both.

import { MISSIONS, MONEY, CONTACT, type Key, type Cand, type Style, type Kind, type Way } from './data';
import { counter, rpsOf, turnStyle, BEATS } from './fight';
import { fitOf } from './postings';
import type { Run, Lad, Query, Source, Move } from './state';

export interface Policy {
  train: (s: Run) => [Key, number][];
  langFirst: boolean;
  cover: (s: Run, mate: Lad, kind: Kind) => boolean;
  extras: (s: Run) => boolean;
  mission: (s: Run, ids: [string, string], fit: (id: string) => number) => string;
  style: (s: Run, kind: Kind, best: Style) => Style;
  household: number | null; goToFamily: boolean;
  candidate: Cand; switch: (s: Run, est: number, need: number) => boolean;
  buyIn: boolean; trade: boolean; court: boolean; bribe: boolean; tend: boolean;
  /** writes to his contacts in winter (FRAME 2); courts the rival patron (FRAME question 6) */
  write: boolean; courtRival: boolean;
  /** the way he leans to, when two are close (FRAME 1): every policy takes the best chance */
  lean: Way;
}

// The written rule for most men: cover a mate who does not yet owe him, or one of the named men
// (all six alike, FRAME question 7), while his own body can take it.
const sometimes = (s: Run, mate: Lad) => (mate.named !== null || mate.bond < 2) && s.lasting < 3;
const fitPick = (_s: Run, ids: [string, string], fit: (id: string) => number) => (fit(ids[0]) >= fit(ids[1]) ? ids[0] : ids[1]);
const careful = (s: Run) => s.lasting < 2 && !s.outNow;
const lowEstimate = (_s: Run, est: number, need: number) => est < need - 1;

const base: Omit<Policy, 'train'> = {
  langFirst: true, cover: sometimes, extras: careful, mission: fitPick,
  style: (_s, _kind, best) => best, household: 46, goToFamily: true,
  candidate: 'vespasian', switch: () => false,
  buyIn: false, trade: false, court: false, bribe: false, tend: false,
  write: true, courtRival: false, lean: 'craft',
};

export const POLICIES: Record<string, Policy> = {
  // One style, all the way. Which style is opts.focus (default drill).
  specialist: {
    ...base, langFirst: false, lean: 'force',
    train: (s) => [[s.focus, 2], ['letters', 1], [s.focus, 3], ['command', 1], [s.focus, 4], ['command', 2], [s.focus, 5], ['letters', 2], ['command', 3], ['presence', 2], ['command', 5]],
    mission: (s, ids, fit) => {
      const lean = (id: string) => MISSIONS[id]!.kinds[s.focus as Kind] ?? 0;
      return lean(ids[0]) === lean(ids[1]) ? fitPick(s, ids, fit) : lean(ids[0]) > lean(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'otho', switch: lowEstimate,
  },
  // Training spread over three styles and the skills.
  generalist: {
    ...base,
    train: () => [['drill', 1.5], ['swimming', 1], ['knife', 1.5], ['sling', 1], ['fieldcraft', 1], ['letters', 1], ['horse', 1.5], ['drill', 2.5], ['knife', 2.5], ['sling', 2], ['command', 1],
      ['engineering', 2], ['drill', 3.5], ['knife', 3], ['sling', 3], ['command', 2], ['letters', 2], ['presence', 2], ['command', 3], ['drill', 4.5], ['knife', 4], ['command', 4], ['presence', 3]],
    candidate: 'patron', switch: lowEstimate,
  },
  // The lads first: always covers, learns medicine, tends to them.
  mates: {
    ...base, cover: () => true, tend: true, lean: 'people',
    train: () => [['medicine', 2], ['drill', 2], ['letters', 1], ['medicine', 3], ['drill', 3], ['command', 2], ['letters', 2], ['knife', 2], ['command', 3], ['drill', 4], ['presence', 2], ['command', 4]],
    candidate: 'otho', switch: lowEstimate,
  },
  // Never covers; trains to win his own fights.
  loneblade: {
    ...base, langFirst: false, cover: () => false, household: null, goToFamily: false, write: false, lean: 'force',
    train: () => [['drill', 2], ['knife', 2], ['fieldcraft', 1], ['drill', 3], ['knife', 3], ['letters', 1], ['command', 1], ['drill', 4], ['knife', 4], ['command', 2], ['fieldcraft', 3], ['drill', 5], ['command', 4]],
    candidate: 'patron', switch: lowEstimate,
  },
  // Covers where officers can see it; seeks the most dangerous posting; bribes and courts.
  climber: {
    ...base, cover: (_s, _mate, kind) => kind === 'line', extras: () => true, household: 50, goToFamily: false,
    train: () => [['letters', 2], ['drill', 2], ['command', 2], ['presence', 2], ['drill', 3], ['command', 3], ['letters', 3], ['presence', 3], ['command', 4], ['drill', 4], ['command', 5]],
    mission: (_s, ids) => {
      const w = (id: string) => MISSIONS[id]!.fame * MISSIONS[id]!.danger;
      return w(ids[0]) >= w(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'patron', switch: lowEstimate, buyIn: true, court: true, bribe: true, courtRival: true, lean: 'people',
  },
  // Declines the extras; takes the safer posting; saves.
  quiet: {
    ...base, extras: () => false,
    train: () => [['engineering', 2], ['letters', 2], ['drill', 2], ['medicine', 1], ['command', 1], ['drill', 3], ['engineering', 3], ['command', 2], ['letters', 3], ['command', 3]],
    mission: (_s, ids) => (MISSIONS[ids[0]]!.danger <= MISSIONS[ids[1]]!.danger ? ids[0] : ids[1]),
    candidate: 'vespasian',
  },
  // Takes the paying postings; trades; buys into the equestrian order if he can.
  moneymaker: {
    ...base, extras: (s) => s.fameTier < 3 && careful(s), trade: true, buyIn: true,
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
    case 'cover': return p.cover(s, s.lads[q.lad]!, q.kind) ? 'cover' : 'hold';
    case 'extras': return p.extras(s) ? 'go' : 'stay';
    case 'posting': return p.mission(s, q.ids, (id) => fitOf(s, id)) === q.ids[0] ? 'A' : 'B';
    case 'family': return p.goToFamily ? 'go' : 'stay';
    case 'household': return p.household !== null && s.year >= p.household ? 'take' : 'not';
    case 'winter': return winterAnswer(p, s, q.a, q.options);
    case 'bribe': return p.bribe ? 'pay' : 'not';
    case 'buyin': return p.buyIn ? 'buy' : 'not';
    case 'candidate': return s.cand;
    case 'switch': return p.switch(s, q.est, q.need) ? 'switch' : 'stay';
    case 'way': { // the best chance, leaning to his own way when it is within a tenth
      const score = (w: Way) => fitOf(s, q.id, w) + (w === p.lean ? 0.1 : 0);
      return [...q.options].sort((a, b) => score(b) - score(a))[0]!;
    }
  }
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
