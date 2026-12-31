// Is every choice best somewhere (DESIGN 9)? Each decision forced one way, then the other, for
// every policy (pooled over the backgrounds), against the policy's own play. A choice that is
// best everywhere is no choice; one that is best nowhere is decoration.
//   npm run choices      (then npm run best -- out/choices.json for the verdict)
// Forced in the rules: cover and extras (the kill gate's `force`). Forced in the answers
// (sim/adapter.ts `pick`): every other question, and each chapter's posting on its own
// (`posting2`..`posting5`), since the four pairs are four decisions. `ban` takes a move or a winter action away.
import { THREADS, MOMENTS, KIT } from '../../src/game/career/data';
const MOVES = ['press', 'guard', 'feint', 'special'];
const WINTER = ['tend', 'lang', 'trade', 'court', 'write', 'train'];
export default {
  runs: 200, by: ['policy'], pool: ['background'], fixed: { reader: true },
  base: {},
  variants: {
    cover_always: { force: { cover: 'always' } }, cover_never: { force: { cover: 'never' } },
    extras_always: { force: { extras: 'always' } }, extras_never: { force: { extras: 'never' } },
    ...Object.fromEntries([2, 3, 4, 5].flatMap((ch) => [[`posting${ch}_first`, { pick: { [`posting${ch}`]: 'A' } }], [`posting${ch}_second`, { pick: { [`posting${ch}`]: 'B' } }]])),
    ...Object.fromEntries(['force', 'craft', 'people'].map((w) => [`way_${w}`, { pick: { way: w } }])),
    style_drill: { pick: { style: 'drill' } },
    // the fight's beats (FRAME-decisions-and-prose 6): each approach by its place in the list
    ...Object.fromEntries([0, 1, 2].flatMap((n) => [[`open_${n + 1}`, { pick: { open: `#${n}` } }], [`event_${n + 1}`, { pick: { event: `#${n}` } }]])),
    open_worst: { pick: { open: 'worst' } }, event_worst: { pick: { event: 'worst' } },
    ...Object.fromEntries([0, 1, 2].flatMap((n) => [[`duty_${n + 1}`, { pick: { duty: `#${n}` } }], [`camp_${n + 1}`, { pick: { camp: `#${n}` } }]])),
    duty_worst: { pick: { duty: 'worst' } }, camp_worst: { pick: { camp: 'worst' } },
    ...Object.fromEntries(['brief', 'into', 'step'].flatMap((b) => [0, 1, 2].map((n) => [`${b}_${n + 1}`, { pick: { [b]: `#${n}` } }]))),
    brief_worst: { pick: { brief: 'worst' } }, into_worst: { pick: { into: 'worst' } }, step_worst: { pick: { step: 'worst' } },
    ...Object.fromEntries(['sure', 'all', 'hand'].map((c) => [`climax_${c}`, { pick: { climax: c } }])),
    ...Object.fromEntries(['patron', 'friend', 'section'].map((c) => [`after_${c}`, { pick: { after: c } }])),
    // the threads' beats (FRAME 7): each beat's answers on their own, then the worst every time
    ...Object.fromEntries(THREADS.flatMap((b) => b.answers.map((a) => [`${b.id}_${a.id}`, { pick: { [`thread:${b.id}`]: a.id } }]))),
    thread_worst: { pick: { thread: 'worst' } },
    // the moments (the crossing, rules 11; the river, rules 12): each one's answers on their own, then the worst every time
    ...Object.fromEntries(Object.values(MOMENTS).flatMap((b) => b.answers.map((a) => [`${b.id}_${a.id}`, { pick: { [`moment:${b.id}`]: a.id } }]))),
    // his kit (rules 28): each piece, asked for whenever its slot comes up; the issue kept throughout
    ...Object.fromEntries(Object.entries(KIT).flatMap(([slot, list]) => list.map((x, i) => [`kit_${x.id}`, { pick: { [`kit:${slot}`]: i ? x.id : 'keep' } }]))),
    moment_worst: { pick: { moment: 'worst' } },
    ...Object.fromEntries(['pursue', 'tend', 'strip'].map((e) => [`end_${e}`, { pick: { end: e } }])),
    ...Object.fromEntries(['cover', 'strike', 'shout'].map((c) => [`cover_${c}`, { pick: { cover: c } }])),
    turn_keep: { pick: { turn: 'keep' } }, turn_change: { pick: { turn: 'change' } },
    family_go: { pick: { family: 'go' } }, family_stay: { pick: { family: 'stay' } },
    woman_speak: { pick: { woman: 'speak' } }, woman_pass: { pick: { woman: 'pass' } },
    follow_follow: { pick: { follow: 'follow' } }, follow_home: { pick: { follow: 'home' } },
    household_take: { pick: { household: 'take' } }, household_not: { pick: { household: 'not' } },
    bribe_pay: { pick: { bribe: 'pay' } }, bribe_not: { pick: { bribe: 'not' } },
    buyin_buy: { pick: { buyin: 'buy' } }, buyin_not: { pick: { buyin: 'not' } },
    ...Object.fromEntries(MOVES.map((m) => [`move_no${m}`, { ban: { move: m } }])),
    ...Object.fromEntries(WINTER.map((w) => [`winter_no${w}`, { ban: { winter: w } }])),
  },
  metrics: ['alive69', 'grade', 'writtenHalf', 'centurion', 'household', 'q_open', 'q_event', 'q_end', 'q_duty', 'q_camp', 'q_moment', 'q_step', 'q_climax', 'missionsWon', 'warm69', 'owed69', 'changedHistory', 'q_thread', 'q_turn', 'q_way', 'q_family', 'q_woman', 'q_follow', 'q_bribe', 'q_buyin'],
};
