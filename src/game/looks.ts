// What he looks like. `Looks` is the player's choice and is read by no rule: the career never sees
// it, so no face is luckier than another. `Life` is what the career did to him, read from the run.
// The drawing is src/ui/portrait/portrait.ts. Asked for by the author, 2026-12-31: "Editting the
// character and seeing him age would be really cool".
import { age } from './career/state';
import type { Run, Slot } from './career/index';
import type { GameState } from './state';
import { playedOf } from './module';
import { rankName } from './words';

/** Each part is an index into its row of PARTS. Saves hold these: append to a row, never reorder it. */
export interface Looks { skin: number; face: number; hair: number; cut: number; beard: number; eyes: number; build: number }
export type Part = keyof Looks;
export const PARTS: Record<Part, { label: string; names: readonly string[]; /** can be changed in service */ later?: boolean }> = {
  face: { label: 'Face', names: ['Long', 'Square', 'Broad', 'Lean'] },
  skin: { label: 'Skin', names: ['Fair', 'Olive', 'Brown', 'Dark'] },
  eyes: { label: 'Eyes', names: ['Brown', 'Blue', 'Green'] },
  hair: { label: 'Hair', names: ['Black', 'Brown', 'Light brown', 'Red', 'Fair'] },
  cut: { label: 'Cut', names: ['Cropped', 'Combed forward', 'Curled', 'Shaved'], later: true },
  beard: { label: 'Beard', names: ['Clean', 'Stubble', 'Short', 'Full'], later: true },
  build: { label: 'Build', names: ['Spare', 'Middling', 'Heavy'] },
};
export const PART_LIST = Object.keys(PARTS) as Part[];
export const LATER_PARTS = PART_LIST.filter((p) => PARTS[p].later);

/** What men from each home mostly looked like: only where the roll starts. The editor offers
 *  everything to everyone. Judgement, not sourced. */
const HOMES: Record<string, { skin: number[]; hair: number[] }> = {
  farmer: { skin: [1, 1, 0, 2], hair: [0, 1, 1] }, gaul: { skin: [0, 1, 1], hair: [1, 2, 3, 4] },
  camp: { skin: [0, 1, 2], hair: [0, 1, 2] }, freedman: { skin: [1, 2, 3], hair: [0, 0, 1] },
};
/** A face from a number, the same every time. It has its own arithmetic: drawing from the career's
 *  luck would change the career. */
export function rollLooks(seed: number, start: string): Looks {
  let n = (seed ^ 0x9e3779b9) >>> 0;
  const next = (k: number) => { n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d) >>> 0; n = (n ^ (n >>> 12)) >>> 0; n = (n + 0x6d2b79f5) >>> 0; return ((n ^ (n >>> 14)) >>> 0) % k; };
  const h = HOMES[start] ?? HOMES.farmer!;
  return { skin: h.skin[next(h.skin.length)]!, face: next(4), hair: h.hair[next(h.hair.length)]!, cut: next(3), beard: next(4), eyes: next(5) > 2 ? next(3) : 0, build: next(3) };
}
/** One part moved on by one, round to the start again. */
export const step = (l: Looks, part: Part, by: 1 | -1): Looks => { const k = PARTS[part].names.length; return { ...l, [part]: (l[part] + by + k) % k }; };
/** His looks; a game begun before there was an editor gets a face from its own seed. */
export const looksOf = (s: GameState): Looks => s.looks ?? rollLooks(s.seed, s.start);

export interface Life {
  age: number;
  /** lasting wounds, in the order he took them */ scars: number;
  /** a wound this season: a bandage */ hurt: boolean;
  /** what he wears: a recruit's tunic, a soldier's mail, an optio's plumes, a centurion's crest */
  dress: 'recruit' | 'soldier' | 'optio' | 'centurion';
  decorations: number;
  /** what he wears and carries (rules 28): a piece a slot, the army's issue if absent */
  kit?: Partial<Record<Slot, string>>;
}
/** He is armed once the legion is on the road to the sea, in the spring of 43. */
export const lifeOf = (s: Run): Life => ({
  age: age(s), scars: s.lasting, hurt: s.hurt > 0, decorations: s.decorations, kit: s.kit,
  dress: s.year < 43 ? 'recruit' : s.rank >= 4 ? 'centurion' : s.rank >= 2 ? 'optio' : 'soldier',
});
/** The day he enlisted, for the editor and the ending. */
export const RECRUIT: Life = { age: 17, scars: 0, hurt: false, dress: 'recruit', decorations: 0 };
/** The same man later, with nothing yet decided: the editor's preview of the years. */
export const laterAt = (years: number): Life => ({ ...RECRUIT, age: years, dress: 'soldier' });

export interface Portrayal { looks: Looks; life: Life; caption: string; year: number; beardNote: string | null }
export function portrayalOf(state: GameState): Portrayal {
  const run = playedOf(state.career).run, life = lifeOf(run), looks = looksOf(state);
  const marks = [life.scars ? `${life.scars} ${life.scars === 1 ? 'wound' : 'wounds'} that stayed` : '', life.decorations ? `${life.decorations} ${life.decorations === 1 ? 'decoration' : 'decorations'}` : ''].filter(Boolean);
  return {
    looks, life, year: run.year,
    caption: `${run.year <= 42 ? 'A recruit' : run.rank === 0 ? 'A legionary' : `${/^[aeiou]/i.test(rankName(run)) ? 'An' : 'A'} ${rankName(run)}`}, ${life.age} years old${marks.length ? `; ${marks.join(', ')}` : ''}.`,
    beardNote: beardNote(looks, life.age),
  };
}
/** When a beard starts to show (portrait.ts holds to the same years). */
export const BEARD = { stubble: 19, full: 21 };
export const beardNote = (l: Looks, years: number): string | null =>
  (l.beard > 0 && years < BEARD.stubble ? 'He is too young to grow the beard yet. It will come.' : l.beard > 1 && years < BEARD.full ? 'The beard is coming in slowly.' : null);

/** The scene picture for this moment, over and above a scene's own `art` field: the question scenes
 *  are shared by the whole career, so what they show depends on where he is. `first`: it takes the
 *  battle strip's place on a great fight's opening screen. */
export function artFor(state: GameState): { key: string; alt: string; first?: boolean } | null {
  const { run, pending: q } = playedOf(state.career);
  if (!q || !state.scene.startsWith('q_')) return null; // a written scene (the oaths) has its own picture
  if (q.q === 'style' && run.keyFight && FIGHT_ART[run.keyFight]) return { key: run.keyFight === 'river' ? 'medway' : run.keyFight, alt: FIGHT_ART[run.keyFight]!, first: true };
  if (q.q === 'moment' && q.id === 'strait') return { key: 'strait', alt: 'Legionaries climbing out of boats in the surf, below a shore full of warriors and torches' };
  if (q.q === 'moment' && q.id === 'refusal') return { key: 'channel_beach', alt: 'Soldiers standing on a beach beside the ships, refusing to board' };
  if (q.q === 'moment' && q.id === 'road') return { key: 'road', alt: 'Soldiers marching in the rain with their kit on poles, one limping behind with a bandaged foot, and the column winding away over the hills' };
  if (q.q === 'moment' && q.id === 'market') return { key: 'market', alt: 'A hide trader with a long moustache and tattooed arms, sitting by his hides in front of two soldiers, at the gate of a timber fort' };
  // every winter in Judaea is at Caesarea (chapter4nights, chapter5nights)
  if (q.q === 'winter' && q.a === 0 && ['cumanus', 'felix'].includes(run.where.mission ?? '')) return { key: 'caesarea', alt: 'Soldiers off duty on a roof, over dice and a sandal, above a white city and its round harbour' };
  // the snow and the thatch are the north's: not for winters in Judaea, Armenia, the Bosporus or Rome
  if (q.q === 'winter' && q.a === 0 && !SOUTH.has(run.where.mission ?? run.where.seg ?? '')) return { key: 'winter_camp', alt: 'Eight men in cloaks round a cooking fire between snowy huts' };
  return null;
}
/** The key fights with a picture on their first screen, by what it shows. */
const FIGHT_ART: Record<string, string> = {
  river: 'Four legionaries waist-deep in a brown river, shields up, with a line of Britons and a chariot on the far bank',
  mona: 'Legionaries stand in the shallows, facing a line of warriors, torches and a robed man with his arms raised',
  cremona: 'Two lines of legionaries, red shields and blue, meeting on a road under a full moon, with a stone-thrower behind them',
  bedriacum: 'Three soldiers on a raised road waving to a column with blue shields, which comes on and does not wave back',
  queen: 'A chariot at full gallop in the rain, a painted man throwing a spear from it, in front of three soldiers behind their shields',
  raiders: 'Three legionaries hidden in the reeds, watching men with axes climb out of a boat on to the mud, and two more boats in the mist',
  battle: 'Four legionaries in the mouth of a gap, shields grounded, above a plain full of warriors, with a woman in a chariot in front of them',
  cloisters: 'Three soldiers on a roof, looking down at a crowd that fills the Temple courts',
  volandum: 'Legionaries under locked shields and on ladders at a mud-brick rampart, with fire behind it and two slingers in front',
};
const SOUTH = new Set(['messalina', 'bosporus', 'cumanus', 'felix', 'gorneae', 'artaxata', 'transit', 'civilwar']);
