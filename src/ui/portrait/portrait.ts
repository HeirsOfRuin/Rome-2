// The soldier himself, full length (the Soldier page) and his face (a crop of the same drawing,
// for the story page). One man drawn once, so the two can never disagree. Drawn in code in the
// master palette, like the battle strip's men (src/ui/strip/figure.ts), at about nine times their size.
//
// Two things go in (src/game/looks.ts). `Looks` is what the player chose, and no rule reads it. `Life`
// is what the career did to him: his years, his scars, his rank. Every sign of age comes from `Life.age`
// through `at()`, so he ages a little each year and never jumps.
import { C } from '../strip/figure';
import { pen, type Pic, type Pt, type Ramp } from './draw';
import { BEARD, type Looks, type Life } from '../../game/looks';

export const PW = 124, PH = 202;
/** The face, for the story page: x, y, width, height in the full drawing. */
export const FACE = { x: 32, y: 7, w: 48, h: 48 };

const SKIN: Ramp[] = [
  [C.skinD, '#a3745a', '#cb9d7f', '#e2bd9f', '#f0d6bd'],
  [C.skinD, C.skinM, C.skin, '#cda180', C.skinL],
  ['#45291d', '#6f4a35', '#96694c', '#b08262', '#c79b78'],
  ['#2c1a13', '#4a2f22', '#694632', '#815a42', '#9a7055'],
];
const HAIR: Ramp[] = [
  ['#120e0c', C.earthD, C.earthM, '#40302a', '#57443a'],
  [C.earthD, C.earthM, C.earth, C.earthL, C.earthH],
  [C.earthM, C.ochreD, C.ochre, C.ochreL, C.ochreH],
  [C.redD, '#5a2a18', '#7d3d20', '#a0552d', '#bd7340'],
  [C.ochreD, C.ochre, C.ochreL, C.ochreH, C.dust],
];
const GREY: Ramp = [C.ironY, C.iron, C.ironL, C.ironH, C.steel];
const LIPS = ['#a8604e', '#9a5644', '#6f3d30', '#4f2a22'];
const WOOL: Ramp = [C.earthH, C.stoneD, C.stone, C.stoneL, C.marble];
const EYES = [C.earth, C.blueL, C.olive];
const MAIL: Ramp = [C.ironX, C.ironD, C.ironY, C.iron, C.ironL];
const IRON: Ramp = [C.ironK, C.ironY, C.ironM, C.ironH, C.steel];
const BRONZE: Ramp = [C.bronzeK, C.bronzeD, C.bronzeM, C.bronzeL, C.bronzeH];
const RED: Ramp = [C.redD, C.redM, C.red, C.redL, C.redH];
const LEATHER: Ramp = [C.earthD, C.earthM, C.earth, C.earthL, C.earthH];
const SILVER: Ramp = [C.ironY, C.ironM, C.ironH, C.steel, C.chalk];

/** How far along a change is: 0 before `from`, 1 by `to`. */
const at = (age: number, from: number, to: number) => Math.max(0, Math.min(1, (age - from) / (to - from)));
/** The same speckle every time, so a grey hair stays where it came in. */
const speck = (x: number, y: number) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

export function portrait(L: Looks, F: Life): Pic {
  const { c, put, row, shape, seg, done } = pen(PW, PH);

  const A = F.age, X = 56;
  const skin = SKIN[L.skin]!, base = HAIR[L.hair]!;
  const grown = at(A, 16, 25), thick = at(A, 28, 45);
  const w = [-2, 0, 3][L.build]! + grown * 4 - 2; // the shoulders fill out by 25
  const belly = [0, 1, 3][L.build]! * 0.6 + thick * 3; // the waist goes later
  const officer = F.dress === 'centurion', recruit = F.dress === 'recruit';

  // ---- his shield, standing beside him; the far hand rests on it
  const sx = 87, has = (id: string) => !recruit && Object.values(F.kit ?? {}).includes(id);
  if (has('oval')) {
    shape([[sx + 15, 83], [sx + 25, 90], [sx + 31, 110], [sx + 32, 137], [sx + 31, 164], [sx + 25, 184], [sx + 15, 191], [sx + 5, 184], [sx - 1, 164], [sx - 2, 137], [sx - 1, 110], [sx + 5, 90]], BRONZE);
    shape([[sx + 15, 85], [sx + 24, 92], [sx + 29, 111], [sx + 30, 137], [sx + 29, 163], [sx + 24, 182], [sx + 15, 189], [sx + 6, 182], [sx + 1, 163], [sx, 137], [sx + 1, 111], [sx + 6, 92]], RED, { fall: 0.25, lift: -0.05 });
    for (let y = 90; y < 185; y++) if (Math.abs(y - 137) > 9) { put(sx + 14, y, C.ochreH); put(sx + 15, y, C.ochreL); }
    shape([[sx + 15, 128], [sx + 21, 131], [sx + 24, 137], [sx + 21, 143], [sx + 15, 146], [sx + 9, 143], [sx + 6, 137], [sx + 9, 131]], BRONZE, { lift: 0.15 });
  } else if (!recruit) {
  shape([[sx, 84], [sx + 30, 84], [sx + 32, 88], [sx + 32, 186], [sx + 29, 191], [sx + 1, 191], [sx - 2, 186], [sx - 2, 88]], RED, { sharp: true, fall: 0.25, lift: -0.05 });
  for (const y of [84, 190]) row(sx + 1, y, 29, C.bronzeL); for (let y = 88; y < 187; y++) { put(sx - 2, y, C.bronzeL); put(sx + 31, y, C.bronzeD); }
  for (let y = 92; y < 185; y++) if (Math.abs(y - 137) > 13) { put(sx + 14, y, C.ochreH); put(sx + 15, y, C.ochreL); }
  shape([[sx + 4, 126], [sx + 26, 126], [sx + 26, 149], [sx + 4, 149]], BRONZE, { sharp: true });
  shape([[sx + 15, 128], [sx + 23, 137], [sx + 15, 147], [sx + 7, 137]], BRONZE, { lift: 0.25 });
  if (has('thick')) for (const y of [84, 104, 168, 186]) shape([[sx - 2, y], [sx + 32, y], [sx + 32, y + 5], [sx - 2, y + 5]], IRON, { sharp: true }); // bound with iron, over the layers

  }

  // ---- legs, bare, and the boots
  const leg = (x: number, d: number) => {
    shape([[x - 8, 120], [x + 8, 120], [x + 7, 134], [x + 5.5, 142], [x + 7 + d, 153], [x + 5 + d, 167], [x + 4 + d, 180], [x - 4 + d, 180], [x - 5 + d, 167], [x - 7, 153], [x - 6, 142], [x - 7, 134]], skin, { fall: 0.2 });
    seg(x - 3, 144, x + 1, 145, skin[1]!); seg(x - 2, 138, x + 2, 138, skin[3]!); // the knee
    if (officer) { // greaves
      shape([[x - 6, 139], [x + 5, 139], [x + 6 + d, 155], [x + 4 + d, 176], [x - 4 + d, 176], [x - 6, 155]], BRONZE, { fall: 0.3 });
      seg(x - 1, 142, x - 1 + d, 172, C.bronzeH);
    }
    // caligae: an open cage of straps over the foot
    shape([[x - 5 + d, 176], [x + 5 + d, 176], [x + 7 + d * 2, 187], [x + 7 + d * 2, 192], [x - 6 + d, 192], [x - 6 + d, 186]], skin, { sharp: true, lift: -0.15 });
    for (const y of [177, 180, 183, 186]) seg(x - 5 + d, y, x + 6 + d * 1.5, y + 1, C.earth);
    seg(x + d, 177, x + 1 + d * 1.6, 189, C.earthM);
    for (let i = 0; i < 2; i++) row(x - 7 + d, 191 + i, 15 + Math.abs(d), has('soft') ? (i ? C.ochreD : C.ochreL) : i ? C.earthD : C.earthM);
    if (has('nails')) for (let i = 0; i < 8; i++) put(x - 6 + d + i * 2, 193, C.ironH);
  };
  leg(X - 11, -1); leg(X + 11, 2);

  // ---- tunic, mail, belts
  const hem = X - 20 - w * 0.4, hemR = X + 20 + w * 0.4;
  const folds = (x: number, y: number, i: number) => ((x * 3 + (y >> 4)) % 11 < 2 ? i - 1 : (x * 3 + (y >> 4)) % 11 === 5 ? i + 1 : i);
  shape([[hem + 2, 100], [hemR - 2, 100], [hemR + 1, 126], [X + 8, 129], [X - 8, 129], [hem - 1, 126]], recruit ? WOOL : RED, { sharp: true, tex: folds, fall: 0.3 });
  const SH = 57, sh = 21 + w;
  const foot = has('short') ? 105 : 111; // where the mail ends
  const mail = (x: number, y: number, i: number) => ((x + (y & 1)) % 2 ? i : i - 1);
  // the neck, behind the collar
  shape([[X - 7 - w * 0.4 - thick, 38], [X + 7 + w * 0.4 + thick, 38], [X + 9 + w * 0.5 + thick, 56], [X - 9 - w * 0.5 - thick, 56]], skin, { sharp: true, lift: -0.35 });
  if (recruit) {
    // the tunic he walked in with: undyed wool, wide at the neck, bloused over a plain belt
    const pleat = (x: number, y: number, i: number) => ((x * 5 + (y >> 3)) % 13 < 2 && y > 66 ? i - 1 : i);
    shape([[X - sh, SH + 1], [X - 10, SH - 5], [X + 10, SH - 5], [X + sh, SH + 1], [X + sh - 1, 74], [X + 17 + w * 0.5 + belly, 92], [X + 19 + w * 0.5 + belly, 111], [X - 19 - w * 0.5 - belly, 111], [X - 17 - w * 0.5 - belly, 92], [X - sh + 1, 74]], WOOL, { sharp: true, tex: pleat, fall: 0.3 });
    shape([[X - 10, 50], [X + 10, 50], [X + 7, 57], [X, 60], [X - 7, 57]], skin, { lift: -0.05, edge: false });
    for (let i = -8; i <= 8; i++) put(X + i, 60 - Math.round((i * i) / 14), C.earthH);
    const rw = 17 + w * 0.5 + belly;
    shape([[X - rw - 1, 97], [X + rw + 1, 97], [X + rw + 1, 101], [X - rw - 1, 101]], LEATHER, { sharp: true });
    shape([[X - 3, 96], [X + 3, 96], [X + 3, 102], [X - 3, 102]], BRONZE, { sharp: true }); put(X, 99, C.earthD);
    for (let y = 102; y < 114; y++) { put(X + 4, y, C.earthL); put(X + 5, y, C.earthM); } // the belt's end, hanging
  } else {
  shape([[X - sh, SH + 1], [X - 10, SH - 5], [X + 10, SH - 5], [X + sh, SH + 1], [X + sh - 1, 74], [X + 17 + w * 0.5 + belly, 92], [X + 19 + w * 0.5 + belly, foot], [X - 19 - w * 0.5 - belly, foot], [X - 17 - w * 0.5 - belly, 92], [X - sh + 1, 74]], officer ? SILVER.map((_, i) => IRON[i]!) : MAIL, { sharp: true, tex: mail, fall: 0.35, lift: 0.05 });
  if (!has('plates')) for (let x = X - 18 - Math.round(w * 0.5 + belly); x < X + 19 + w * 0.5 + belly; x++) if (x % 3 === 0) put(x, foot, C.line); // the ragged edge of the rings
  if (has('plates')) {
    // hoops round the body, and strips over the shoulders, hinged in bronze
    shape([[X - 15, 58], [X + 15, 58], [X + sh - 5, 70], [X - sh + 5, 70]], IRON, { sharp: true, fall: 0.3 });
    for (let y = 70, i = 0; y < 96; y += 6, i++) { const q = i < 2 ? sh - 2 - i * 2 : 17 + w * 0.5 + belly; shape([[X - q, y], [X + q, y], [X + q, y + 6], [X - q, y + 6]], IRON, { sharp: true, fall: 0.3 }); for (const m of [-1, 1]) { put(X + m * 2, y + 2, C.bronzeH); put(X + m * 2, y + 3, C.bronzeM); } }
    for (const m of [-1, 1]) for (let i = 0; i < 3; i++) shape([[X + m * (9 + i * 4), 55 + i], [X + m * (14 + i * 4), 56 + i], [X + m * (14 + i * 4), 70], [X + m * (9 + i * 4), 70]], IRON, { sharp: true, lift: m < 0 ? 0.1 : -0.1 });
    for (const m of [-1, 1]) { shape([[X + m * 9 - 2, 60], [X + m * 9 + 2, 60], [X + m * 9 + 2, 65], [X + m * 9 - 2, 65]], BRONZE, { sharp: true }); }
  }
  // the neck-cloth, and the shoulder doubling with its hook
  shape([[X - 11, 49], [X, 49.5], [X + 11, 49], [X + 10, 56], [X, 61], [X - 10, 56]], officer ? RED : [C.earthM, C.ochreD, C.ochre, C.ochreL, C.ochreH], { fall: 0.2 });
  if (!has('plates')) for (const m of [-1, 1]) {
    for (let y = 58; y < 77; y++) { put(X + m * 9, y, C.ironK); put(X + m * (sh - 5), y, C.ironK); }
    seg(X + m * 9, 77, X + m * (sh - 5), 77, C.ironK);
    seg(X, 69, X + m * 9, 71, C.bronzeL); seg(X, 70, X + m * 9, 72, C.bronzeD);
  }
  if (!has('plates')) { put(X, 68, C.bronzeH); put(X, 69, C.bronzeH); }
  const bw = 17 + w * 0.5 + belly;
  shape([[X - bw - 1, 96], [X + bw + 1, 96], [X + bw + 1, 102], [X - bw - 1, 102]], LEATHER, { sharp: true });
  for (let x = X - bw + 1; x < X + bw - 2; x += 6) { row(x, 98, 4, C.bronzeL); row(x, 99, 4, C.bronze); row(x, 100, 4, C.bronzeM); }
  if (!officer) for (let i = -1; i < 3; i++) { for (let y = 102; y < 121; y++) { put(X - 3 + i * 4, y, C.earthM); put(X - 2 + i * 4, y, y % 4 === 1 ? C.bronzeH : C.earth); } put(X - 3 + i * 4, 121, C.bronzeL); put(X - 2 + i * 4, 121, C.bronzeH); }
  // his dagger, on the other hip
  const dw = has('broad') ? 4 : has('thin') ? 1.5 : 2.5, dx = X + bw - 5;
  shape([[dx - dw, 103], [dx + dw, 103], [dx + dw, 114], [dx, 121], [dx - dw, 114]], has('thin') ? LEATHER : IRON, { sharp: true }); row(dx - Math.floor(dw), 104, Math.ceil(dw * 2), C.bronzeL);
  shape([[dx - 1.5, 95], [dx + 1.5, 95], [dx + 1.5, 102], [dx - 1.5, 102]], LEATHER, { sharp: true, lift: 0.2 }); row(dx - 2, 94, 4, C.bronzeL);
  // what he has earned: torcs at the collar first, then the discs on their harness
  if (F.decorations > 0) for (const m of [-1, 1]) { shape([[X + m * 12 - 4, 62], [X + m * 12, 58], [X + m * 12 + 4, 62], [X + m * 12, 67]], [C.bronzeD, C.bronzeM, C.bronzeL, C.bronzeH, C.dust]); shape([[X + m * 12 - 2, 62], [X + m * 12, 60], [X + m * 12 + 2, 62], [X + m * 12, 65]], [C.ironX, C.ironX, C.ironX, C.ironX, C.ironX]); }
  if (F.decorations > 1) {
    const discs: Pt[] = [[-10, 78], [0, 78], [10, 78], [-10, 89], [0, 89], [10, 89]];
    for (const m of [-1, 0, 1]) seg(X + m * 10, 73, X + m * 10, 94, C.earthL); for (const y of [78, 89]) seg(X - 14, y, X + 14, y, C.earthL);
    discs.slice(0, F.decorations > 3 ? 6 : 3).forEach(([dx, y]) => { shape([[X + dx - 4, y], [X + dx - 2.8, y - 2.8], [X + dx, y - 4], [X + dx + 2.8, y - 2.8], [X + dx + 4, y], [X + dx + 2.8, y + 2.8], [X + dx, y + 4], [X + dx - 2.8, y + 2.8]], [C.ironD, C.ironM, C.ironL, C.ironH, C.steel]); put(X + dx, y, C.ironY); put(X + dx + 1, y, C.ironY); put(X + dx - 1, y - 2, C.chalk); });
  }
  }

  // ---- the near arm (his right), bent, his helmet held against the hip; the sword behind it
  const ax = X - sh, rx = X + sh;
  const slv = recruit ? WOOL : officer ? IRON : MAIL, slt = recruit ? undefined : mail, cuff = recruit ? WOOL : RED;
  const tip = has('long') ? 160 : has('shortsword') ? 132 : 143; // the scabbard's end
  if (!recruit) shape([[X - 24 - belly, 104], [X - 18 - belly, 104], [X - 19 - belly, tip - (has('shortsword') ? 2 : 5)], [X - 22 - belly, tip], [X - 25 - belly, tip - (has('shortsword') ? 2 : 5)]], LEATHER, { sharp: true });
  if (!recruit) for (const y of [107, 118, tip - 9]) row(X - 24 - belly, y, 6, C.bronzeL);
  shape([[ax + 6, 57], [ax + 1, 58], [ax - 3, 64], [ax - 4, 76], [ax + 8, 78], [ax + 9, 66]], slv, { tex: slt });
  shape([[ax - 4, 74], [ax + 8, 75], [ax + 8, 82], [ax - 5, 81]], cuff, { sharp: true });
  // empty hands, hanging: he does not know yet what to do with them
  const hang = (x: number, m: number, lift: number) => {
    shape([[x - 5, 79], [x + 5, 79], [x + 5 + m, 92], [x + 3.5 + m, 108], [x - 3.5 + m, 108], [x - 5 + m, 92]], skin, { lift });
    shape([[x - 4 + m, 106], [x + 4 + m, 106], [x + 5 + m, 113], [x + 3 + m, 121], [x - 2 + m, 121], [x - 4 + m, 114]], skin, { lift });
    for (const i of [-1, 1.5]) seg(x + m + i, 114, x + m + i, 119, skin[1]!);
  };
  if (recruit) hang(ax + 1, -1, 0);
  else {
  shape([[ax - 4, 80], [ax + 6, 81], [ax + 5, 90], [ax + 2, 97], [ax - 7, 95], [ax - 7, 88]], skin);
  shape([[ax - 7, 90], [ax + 1, 88], [ax + 6, 97], [ax + 17, 103], [ax + 14, 110], [ax + 2, 106], [ax - 6, 98]], skin);
  }
  // ---- the far arm, down to the shield's rim
  shape([[rx - 6, 57], [rx, 58], [rx + 4, 64], [rx + 5, 75], [rx - 7, 78], [rx - 8, 66]], slv, { tex: slt, lift: -0.1 });
  shape([[rx - 7, 75], [rx + 5, 73], [rx + 7, 80], [rx - 6, 82]], cuff, { sharp: true, lift: -0.1 });
  if (recruit) hang(rx - 1, 1, -0.1);
  else {
  // his hand is over the rim, so the forearm runs out to it
  shape([[rx - 4, 81], [rx + 6, 79], [rx + 12, 83], [101, 82], [103, 87], [97, 91], [rx + 10, 92], [rx - 1, 90]], skin, { lift: -0.05 });
  for (const x of [95, 98, 101]) seg(x, 85, x, 90, skin[1]!);
  }

  if (!recruit) {
  // ---- the helmet on his hip
  const hx = ax - 2, hy = 101, HM = officer ? IRON : BRONZE;
  if (officer) for (let i = -16; i <= 16; i++) { // the crest runs from side to side, a centurion's
    const q = (i / 16) * 1.45, sx0 = Math.sin(q), cy0 = -Math.cos(q);
    for (let r = 9; r < 18; r += 0.5) put(hx + sx0 * r, hy - 1 + cy0 * r, r < 10.5 ? C.bronzeL : r > 16.5 ? C.redM : i % 4 === 0 ? C.redM : i < -4 ? C.redH : i < 6 ? C.redL : C.red);
  }
  shape([[hx - 11, hy + 6], [hx - 10, hy - 4], [hx - 4, hy - 10], [hx + 4, hy - 10], [hx + 10, hy - 4], [hx + 11, hy + 6]], HM, { lift: 0.1 });
  if (F.dress === 'optio') for (const m of [-1, 1]) shape([[hx + m * 9, hy - 2], [hx + m * 11, hy - 14], [hx + m * 13, hy - 22], [hx + m * 14, hy - 13], [hx + m * 12, hy - 2]], [C.stoneD, C.stone, C.stoneL, C.marble, C.chalk]);
  if (!officer) { put(hx, hy - 12, C.bronzeH); put(hx, hy - 11, C.bronzeL); put(hx + 1, hy - 11, C.bronzeM); }
  if (has('deep')) { shape([[hx - 15, hy + 4], [hx + 14, hy + 4], [hx + 19, hy + 12], [hx - 20, hy + 12]], HM, { sharp: true, lift: 0.2 }); row(hx - 17, hy + 9, 34, HM[1]!); }
  else if (has('cap')) shape([[hx - 12, hy + 5], [hx + 11, hy + 5], [hx + 12, hy + 8], [hx - 13, hy + 8]], HM, { sharp: true, lift: 0.2 });
  else shape([[hx - 14, hy + 5], [hx + 13, hy + 5], [hx + 15, hy + 9], [hx - 16, hy + 9]], HM, { sharp: true, lift: 0.2 });
  if (!has('cap')) for (const m of [-1, 1]) shape([[hx + m * 10, hy + 9], [hx + m * 4, hy + 9], [hx + m * 4, hy + 16], [hx + m * 7, hy + 21], [hx + m * 10, hy + 16]], HM, { sharp: true });
  shape([[hx + 4, hy + 4], [hx + 10, hy + 2], [hx + 15, hy + 5], [hx + 13, hy + 10], [hx + 5, hy + 11]], skin); // the hand over it
  for (const y of [4, 6, 8]) seg(hx + 5, hy + y, hx + 9, hy + y, skin[1]!);
  if (officer) { for (let y = 70; y < 134; y++) { if (y > 82 && y < 91) continue; const q = 99 + (y > 112 ? 1 : 0) + (y % 17 === 0 ? 1 : 0); put(q - 2, y, C.earthD); put(q - 1, y, C.ochreL); put(q, y, C.ochre); put(q + 1, y, C.earthD); } } // the vine stick
  }

  // ---- the head
  const T = 12; // the crown
  const G = [{ j: 9, ch: 5, len: 1, cheek: 11 }, { j: 11, ch: 8, len: 0, cheek: 12 }, { j: 10.5, ch: 6, len: -1, cheek: 13 }, { j: 8.5, ch: 4.5, len: 0, cheek: 11 }][L.face]!;
  const soft = 1 - at(A, 17, 27); // a boy's round cheek, gone by 24
  const jowl = at(A, 33, 45), hollow = at(A, 27, 50) * (L.build === 2 ? 0.4 : 1);
  const jw = G.j - soft * 0.7 + jowl * 1.2 + L.build * 0.5, cw = G.cheek + soft * 0.4, chin = T + 31.5 + G.len + grown * 2.5;
  for (const m of [-1, 1]) { shape([[X + m * 12, T + 14], [X + m * 15, T + 13], [X + m * 15, T + 19], [X + m * 12, T + 22]], skin, { lift: m < 0 ? 0 : -0.3 }); }
  shape([[X - 7, T + 1], [X + 7, T + 1], [X + 12, T + 7], [X + cw, T + 17], [X + jw, T + 26], [X + G.ch, chin], [X - G.ch, chin], [X - jw, T + 26], [X - cw, T + 17], [X - 12, T + 7]], skin, { lift: 0.06, fall: 0.1 });
  const s0 = skin[0]!, s1 = skin[1]!, s2 = skin[2]!, s3 = skin[3]!, s4 = skin[4]!;
  // greying starts at the temples and in the beard, and climbs
  const grey = at(A, 32, 58);
  const hairAt = (x: number, y: number, i: number, early = 0) => {
    const side = Math.min(1, Math.abs(x - X) / 12) * 0.35 + (y - T) / 60;
    return speck(x >> 0, y >> 1) < grey * (0.75 + side + early) ? GREY[Math.max(0, Math.min(4, i))]! : base[Math.max(0, Math.min(4, i))]!;
  };
  // eyes: brow, lid, white, iris
  const ey = T + 17, tired = at(A, 34, 44);
  for (const m of [-1, 1]) {
    const e = X + m * 6 + (m < 0 ? -1 : 0); // the middle of the eye
    row(e - 3, ey - 2, 7, s1); // the socket
    row(e - 2, ey, 5, C.marble); row(e - 2, ey - 1, 5, s0); put(e - 3 * m, ey, s1);
    row(e - 1, ey, 3, EYES[L.eyes]!); put(e, ey, C.line);
    if (A < 40) { row(e - 1, ey + 1, 3, EYES[L.eyes]!); put(e - 2, ey + 1, C.stoneL); put(e + 2, ey + 1, C.stoneL); put(e, ey + 1, C.line); put(e - 1, ey, C.chalk); }
    row(e - 2, ey + 2, 5, s2);
    if (tired > 0) { put(e + m * 3, ey, s0); if (tired > 0.6) row(e - 2, ey - 2, 5, s1); } // the lid comes down
    if (tired > 0.3) row(e - 1, ey + 3, 3, s1);
    if (at(A, 30, 40) > 0) { put(e + m * 4, ey + 1, s1); if (A > 38) put(e + m * 5, ey - 1, s1); } // crow's feet
    // the brow gets heavier with the years, and the grey reaches it last
    const heavy = A > 22 ? 2 : 1;
    for (let k = -3; k <= 3; k++) for (let j = 0; j < heavy; j++) if (!(j === 1 && Math.abs(k) === 3)) put(e + k, ey - 4 - j + (k * m > 1 ? 1 : 0), A > 46 ? hairAt(e + k, ey + 10, 1, -0.5) : base[1]!);
  }
  if (A > 27) { put(X - 1, ey - 3, s1); if (A > 35) put(X + 1, ey - 3, s1); }
  // the nose: a ridge lit on one side, shaded on the other
  const long = G.len > 0 ? 1 : 0, ny = ey + 7 + long, broken = F.scars > 2 ? 1 : 0;
  for (let y = ey - 1; y < ny; y++) { put(X - 1 + (broken && y > ey + 2 ? 1 : 0), y, s4); put(X + (broken && y > ey + 2 ? 1 : 0), y, s3); put(X + 1 + (broken && y > ey + 2 ? 1 : 0), y, s1); }
  row(X - 3, ny, 6, s3); put(X - 1, ny, s4); put(X - 3, ny + 1, s1); put(X - 2, ny + 1, s0); put(X - 1, ny + 1, s2); put(X, ny + 1, s2); put(X + 1, ny + 1, s0); put(X + 2, ny + 1, s1); put(X + 3, ny, s1);
  if (soft > 0.35) for (const m of [-1, 1]) for (let j = 0; j < 2; j++) row(X + m * 8 - 1, ey + 5 + j, 3, m < 0 ? s4 : s3); // a boy's cheeks
  // the mouth
  const my = ny + 5, lip = LIPS[L.skin]!;
  row(X - 4, my, 9, soft > 0.35 ? s1 : s0); row(X - 3, my, 7, s0); if (soft > 0.35) { put(X - 5, my - 1, s1); put(X + 5, my - 1, s1); }
  row(X - 3, my + 1, 6, lip); row(X - 3, my - 1, 6, soft > 0.35 ? lip : s2); if (soft > 0.35) put(X, my - 1, s2); row(X - 2, my + 3, 5, s1);
  if (A > 32) { put(X - 5, my + 1, s1); put(X + 5, my + 1, s1); }
  // the folds from nose to mouth, the hollows under the cheekbone, the lines on the forehead
  const fold = at(A, 27, 52);
  if (fold > 0) for (const m of [-1, 1]) { const n = Math.round(2 + fold * 5); for (let i = 0; i < n; i++) put(X + m * (4 + Math.min(3, i * 0.5)), ny + 1 + i, s1); }
  if (hollow > 0) for (const m of [-1, 1]) for (let i = 0; i < 1 + hollow * 5; i++) { put(X + m * (cw - 2 - i * 0.6), ey + 6 + i, s1); }
  if (A > 31) seg(X - 4, T + 10, X + 3, T + 10, s2);
  if (A > 37) seg(X - 5, T + 10, X + 5, T + 10, s1);
  if (A > 42) seg(X - 3, T + 8, X + 4, T + 8, s1);

  // the beard: a boy cannot grow one
  const bd = Math.min(L.beard, A < BEARD.stubble ? 0 : A < BEARD.full ? 1 : 3);
  if (bd > 0) for (let y = ny + 2; y <= chin + (bd === 3 ? 4 : bd === 2 ? 1 : 0); y++) for (let x = X - 14; x <= X + 14; x++) {
    const v = (y - ny) / (chin - ny), u = Math.abs(x + 0.5 - X);
    const wide = y > chin - 5 ? jw * Math.sqrt(Math.max(0, 1 - ((y - chin + 5) / (bd === 3 ? 10 : 6)) ** 2)) + (bd === 3 ? 1 : 0) : jw + (T + 26 > y ? (cw - jw) * ((T + 26 - y) / 9) : 0);
    if (u > wide) continue;
    const mouth = u < 5 && y >= my - 1 && y <= my + 1, cheek = u > 5 ? v < 0.25 + (12 - u) * 0.09 : y < my - 2 && u < 1;
    if (mouth || cheek) continue;
    if (bd === 1) { if ((x + y) % 2) put(x, y, speck(x, y) < grey ? C.ironM : s1); continue; }
    put(x, y, hairAt(x, y, x < X - 4 ? 3 : x > X + 6 ? 0 : (x * 2 + y) % 3 ? 2 : 1, 0.35));
  } else if (A > 20) for (let y = my + 1; y < chin; y++) for (let x = X - 9; x < X + 9; x++) if ((x + y) % 2 && Math.abs(x - X) > 4 && Math.abs(x - X) < jw - 1 && y > my + 1) put(x, y, s2); // a shaved jaw

  // the hair: the line creeps back at the temples from the middle thirties
  const back = at(A, 33, 56), cut = L.cut;
  // curls stand up in knots; a combed head has a fringe of locks; a cropped one is close and even
  const top = T - (cut === 2 ? 5 : cut === 1 ? 3 : cut === 3 ? 0 : 1), wide = cut === 2 ? 15 : cut === 1 ? 13.8 : cut === 3 ? 12.4 : 12.9;
  // each curl is a small round lump, lit on its upper left; every other row is set half a curl along
  const knot = (x: number, y: number) => {
    const r = Math.floor(y / 4), cx = Math.floor((x + (r % 2) * 2.5) / 5), dx = x + (r % 2) * 2.5 - cx * 5 - 2 + (speck(cx, r) - 0.5) * 1.6, dy = y - r * 4 - 1.5 + (speck(r, cx) - 0.5);
    const d = Math.hypot(dx * 0.85, dy); return d > 2.1 ? -2 : d > 1.5 ? -1 : dx + dy < 0 ? 1 : 0;
  };
  for (let y = top - 1; y < T + 20; y++) for (let x = X - 16; x <= X + 16; x++) {
    const d = Math.abs(x + 0.5 - X), bump = cut === 2 ? (knot(x, y) < -1 ? -0.6 : 0.5) : 0;
    const u = (x + 0.5 - X) / (wide + bump), v = (y + 0.5 - (T + 11)) / (T + 11 - top + bump);
    if (y < T + 11 && u * u + v * v > 1) continue;
    if (y >= T + 11 && (d > wide + bump || d < 11.4 || y > T + (cut === 0 ? 14 : cut === 2 ? 17 : 16))) continue;
    const temple = Math.abs(d - 7) < 3.5 ? 1 : 0, lock = Math.floor((x + 40) / 3) % 3;
    const line = T + (cut === 1 ? 8 + (lock === 1 ? 2 : lock) : cut === 2 ? 7 + (knot(x, 0) < -1 ? -1 : 1) : 5) - back * (cut === 1 ? 3 : 2) - temple * back * 5;
    if (y > line && d < 11.4) continue;
    if (cut === 3) { if ((x + y) % 2) put(x, y, hairAt(x, y, 2)); continue; }
    // the locks run forward from the crown, so their shading follows them
    const strand = Math.round(x - (x - X) * 0.35 * Math.max(0, (T + 6 - y) / 8));
    const tuft = cut === 2 ? knot(x, y) : cut === 1 ? (strand % 3 === 0 ? -1 : strand % 3 === 1 && y % 5 < 3 ? 1 : 0) : (x + y * 2) % 4 === 0 ? -1 : 0;
    const lit = (x < X - 2 ? 3 : x < X + 6 ? 2 : 1) + (y < T + 2 && x < X + 3 ? 1 : 0);
    if (back > 0.75 && y < T + 3 && d < 8 && speck(x, y) < back - 0.7) { put(x, y, s3); continue; } // thinning on top
    put(x, y, hairAt(x, y, lit + tuft));
  }

  // his scars, in the order he took them
  if (F.scars > 0) { seg(X + 5, ey + 3, X + 9, ey + 10, s4); seg(X + 6, ey + 3, X + 10, ey + 10, s0); }
  if (F.scars > 1) { seg(X - 9, ey - 7, X - 6, ey - 2, s4); put(X - 8, ey - 4, s3); put(X - 7, ey - 4, s3); put(X - 7, ey - 5, s3); }
  if (F.scars > 0 && !recruit) { seg(ax - 3, 84, ax + 3, 88, s4); seg(ax - 3, 85, ax + 3, 89, s1); }
  if (F.scars > 2 && !officer) { seg(X - 14, 146, X - 9, 160, s4); seg(X - 13, 146, X - 8, 160, s1); }

  // a wound still fresh this season: linen round the forearm
  if (F.hurt && !recruit) for (let y = 82; y < 92; y++) for (let x = rx - 1; x < rx + 12; x++) { const i = y * PW + x; if (c[i] && skin.includes(c[i]!) && x > rx + 1 && x < rx + 9) put(x, y, (x + (y >> 1)) % 3 === 0 ? C.stone : C.marble); }

  // the plates of the shoulders, over the sleeves
  if (has('plates')) for (const m of [-1, 1]) for (let i = 2; i >= 0; i--) shape([[X + m * (sh - 9), 57 + i * 4], [X + m * (sh - 2 + i), 59 + i * 5], [X + m * (sh + 3 + i), 66 + i * 4], [X + m * (sh - 7), 63 + i * 4]], IRON, { sharp: true, lift: m < 0 ? 0.15 : -0.2 });
  return done();
}

/** The strip's small man in the same colours: his skin (shadow, middle, light) and his beard. */
export function smallOf(L: Looks, F: Life): { tone: [string, string, string]; beard?: string } {
  const r = SKIN[L.skin]!;
  return { tone: [r[1]!, r[2]!, r[3]!], ...(L.beard > 1 && F.age >= BEARD.full ? { beard: F.age > 42 ? C.ironL : HAIR[L.hair]![2]! } : {}) };
}
