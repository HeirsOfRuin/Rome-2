// The battle strip's riders (docs/FRAME-battle-strip.md section 11): a horse, drawn part by part
// like the men, with the man's upper body on its back. The same six poses: standing, at the
// gallop (step and strike), checked (block), shying with its head thrown up (hit), and down, where
// the man lies on the ground and the horse has gone. A mounted fight is the section riding with an
// ala (after Britain only, the author's rule of 2026-12-12), or the enemy's horse: the steppe's
// lancers and archers, Armenian horse, Britons and Germans on their ponies.
import { figure, buf, rect, put, outline, C, OY, type Look, type Pose, type Px } from './figure';


/** The rider's buffer: 44 wide, 42 high; the hooves on row RFOOT. */
export const RW = 44, RH = 42, RFOOT = 40;

/** A horse's coat by variant: bay, chestnut, grey, black; the mane and tail darker. */
const COATS: [string, string, string][] = [
  [C.earthL, C.earth, C.earthD], [C.ochre, C.ochreD, C.earthM], [C.stoneL, C.stone, C.stoneD], [C.earthM, C.earthD, C.ironK],
];
export type Gait = 'stand' | 'gallop' | 'shy';
export const GAIT: Record<Exclude<Pose, 'down'>, Gait> = { stand: 'stand', step: 'gallop', strike: 'gallop', block: 'stand', hit: 'shy' };

/** The horse, facing right; its back on row 26, its hooves on row RFOOT. */
export function horse(b: Px, v: number, gait: Gait, saddle = true) {
  const [col, colD, mane] = COATS[((v % 4) + 4) % 4]!;
  const R = (x: number, y: number, w: number, h: number, c: string) => rect(b, x, y - OY, w, h, c); // rider rows, not a man's
  const P = (x: number, y: number, c: string) => put(b, x, y - OY, c);
  // the legs, far pair first (darker), near pair over the body's edge
  const legs = (x: number, back: boolean, far: boolean) => {
    const c = far ? colD : col;
    if (gait === 'gallop') {
      // reaching: the forelegs out in front, the hind legs out behind
      for (let i = 0; i < 8; i++) P(x + (back ? -Math.floor(i / 2) : Math.floor(i / 2)), 32 + i, c), P(x + 1 + (back ? -Math.floor(i / 2) : Math.floor(i / 2)), 32 + i, c);
      P(x + (back ? -4 : 4), 40, C.earthD); P(x + 1 + (back ? -4 : 4), 40, C.earthD);
    } else {
      R(x, 32, 2, 8, c); R(x, 40, 2, 1, C.earthD);
    }
  };
  legs(14, true, true); legs(28, false, true);
  // the tail
  R(9, 26, 3, 2, mane); R(8, 28, 2, gait === 'gallop' ? 3 : 6, mane);
  // the body
  R(11, 26, 20, 7, col); R(11, 32, 20, 1, colD); R(11, 26, 3, 6, colD);
  legs(12, true, false); legs(26, false, false);
  // the neck and head: thrown up when it shies
  const up = gait === 'shy' ? 3 : 0;
  R(28, 20 - up, 5, 7 + up, col); R(30, 17 - up, 4, 4, col);
  R(32, 16 - up, 7, 4, col); R(37, 18 - up, 2, 2, colD); // the head, the muzzle
  P(32, 14 - up, col); P(32, 15 - up, col); P(34, 17 - up, C.line); // the ear, the eye
  R(28, 17 - up, 2, 8, mane); // the mane
  // the saddle cloth
  if (saddle) { R(17, 25, 8, 4, C.redM); R(17, 28, 8, 1, C.red); }
}

/** A man on a horse, facing right. */
export function rider(look: Look, pose: Pose): Px {
  const b = buf(RW, RH);
  if (pose === 'down') {
    // the man on the ground, the horse gone
    const m = figure({ ...look, ride: true }, 'down');
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const c = m.c[y * m.w + x]; if (c) b.c[(y + (RFOOT - (OY + 28))) * b.w + x + 7] = c; }
    return b;
  }
  horse(b, look.v ?? 0, GAIT[pose]);
  const R = (x: number, y: number, w: number, h: number, c: string) => rect(b, x, y - OY, w, h, c);
  // his lower leg down the horse's side, under the man
  const roman = look.body === 'roman' || look.body === 'legion';
  R(18, 28, 2, 6, roman ? C.skin : C.earthL); R(18, 34, 3, 1, C.earthM);
  // the man's upper body, from his figure: everything above the knee, set on the saddle
  const m = figure({ ...look, ride: true }, pose);
  const dx = 7, dy = 25 - (OY + 19); // his belt (buffer row OY + 19) to the saddle's top (row 25)
  for (let y = 0; y < OY + 21; y++) for (let x = 0; x < m.w; x++) {
    const c = m.c[y * m.w + x], Y = y + dy, X = x + dx;
    if (c && c !== C.line && Y >= 0 && Y < RH && X < RW) b.c[Y * b.w + X] = c;
  }
  outline(b);
  return b;
}
