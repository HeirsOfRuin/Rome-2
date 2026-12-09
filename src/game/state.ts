// Martial and Victorious's state: the engine's CoreState plus the career. Plain JSON; the engine
// clones it. The career is its start and the answers given (src/game/career/state.ts): the run
// itself is rebuilt from them by replay, so a save holds no rule state of its own.
import type { CoreState } from '@engine/state';
import type { Career } from './career/index';

export interface GameState extends CoreState {
  /** the start this game began from: the background (content/starts/) */
  start: string;
  career: Career;
}

export const HERO_ID = 'hero';
