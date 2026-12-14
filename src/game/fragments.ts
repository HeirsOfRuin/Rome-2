// The exchange told as an image, before its state line (FRAME-decisions-and-prose 6.5; DESIGN 12
// risk 2). Calibration round, first batch (2026-12-14): the line, for legion drill and spear and
// pilum. Other kinds and styles show no image yet, and the state line stands alone as before.
//
// An image is two halves: what he did (`THEIRS`, by his move) and what you did and how it went
// (`MINE`, by your style, move and result). The first draft keyed one image on your move alone,
// and it contradicted the state line: "his feint beat your guard, but you were the stronger" under
// "He comes in hard and you take it on the shield". Each half now says only what is true whatever
// the other did, and the state line still says who had the better move and who was the stronger.
// Nothing here names a people or a ground: the line is fought in Britain, the Bosporus, Armenia,
// Judaea and Italy in 69, against Romans.
import type { Kind, Move, Style } from './career/index';

type Basic = 'press' | 'guard' | 'feint';
type Result = 'won' | 'big' | 'lost';

/** What the man in front did, by his move: two tellings each, picked by the exchange. */
export const THEIRS: Record<Basic, string[]> = {
  press: ['He comes on hard behind his shield.', 'He throws himself at you, shield first.'],
  guard: ['He sets himself behind his shield and waits for you.', 'He keeps his shield up and his feet still, waiting.'],
  feint: ['He shows you his point high, and means to come in low.', 'He feints at your face, watching your shield.'],
};

/** What you did, and how it went. `lost` is a step lost and a wound; it is not shown when a mate
 *  took the blow (the state line says so instead). */
export const MINE: Partial<Record<Kind, Partial<Record<Style, Record<Move, Record<Result, string>>>>>> = {
  line: {
    drill: {
      press: {
        won: 'You punch the boss into him and follow it with the point, low, under the rim. He gives a step to get away from it.',
        big: 'You hit him with the shield and keep walking. He has to back up or be trampled, and the man behind him stumbles.',
        lost: 'You punch with the boss and follow with the point, and his blade comes down over your rim before you can bring it back.',
      },
      guard: {
        won: 'You keep the shield square and give him nothing. When he is off balance you shove him off it, and he goes back a pace.',
        big: 'You wait him out behind the shield. When he moves you meet him with the whole weight of it, and he goes down and has to crawl back to his feet.',
        lost: 'You wait behind the shield, and his blade comes round the side of it. You feel the edge go in above your hip.',
      },
      feint: {
        won: 'You show him the point high, and when his shield comes up you put it in low. He limps back.',
        big: 'You drop your shoulder as if to punch, and go round instead. He is turning and backing at once, and losing ground with every step.',
        lost: 'You show him the point high. He does not take it, and he is into you while your arm is out of place.',
      },
      special: {
        won: 'The boss, then the point, then the boss again, the way the drill ground hammered it into you. He cannot answer all three, and goes back.',
        big: 'You hit him three times in the time it takes him to lift his shield once. On the third he goes over backwards into his own men.',
        lost: 'You throw everything into it, boss and point and boss. He takes the first on his shield and steps aside from the rest. Your side is open, and he uses it.',
      },
    },
    spear: {
      press: {
        won: 'You thrust over the rim at his face, short and quick, again and again. He can only duck behind his shield and give ground.',
        big: 'You drive the point at him overhand and keep driving. He backs into the man behind him, and then both of them are backing.',
        lost: 'You thrust, and he gets a hand on the shaft below the head and pulls. You come forward with it, onto his blade.',
      },
      guard: {
        won: 'You keep him at the end of the shaft. Every time he looks for a way in the point is there, and he steps back from it.',
        big: 'When at last he comes for you, he comes onto the point. It takes him in the shield and sits him down.',
        lost: 'You hold him at the length of the shaft until he steps inside it. Then the spear is no use to you, and his sword is.',
      },
      feint: {
        won: 'You thrust high and turn it low at the last, under his shield into his thigh. He goes back, bleeding.',
        big: 'High, low, high again. He chases the point with his shield until he has lost it, and gives ground looking for it.',
        lost: 'You start high, and he does not believe it. He knocks the shaft aside and comes in along it.',
      },
      special: {
        won: 'You have kept the pilum back for this. You throw it from close enough to touch him, and it goes through his shield and pins it to his arm. He backs off, dragging it.',
        big: 'The pilum, thrown from three paces. It goes through the shield and into the man. He goes down, and the man behind him steps back from the body.',
        lost: 'You throw the pilum from close in, and it sticks in his shield and does nothing else. Now your hands are empty, and he knows it.',
      },
    },
  },
};

/** The image for one exchange, or '' where none is written. `key` fixes the pick, so the same
 *  exchange always reads the same and no stream is drawn. */
export function fragment(kind: Kind | undefined, style: Style | undefined, mine: Move, theirs: Basic, won: boolean, big: boolean, saved: boolean, pick: <T>(key: string, list: readonly T[]) => T, key: string): string {
  if (!kind || !style || (saved && !won)) return '';
  const m = MINE[kind]?.[style]?.[mine];
  if (!m) return '';
  return `${pick(key, THEIRS[theirs])} ${m[won ? (big ? 'big' : 'won') : 'lost']}`;
}
