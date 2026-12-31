// Martial and Victorious's game module: the rules the engine leaves to the game. Registered on
// import; every entry point that loads content imports it (src/game/index.ts, tools/content-loader.ts).
//
// The career layer (src/game/career/) owns the legionary's life; this module lets content read it
// (career.* paths and {text} variables), drive it (the `career` effect: the answer to the question
// it is asking) and date it. Every question scene's choices run one `career:` effect and then
// route on career.q (content/route.yaml), so the engine shows the next question the career asks.
import type { Run } from './career/state';
import { quietWinter } from './quiet';
import { serviceVar, SERVICE_VARS } from './service';
import { kitVar, KIT_VARS } from './kit';
import { registerGame, STAKES_RANK, type GameModule } from '@engine/game';
import { advanceSeasons } from '@engine/calendar';
import type { CoreContent } from '@engine/schema';
import type { CoreState } from '@engine/state';
import { GAME_ID, type ContentBundle } from '../content/schema';
import type { GameState } from './state';
import {
  play, answer, grade, writtenAlive, alive, STYLES, KINDS, RANKS,
  type Played, type Career, type Style, type Cand, type Key, type Way, type Query,
} from './career/index';
import {
  KIND_NAMES, KEY_NAMES, CAND_NAMES, ladName, namedAlive, bondWord, keyLevel, fitWord, readLine, exchangeLine, burdenLine,
  postingLine, bandWord, rankName, placeLine, newsWord, ALL_KEYS, PLACE_NAMES, wayLine, CONTACT_NAMES, warmthWord,
  fightEndLine, temperLine, tradeLine, courtCost, money, rescueLine,
} from './words';
import { firstWinter } from './prologue';
import { tribuneAsks } from './chapter1';
import { TRIBUNE_HOME, CHAPTER2_WINTERS } from './chapter2';
import { CHAPTER3_WINTERS } from './chapter3nights';
import { CHAPTER4_WINTERS } from './chapter4nights';
import { GARRISON_WINTERS } from './garrisonnights';
import { CHAPTER5_WINTERS } from './chapter5nights';
import { januaryText, oathText, sealText, sealLabel } from './chapter7';
import { switchText } from './chapter7roads';
import { winter68 } from './chapter7nights';
import { endingText } from './ending';
import { CHAPTER6_WINTERS } from './chapter6nights';
import { BRITAIN_WINTERS } from './threads1';
import { takenLine } from './women';
import { arrivalScene, joinedSince } from './arrivals';
import { beatVar, BEAT_VARS, seasonVar, SEASON_VARS, planVar, PLAN_VARS, threadVar, THREAD_VARS, womanVar, WOMAN_VARS, told as toldOf } from './beats';

const st = (s: CoreState) => s as GameState;
const ct = (c: CoreContent) => c as ContentBundle;

// ---- the run, rebuilt from the career's answers (cached: conditions read it many times a view) ----

const cache = new Map<string, Played>();
const keyOf = (c: Career) => `${c.seed}|${JSON.stringify(c.opts)}|${JSON.stringify(c.reseeds)}|${c.answers.join(',')}`;
export function playedOf(c: Career): Played {
  const k = keyOf(c);
  let p = cache.get(k);
  if (!p) {
    p = play(c);
    cache.set(k, p);
    if (cache.size > 32) cache.delete(cache.keys().next().value!);
  } else { cache.delete(k); cache.set(k, p); }
  return p;
}
const runOf = (s: CoreState) => playedOf(st(s).career);

/** An answer as a choice id and a path name: `train:drill` is `train_drill`. */
export const answerId = (a: string) => (a === 'A' ? 'first' : a === 'B' ? 'second' : a.replace(':', '_'));
/** The scene choice that gives an answer. The fight's opening and turns of events offer different
 *  approaches by kind of fight, so their scenes list them by place (n1, n2, n3: the order the career
 *  offers them), and the `career` effect turns `#2` back into the approach. The season's duties
 *  and nights likewise, and the posting plan's beats (their approaches change with the way). */
export const choiceIdFor = (q: Query | null, a: string) =>
  (q?.q === 'open' || q?.q === 'event' || q?.q === 'duty' || q?.q === 'camp' || q?.q === 'moment' || q?.q === 'brief' || q?.q === 'into' || q?.q === 'step' || q?.q === 'thread' || q?.q === 'kit' ? `n${q.options.indexOf(a) + 1}` : answerId(a));

// ---- the date (DESIGN 4): the turn is a season; campaign in summer, quarters in winter ----------

const SEASON_OF = { enlist: 3, spring: 0, campaign: 1, autumn: 2, finale: 2, winter: 3 } as const;
export const seasonIndex = (p: Played) => (p.run.year - 42) * 4 + SEASON_OF[p.run.phase];
function syncClock(s: CoreState, c: CoreContent, changes: string[]) {
  const target = seasonIndex(runOf(s));
  if (target > s.time) advanceSeasons(s, c, target - s.time, changes);
}

// ---- paths -----------------------------------------------------------------------------------------

const FIELDS = ['q', 'n', 'ending', 'phase', 'year', 'ch', 'rank', 'fame_tier', 'lasting', 'lads', 'written', 'named', 'money', 'kind', 'read', 'household', 'arrival', 'can'] as const;
const QS = ['none', 'kit', 'style', 'move', 'turn', 'cover', 'open', 'event', 'end', 'duty', 'camp', 'moment', 'extras', 'posting', 'way', 'brief', 'into', 'step', 'climax', 'after', 'thread', 'family', 'woman', 'follow', 'household', 'winter', 'service', 'bribe', 'buyin', 'candidate', 'switch', 'oath', 'seal'];
const ENDINGS = ['none', 'alive', 'killed', 'broken', 'disgraced'];

function value(s: CoreState, path: string): string | number | boolean | undefined {
  const { run, pending } = runOf(s);
  const [, field, sub] = path.split('.');
  switch (field) {
    case 'q': return pending?.q ?? 'none';
    case 'n': return pending ? pending.options.length : 0;
    case 'ending': return run.ending && !pending ? run.ending : 'none';
    case 'phase': return run.phase;
    case 'year': return run.year;
    case 'ch': return run.ch;
    case 'rank': return run.rank;
    case 'fame_tier': return run.fameTier;
    case 'lasting': return run.lasting;
    case 'lads': return alive(run).length;
    case 'written': return writtenAlive(run);
    case 'named': return namedAlive(run);
    case 'money': return run.money;
    case 'kind': return pending && 'kind' in pending ? pending.kind : 'none';
    case 'read': return pending?.q === 'move' ? pending.read.how : 'none';
    case 'household': return run.household?.alive ? 1 : 0;
    case 'arrival': return st(s).arrivals?.length ?? 0;
    case 'can': return !!pending && (pending.options as string[]).some((o) => answerId(o) === sub);
  }
  return undefined;
}

// ---- text variables ----------------------------------------------------------------------------------

/** 69's written screens (chapter7.ts, chapter7roads.ts) and the ending (ending.ts). */
const ARRIVAL_VARS = ['arrival_title', 'arrival_text', 'arrival_go'];
const YEAR_VARS = ['january_text', 'switch_text', 'oath_text', 'seal_text', 'seal_let', 'seal_ask', 'ending_text'];
function yearVar(run: Run, q: Query | null, name: string): string {
  if (name === 'ending_text') return run.ending ? endingText(run) : '';
  if (name === 'january_text') return q?.q === 'candidate' ? januaryText(run) : '';
  if (name === 'switch_text') return q?.q === 'switch' ? switchText(run) : '';
  if (name === 'oath_text') return q?.q === 'oath' ? oathText(run) : '';
  if (q?.q !== 'seal') return '';
  return name === 'seal_text' ? sealText(run, q.held) : sealLabel(run, q.held, name === 'seal_let' ? 'let' : 'ask');
}

function textVar(name: string, s: CoreState): string | undefined {
  const { run, pending: q } = runOf(s);
  if (ARRIVAL_VARS.includes(name)) { const who = st(s).arrivals?.[0]; return who ? arrivalScene(run, who)[name.slice(8) as 'title' | 'text' | 'go'] : ''; }
  if (name === 'place') return placeLine(run);
  if (name === 'rank_name') return rankName(run);
  if (name === 'rank_line') { const n = rankName(run); return `You are ${/^[aeiou]/i.test(n) ? 'an' : 'a'} ${n}.`; } // "an immunis", not "a immunis"
  if (name === 'burden_line') return burdenLine(run);
  if (name === 'kind_name') return q && 'kind' in q ? KIND_NAMES[q.kind] : q?.q === 'turn' ? KIND_NAMES[q.to] : '';
  if (name === 'record_line') return `${rankName(run).replace(/^./, (c) => c.toUpperCase())}; ${alive(run).length} of the section alive, ${namedAlive(run)} of the named men; fame tier ${run.fameTier}; ${run.money.toLocaleString('en-GB')} sesterces.`;
  if (name === 'grade_line') return `Grade ${grade(run).toFixed(1)}.`;
  if (name === 'ending_line') { const l = run.log.find((x) => x.includes('ENDING')); return l ? newsWord(l) ?? '' : ''; }
  if (name === 'household_line') return run.household?.alive ? `Your woman and ${run.household.children} ${run.household.children === 1 ? 'child' : 'children'} are in the settlement outside the fort.` : 'You have no one outside the fort.';
  if (name.startsWith('lv_')) return keyLevel(run, name.slice(3) as Key);
  if (name.startsWith('lad_')) return ladName(run, Number(name.slice(4)));
  if (name.startsWith('bond_')) { const l = run.lads[Number(name.slice(5))]; return l ? bondWord(l.bond) : ''; }
  if (name.startsWith('band_')) return bandWord(run, name.slice(5) as Cand);
  if (q?.q === 'move') {
    if (name === 'read_line') return readLine(q);
    if (name === 'ex_line') return exchangeLine(q);
    if (name === 'temper') return q.temper;
    if (name === 'temper_line') return temperLine(q.temper);
  }
  if (q?.q === 'event') {
    if (name === 'ex_line') return exchangeLine(q);
    if (name === 'temper_line' || name === 'read_line' || name === 'temper') return '';
  }
  const bv = beatVar(run, q, name) ?? seasonVar(run, q, name) ?? planVar(run, q, name) ?? threadVar(run, q, name) ?? womanVar(run, q, name) ?? serviceVar(run, q, name) ?? kitVar(run, q, name);
  if (YEAR_VARS.includes(name)) return yearVar(run, q, name);
  if (bv !== undefined) return bv;
  if (q?.q === 'style' && name.startsWith('fit_')) return fitWord(run, name.slice(4) as Style, q.kind);
  if (q?.q === 'turn' && name.startsWith('fit_')) return fitWord(run, name.slice(4) as Style, q.to);
  if (name === 'cover_lad') return q?.q === 'cover' ? ladName(run, q.lad) : '';
  if (name === 'cover_bond') return q?.q === 'cover' ? bondWord(run.lads[q.lad]!.bond) : '';
  if (name === 'rescue_line') return q?.q === 'winter' ? rescueLine(run) : '';
  if (name === 'first_winter') return q?.q === 'winter' && q.a === 0 ? (run.year === 42 ? firstWinter(run) : run.year === 68 ? winter68(run) : BRITAIN_WINTERS[run.year] ?? CHAPTER2_WINTERS[run.chosen[2] ?? '']?.[run.year] ?? CHAPTER3_WINTERS[run.chosen[3] ?? '']?.[run.year] ?? CHAPTER4_WINTERS[run.chosen[4] ?? '']?.[run.year] ?? (run.year >= 53 && run.year <= 56 ? GARRISON_WINTERS[run.year] : undefined) ?? CHAPTER5_WINTERS[run.chosen[5] ?? '']?.[run.year] ?? CHAPTER6_WINTERS[run.year] ?? quietWinter(run) ?? '') : ''; // the winters of 43-46 in Britain (threads1.ts), of 47-48 in chapter 2's posting (chapter2.ts), of 49-50 in chapter 3's (chapter3nights.ts), of 51-52 in chapter 4's (chapter4nights.ts), of 53-56 on the Welsh march (garrisonnights.ts), of 57-59 in chapter 5's (chapter5nights.ts), of 60-61 in the revolt (chapter6nights.ts)
  if (name === 'winter_line') return q?.q === 'winter' ? `Winter quarters. Action ${q.a + 1} of ${q.of}${run.rank >= 1 ? ' (an immunis is excused fatigues: three actions)' : ' (a miles has two; an immunis is excused fatigues and has three)'}.` : '';
  if (name === 'posting_intro') return q?.q === 'posting' && q.ch === 2 ? `${tribuneAsks(run)}\n\n${TRIBUNE_HOME}` : ''; // chapter 1's end (C7): the tribune asks, and goes home (FRAME-chapter2 D1)
  if (name === 'posting_a' || name === 'posting_b') return q?.q === 'posting' ? postingLine(run, q.ids[name === 'posting_a' ? 0 : 1]) : '';
  if (name === 'posting_a_name' || name === 'posting_b_name') return q?.q === 'posting' ? PLACE_NAMES[q.ids[name === 'posting_a_name' ? 0 : 1]]! : '';
  if (name.startsWith('way_') && name !== 'way_place') return q?.q === 'way' ? wayLine(run, q.id, name.slice(4) as Way) : '';
  if (name === 'way_place') return q?.q === 'way' ? PLACE_NAMES[q.id]! + (PLACE_NAMES[q.id]!.includes(',') ? ',' : '') : ''; // "the Bosporus, with an allied king," mid-sentence
  if (name.startsWith('write_')) { const c = name.slice(6); return `${CONTACT_NAMES[c]} (${warmthWord(run.warmth[c] ?? 0)})`; }
  if (name === 'rival_line') return `The patron's favour ${+run.favour.patron.toFixed(1)}; his rival's ${+run.favour.rival.toFixed(1)}.`;
  if (name === 'style_now') return q?.q === 'turn' ? `${KEY_NAMES[q.style]}, ${fitWord(run, q.style, q.to)}` : '';
  if (name === 'bribe_cost') return q?.q === 'bribe' ? `${q.cost.toLocaleString('en-GB')} sesterces` : '';
  if (name === 'switch_line') return q?.q === 'switch' ? `For ${CAND_NAMES[q.cand]}, the section's weight is ${bandWord(run, q.cand)}.` : '';
  if (name === 'fight_last') return run.lastFight ? `${KIND_NAMES[run.lastFight.kind]}: ${run.lastFight.result}` : '';
  if (name === 'trade_line') return tradeLine(run);
  if (name === 'court_cost') return courtCost(run);
  if (name === 'savings') return money(run.money);
  return undefined;
}
const VARS = [
  'place', 'rank_name', 'rank_line', 'burden_line', 'kind_name', 'record_line', 'grade_line', 'ending_line', 'household_line',
  'read_line', 'ex_line', 'temper', 'temper_line', 'trade_line', 'court_cost', 'savings', 'cover_lad', 'cover_bond', 'winter_line', 'rescue_line', 'first_winter', 'bribe_cost', 'switch_line', 'fight_last', 'posting_intro',
  ...ALL_KEYS.map((k) => `lv_${k}`), ...[0, 1, 2, 3, 4, 5, 6].flatMap((i) => [`lad_${i}`, `bond_${i}`]),
  ...(['otho', 'vespasian', 'patron'] as const).map((c) => `band_${c}`), ...STYLES.map((x) => `fit_${x}`),
  'posting_a', 'posting_b', 'posting_a_name', 'posting_b_name', 'style_now', ...BEAT_VARS, ...SEASON_VARS, ...PLAN_VARS, ...THREAD_VARS, ...WOMAN_VARS, ...SERVICE_VARS, ...KIT_VARS, ...ARRIVAL_VARS, ...YEAR_VARS,
  'way_force', 'way_craft', 'way_people', 'way_place', 'rival_line', ...Object.keys(CONTACT_NAMES).map((c) => `write_${c}`),
];

// ---- what an answer changed, as lines under the choice ---------------------------------------------

// Every answer's results are shown under the next scene, prose or none (the author's playtest,
// 2026-12-09: they went only to the Journal, so lost fights, money and the dead went unseen).
// Order: the exchanges and the fallen as they fell, the fight's end and what losing it cost, the
// news, then the purse.
function changesOf(before: Played, after: Played, out: string[]) {
  const told = after.run.told.slice(before.run.told.length);
  for (const t of told) if (t.e !== 'money' && t.e !== 'loss' && t.e !== 'fight' && t.e !== 'job') out.push(...toldOf(t, after.run).split('\n\n')); // a turn of 69 is told in paragraphs
  for (const r of after.run.results.slice(before.run.results.length)) {
    const [k, res] = r.split(':');
    out.push(fightEndLine(k as keyof typeof KIND_NAMES, res!));
  }
  for (const t of told) if (t.e === 'loss') out.push(toldOf(t, after.run));
  for (const l of after.run.log.slice(before.run.log.length)) if (!l.includes('ENDING')) { const n = l.includes('takes a woman in') ? takenLine(after.run) : newsWord(l); if (n) out.push(n); }
  if (after.run.fameTier > before.run.fameTier) out.push(`The section's name: tier ${after.run.fameTier}.`);
  for (const t of told) if (t.e === 'money') out.push(toldOf(t, after.run));
}

export const module: GameModule = {
  id: GAME_ID,
  namespaces: ['career', 'start'],
  getValue(s, _c, path) {
    if (path.startsWith('start')) return st(s).start;
    return value(s, path);
  },
  checkPath(_c, path) {
    const [ns, field, sub] = path.split('.');
    if (ns === 'start') return field === undefined ? null : `"start" has no fields (start == <id>)`;
    if (!(FIELDS as readonly string[]).includes(field ?? '')) return `unknown career field in "${path}" (${FIELDS.join(', ')})`;
    if (field === 'can' && !sub) return `career.can needs an answer id (career.can.train_drill)`;
    return null;
  },
  labelFor: (_c, path) => ({ 'career.rank': 'Rank', 'career.lads': 'The section', 'career.money': 'Money' })[path],
  namedValues: (c, path) => (path === 'start' ? Object.keys(ct(c).starts) : path === 'career.q' ? QS : path === 'career.ending' ? ENDINGS
    : path === 'career.kind' ? ['none', ...KINDS] : path === 'career.read' ? ['none', 'sure', 'likely', 'two'] : path === 'career.phase' ? ['enlist', 'spring', 'campaign', 'autumn', 'winter', 'finale'] : undefined),
  ordinalFor: (_c, path) => (path === 'career.rank' ? RANKS : undefined),
  effects: {
    /** the player's answer to the question the career is asking */
    career(s, c, e, ctx) {
      let a = (e as { career: string }).career;
      const g = st(s);
      if (a === 'met') { // a newcomer's scene has been read: not an answer, and the career never hears of it
        if (g.arrivals && g.arrivals.length > 1) g.arrivals = g.arrivals.slice(1); else delete g.arrivals;
        g.toldAt = g.career.answers.length;
        return;
      }
      const before = playedOf(g.career);
      if (!before.pending) throw new Error(`career: "${a}" with no question pending`);
      if (/^#\d$/.test(a)) a = (before.pending.options as string[])[Number(a.slice(1)) - 1] ?? a; // a fight beat, by place
      g.career = answer(g.career, a);
      changesOf(before, playedOf(g.career), ctx.changes);
      const joined = joinedSince(before.run, playedOf(g.career).run);
      if (joined.length) g.arrivals = [...(g.arrivals ?? []), ...joined];
      syncClock(s, c, ctx.changes);
    },
  },
  stakesOf(_c, s, e, put) {
    if (!('career' in e)) return;
    const a = (e as { career: string }).career, q = runOf(s).pending;
    if (q?.q === 'cover' && a === 'cover') put('lad', `Covers ${ladName(runOf(s).run, q.lad)}`, STAKES_RANK.rel, 1);
    if (q?.q === 'cover' && (a === 'strike' || a === 'shout')) put('lad', `Tries to save ${ladName(runOf(s).run, q.lad)}`, STAKES_RANK.rel, 1);
    if (q?.q === 'cover' && a === 'hold') put('lad', `Leaves ${ladName(runOf(s).run, q.lad)} to it`, STAKES_RANK.rel, -1);
    if (q?.q === 'service') {
      const man = ladName(runOf(s).run, q.lad);
      put('lad', a === 'stay' ? `Your word, for ${man} staying; if he then falls, the others will remember it` : a === 'go' ? `Your word, for ${man} going home alive; if he goes, the others think the better of you` : `${man} chooses; if he stays, he trusts you more for it`, STAKES_RANK.rel, a === 'stay' ? -1 : 1);
    }
    if (q?.q === 'extras' && a === 'go') put('life', 'Another fight', STAKES_RANK.life, -1);
    if (q?.q === 'buyin' && a === 'buy') put('lads', 'The lads see a man leaving them', STAKES_RANK.rel, -1);
  },
  textVar: (name, s) => textVar(name, s),
  checkTextVar: (name) => (VARS.includes(name) ? [] : undefined),
  variantKey: (s) => st(s).start,
  startScene: (s, c) => ct(c).starts[st(s).start]?.start_scene,
  date: (s) => {
    const r = runOf(s).run;
    return `${({ enlist: 'Winter', spring: 'Spring', campaign: 'Summer', autumn: 'Autumn', finale: 'Autumn', winter: 'Winter' } as const)[r.phase]}, AD ${r.year}`;
  },
  cardRows: (_c, s) => {
    const r = runOf(s).run;
    return [['Rank', rankName(r)], ['The section', `${alive(r).length} of 7`], ['Fame', `tier ${r.fameTier}`]];
  },
};

export { KEY_NAMES };
registerGame(module);
