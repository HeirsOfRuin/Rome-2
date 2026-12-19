// The battle strip's soldiers (docs/FRAME-battle-strip.md): drawn in code, part by part, into a
// small pixel buffer, then outlined. About 21 px tall and three heads high: a big head and helmet,
// a short body, readable kit. "Almost cute, not silly" (the author): the kit is drawn right, the
// poses carry weight, and a man who goes down lies still.
//
// Colours are the master palette's (src/ui/scene/palette.ts), by name here. Every figure faces
// right; the scene mirrors the enemy.

export const C = {
  line: '#14181c',
  ironD: '#36404a', iron: '#5e6a75', ironM: '#77838d', ironL: '#939ea6', ironH: '#b3bcc1', steel: '#d3d8da',
  bronzeD: '#5e4520', bronzeM: '#84622e', bronze: '#a8833f', bronzeL: '#c9a55e', bronzeH: '#e3c98c',
  redD: '#3a1510', redM: '#5e2118', red: '#86301f', redL: '#a8432b', redH: '#c66245',
  skinD: '#5c3d2e', skinM: '#8c624a', skin: '#b7896a', skinL: '#d9b090',
  oliveD: '#262b1a', oliveM: '#3a4226', olive: '#535e34', oliveL: '#727d48', oliveH: '#959e66',
  blueD: '#163f5a', blue: '#1f5f86', blueL: '#3a7da6',
  ochreD: '#6b4a24', ochre: '#946a35', ochreL: '#b98d4f', ochreH: '#d4b073',
  earthD: '#1f1712', earthM: '#33261b', earth: '#4d3a29', earthL: '#6c533a',
} as const;

export type Pose = 'stand' | 'step' | 'strike' | 'block' | 'hit' | 'down';
export type Body = 'roman' | 'briton';
/** A figure's look. `mark`: the player's man (a bronze helmet), or a named man of the section
 *  (Celer grey-bearded, Varro dark-bearded, Kaeso with a blue neck-cloth). `v`: a variant, so a
 *  crowd of Britons is not one man repeated. */
export interface Look { body: Body; mark?: 'you' | 'kaeso' | 'varro' | 'celer' | null; v?: number }

export const FW = 30, FH = 30, FOOT = 28;
export interface Px { w: number; h: number; c: (string | null)[] }

function buf(): Px { return { w: FW, h: FH, c: new Array(FW * FH).fill(null) }; }
const put = (b: Px, x: number, y: number, col: string) => { if (x >= 0 && y >= 0 && x < b.w && y < b.h) b.c[y * b.w + x] = col; };
const rect = (b: Px, x: number, y: number, w: number, h: number, col: string) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(b, x + i, y + j, col); };
/** The outline: every empty pixel beside a filled one, so the figure reads against any ground. */
function outline(b: Px) {
  const out = b.c.slice();
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
    if (b.c[y * b.w + x]) continue;
    const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const X = x + dx!, Y = y + dy!; return X >= 0 && Y >= 0 && X < b.w && Y < b.h && !!b.c[Y * b.w + X] && b.c[Y * b.w + X] !== C.line; });
    if (n) out[y * b.w + x] = C.line;
  }
  b.c = out;
}

const BRITON_HAIR = [C.ochreL, C.ochreD, C.ochreH, C.earthL];
const BRITON_TOP = ['skin', C.blueL, 'skin', C.oliveL] as const;
const BRITON_SHIELD = [[C.oliveM, C.olive], [C.blueD, C.blue], [C.redM, C.red], [C.earth, C.earthL]];
const BRITON_LEGS = [[C.olive, C.ochre], [C.earthL, C.ochreD], [C.blue, C.blueL], [C.oliveL, C.olive]];

/** Pose parameters: torso lean, legs, sword arm, shield. */
const POSE: Record<Exclude<Pose, 'down'>, { lean: number; legs: 'stand' | 'step' | 'wide' | 'back'; arm: 'low' | 'thrust' | 'cut'; shield: 'front' | 'up' | 'back' | 'low' }> = {
  stand: { lean: 0, legs: 'stand', arm: 'low', shield: 'front' },
  step: { lean: 1, legs: 'step', arm: 'low', shield: 'front' },
  strike: { lean: 1, legs: 'step', arm: 'thrust', shield: 'back' },
  block: { lean: 0, legs: 'wide', arm: 'low', shield: 'up' },
  hit: { lean: -2, legs: 'back', arm: 'low', shield: 'low' },
};

/** One figure, in one pose, facing right, feet on row FOOT. */
export function figure(look: Look, pose: Pose): Px {
  const b = buf();
  if (pose === 'down') { lying(b, look); outline(b); return b; }
  const p = POSE[pose], v = look.v ?? 0, L = p.lean;
  const roman = look.body === 'roman';
  // legs
  const legCol = roman ? C.skin : BRITON_LEGS[v % 4]![0]!, legShade = roman ? C.skinM : BRITON_LEGS[v % 4]![1]!;
  const foot = roman ? C.earthM : C.earth;
  const legs: [number, number][] = p.legs === 'stand' ? [[11, 0], [14, 0]] : p.legs === 'step' ? [[10, 0], [16, 0]] : p.legs === 'wide' ? [[9, 0], [16, 0]] : [[9, 0], [13, 0]];
  legs.forEach(([x], i) => {
    rect(b, x, 22, 2, 5, i === 0 ? legShade : legCol);
    rect(b, x, 27, 2, 2, foot); put(b, x + 2, 28, foot);
  });
  const t = 10 + L; // the torso's left edge
  if (roman) {
    // the tunic's skirt and the belt's hanging straps
    rect(b, t, 20, 7, 2, C.red); rect(b, t, 21, 7, 1, C.redM);
    for (const x of [t + 3, t + 4]) rect(b, x, 20, 1, 3, C.bronzeM);
    rect(b, t, 19, 7, 1, C.bronzeM); put(b, t + 5, 19, C.bronzeH);
    // mail, doubled at the shoulders
    rect(b, t, 13, 7, 6, C.ironM); rect(b, t, 13, 1, 6, C.iron); rect(b, t, 13, 7, 2, C.ironL);
    // the head: neck guard, helmet, brow band, cheek piece, face
    const hx = t + 1, hel = look.mark === 'you' ? C.bronzeL : C.ironL, helD = look.mark === 'you' ? C.bronze : C.iron;
    rect(b, hx + 2, 8, 4, 5, C.skinL); rect(b, hx + 2, 8, 1, 5, C.skin); // face
    put(b, hx + 4, 9, C.line); // the eye
    // the named men: Celer's grey beard, Varro's black one, Kaeso's blue neck-cloth
    if (look.mark === 'celer' || look.mark === 'varro') {
      const col = look.mark === 'celer' ? C.steel : C.earthD;
      rect(b, hx + 3, 11, 3, 2, col); put(b, hx + 5, 10, col); put(b, hx + 3, 10, col);
    }
    rect(b, hx - 1, 4, 7, 4, hel); rect(b, hx - 1, 4, 2, 4, helD); rect(b, hx, 3, 5, 1, hel); put(b, hx + 2, 2, C.bronzeH);
    rect(b, hx - 1, 7, 8, 1, C.bronzeH); // brow band and peak
    rect(b, hx - 2, 8, 3, 2, helD); // neck guard
    rect(b, hx + 1, 8, 2, 4, hel); // cheek piece
    if (look.mark === 'kaeso') { rect(b, hx + 1, 12, 6, 1, C.blueL); rect(b, hx, 13, 1, 3, C.blueL); put(b, hx + 6, 12, C.blue); }
  } else {
    const top = BRITON_TOP[v % 4]!, bare = top === 'skin';
    rect(b, t, 19, 7, 3, BRITON_LEGS[v % 4]![0]!); // trousers' top
    rect(b, t, 19, 7, 1, C.earthM); // belt
    rect(b, t, 13, 7, 6, bare ? C.skin : top); rect(b, t, 13, 1, 6, bare ? C.skinM : C.blueD);
    if (bare) put(b, t + 4, 15, C.skinM);
    put(b, t + 3, 12, C.bronzeL); rect(b, t + 2, 12, 4, 1, C.bronzeL); // the torc
    const hx = t + 1, hair = BRITON_HAIR[v % 4]!;
    rect(b, hx + 2, 7, 4, 5, C.skinL); rect(b, hx + 2, 7, 1, 5, C.skin);
    put(b, hx + 4, 8, C.line);
    rect(b, hx + 3, 10, 3, 1, hair); put(b, hx + 5, 11, hair); put(b, hx + 3, 11, hair); // the moustache
    rect(b, hx - 1, 3, 7, 4, hair); rect(b, hx - 2, 5, 3, 6, hair); rect(b, hx, 2, 4, 1, hair); put(b, hx + 6, 5, hair);
  }
  // the sword arm and blade
  const ax = t + 4;
  if (p.arm === 'thrust') {
    rect(b, ax, 15, 5, 2, roman ? C.skin : C.skinL);
    put(b, ax + 5, 15, C.bronzeM); put(b, ax + 5, 16, C.bronzeM);
    rect(b, ax + 6, 15, roman ? 5 : 7, 1, C.steel); put(b, ax + 6, 16, C.ironL);
  } else if (p.arm === 'cut') {
    rect(b, ax, 12, 2, 4, C.skinL);
  } else {
    rect(b, ax + 1, 15, 2, 4, roman ? C.skin : C.skinL);
    rect(b, ax + 3, 18, roman ? 4 : 6, 1, C.steel); put(b, ax + 2, 18, C.bronzeM);
  }
  // the shield, in front: the scutum's curved board seen from the side, or the Britons' long oval
  const sx = t + (p.shield === 'back' ? 5 : p.shield === 'up' ? 8 : 7), sy = p.shield === 'up' ? 10 : p.shield === 'low' ? 15 : 12;
  if (roman) {
    rect(b, sx, sy, 3, 13, C.redL); rect(b, sx + 2, sy, 1, 13, C.redH); rect(b, sx, sy, 1, 13, C.red);
    rect(b, sx, sy, 3, 1, C.bronzeH); rect(b, sx, sy + 12, 3, 1, C.bronzeH);
    rect(b, sx + 2, sy + 5, 2, 3, look.mark === 'you' ? C.bronzeH : C.bronzeL);
  } else {
    const [d, l] = BRITON_SHIELD[v % 4]!;
    rect(b, sx, sy + 1, 3, 11, l!); rect(b, sx + 1, sy, 1, 13, l!); rect(b, sx, sy + 1, 1, 11, d!);
    rect(b, sx + 1, sy + 4, 2, 5, C.bronze); put(b, sx + 2, sy + 6, C.bronzeH);
  }
  outline(b);
  return b;
}

/** A man down: on his back on the ground, the shield fallen across his legs. He lies still. */
function lying(b: Px, look: Look) {
  const roman = look.body === 'roman', v = look.v ?? 0, y = FOOT - 3;
  rect(b, 3, y + 1, 7, 2, roman ? C.skin : BRITON_LEGS[v % 4]![0]!); // legs
  rect(b, 10, y, 7, 3, roman ? C.ironM : BRITON_TOP[v % 4] === 'skin' ? C.skin : C.blueL); // body
  rect(b, 17, y, 4, 3, C.skinL); // head
  if (roman) rect(b, 18, y - 1, 5, 2, look.mark === 'you' ? C.bronzeL : C.ironL);
  else rect(b, 19, y - 1, 4, 4, BRITON_HAIR[v % 4]!);
  if (roman) { rect(b, 4, y - 1, 9, 2, C.redL); rect(b, 4, y - 1, 9, 1, C.redH); }
  else { const [d, l] = BRITON_SHIELD[v % 4]!; rect(b, 4, y - 1, 9, 2, l!); rect(b, 4, y, 9, 1, d!); }
}

/** Mirror a figure, to face left. */
export function mirror(p: Px): Px {
  const c = new Array(p.c.length).fill(null);
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) c[y * p.w + (p.w - 1 - x)] = p.c[y * p.w + x];
  return { w: p.w, h: p.h, c };
}
