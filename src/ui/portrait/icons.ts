// The keepsakes drawn: one small picture each, 32 by 32, with the portrait's drawing tools (draw.ts)
// and the master palette's colours. What each is, and when he has it, is src/game/keepsakes.ts.
import { C } from '../strip/figure';
import type { Icon } from '../../game/keepsakes';
import { pen, type Pic, type Pt, type Ramp } from './draw';

export const ICON = 32;
type Pen = ReturnType<typeof pen>;

const BRONZE: Ramp = [C.bronzeK, C.bronzeD, C.bronzeM, C.bronze, C.bronzeL], COPPER: Ramp = [C.redD, C.ochreD, C.ochre, C.ochreL, C.ochreH];
const SILVER: Ramp = [C.ironD, C.iron, C.ironL, C.ironH, C.steel], IRON: Ramp = [C.ironX, C.ironY, C.iron, C.ironM, C.ironH];
const WOOD: Ramp = [C.earthD, C.earth, C.earthL, C.earthH, C.ochreH], PALE: Ramp = [C.ochreD, C.earthH, C.ochreL, C.ochreH, C.dust];
const LEATHER: Ramp = [C.earthM, C.earth, C.ochreD, C.ochre, C.ochreL], CLAY: Ramp = [C.redD, C.redM, C.redL, C.redH, C.dawn];
const BONE: Ramp = [C.earthH, C.stoneD, C.stone, C.stoneL, C.marble], GLASS: Ramp = [C.blueD, C.blue, C.blueL, C.blueH, C.blueP];
const STONE: Ramp = [C.ironD, C.iron, C.seaL, C.mist, C.mistL], GOLD: Ramp = [C.bronzeD, C.bronzeM, C.bronze, C.bronzeH, C.fireH];
const HIDE: Ramp = [C.earthM, C.earthL, C.earthH, C.ochreL, C.ochreH], WAX: Ramp = [C.oliveD, C.oliveD, C.oliveM, C.olive, C.oliveL];

const ring = (cx: number, cy: number, rx: number, ry = rx): Pt[] => Array.from({ length: 12 }, (_, i) => [cx + rx * Math.cos((i * Math.PI) / 6), cy + ry * Math.sin((i * Math.PI) / 6)] as Pt);
const coin = (p: Pen, r: Ramp) => {
  p.shape(ring(16, 16, 11, 10.5), r, { lift: -0.25 });
  p.shape(ring(16, 16, 9, 8.5), r, { edge: false });
  // a head in profile, looking right
  p.shape([[13, 10], [18, 9], [20, 13], [21.5, 15], [19.5, 16.5], [19.5, 19], [17, 20], [18, 23], [11, 23], [13, 19], [11.5, 14]], r, { lift: -0.55 });
  p.seg(12, 12, 17, 10, r[4]!);
};
/** A knife lying point up to the right. */
const knife = (p: Pen, blade: Pt[], r: Ramp, grip: Ramp, extra?: () => void) => {
  p.shape(blade, r, { sharp: true });
  p.shape([[4, 26], [6, 28.5], [14, 20.5], [11.5, 18]], grip, { sharp: true, lift: 0.15 });
  extra?.();
};
/** A horse in profile, looking right: `legs` where each one ends (a short one is broken off). */
const horse = (p: Pen, r: Ramp, legs: Pt[]) => {
  for (const [x, y] of legs) p.shape([[x, 17], [x + 3.4, 17], [x + 3, y], [x + 0.4, y]], r, { sharp: true, lift: -0.2 });
  p.shape([[6, 13], [12, 12.5], [18, 13], [20, 7.5], [22, 5], [23.5, 5.5], [27.5, 9.5], [26.5, 11.5], [23.5, 11], [23, 16], [21, 20], [14, 19.5], [8, 20], [5.5, 17]], r);
  p.seg(22, 3.5, 22, 6, r[3]!); p.put(24, 8, C.line);
  p.seg(5, 14, 3, 19, r[1]!); p.seg(19, 8, 17, 12, r[1]!);
};
const DRAW: Record<Icon, (p: Pen) => void> = {
  copper: (p) => coin(p, COPPER),
  silver: (p) => coin(p, SILVER),
  case: (p) => {
    p.shape([[4, 9], [28, 9], [28, 25], [4, 25]], WOOD, { sharp: true, fall: 0.35 });
    p.row(5, 14, 23, C.earthD); p.row(5, 15, 23, C.earthH);
    for (const x of [8, 22]) { p.row(x, 12, 3, C.bronzeL); p.row(x, 13, 3, C.bronze); p.row(x, 16, 3, C.bronzeM); }
    p.row(14, 13, 4, C.bronzeL); for (let y = 14; y < 18; y++) p.row(14, y, 4, y === 17 ? C.bronzeD : C.bronze);
    p.put(15, 15, C.line); p.put(16, 15, C.line);
    for (const [x, y] of [[8, 20], [15, 22], [21, 19]] as Pt[]) p.row(x, y, 5, C.earth);
  },
  streetknife: (p) => knife(p, [[11.5, 18], [14, 20.5], [28, 5], [26, 4.5]], IRON, [C.ironK, C.ironX, C.ironD, C.ironY, C.iron], () => { for (let i = 0; i < 4; i++) p.seg(5 + i * 2, 25 - i * 2, 7 + i * 2, 27 - i * 2, C.earthL); }),
  boneknife: (p) => knife(p, [[10.5, 17], [15, 21.5], [23, 14.5], [27.5, 5], [20, 8.5]], IRON, BONE, () => { p.put(7, 25, C.earth); p.put(10, 22, C.earth); p.seg(11, 17, 15, 21, C.bronzeL); }),
  oldknife: (p) => knife(p, [[11, 17.5], [14.5, 21], [24, 11.5], [27, 5], [21, 8]], [C.ironD, C.iron, C.ironM, C.ironL, C.steel], LEATHER, () => {
    p.seg(9, 15, 17, 23, C.bronzeL); p.seg(10, 15, 18, 23, C.bronzeM); // the guard
    p.shape(ring(4.5, 27.5, 2.5), BRONZE); p.put(20, 12, C.ironD); p.put(23, 8, C.ironD); // a notch or two
  }),
  bead: (p) => {
    p.shape(ring(16, 16, 9.5, 9), GLASS);
    p.shape(ring(16, 15, 3, 2.6), [C.line, C.line, C.blueK, C.blueK, C.blueD], { edge: false });
    for (let i = 0; i <= 16; i++) { const a = (i * Math.PI) / 8; p.put(16 + 6.4 * Math.cos(a) , 16 + 6 * Math.sin(a) + (i % 2 ? 1 : -1), C.marble); }
    p.put(11, 10, C.chalk); p.put(12, 9, C.chalk);
  },
  strap: (p) => {
    p.shape([[5, 13], [11, 8], [20, 8], [26, 13], [26, 20], [20, 25], [11, 25], [5, 20]], LEATHER);
    p.shape([[10, 14.5], [13, 12], [18, 12], [21, 15], [21, 18.5], [18, 21], [13, 21], [10, 18.5]], [C.earthD, C.earthD, C.earthM, C.earthM, C.earth], { edge: false });
    p.shape([[15, 13.5], [18, 15], [17.5, 18.5], [14, 18.5], [13, 15.5]], LEATHER);
    p.shape([[22, 18], [28, 26], [25, 28.5], [18.5, 21]], LEATHER, { sharp: true, lift: 0.1 });
    p.put(24, 24, C.line); p.put(26, 26, C.line);
  },
  hide: (p) => {
    p.shape([[4, 5], [9, 8], [14, 5], [18, 5], [23, 8], [28, 5], [27, 11], [24, 14], [25, 19], [28, 26], [22, 24], [18, 28], [16, 25.5], [14, 28], [10, 24], [4, 26], [7, 19], [8, 14], [5, 11]], HIDE);
    p.seg(16, 8, 16, 23, C.earthH); p.shape([[10, 12], [14, 11], [13, 16], [10, 16]], [C.earth, C.earth, C.earthL, C.earthL, C.earthH], { edge: false }); p.shape([[18, 17], [22, 16], [22, 20], [19, 21]], [C.earth, C.earth, C.earthL, C.earthL, C.earthH], { edge: false });
  },
  arrowhead: (p) => {
    p.seg(5, 27, 13, 19, C.earthH); p.seg(6, 27, 13, 20, C.earth); p.seg(5, 26, 12, 19, C.ochreH); // a stub of the shaft
    p.shape([[27, 5], [21, 20], [15, 18], [12, 13]], IRON, { sharp: true });
    p.seg(27, 5, 15, 17, C.steel); p.seg(26, 7, 17, 18, C.ironX);
    p.put(12, 14, C.redL); p.put(20, 18, C.redL);
  },
  plate: (p) => {
    p.shape([[4, 9], [28, 9], [28, 24], [4, 24]], BRONZE, { sharp: true, lift: 0.1 });
    for (const [x0, y0, x1, y1] of [[7, 12, 25, 12], [7, 21, 25, 21], [7, 12, 7, 21], [25, 12, 25, 21]] as const) p.seg(x0, y0, x1, y1, C.bronzeD);
    p.shape(ring(16, 16.5, 3.6, 3.4), GOLD); p.put(16, 16, C.bronzeD); p.put(16, 17, C.bronzeD);
    for (const [x, y] of [[5, 10], [26, 10], [5, 22], [26, 22]] as Pt[]) { p.put(x, y, C.bronzeH); p.put(x + 1, y, C.bronzeK); }
  },
  lamp: (p) => {
    p.shape([[3, 17], [6, 13], [12, 12], [19, 13], [24, 14], [29, 13], [29, 17], [24, 20], [19, 24], [9, 24], [4, 21]], CLAY);
    p.shape(ring(12, 15.5, 5, 2), [C.redD, C.redD, C.redM, C.redM, C.red], { edge: false }); p.put(12, 16, C.line); p.put(13, 16, C.line);
    p.shape([[27, 3.5], [29, 8], [28.5, 12.5], [25.5, 12.5], [25, 8.5]], [C.fire, C.fire, C.fireL, C.fireH, C.chalk], { edge: false });
    p.seg(3, 16, 1, 13, C.redL); p.seg(1, 13, 4, 12, C.redL);
  },
  flask: (p) => {
    p.shape([[13.5, 5], [18.5, 5], [18, 13], [23, 18], [23.5, 23], [20, 28], [12, 28], [8.5, 23], [9, 18], [14, 13]], GLASS);
    p.row(12, 4, 8, C.blueP); p.row(12, 5, 8, C.blueL);
    p.seg(12, 18, 11, 22, C.chalk); p.put(15, 8, C.chalk); p.put(15, 9, C.chalk);
    p.row(13, 25, 7, C.ochreL); p.row(12, 24, 8, C.ochreH); // the last of the oil
  },
  pin: (p) => {
    p.seg(16, 17, 16, 30, C.bronzeL); p.seg(17, 17, 17, 29, C.bronzeD);
    p.shape([[8, 11], [14, 10.5], [19, 10], [21, 6.5], [24.5, 8], [25.5, 10], [22.5, 10.5], [21, 15], [9, 15]], BRONZE, { lift: 0.15 });
    for (const x of [9, 12, 18, 20]) p.seg(x, 15, x, 18, C.bronze);
    p.row(8, 19, 15, C.bronzeL); p.row(8, 20, 15, C.bronzeD);
    p.seg(21, 6, 18, 3, C.bronzeH); p.seg(18, 3, 14, 4, C.bronzeH); p.put(13, 5, C.bronzeH); p.put(22, 8, C.line); p.seg(24, 11, 24, 12, C.bronzeM);
  },
  tablets: (p) => {
    p.shape([[3, 8], [15, 6], [15, 25], [3, 27]], WOOD, { sharp: true }); p.shape([[17, 6], [29, 8], [29, 27], [17, 25]], WOOD, { sharp: true });
    p.shape([[5, 10], [13.5, 8.5], [13.5, 22.5], [5, 24]], WAX, { sharp: true, edge: false, lift: -0.2 }); p.shape([[18.5, 8.5], [27, 10], [27, 24], [18.5, 22.5]], WAX, { sharp: true, edge: false, lift: -0.2 });
    for (let i = 0; i < 5; i++) { p.seg(6, 12.4 + i * 2.4, 6 + [6, 5, 6, 4, 3][i]!, 11.6 + i * 2.4, C.oliveP); p.seg(20, 11.4 + i * 2.4, 20 + [5, 6, 4, 6, 2][i]!, 12.2 + i * 2.4, C.oliveP); }
    for (const y of [10, 21]) p.row(15, y, 2, C.redL);
  },
  ring: (p) => {
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x + 0.5 - 16, (y + 0.5 - 19) * 1.05); if (d < 9.2 && d > 5.6) p.put(x, y, GOLD[d > 8.4 ? 1 : d < 6.4 ? 2 : y < 19 !== x > 16 ? 4 : 3]!); }
    p.shape([[11, 6], [21, 6], [22, 10], [19, 13], [13, 13], [10, 10]], GOLD); p.shape(ring(16, 9.3, 3.4, 2.4), CLAY, { edge: false }); p.put(15, 8, C.dawn);
  },
  toyhorse: (p) => {
    horse(p, PALE, [[7, 24], [18, 24]]);
    p.row(4, 24, 22, C.earthH); p.row(4, 25, 22, C.earthL);
    for (const x of [8, 21]) { p.shape(ring(x, 27, 3), CLAY); p.put(x, 27, C.line); }
    p.seg(9, 17, 10, 15, C.earth); p.seg(12, 15, 12, 17, C.earth); p.seg(14, 15, 15, 17, C.earth); p.seg(17, 15, 17, 17, C.earth); // somebody's name
  },
  peghorse: (p) => horse(p, WOOD, [[7, 28], [11, 28], [16, 28], [20, 28]]),
  brokenhorse: (p) => horse(p, WOOD, [[7, 28], [11, 28], [16, 21], [20, 28]]),
  letter: (p) => {
    p.shape([[4, 11], [27, 7], [28, 13], [28, 17], [5, 21], [3.5, 16]], BONE, { lift: 0.1 }); // rolled small, and tied
    p.shape(ring(27, 12, 2, 4.6), BONE, { lift: -0.4 }); p.put(27, 12, C.earth); p.put(27, 11, C.earthH);
    p.seg(14, 9, 16, 20, C.redL); p.seg(15, 9, 17, 20, C.red);
    p.shape(ring(16.5, 17.5, 3.8, 3.6), CLAY, { lift: -0.1 }); p.put(16, 17, C.redD); p.put(17, 18, C.redD);
    p.seg(17, 21, 20, 26, C.redL); p.seg(15, 21, 13, 25, C.redL);
  },
  stylus: (p) => {
    p.shape([[4, 28], [8, 22], [23, 7], [25, 9], [10, 24]], SILVER, { sharp: true, lift: 0.1 });
    p.shape([[22, 5], [26, 3], [29, 6], [27, 10]], SILVER, { sharp: true }); for (const [x, y] of [[20, 10], [18, 12], [11, 19]] as Pt[]) { p.seg(x, y, x + 2, y + 2, C.bronzeL); p.seg(x, y + 1, x + 1, y + 2, C.bronzeM); }
  },
  wineskin: (p) => {
    p.shape([[21, 4], [25, 6], [23.5, 11], [26, 17], [24, 25], [16, 28.5], [7, 26], [4.5, 20], [8, 14], [15, 12], [19, 9]], LEATHER, { fall: 0.4 });
    p.shape([[20.5, 3], [26, 5.5], [25, 8], [19.5, 5.5]], BONE, { sharp: true });
    p.seg(18, 10, 23, 12, C.earthM); p.seg(9, 17, 13, 23, C.ochreD); p.seg(14, 16, 17, 24, C.ochreD); p.seg(20, 15, 21, 22, C.ochreD); // slack, nothing in it
  },
  stone: (p) => {
    p.shape([[4, 20], [6, 12], [13, 7], [21, 8], [27, 13], [28.5, 20], [24, 26], [11, 27], [5, 25]], STONE, { lift: -0.1, fall: 0.4 });
    p.seg(13, 9, 17, 15, C.iron); p.seg(17, 15, 16, 19, C.iron); for (const [x, y] of [[10, 18], [22, 14], [20, 22], [12, 23], [24, 19]] as Pt[]) p.put(x, y, C.ironD);
  },
};
export const ICONS = Object.keys(DRAW) as Icon[];
export function icon(k: Icon): Pic { const p = pen(ICON, ICON); DRAW[k](p); return p.done(); }
