// The battle strip's British chariot (docs/FRAME-battle-strip.md section 13): two ponies under a
// yoke, a light wicker car on two spoked wheels, a driver at the front and a warrior behind him.
// Caesar's account (Gallic War 4.33): they drive about the field throwing javelins, and the
// driver holds the car near for the warrior's retreat. So a chariot here throws in the volleys
// of a skirmish or a fight on horseback, and stands off at the back of a battle line; it is never
// the man in front of you, and is never drawn down.
import { figure, buf, outline, C, OY, type Look, type Pose, type Px } from './figure';
import { horse, GAIT, RW, RH } from './rider';

/** The chariot's buffer: 62 wide, 42 high; the wheels and hooves on row CFOOT. */
export const CW = 62, CH = 42, CFOOT = 40;

/** Paste `p` into `b` at (dx, dy), skipping its outline pixels; `dark` draws it a shade back. */
function paste(b: Px, p: Px, dx: number, dy: number, rows = p.h, dark = false) {
  for (let y = 0; y < Math.min(rows, p.h); y++) for (let x = 0; x < p.w; x++) {
    const c = p.c[y * p.w + x], X = x + dx, Y = y + dy;
    if (!c || c === C.line || X < 0 || Y < 0 || X >= b.w || Y >= b.h) continue;
    b.c[Y * b.w + X] = dark ? (c === C.stoneL || c === C.stone ? C.stoneD : c === C.earthL || c === C.ochre ? C.earth : c === C.earthM || c === C.earth ? C.earthD : c) : c;
  }
}
const raw = (b: Px, x: number, y: number, c: string) => { if (x >= 0 && y >= 0 && x < b.w && y < b.h) b.c[y * b.w + x] = c; };
const box = (b: Px, x: number, y: number, w: number, h: number, c: string) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) raw(b, x + i, y + j, c); };

/** A wheel, centred at (cx, cy), radius 6: an iron tyre, a hub, four spokes turned by `turn`. */
function wheel(b: Px, cx: number, cy: number, turn: boolean) {
  for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; raw(b, Math.round(cx + Math.cos(t) * 6), Math.round(cy + Math.sin(t) * 6), C.ironK); }
  for (let r = 1; r < 6; r++) {
    if (turn) { raw(b, cx + r * 0.7 | 0, cy + r * 0.7 | 0, C.earthH); raw(b, cx - (r * 0.7 | 0), cy - (r * 0.7 | 0), C.earthH); raw(b, cx + (r * 0.7 | 0), cy - (r * 0.7 | 0), C.earthH); raw(b, cx - (r * 0.7 | 0), cy + (r * 0.7 | 0), C.earthH); }
    else { raw(b, cx + r, cy, C.earthH); raw(b, cx - r, cy, C.earthH); raw(b, cx, cy + r, C.earthH); raw(b, cx, cy - r, C.earthH); }
  }
  box(b, cx - 1, cy - 1, 2, 2, C.earthD);
}

/** A chariot, facing right: the ponies in front, the car behind. */
export function chariot(look: Look, pose: Pose): Px {
  const b = buf(CW, CH), v = look.v ?? 0;
  const gait = GAIT[pose === 'down' ? 'stand' : pose];
  // the ponies, the far one a little ahead and a shade darker
  const pony = (vv: number) => { const p = buf(RW, RH); horse(p, vv, gait, false); return p; };
  paste(b, pony(v + 1), 22, -2, RH, true);
  paste(b, pony(v), 18, 0);
  // the pole from the car to the yoke at the ponies' withers
  for (let x = 16; x < 48; x++) raw(b, x, 31 - ((x - 16) / 6 | 0), C.earthM);
  // the car: a low wicker box over the axle
  box(b, 2, 25, 17, 7, C.ochre);
  for (let x = 2; x < 19; x += 2) box(b, x, 26, 1, 5, C.ochreD); // the wicker
  box(b, 2, 24, 17, 1, C.ochreH); box(b, 2, 31, 17, 1, C.earth); // its rail, its floor
  // the men: the warrior behind, the driver in front; their upper bodies over the rail
  const man = (vv: number, p: Pose) => figure({ body: look.body, v: vv }, p);
  const at = (OY + 19) - 26; // a man's belt to the rail's top row
  paste(b, man(v + 2, pose === 'down' ? 'stand' : pose), -6, -at - 2, OY + 21);
  paste(b, man(v + 3, 'stand'), 4, -at, OY + 18);
  // the wheel, over the car's side
  wheel(b, 10, 33, gait === 'gallop' && (v + (pose === 'strike' ? 1 : 0)) % 2 === 1);
  outline(b);
  // drawn after the outline, so they stay thin: the reins from the driver's hands to the near
  // pony's head, and the warrior's javelin, upright, or drawn back over his head to throw
  const up = gait === 'shy' ? 3 : 0;
  for (let x = 16; x < 50; x += 1) raw(b, x, 24 - ((x - 16) * (6 + up) / 34 | 0), C.earthD);
  if (pose === 'strike') { for (let i = 0; i < 16; i++) raw(b, -2 + i, 10 - (i / 3 | 0), C.earthL); raw(b, 14, 5, C.steel); raw(b, 15, 5, C.steel); }
  else { for (let y = 4; y < 24; y++) raw(b, 1, y, C.earthL); raw(b, 1, 2, C.steel); raw(b, 1, 3, C.steel); }
  return b;
}
