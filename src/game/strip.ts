// The battle strip (docs/FRAME-battle-strip.md, approved 2026-12-19): what the small soldiers above
// a fight act out. This decides what is shown; src/ui/strip/ only draws it. It reads the fight's
// told records (career/state.ts Told: each exchange, a cover, a man fallen, a new man in front, a
// key fight's end) and the fights' results, the same records the words below it are made from,
// so the strip can never show what the text does not say. No rule reads any of it.
//
// Every place a fight can come has its set: the Britons (the calibration round), then the
// Germans, the streets of Rome, Judaea, the East, the steppe and the other legion in 69.

import type { Kind, Move } from './career/index';
import { SECTION } from './career/index';
import type { Played } from './career/machine';
import type { GameState } from './state';
import { playedOf } from './module';

/** Who he fights: one drawn set for each people (FRAME section 4). */
export type Foe = 'britons' | 'germans' | 'toughs' | 'judaeans' | 'easterns' | 'steppe' | 'legion';
export type Ground = 'field' | 'river' | 'reeds' | 'mud' | 'forest' | 'street' | 'town' | 'hills' | 'steppe';
/** One thing that happened, in the order it happened. `who` is a man of the section by his place. */
export type StripEvent =
  | { t: 'ex'; won: boolean; big: boolean; mine: Move; theirs: 'press' | 'guard' | 'feint'; saved: number | null }
  | { t: 'cover'; who: number; ok: boolean; died: boolean }
  | { t: 'fallen'; who: number }
  | { t: 'newman' }
  | { t: 'end'; result: 'decisive' | 'won' | 'lost' | 'down' | 'quiet' };
/** The men beside him, in the section's order: a named man's mark, or none; alive when the
 *  screen opens (a man who falls in its events lies down during them). */
export interface StripMate { mark: 'kaeso' | 'varro' | 'celer' | null; alive: boolean }
export interface Strip { kind: Kind; foe: Foe; ground: Ground; mates: StripMate[]; events: StripEvent[];
  /** his own colours, set by the screen from his portrait (src/ui/portrait/portrait.ts `smallOf`) */
  me?: { tone: [string, string, string]; beard?: string } }

const FIGHT_QS = new Set(['style', 'move', 'turn', 'cover', 'end', 'open', 'event']);
/** Who he fights and on what ground, by where he is (FRAME section 4). */
const PLACES: Record<string, [Foe, Ground]> = {
  britannia: ['britons', 'field'], garrison: ['britons', 'field'], revolt: ['britons', 'field'], quiet: ['britons', 'field'],
  civilwar: ['legion', 'field'], transit: ['legion', 'field'], // 67: deserters along the river (rules 24)
  gannascus: ['germans', 'mud'], chatti: ['germans', 'forest'], messalina: ['toughs', 'street'],
  cumanus: ['judaeans', 'town'], felix: ['judaeans', 'town'], gorneae: ['easterns', 'hills'], artaxata: ['easterns', 'hills'],
  bosporus: ['steppe', 'steppe'],
};
function placeOf(p: Played): [Foe, Ground] | null {
  const w = p.run.where;
  return PLACES[w.mission ?? w.seg ?? ''] ?? null;
}
const MARKS: Record<number, StripMate['mark']> = { 0: 'kaeso', [SECTION.rival]: 'varro', [SECTION.startVeterans[0]!]: 'celer' };

/** What the strip shows on this screen, or null: on a fight's screens, and on the screen after
 *  a fight's last answer (its end). `before` is the career one answer back. */
export function stripOf(p: Played, before: Played | null): Strip | null {
  const place = placeOf(p);
  if (!place) return null;
  const [foe, home] = place;
  const q = p.pending;
  const told = before ? p.run.told.slice(before.run.told.length) : [];
  const results = before ? p.run.results.slice(before.run.results.length) : [];
  const onFight = !!q && FIGHT_QS.has(q.q);
  const fought = told.some((t) => t.e === 'ex' || t.e === 'key') || results.length > 0;
  if (!onFight && !fought) return null;
  const lads = p.run.lads;
  const idx = (name: string) => lads.findIndex((l) => l.name === name);
  // the men as they stood when the screen's events began: a man who fell in them was alive then
  const fellNow = new Set(told.flatMap((t) => (t.e === 'fallen' ? [idx(t.name)] : [])));
  const mates: StripMate[] = lads.map((l, i) => ({ mark: l.named !== null && i in MARKS ? MARKS[i]! : null, alive: l.alive || fellNow.has(i) }));
  const events: StripEvent[] = [];
  let lastKind: Kind | undefined;
  for (const t of told) {
    if (t.e === 'ex') { events.push({ t: 'ex', won: t.won, big: t.big, mine: t.mine, theirs: t.theirs, saved: t.saved ? Math.max(-1, idx(t.saved)) : null }); lastKind = t.kind; }
    else if (t.e === 'cover') events.push({ t: 'cover', who: idx(t.name), ok: t.grade !== 'wrong' && !t.late, died: !!t.died });
    else if (t.e === 'fallen' && t.how === 'uncovered') events.push({ t: 'fallen', who: idx(t.name) });
    else if (t.e === 'newman') events.push({ t: 'newman' });
  }
  for (const r of results) { const res = r.split(':')[1] as Extract<StripEvent, { t: 'end' }>['result']; events.push({ t: 'end', result: res }); }
  const kind: Kind = q?.q === 'move' || q?.q === 'cover' || q?.q === 'end' ? q.kind
    : q?.q === 'turn' ? q.from : q?.q === 'style' ? q.kind : q?.q === 'open' || q?.q === 'event' ? q.kind : lastKind ?? 'line';
  // the fight's end is acted out on the screen after it, where the key fight is already over
  const key = p.run.keyFight ?? before?.run.keyFight ?? null;
  // the river: the water, then the reeds once the fight has turned (its turn is to close work)
  const ground: Ground = key === 'river' ? (kind === 'close' ? 'reeds' : 'river') : key === 'mona' ? 'mud' : home; // Mona's shore: the tide flats
  return { kind, foe, ground, mates, events };
}

/** The strip for a game state. `fresh`: the screen shows what the last answer did (its outcome
 *  block is up), so a fight that just ended may be acted out. */
export function stripFor(state: GameState, fresh: boolean): Strip | null {
  const c = state.career;
  const p = playedOf(c);
  const before = fresh && c.answers.length && state.toldAt !== c.answers.length ? playedOf({ ...c, answers: c.answers.slice(0, -1) }) : null;
  const s = stripOf(p, before);
  if (!s) return null;
  const q = p.pending;
  return q && FIGHT_QS.has(q.q) ? s : s.events.length ? s : null;
}
