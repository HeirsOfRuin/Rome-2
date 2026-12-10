// The threads in beats (FRAME-decisions-and-prose 7, rules 7). Each kind of thread (a contact,
// the woman, a named man, the rival patron) has a want and a test, asked as beats in winters and
// in the garrison and quiet seasons. The meeting, the turn and the payoff are what the threads
// already did before rules 7 (state.ts `thread` marks each); these beats are the decisions in
// between. See data.ts THREAD and THREADS.

import { THREAD, THREADS, type ThreadBeat } from './data';
import { ask, off, purse, tell, warm, thread, runFx, type Run, type Lad } from './state';
import { openOf, gradeOf, beatChance, bestStyle } from './fight';

type Due = { id: string; who: string };
const key = (id: string, who: string) => `${id}:${who}`;
const asked = (s: Run, id: string, who: string) => s.tdone[key(id, who)] !== undefined;
const queued = (s: Run, id: string, who: string) => s.tqueue.some((q) => q.id === id && q.who === who);
/** The woman's own name for the record: the first, second or third he took up with. */
const womanKey = (s: Run) => `woman${s.pastHouseholds.length + 1}`;
const manNamed = (s: Run, name: string): Lad | undefined => s.lads.find((l) => l.alive && l.name === name);
export const beatOf = (id: string): ThreadBeat => THREADS.find((b) => b.id === id)!;

/** Every beat due now, in a fixed order: the men, the contacts, the woman, the rival. */
function due(s: Run): Due[] {
  const out: Due[] = [];
  const add = (id: string, who: string) => { if (!asked(s, id, who) && !queued(s, id, who)) out.push({ id, who }); };
  for (const l of s.lads) {
    if (!l.alive || l.named === null) continue; // the named men are the ones with stories (SPEC, 2026-12-09)
    if (l.want === 'open') add('man_want', l.name);
    if ((l.owed || l.bond >= THREAD.manTest) && (asked(s, 'man_want', l.name) || l.owed)) add('man_test', l.name);
  }
  for (const c of s.contacts) {
    const w = s.warmth[c] ?? 0, wantYear = s.tdone[key('contact_want', c)];
    if (w >= THREAD.contactWant) add('contact_want', c);
    if (wantYear !== undefined && wantYear < s.year && w >= THREAD.contactTest) add('contact_test', c);
  }
  const h = s.household;
  if (h && h.alive) {
    const who = womanKey(s);
    if (s.year > h.since) add('woman_want', who); // a year on, not the winter he takes her
    if (asked(s, 'woman_want', who) && h.born.includes(s.year) && s.favour.patron >= THREAD.womanTestFavour) add('woman_test', who);
  }
  if (s.rivalActive && s.rivalSince !== null && s.year - s.rivalSince >= THREAD.rivalAfter) add('rival_test', 'rival');
  return out;
}

/** Still worth asking: the man alive, the woman still his, the contact not gone cold, the rival there. */
function stillDue(s: Run, d: Due): boolean {
  const b = beatOf(d.id);
  if (b.kind === 'man') return !!manNamed(s, d.who) && (d.id !== 'man_want' || manNamed(s, d.who)!.want === 'open');
  if (b.kind === 'woman') return !!s.household?.alive && d.who === womanKey(s);
  if (b.kind === 'contact') return (s.warmth[d.who] ?? 0) > 0;
  return s.rivalActive;
}

/** One thread's beat, if one is due: queue what has come due (at most THREAD.queue waiting), then
 *  ask the first still worth asking. Returns whether a beat was asked. */
export function threadBeat(s: Run): boolean {
  if (off(s, 'thread') || s.ending) return false;
  for (const d of due(s)) { if (s.tqueue.length >= THREAD.queue) break; s.tqueue.push(d); }
  while (s.tqueue.length) {
    const d = s.tqueue.shift()!;
    if (!stillDue(s, d)) continue;
    answerBeat(s, d);
    return true;
  }
  return false;
}

function answerBeat(s: Run, d: Due) {
  const b = beatOf(d.id), man = b.kind === 'man' ? manNamed(s, d.who) : undefined;
  const { options, shut } = openOf(s, b.answers);
  const a = ask(s, { q: 'thread', id: b.id, who: d.who, options, shut });
  const ap = b.answers.find((x) => x.id === a)!;
  if (ap.cost) purse(s, -ap.cost, 'thread');
  const g = gradeOf(s, beatChance(s, ap, 'line', bestStyle(s, 'line'), 1), 'thread');
  const fx = ap[g];
  s.tdone[key(d.id, d.who)] = s.year;
  s.stats.threadBeats[d.id] = (s.stats.threadBeats[d.id] ?? 0) + 1;
  thread(s, `${d.id}:${a}`);
  tell(s, { e: 'thread', id: d.id, who: d.who, a, grade: g, year: s.year });
  runFx(s, fx, 'thread', man, 'thread');
  if (fx.warmth && b.kind === 'contact') {
    warm(s, d.who, fx.warmth);
    if ((s.warmth[d.who] ?? 0) <= 0) {
      s.warmth[d.who] = 0; s.stats.estranged++; thread(s, 'contact:estranged');
      s.tdone[key('contact_test', d.who)] ??= s.year; // a friend lost is not tested again
    }
  }
  if (fx.slight && s.household) s.household.slights = Math.min(THREAD.slightMax, Math.max(0, s.household.slights + fx.slight));
  if (fx.rival) s.favour.rival = Math.max(0, s.favour.rival + fx.rival);
  if (fx.owed && man) { man.want = 'met'; man.owed = true; thread(s, 'lad:owed'); }
}
