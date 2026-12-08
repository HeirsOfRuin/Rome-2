// Fixed policies for the kill gate (SPEC section 14). Each is a written rule, not a search.
//
//   train      ordered [key, cap] list: each winter action trains the first entry below its cap
//   langFirst  spends a winter action on the local language while it is under 2
//   cover(s, mate, kind)   take the risk so a mate does not
//   extras(s)  volunteer for the extra fights fame brings
//   mission(s, ids, fit)   choose a posting; fit(id) is the objective's expected margin
//   style(s, kind, best)   the style he fights in; best is the strongest he has for this kind
//   household  the year he takes a woman (null: never); goToFamily in the revolt
//   candidate  in 69; switch(s, est, need) changes to Vespasian while there is time
//   buyIn, trade, court, bribe, tend  money and favour habits

import { MISSIONS } from './data.js';

// The written rule for most men: cover a mate who does not yet owe him, or one of the written lads,
// while his own body can take it.
const sometimes = (s, mate) => (mate.written || mate.bond < 2) && s.lasting < 3;
const fitPick = (s, ids, fit) => (fit(ids[0]) >= fit(ids[1]) ? ids[0] : ids[1]);
const careful = (s) => s.lasting < 2 && !s.outNow;
const lowEstimate = (s, est, need) => est < need - 1;

const base = {
  langFirst: true, cover: sometimes, extras: careful, mission: fitPick,
  style: (s, kind, best) => best, household: 46, goToFamily: true,
  candidate: 'vespasian', switch: () => false,
  buyIn: false, trade: false, court: false, bribe: false, tend: false,
};

export const POLICIES = {
  // One style, all the way. Which style is opts.focus (default drill).
  specialist: {
    ...base, langFirst: false,
    train: (s) => [[s.focus, 2], ['letters', 1], [s.focus, 3], ['command', 1], [s.focus, 4], ['command', 2], [s.focus, 5], ['letters', 2], ['command', 3], ['presence', 2], ['command', 5]],
    mission: (s, ids, fit) => {
      const lean = (id) => MISSIONS[id].kinds[s.focus] ?? 0;
      return lean(ids[0]) === lean(ids[1]) ? fitPick(s, ids, fit) : lean(ids[0]) > lean(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'otho', switch: lowEstimate,
  },
  // Training spread over three styles and the skills.
  generalist: {
    ...base,
    train: (s) => [['drill', 1.5], ['swimming', 1], ['knife', 1.5], ['sling', 1], ['fieldcraft', 1], ['letters', 1], ['horse', 1.5], ['drill', 2.5], ['knife', 2.5], ['sling', 2], ['command', 1],
      ['engineering', 2], ['drill', 3.5], ['knife', 3], ['sling', 3], ['command', 2], ['letters', 2], ['presence', 2], ['command', 3], ['drill', 4.5], ['knife', 4], ['command', 4], ['presence', 3]],
    candidate: 'patron', switch: lowEstimate,
  },
  // The lads first: always covers, learns medicine, tends to them.
  mates: {
    ...base, cover: () => true, tend: true,
    train: (s) => [['medicine', 2], ['drill', 2], ['letters', 1], ['medicine', 3], ['drill', 3], ['command', 2], ['letters', 2], ['knife', 2], ['command', 3], ['drill', 4], ['presence', 2], ['command', 4]],
    candidate: 'otho', switch: lowEstimate,
  },
  // Never covers; trains to win his own fights.
  loneblade: {
    ...base, langFirst: false, cover: () => false, household: null, goToFamily: false,
    train: (s) => [['drill', 2], ['knife', 2], ['fieldcraft', 1], ['drill', 3], ['knife', 3], ['letters', 1], ['command', 1], ['drill', 4], ['knife', 4], ['command', 2], ['fieldcraft', 3], ['drill', 5], ['command', 4]],
    candidate: 'patron', switch: lowEstimate,
  },
  // Covers where officers can see it; seeks the most dangerous posting; bribes and courts.
  climber: {
    ...base, cover: (s, mate, kind) => kind === 'line', extras: () => true, household: 50, goToFamily: false,
    train: (s) => [['letters', 2], ['drill', 2], ['command', 2], ['presence', 2], ['drill', 3], ['command', 3], ['letters', 3], ['presence', 3], ['command', 4], ['drill', 4], ['command', 5]],
    mission: (s, ids) => {
      const w = (id) => MISSIONS[id].fame * MISSIONS[id].danger;
      return w(ids[0]) >= w(ids[1]) ? ids[0] : ids[1];
    },
    candidate: 'patron', switch: lowEstimate, buyIn: true, court: true, bribe: true,
  },
  // Declines the extras; takes the safer posting; saves.
  quiet: {
    ...base, extras: () => false,
    train: (s) => [['engineering', 2], ['letters', 2], ['drill', 2], ['medicine', 1], ['command', 1], ['drill', 3], ['engineering', 3], ['command', 2], ['letters', 3], ['command', 3]],
    mission: (s, ids) => (MISSIONS[ids[0]].danger <= MISSIONS[ids[1]].danger ? ids[0] : ids[1]),
    candidate: 'vespasian',
  },
  // Takes the paying postings; trades; buys into the equestrian order if he can.
  moneymaker: {
    ...base, extras: (s) => s.fameTier < 3 && careful(s), trade: true, buyIn: true,
    train: (s) => [['letters', 2], ['drill', 2], ['presence', 2], ['command', 1], ['drill', 3], ['letters', 3], ['presence', 3], ['command', 2], ['knife', 2], ['command', 3]],
    mission: (s, ids) => (MISSIONS[ids[0]].money >= MISSIONS[ids[1]].money ? ids[0] : ids[1]),
    candidate: 'vespasian',
  },
};
