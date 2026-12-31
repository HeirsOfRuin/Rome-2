// Connects the career layer (src/game/career/) to the game-measure kit (run.js, ablate.js).
// The same play the kill gate measured, now on the game's own rules: each policy answers the
// career's questions through ask(), as the player does.
//   npx tsx sim/run.js --adapter=sim/adapter.ts --runs=200 --by=policy --pool=background
//   reader: true plays every move as a careful player reading the shown read (DESIGN 14, question 3)
//   pick: { <question>: <answer> } forces one answer to a kind of question whenever it is allowed;
//   `thread:<beat>` one thread beat's (`thread:contact_test`); `moment:<id>` one moment's (the crossing's, the river's)
//   ban: { move: <move> } plays another move instead; { winter: <action> } rests instead
// pick and ban act on the bot's answers, never on the rules: the player could make the same
// choices. The kill gate's own forced choices (cover, extras, posting, candidate) stay in `force`.

import { bestApproach } from '../src/game/career/policies';
import { OPENINGS, EVENTS, DUTIES, NIGHTS, MOMENTS, BRIEF, INTO, CONTACT } from '../src/game/career/data';
import { writtenLived } from '../src/game/career/state';
import { beatOf } from '../src/game/career/threads';
import { postingKind, stepList } from '../src/game/career/postings';
import { playPolicy, policySource, bestStyle, grade, writtenAlive, veterans, POLICIES, BACKGROUNDS, STYLES, KINDS, type Run, type CareerOptions, type Query, type Source } from '../src/game/career/index';

export const axes = {
  policy: Object.keys(POLICIES), background: Object.keys(BACKGROUNDS),
  focus: STYLES, cand: ['otho', 'vespasian', 'patron'], reader: [false, true],
};
export const defaults = { policy: 'generalist', background: 'farmer' };
const QUERY_KINDS = ['style', 'move', 'turn', 'cover', 'open', 'event', 'end', 'duty', 'camp', 'moment', 'brief', 'into', 'step', 'climax', 'after', 'thread', 'extras', 'posting', 'way', 'family', 'kit', 'woman', 'follow', 'household', 'winter', 'service', 'bribe', 'buyin', 'candidate', 'switch', 'oath', 'seal'];

/** a question kind, or `posting2`..`posting5` for one chapter's posting */
type Pick = Partial<Record<Query['q'] | `posting${2 | 3 | 4 | 5}` | `thread:${string}` | `moment:${string}` | `kit:${string}`, string>>;
type Ban = { move?: string; winter?: string };

/** The policy's source with some answers forced (pick) or some options taken away (ban). */
function chooser(src: Source, pick: Pick, ban: Ban): Source {
  return (q, s) => {
    const opts = q.options as string[];
    const forced = (q.q === 'posting' ? pick[`posting${q.ch}` as 'posting2'] : q.q === 'thread' ? pick[`thread:${q.id}`] : q.q === 'moment' ? pick[`moment:${q.id}`] : q.q === 'kit' ? pick[`kit:${q.slot}`] : undefined) ?? pick[q.q];
    if (forced !== undefined) {
      if (q.q === 'turn' && forced === 'change') { const o = opts.find((x) => x !== 'keep'); if (o) return o; }
      else if (q.q === 'style' && forced === 'best') return q.best;
      else if (q.q === 'winter') { const own = src(q, s)!; if (own.split(':')[0] === forced) return own; const o = opts.find((x) => x.split(':')[0] === forced); if (o) return o; }
      else if (forced === 'worst' && (q.q === 'open' || q.q === 'event')) { // the approach a careful player would rank last
        const list = q.q === 'open' ? OPENINGS[q.kind] : EVENTS.find((e) => e.id === q.id)!.answers;
        return bestApproach(POLICIES[s.policy ?? 'generalist']!, s, q.kind, q.style, q.danger, list, opts, q.q === 'event' ? q.ex.footing : 0, true);
      }
      else if (forced === 'worst' && (q.q === 'brief' || q.q === 'into' || q.q === 'step')) {
        const list = q.q === 'brief' ? BRIEF : q.q === 'into' ? INTO : stepList(s, q.way, q.n);
        const k = postingKind(q.id);
        return bestApproach(POLICIES[s.policy ?? 'generalist']!, s, k, bestStyle(s, k), 1, list, opts, 0, true);
      }
      else if (forced === 'worst' && q.q === 'thread') {
        return bestApproach(POLICIES[s.policy ?? 'generalist']!, s, 'line', bestStyle(s, 'line'), 1, beatOf(q.id).answers, opts, 0, true);
      }
      else if (forced === 'worst' && q.q === 'moment') {
        return bestApproach(POLICIES[s.policy ?? 'generalist']!, s, 'line', bestStyle(s, 'line'), q.danger, MOMENTS[q.id]!.answers, opts, 0, true);
      }
      else if (forced === 'worst' && (q.q === 'duty' || q.q === 'camp')) {
        const list = q.q === 'duty' ? DUTIES.find((d) => d.id === q.id)!.answers : NIGHTS.find((d) => d.id === q.id)!.answers;
        return bestApproach(POLICIES[s.policy ?? 'generalist']!, s, 'line', bestStyle(s, 'line'), q.q === 'duty' ? q.danger : 1, list, opts, 0, true);
      }
      else if (forced.startsWith('#')) { const o = opts[Number(forced.slice(1))]; if (o) return o; } // the nth approach open
      else if (opts.includes(forced)) return forced;
      else if (q.q === 'kit') return 'keep'; // he has it already, or cannot pay for it
    }
    const a = src(q, s)!;
    if (q.q === 'move' && ban.move && a === ban.move) return opts.find((x) => x !== ban.move) ?? a;
    if (q.q === 'winter' && ban.winter && a.split(':')[0] === ban.winter) return 'rest'; // the action, against doing nothing
    return a;
  };
}

/** How often each kind of question was asked in a career: "no difference" from a choice
 *  asked twice a career is not "no difference" from one asked every season. */
const asked = new WeakMap<Run, Record<string, number>>();
const counting = (src: Source): Source => (q, s) => {
  const c = asked.get(s) ?? {}; asked.set(s, c);
  c[q.q] = (c[q.q] ?? 0) + 1;
  return src(q, s);
};

export const play = (seed: number, opts: CareerOptions & { reader?: boolean; pick?: Pick; ban?: Ban }) => {
  const policy = opts.policy || 'generalist';
  const { reader, pick, ban, ...rest } = opts;
  const src = policySource(policy, !!reader);
  return playPolicy(seed, { ...rest, background: opts.background || 'farmer', policy }, counting(pick || ban ? chooser(src, pick ?? {}, ban ?? {}) : src));
};

export function progress(s: Run) {
  const missing: string[] = [];
  if (!s.ending) missing.push('never ended');
  if (s.year < 43) missing.push('never reached 43');
  if (s.ending === 'alive' && s.year !== 69) missing.push(`alive but stopped in ${s.year}`);
  if (s.ending === 'alive' && !s.finale.final && s.finale.oath !== 'home' && !s.finale.walked) missing.push('alive without a chapter 7');
  return missing;
}

export function metrics(s: Run) {
  const m: Record<string, number | boolean> = {
    alive69: s.ending === 'alive',
    killed: s.ending === 'killed', broken: s.ending === 'broken', disgraced: s.ending === 'disgraced',
    grade: Math.round(grade(s) * 10) / 10,
    rank: s.rank, centurion: s.rank >= 4, equestrian: !!s.equestrian,
    eqRank: s.equestrian === 'rank', eqWealth: s.equestrian === 'wealth',
    tier3Before47: s.stats.tierYear[2] !== null && s.stats.tierYear[2]! < 47,
    tier4By58: s.stats.tierYear[3] !== null && s.stats.tierYear[3]! <= 58,
    tier5: s.stats.tierYear[4] !== null,
    writtenHalf: writtenLived(s) >= 2, writtenAlive: writtenLived(s), retired: s.retired.length, veterans: veterans(s),
    household: !!(s.household && s.household.alive), householdLost: s.stats.householdLost,
    changedHistory: s.finale.changed, throneWon: s.finale.won, part: s.finale.part, switched: s.finale.switched,
    impact: Math.round(s.finale.impact * 10) / 10,
    missionsWon: s.stats.missionsWon, missionsPart: s.stats.missionsPart, decorations: s.decorations, money: s.money, fame: Math.round(s.fame),
    trainedFought: s.stats.trainedFought, trainedWon: s.stats.trainedWon, turned: s.stats.turned,
    downs: s.stats.downs, covers: s.stats.covers, late: s.stats.late, strikes: s.stats.strikes, shouts: s.stats.shouts,
    quietFights: s.stats.quiet, newMen: s.stats.newMen, endings: s.stats.endings, duties: s.stats.duties, avoided: s.stats.avoided, ambushes: s.stats.ambushes, nights: s.stats.nights, fights: s.fights, planBeats: s.stats.planBeats, threadBeats: Object.values(s.stats.threadBeats).reduce((a, b) => a + b, 0), estranged: s.stats.estranged,
    warm69: Object.values(s.warmth).filter((w) => w >= CONTACT.impactFrom).length, owed69: s.lads.filter((l) => l.alive && l.owed).length,
     complications: s.stats.complications, standing: s.stats.missions ? s.stats.standingSum / s.stats.missions : 0, clean: s.stats.beats.clean, wrong: s.stats.beats.wrong, matesLost: s.stats.matesLost, lasting: s.lasting,
  };
  for (const k of KINDS) {
    m[`f_${k}`] = s.stats.fought[k]; m[`w_${k}`] = s.stats.won[k];
    // the share of that kind's fights he won, as a rate over the careers that fought one
    if (s.stats.fought[k]) m[`r_${k}`] = s.stats.won[k] / s.stats.fought[k];
  }
  const a = asked.get(s) ?? {};
  for (const k of QUERY_KINDS) m[`q_${k}`] = a[k] ?? 0;
  return m;
}

export function digest(s: Run) {
  return JSON.stringify([s.ending, s.endYear, s.rank, s.fame.toFixed(4), s.money, s.lasting, s.decorations,
    Object.values(s.lv).map((v) => v.toFixed(4)), s.lads.map((l) => [l.alive, l.skill.toFixed(3), l.bond.toFixed(3)]),
    s.contacts, s.chosen, s.household, s.equestrian, s.finale, s.stats]);
}

export function trace(s: Run) {
  return [`${s.background} / ${s.policy}${s.policy === 'specialist' ? ` (${s.focus})` : ''} / seed ${s.seed}`, ...s.log,
    `grade ${grade(s).toFixed(1)}, rank ${s.rank}, fame ${s.fame.toFixed(0)}, money ${s.money}, written lads alive ${writtenAlive(s)}, veterans ${veterans(s)}`,
    `levels ${Object.entries(s.lv).filter(([, v]) => v > 0).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ')}`].join('\n');
}
