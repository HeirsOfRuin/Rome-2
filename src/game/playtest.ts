// The playtest menu (the author, 2026-12-16): start a game at a chosen part of the story with a
// randomly rolled or a premade character, to read that part without playing up to it.
//
// How it gets there: a new game, played scene by scene by one of the bots' policies (the same
// `ask()` answers a player gives, game-building rule 7), until the chosen point is on screen. What
// comes out is an ordinary game: it saves, loads and plays on like any other, and nothing in the
// rules knows it was a playtest. A career that dies before the point is rolled again on the next
// seed. The way there is the bot's, not the player's: what the man is at the jump is what that
// play style made him.
//
// Cost: about a second to 69 on a desktop (scene by scene, 500 answers), a few on a phone.
// Release: the menu is for the author's playtests. Hide it before the game ships (PLAYTEST_MENU).

import type { ContentBundle } from '../content/schema';
import type { GameState } from './state';
import { newGame, view, choose, playedOf, choiceIdFor, career as C } from './index';

/** Shown on the title screen and in the menu. Set false for a release build. */
export const PLAYTEST_MENU = true;

type Played = ReturnType<typeof playedOf>;
/** `by`: the last year it can come; a career past it without it is given up at once (a man who
 *  went down before the river never has its night), not played on to 69. `cand`: whom he
 *  backs in January 69, for a point only one road comes to (the bot stays on it). */
/** `post`: the posting he takes when it is offered, for a point only that posting comes to. */
export interface Jump { post?: string; cand?: 'otho' | 'vespasian' | 'patron'; id: string; group: string; label: string; at: (s: GameState, p: Played) => boolean; by?: number; /** for a rare point: whether the finished career comes to it */ can?: (r: Played['run']) => boolean }

const q = (p: Played) => p.pending;
const moment = (id: string) => (s: GameState, p: Played) => s.scene === 'q_moment' && q(p)?.q === 'moment' && (q(p) as { id: string }).id === id;
const asked = (kind: string, year?: number) => (s: GameState, p: Played) =>
  s.scene.startsWith('q_') && q(p)?.q === kind && (year === undefined || p.run.year === year);
/** One thread beat: a want or a test, of a friend, a man, a woman or the rival patron. */
const beat = (id: string) => (s: GameState, p: Played) => { const x = q(p); return s.scene.startsWith('q_') && x?.q === 'thread' && x.id === id; };
/** Whether so many of the three later named men join at all: a career played by the rules alone. */
const joined = (n: number) => (r: Played['run']) => r.namedJoined >= n;
/** The first winter evening spent at Caesarea. */
const atCaesarea = (_: GameState, p: Played) => p.pending?.q === 'winter' && p.pending.a === 0 && p.run.where.mission === 'cumanus';
/** Whether the career comes to a key fight that only one posting has. */
const fought = (key: string) => (r: Played['run']) => r.told.some((t) => t.e === 'fight' && t.key === key);
/** The scene in which a later named man joins. */
const joins = (name: string) => (s: GameState) => s.scene === 's_arrival' && s.arrivals?.[0] === name;
/** The first question of a year: a season's or a chapter's start. */
const yearStart = (y: number) => (s: GameState, p: Played) => s.scene.startsWith('q_') && !!q(p) && p.run.year >= y;

/** The parts of the story a playtest can begin at, in the order they come. */
export const JUMPS: Jump[] = [
  { id: 'oath', group: 'The prologue, AD 42', label: 'The oath: the beginning', at: () => true },
  { id: 'winter42', group: 'The prologue, AD 42', label: 'The first winter: the section met', at: asked('winter', 42), by: 42 },
  { id: 'road', group: 'The crossing, spring 43', label: 'The road to the sea', at: moment('road'), by: 43 },
  { id: 'refusal', group: 'The crossing, spring 43', label: 'They will not sail', at: moment('refusal'), by: 43 },
  { id: 'ocean', group: 'The crossing, spring 43', label: 'The Ocean', at: moment('ocean'), by: 43 },
  { id: 'beach', group: 'The crossing, spring 43', label: 'The beach', at: moment('beach'), by: 43 },
  { id: 'duty43', group: 'Chapter 1: Britannia, 43-46', label: 'The first duty in Britain', at: asked('duty', 43), by: 43 },
  { id: 'night', group: 'Chapter 1: Britannia, 43-46', label: 'The night before the river', at: moment('night'), by: 43 },
  { id: 'river', group: 'Chapter 1: Britannia, 43-46', label: 'The river (the first key fight)', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'river', by: 43 },
  { id: 'marsh', group: 'Chapter 1: Britannia, 43-46', label: 'The marsh', at: moment('marsh'), by: 43 },
  { id: 'emperor', group: 'Chapter 1: Britannia, 43-46', label: 'Camulodunum', at: moment('emperor'), by: 43 },
  { id: 'winter43', group: 'Chapter 1: Britannia, 43-46', label: 'The first winter in Britain', at: asked('winter', 43), by: 43 },
  { id: 'duty44', group: 'Chapter 1: Britannia, 43-46', label: 'A duty in Britain, 44', at: asked('duty', 44), by: 44 },
  { id: 'market', group: 'Chapter 1: Britannia, 43-46', label: 'The market at the gate, 46', at: moment('market'), by: 46 },
  { id: 'posting47', group: 'Chapter 2 on: the postings', label: 'The tribune asks: the first posting, 47', at: (s, p) => s.scene === 'q_posting' && p.run.year >= 47, by: 47 },
  { id: 'armourer', group: 'Chapter 1: Britannia, 43-46', label: 'The armourer, winter 45', at: asked('kit', 45), by: 45 },
  { id: 'service', group: 'Chapter 2 on: the postings', label: 'A man\'s time is up, 48 on', at: (s) => s.scene === 'q_service' },
  { id: 'brief', group: 'Chapter 2 on: the postings', label: "A posting's briefing", at: asked('brief') },
  { id: 'climax', group: 'Chapter 2 on: the postings', label: "A posting's climax", at: asked('climax') },
  { id: 'woman', group: 'Whenever they first come', label: 'A woman met (not before 45)', at: asked('woman') },
  { id: 'woman2', group: 'Whenever they first come', label: 'A second woman met, in another place', at: (s, p) => asked('woman')(s, p) && p.run.year > 46 },
  { id: 'friend', group: 'Whenever they first come', label: 'A friend abroad asks for something', at: beat('contact_want') },
  { id: 'friendtest', group: 'Whenever they first come', label: 'A friend asks what he should not', at: beat('contact_test') },
  { id: 'pudens', group: 'Whenever they first come', label: 'A new man: Pudens', at: joins('Pudens'), can: joined(1) },
  { id: 'fronto', group: 'Whenever they first come', label: 'A new man: Fronto', at: joins('Fronto'), can: joined(2) },
  { id: 'silvanus', group: 'Whenever they first come', label: 'A new man: Silvanus', at: joins('Silvanus'), can: joined(3) },
  { id: 'mate', group: 'Whenever they first come', label: 'A named man asks for something', at: beat('man_want') },
  { id: 'matetest', group: 'Whenever they first come', label: 'A named man in trouble', at: beat('man_test') },
  { id: 'hers', group: 'Whenever they first come', label: 'What she asks of him', at: beat('woman_want') },
  { id: 'birth', group: 'Whenever they first come', label: 'The night of the child', at: beat('woman_test') },
  { id: 'rival', group: 'Whenever they first come', label: 'The rival patron\'s freedman', at: beat('rival_test') },
  { id: 'raiders', group: 'Chapter 2 on: the postings', label: 'The boats at dawn, AD 47', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'raiders', by: 47, post: 'gannascus', can: fought('raiders') },
  { id: 'ch3', group: 'Chapter 2 on: the postings', label: 'Chapter 3, AD 49', at: yearStart(49) },
  { id: 'ch4', group: 'Chapter 2 on: the postings', label: 'Chapter 4, AD 51', at: yearStart(51) },
  { id: 'cloisters', group: 'Chapter 2 on: the postings', label: 'Jerusalem, the Passover, AD 51', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'cloisters', by: 51, post: 'cumanus', can: fought('cloisters') },
  { id: 'caesarea', group: 'Chapter 2 on: the postings', label: 'Winter at Caesarea, AD 51', at: atCaesarea, by: 51, post: 'cumanus', can: (r) => r.told.some((t) => t.e === 'mission' && t.id === 'cumanus') },
  { id: 'garrison', group: 'Chapter 2 on: the postings', label: 'The garrison years, AD 53', at: yearStart(53) },
  { id: 'ch5', group: 'Chapter 2 on: the postings', label: 'Chapter 5, AD 57', at: yearStart(57) },
  { id: 'queen', group: 'Chapter 2 on: the postings', label: 'The queen\'s war, AD 55', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'queen', by: 55, can: fought('queen') },
  { id: 'volandum', group: 'Chapter 2 on: the postings', label: 'Volandum, AD 58', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'volandum', by: 58, post: 'artaxata', can: fought('volandum') },
  { id: 'revolt', group: 'The end of the story, 60-69', label: 'The revolt, AD 60', at: yearStart(60) },
  { id: 'strait', group: 'The end of the story, 60-69', label: 'The strait, AD 60', at: moment('strait'), by: 60 },
  { id: 'mona', group: 'The end of the story, 60-69', label: 'Mona, AD 60', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'mona', by: 60 },
  { id: 'battle', group: 'The end of the story, 60-69', label: 'The last battle of the revolt, AD 60', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'battle', by: 60, can: fought('battle') },
  { id: 'quiet', group: 'The end of the story, 60-69', label: 'The quiet years, AD 62', at: yearStart(62) },
  { id: 'letter65', group: 'The end of the story, 60-69', label: 'The letter, AD 65', at: moment('patronletter'), by: 65 },
  { id: 'leaving', group: 'The end of the story, 60-69', label: 'The last evening in Britain, AD 67', at: moment('evening'), by: 67 },
  { id: 'corbulo', group: 'The end of the story, 60-69', label: "Corbulo's death, AD 67", at: moment('corbulo'), by: 67 },
  { id: 'held', group: 'The end of the story, 60-69', label: 'No discharges, winter 67', at: moment('held') },
  { id: 'civilwar', group: 'The end of the story, 60-69', label: 'The civil war, AD 68', at: yearStart(68) },
  { id: 'batavians', group: 'The end of the story, 60-69', label: 'The Batavians go, 68', at: moment('batavians'), by: 68 },
  { id: 'january', group: 'The end of the story, 60-69', label: 'January 69: whose man', at: asked('candidate') },
  { id: 'bedriacum', group: 'The end of the story, 60-69', label: 'Bedriacum, April 69', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'bedriacum' },
  { id: 'brixellum', group: 'The end of the story, 60-69', label: 'Brixellum, the night after', at: moment('brixellum'), cand: 'otho' },
  { id: 'seal', group: 'The end of the story, 60-69', label: 'The seal, June 69', at: asked('seal') },
  { id: 'oath69', group: 'The end of the story, 60-69', label: 'Otho is dead: the last oath, 69', at: asked('oath'), cand: 'otho' },
  { id: 'cremona', group: 'The end of the story, 60-69', label: 'Cremona, October 69', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'cremona', cand: 'vespasian' },
  { id: 'guardcamp', group: 'The end of the story, 60-69', label: 'Rome, December 69', at: (s, p) => s.scene === 'q_style' && p.run.keyFight === 'guardcamp', cand: 'patron' },
];

/** The play styles a premade character was played with, in words. */
export const STYLE_NAMES: Record<string, string> = {
  specialist: 'masters one way of fighting', generalist: 'plays it straight', mates: 'puts the section first',
  loneblade: 'fights for himself', climber: 'climbs: rank and patrons', quiet: 'keeps his head down', moneymaker: 'is after money',
};

export interface Who { name: string; background: string; policy: string; seed: number; premade?: string }

/** Characters to come back to: the same man every time (the same seed, the same play style). If
 *  he does not live to the chosen point, the next seed is tried, so he is the same man in all but
 *  luck from there on. */
export const PREMADES: Who[] = [
  { premade: 'lucius', name: 'Lucius', background: 'farmer', policy: 'generalist', seed: 4101 },
  { premade: 'brennus', name: 'Brennus', background: 'gaul', policy: 'specialist', seed: 4202 },
  { premade: 'gaius', name: 'Gaius', background: 'camp', policy: 'climber', seed: 4303 },
  { premade: 'felix', name: 'Felix', background: 'freedman', policy: 'moneymaker', seed: 4404 },
  { premade: 'quintus', name: 'Quintus', background: 'farmer', policy: 'mates', seed: 4505 },
  { premade: 'sextus', name: 'Sextus', background: 'gaul', policy: 'quiet', seed: 4606 },
];

const NAMES = ['Marcus', 'Titus', 'Aulus', 'Decimus', 'Servius', 'Numerius', 'Tiberius', 'Spurius', 'Lucius', 'Gnaeus'];

/** A man rolled at random: a background, a play style, a seed, a name. `rand` gives 0..1. */
export function rollWho(content: ContentBundle, rand: () => number = Math.random): Who {
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)]!;
  return { name: pick(NAMES), background: pick(Object.keys(content.starts)), policy: pick(Object.keys(C.POLICIES)), seed: Math.floor(rand() * 2 ** 31) >>> 0 };
}

/** How a playtest man is described: his name, where he comes from, how the bot played him. */
export const whoLine = (content: ContentBundle, w: Who) =>
  `${w.name}, ${content.starts[w.background]?.label.toLowerCase() ?? w.background}, who ${STYLE_NAMES[w.policy] ?? w.policy}`;

/** The posting this jump needs, if it is one of the two offered now. */
function posted(jump: Jump, pending: C.Query): 'A' | 'B' | null {
  const i = jump.post && pending.q === 'posting' ? pending.ids.indexOf(jump.post) : -1;
  return i < 0 ? null : i === 0 ? 'A' : 'B';
}

/** Play `who`'s career scene by scene until `jump` is on screen. Null if he dies first. */
export function playTo(content: ContentBundle, jump: Jump, who: Who, seed = who.seed, cap = 8000): GameState | null {
  const p = C.POLICIES[who.policy]!;
  let s = newGame(content, { start: who.background, seed, name: who.name });
  for (let n = 0; n < cap; n++) {
    if (s.ended) return null;
    const played = playedOf(s.career);
    if (jump.at(s, played)) return s;
    if (jump.by !== undefined && played.run.year > jump.by) return null; // past it: it will not come
    const { run, pending } = played;
    const id = s.scene.startsWith('q_') && pending
      ? choiceIdFor(pending, posted(jump, pending) ?? (jump.cand && pending.q === 'candidate' ? jump.cand : jump.cand && pending.q === 'switch' ? 'stay' : C.answerFor(p, pending, run, true)))
      : view(content, s).choices.find((c) => c.available)?.id;
    if (!id) return null;
    s = choose(content, s, id).state;
  }
  return null;
}

/** Start a playtest: `who` at `jump`, rolling the next seed if he dies before it (up to `tries`). */
export function jumpTo(content: ContentBundle, jumpId: string, who: Who, tries = 25): { state: GameState; seed: number; tries: number } | null {
  const jump = JUMPS.find((j) => j.id === jumpId);
  if (!jump) throw new Error(`unknown playtest point ${jumpId}`);
  if (jump.can) tries *= 4; // the looking is quick
  const own = C.policySource(who.policy, true), source: typeof own = (asked, run) => posted(jump, asked) ?? own(asked, run);
  for (let t = 0; t < tries; t++) {
    const seed = (who.seed + t) >>> 0;
    // a rare point: ask the rules alone first whether this career comes to it, which is many times quicker
    if (jump.can && !jump.can(C.playPolicy(seed, { background: who.background, policy: who.policy }, source))) continue;
    const state = playTo(content, jump, who, seed);
    if (state) return { state, seed, tries: t + 1 };
  }
  return null;
}
