// Martial and Victorious's saves: the engine's codec with this game's format name, version and migrations, and
// its save-code prefix. The contract (tests/save-contract.test.ts): every save version that ever
// shipped has a fixture in tests/fixtures/, and each loads and plays on.
import { makeSaveCodec, SaveError, type SaveFile as CoreSaveFile, type LoadResult as CoreLoadResult } from '@engine/save';
import { encodeSaveCode as encodeCode, decodeSaveCode as decodeCode } from '@engine/savecode';
import type { GameState } from './state';
import type { ContentBundle } from '../content/schema';
import { reseed, RULES } from './career/index';
import { playedOf } from './module';
import { KIND_NAMES } from './words';

export { SaveError };

/** Never rename: a save without this format name is refused. */
export const SAVE_FORMAT = 'martial-victorious-save';
export const SAVE_VERSION = 1;
/** localStorage key; never rename either. */
export const SAVE_KEY = 'martial-victorious.save.v1';

export type SaveFile = CoreSaveFile<GameState>;
export type LoadResult = CoreLoadResult<GameState>;

/** fromVersion -> the next version's save. Add one when SAVE_VERSION rises, and commit the old fixture first. */
export const migrations: Record<number, (save: SaveFile) => SaveFile> = {};

const codec = makeSaveCodec<GameState>({ format: SAVE_FORMAT, title: 'Martial and Victorious', version: SAVE_VERSION, migrations });
export const toSave = codec.toSave;
/** A save is the career's answers, replayed under the rules: under other rules they would
 *  answer other questions (a Phase 1 career meets the new way question and breaks). Such a
 *  career is refused with its reason, not replayed into nonsense. */
export function fromSave(raw: unknown, content: ContentBundle): LoadResult {
  const out = codec.fromSave(raw, content);
  const rules = out.state.career?.rules ?? 1;
  if (rules !== RULES) throw new SaveError(`this career was begun under an earlier build's rules (${rules}; now ${RULES}), and its answers no longer fit them. Begin a new career`);
  return out;
}

/** Save codes: "MVICT1." + base64url of the deflated save (moves a game between devices). */
export const CODE_PREFIX = 'MVICT1.';
export const encodeSaveCode = (save: unknown) => encodeCode(CODE_PREFIX, save);
export const decodeSaveCode = (text: string) => decodeCode(CODE_PREFIX, text);

// ---- slots and new luck (DESIGN 8) ---------------------------------------------------------------
// The live game (SAVE_KEY) is written after every choice; Continue resumes it exactly, as if the
// page had never closed. The autosave and three manual slots are saves to go back to: loading one
// gives new luck from that point. Keys never renamed.

export const AUTO_KEY = 'martial-victorious.auto.v1';
export const SLOT_KEYS = ['martial-victorious.slot1.v1', 'martial-victorious.slot2.v1', 'martial-victorious.slot3.v1'] as const;

/** A save to go back to: the save, where it was made, and how many times it has been loaded. */
export interface Slot { save: SaveFile; label: string; at: number; loads: number }

export const makeSlot = (state: GameState, content: ContentBundle, label: string): Slot =>
  ({ save: toSave(state, content), label, at: state.career.answers.length, loads: 0 });

/** New luck from here: every stream reseeded at the next question. The salt folds in any earlier
 *  reseed at the same point, so loading a save made just after a load still changes the luck. */
export function reseedState(state: GameState, loads: number): GameState {
  const c = state.career;
  const prev = c.reseeds.find((r) => r.at === c.answers.length)?.salt ?? 0;
  return { ...state, career: reseed(c, (prev * 7919 + loads) % 2147483647) };
}

/** Load a slot: the game with new luck, and the slot with its load counted (write it back). The
 *  same slot loaded the same number of times is the same game, so a bug can be replayed. */
export function loadSlot(slot: Slot, content: ContentBundle): { state: GameState; slot: Slot } {
  const loads = slot.loads + 1;
  return { state: reseedState(fromSave(slot.save, content).state, loads), slot: { ...slot, loads } };
}

/** The autosave's label when one is due, else null: due at the start of each season and before
 *  each fight. One already made at this point (a load, then the same question again) is kept with
 *  its load count, or reloading it would give the same luck every time. */
export function autosaveDue(state: GameState, prev: GameState | null, existing: Slot | null): string | null {
  if (existing?.at === state.career.answers.length || state.ended) return null;
  const { pending } = playedOf(state.career);
  const fight = pending?.q === 'style';
  if (prev && state.time === prev.time && !fight) return null;
  return fight ? `Before ${KIND_NAMES[pending.kind]}` : 'Start of the season';
}
