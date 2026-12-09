// The career in words: every number the screens show comes from the career layer, and these
// functions only name it. Placeholder wording for Phase 1; calibration (Phase 2) sets the voice.
import {
  MISSIONS, SEGMENTS, RANKS, FINALE, ENEMY, SECTION, CAP, STYLES, SKILLS, LANGS, WAY,
  power, bestStyle, impactOf, needOf, objectiveChance, wayOpen, lvl,
  type Run, type Way, type Kind, type Key, type Style, type Cand, type Query,
} from './career/index';

export const KIND_NAMES: Record<Kind, string> = { line: 'the line', single: 'single combat', close: 'close work', skirmish: 'a skirmish', mounted: 'a mounted fight' };
export const KEY_NAMES: Record<Key, string> = {
  drill: 'legion drill', spear: 'spear and pilum', knife: 'knife and fists', sling: 'sling and bow', horse: 'the spatha from horseback',
  fieldcraft: 'fieldcraft', swimming: 'swimming', engineering: 'engineering', medicine: 'medicine', letters: 'letters', command: 'command', presence: 'presence',
  greek: 'Greek', celtic: 'Celtic', germanic: 'Germanic', aramaic: 'Aramaic',
};
export const PLACE_NAMES: Record<string, string> = {
  britannia: 'the invasion of Britain', garrison: 'garrison duty', revolt: 'Britain in revolt', quiet: 'the quiet years', civilwar: 'the civil war',
  gannascus: 'Lower Germany, against Gannascus', messalina: 'Rome, in the palace', bosporus: 'the Bosporus, with an allied king',
  chatti: 'Upper Germany, after the Chatti', gorneae: 'Armenia, the fortress of Gorneae', cumanus: 'Judaea, under Cumanus',
  felix: 'Judaea, under Felix', artaxata: 'Armenia, with Corbulo',
};
export const WAY_NAMES: Record<Way, string> = { force: 'by force', craft: 'by craft', people: 'through people' };
export const WAY_WHAT: Record<Way, string> = {
  force: 'one more fight, and the army sees it if it works',
  craft: 'no more fighting; your own skills carry it',
  people: 'no more fighting, little credit, and what you lean on is spent',
};
/** The men who can open a door (FRAME 2): one for each place a posting goes. Fictional. */
export const CONTACT_NAMES: Record<string, string> = {
  corbulo: "Corbulo's household", rome: 'a freedman in the palace', bosporus: "the allied king's steward",
  germany: 'a Ubian headman', armenia: 'an Armenian lord', judaea: 'a merchant of Caesarea',
};
export const warmthWord = (w: number) => (w >= 3 ? 'a friend' : w >= 2 ? 'warm' : w >= 1 ? 'remembers you' : 'cold');
/** The way question: each way's chance, what it costs, or why it is shut (rule 6), in words. */
export function wayLine(s: Run, id: string, way: Way) {
  const name = `${WAY_NAMES[way][0]!.toUpperCase()}${WAY_NAMES[way].slice(1)}`;
  if (!wayOpen(s, id, way)) return `${name}: ${chanceWord(objectiveChance(s, id, way))}; ${WAY_WHAT[way]}.`;
  const m = MISSIONS[id]!;
  if (way === 'craft') {
    const keys = Object.keys(m.obj).filter((k) => !(STYLES as string[]).includes(k)).map((k) => KEY_NAMES[k as Key]);
    return `${name}: shut. It needs one of ${keys.slice(0, -1).join(', ')} or ${keys[keys.length - 1]}, and you have none of them yet.`;
  }
  return `${name}: shut. No one here would open a door for you. It needs ${CONTACT_NAMES[m.contact]} to remember you, a patron's favour of ${WAY.people.needFavour} (you have ${s.favour.patron}), or a man of the section who speaks ${KEY_NAMES[m.lang]} and trusts you.`;
}
export const CAND_NAMES: Record<Cand, string> = { otho: 'Otho', vespasian: 'Vespasian', patron: 'the patron' };
/** Placeholder names for the three written lads until the slice's frame names them. */

/** Every man has a name (the author, 2026-12-09); the named men are the ones with stories. */
export const ladName = (s: Run, i: number) => s.lads[i]?.name ?? 'a man of the section';
/** The named men alive: the first three, and any of the later three who have joined. */
export const namedAlive = (s: Run) => s.lads.filter((l) => l.alive && l.named !== null).length;
export function bondWord(b: number) {
  if (b >= 2) return 'would take a blow for you';
  if (b >= 1.5) return 'would drag you out';
  if (b >= 1) return 'trusts you';
  if (b >= 0) return 'barely knows you';
  return 'holds a grudge';
}
export const levelWord = (v: number, cap: number) => (v <= 0 ? 'untried' : `${v.toFixed(1)} of ${cap}`);
export const keyLevel = (s: Run, k: Key) => levelWord(s.lv[k], CAP[(STYLES as string[]).includes(k) ? 'style' : (SKILLS as string[]).includes(k) ? 'skill' : 'lang']);

/** How a style serves this kind of fight, against his best for it. */
export function fitWord(s: Run, st: Style, kind: Kind) {
  const p = power(s, st, kind), b = power(s, bestStyle(s, kind), kind);
  if (p >= b - 1e-9) return 'your best here';
  if (p >= 0.8 * b) return 'nearly as good';
  if (p >= 0.6 * b) return 'a poor fit';
  return 'a bad fit';
}

export function readLine(q: Extract<Query, { q: 'move' }>) {
  const m = q.read.moves.map((x) => x);
  if (q.read.how === 'sure') return `He will ${m[0]}. You are sure of it.`;
  if (q.read.how === 'likely') return `He will likely ${m[0]}.`;
  return `He will ${m[0]} or ${m[1]}: you cannot tell which.`;
}
export function exchangeLine(q: Extract<Query, { q: 'move' }>) {
  const e = q.ex;
  return `Exchange ${e.i + 1} of ${e.n}. Blood ${e.blood}, breath ${e.breath}, footing ${e.footing > 0 ? '+' : ''}${e.footing} (three takes him).`;
}

export const dangerWord = (d: number) => (d >= 1.3 ? 'very dangerous' : d >= 1.1 ? 'dangerous' : d >= 0.9 ? 'hard' : 'quieter than most');
export const chanceWord = (p: number) => (p >= 0.8 ? 'likely' : p >= 0.6 ? 'more likely than not' : p >= 0.4 ? 'an even chance' : p >= 0.2 ? 'unlikely' : 'very unlikely');

/** The fame burden in words (DESIGN 6.4): how much stronger enemies are for the section's name. */
export function burdenLine(s: Run) {
  const pct = Math.round((100 * s.fame) / ENEMY.fameBurden);
  if (pct < 3) return 'The section has no name yet. Nobody sends you anywhere for it.';
  return `Your name goes ahead of you. They will send you where the enemy is best: about ${pct}% harder fights than a section without a name would see.`;
}

/** What a posting will need (DESIGN 6.4): its kinds of fight, and what its objective reads. */
export function postingLine(s: Run, id: string) {
  const m = MISSIONS[id]!;
  const kinds = Object.entries(m.kinds).sort((a, b) => b[1]! - a[1]!).map(([k]) => KIND_NAMES[k as Kind]);
  const styleFor = (k: Kind) => STYLES.filter((st) => st !== 'horse' || m.ala || s.ala).reduce((a, st) => (power(s, st, k) > power(s, a, k) ? st : a));
  const mounted = m.kinds.mounted ? ' Mounted fights: you ride with an allied cavalry wing. Spear or horse.' : '';
  const needs = Object.keys(m.obj).map((k) => {
    const v = lvl(s, k as Key), mark = v >= 2 ? 'you have it' : v >= 1 ? 'you are near' : 'you lack it';
    return `${KEY_NAMES[k as Key]} (${mark})`;
  }).join(', ');
  return `${PLACE_NAMES[id]![0]!.toUpperCase()}${PLACE_NAMES[id]!.slice(1)}. ${dangerWord(m.danger)[0]!.toUpperCase()}${dangerWord(m.danger).slice(1)}. Fights: ${kinds.join(', ')}; your best style for the first is ${KEY_NAMES[styleFor(Object.keys(m.kinds)[0] as Kind)]}.${mounted} The objective will need ${needs}, or force, or friends there. As you stand now, meeting it is ${chanceWord(objectiveChance(s, id))}.`;
}

/** 69 shown as bands, never the number (DESIGN 14, question 4). */
export function bandWord(s: Run, c: Cand) {
  const v = impactOf(s, c) + FINALE.impact.keyFight * 0.5, need = needOf(c);
  if (v >= need + 1) return 'enough, if the day goes well';
  if (v >= need - 1) return 'close: one good day could do it';
  if (v >= need - 3) return 'not yet enough to turn a battle';
  return 'far short';
}

export const rankName = (s: Run) => RANKS[s.rank]!;
export function placeLine(s: Run) {
  const id = s.where.mission ?? s.where.seg;
  return id ? PLACE_NAMES[id] ?? id : 'the depot on the Rhine';
}

/** A log line from the rules, as news for the player. */
export function newsWord(line: string) {
  const t = line.replace(/^\d+ \| /, '').replace(/^ENDING \w+: /, '').replace(/ \(p [\d.]+\)$/, '').replace(/ \(impact [\d.]+\)$/, '');
  return t.charAt(0).toUpperCase() + t.slice(1).replace(/\bhe\b/g, 'you').replace(/\bhis\b/g, 'your').replace(/\bhim\b/g, 'you') + '.';
}

export const ALL_KEYS = [...STYLES, ...SKILLS, ...LANGS] as Key[];
export { SEGMENTS, SECTION };
