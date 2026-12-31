// Martial and Victorious's state: the engine's CoreState plus the career. Plain JSON; the engine
// clones it. The career is its start and the answers given (src/game/career/state.ts): the run
// itself is rebuilt from them by replay, so a save holds no rule state of its own.
import type { CoreState } from '@engine/state';
import type { Career } from './career/index';
import type { Looks } from './looks';

export interface GameState extends CoreState {
  /** the start this game began from: the background (content/starts/) */
  start: string;
  career: Career;
  /** what he looks like (looks.ts); no rule reads it. Absent in saves from before 2026-12-31. */
  looks?: Looks;
  /** named men who have just joined, whose scenes (arrivals.ts) are still to be shown. Story only, and absent
   *  when there are none, as in every save from before 2026-12-31. */
  arrivals?: string[];
  /** how many answers the career had when a newcomer's scene was read: what the last of them brought was
   *  told above that scene, and is not told again on the next (keepsakes.ts, strip.ts) */
  toldAt?: number;
}

export const HERO_ID = 'hero';
