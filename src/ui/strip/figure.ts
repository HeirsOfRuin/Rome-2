// The battle strip's soldiers (docs/FRAME-battle-strip.md): drawn in code, part by part, into a
// small pixel buffer, then outlined. About 21 px tall and three heads high: a big head and helmet,
// a short body, readable kit. "Almost cute, not silly" (the author): the kit is drawn right, the
// poses carry weight, and a man who goes down lies still.
//
// One body, re-kitted for each people (FRAME section 4): a kit says what is on the legs, the
// body, the head, in the hand and on the arm. Where the kit comes from is in docs/HISTORY.md
// (the battle strip's rows); what is judgement, not sourced, is said there.
//
// Colours are the master palette's (src/ui/scene/palette.ts), by name here. Every figure faces
// right; the scene mirrors the enemy.

export const C = {
  line: '#14181c', ironK: '#1d2329', ironX: '#283038',
  ironD: '#36404a', ironY: '#48535e', iron: '#5e6a75', ironM: '#77838d', ironL: '#939ea6', ironH: '#b3bcc1', steel: '#d3d8da',
  stoneD: '#9e9684', stone: '#bdb6a5', stoneL: '#d8d4c8', marble: '#ecebe6', chalk: '#f8f7f3',
  blueK: '#0f2a3d', blueD: '#163f5a', blue: '#1f5f86', blueL: '#3a7da6', blueH: '#6fa3c4', blueP: '#a9c9dc',
  bronzeK: '#3e2c14', bronzeD: '#5e4520', bronzeM: '#84622e', bronze: '#a8833f', bronzeL: '#c9a55e', bronzeH: '#e3c98c',
  ochreD: '#6b4a24', ochre: '#946a35', ochreL: '#b98d4f', ochreH: '#d4b073', dust: '#e8d3a4',
  redD: '#3a1510', redM: '#5e2118', red: '#86301f', redL: '#a8432b', redH: '#c66245',
  oliveD: '#262b1a', oliveM: '#3a4226', olive: '#535e34', oliveL: '#727d48', oliveH: '#959e66', oliveP: '#b8bc8c',
  seaD: '#2b3a3a', sea: '#425654', seaM: '#61766f', seaL: '#879a90', mist: '#b0bfb4', mistL: '#d4ddd4',
  earthD: '#1f1712', earthM: '#33261b', earth: '#4d3a29', earthL: '#6c533a', earthH: '#8f7353',
  skinD: '#5c3d2e', skinM: '#8c624a', skin: '#b7896a', skinL: '#d9b090',
  dawn: '#c9785a', fire: '#e8935a', fireL: '#f0b66a', fireH: '#f6d9a4',
} as const;

export type Pose = 'stand' | 'step' | 'strike' | 'block' | 'hit' | 'down';
/** The section and the legion are 'roman'; every other body is an enemy. 'legion' is the other
 *  side's legionaries in the civil war. */
export type Body = 'roman' | 'legion' | 'briton' | 'german' | 'tough' | 'judaean' | 'eastern' | 'steppe';
export const BODIES: Body[] = ['roman', 'legion', 'briton', 'german', 'tough', 'judaean', 'eastern', 'steppe'];
/** A figure's look. `mark`: the player's man (a bronze helmet), or a named man of the section
 *  (Celer grey-bearded, Varro dark-bearded, Kaeso with a blue neck-cloth). `v`: a variant, so a
 *  crowd is not one man repeated. */
export interface Look {
  body: Body; mark?: 'you' | 'kaeso' | 'varro' | 'celer' | null; v?: number;
  /** the player's own man, as he looks in his portrait: skin (shadow, middle, light) and beard */
  tone?: [string, string, string]; beard?: string;
  /** on a horse (rider.ts): the section with an ala, or the enemy's horse */
  ride?: boolean;
  /** a skirmisher who throws or shoots: a bow, a sling, a javelin or a pilum by people */
  missile?: boolean;
  /** a British war chariot (chariot.ts): two ponies, a driver and a warrior who throws */
  chariot?: boolean;
}

/** The buffer: 30 wide, 34 high; a man's feet on row FOOT. The top four rows (OY) are
 *  headroom for a spear held upright. */
export const FW = 30, FH = 34, OY = 4, FOOT = 28 + OY;
export interface Px { w: number; h: number; c: (string | null)[] }

export function buf(w = FW, h = FH): Px { return { w, h, c: new Array(w * h).fill(null) }; }
export const put = (b: Px, x: number, y0: number, col: string) => { const y = y0 + OY; if (x >= 0 && y >= 0 && x < b.w && y < b.h) b.c[y * b.w + x] = col; };
export const rect = (b: Px, x: number, y: number, w: number, h: number, col: string) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(b, x + i, y + j, col); };
/** The outline: every empty pixel beside a filled one, so the figure reads against any ground. */
export function outline(b: Px) {
  const out = b.c.slice();
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
    if (b.c[y * b.w + x]) continue;
    const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const X = x + dx!, Y = y + dy!; return X >= 0 && Y >= 0 && X < b.w && Y < b.h && !!b.c[Y * b.w + X] && b.c[Y * b.w + X] !== C.line; });
    if (n) out[y * b.w + x] = C.line;
  }
  b.c = out;
}

// ---------------------------------------------------------------------------------------------
// Kits

type Head =
  | { k: 'helmet'; col: string; colD: string; band: string; cheek: boolean }
  | { k: 'conical'; col: string; colD: string; hair?: string; beard?: string }
  | { k: 'hair'; col: string; long: boolean; beard?: string; moust?: string }
  | { k: 'cloth'; col: string; colD: string; beard?: string }
  | { k: 'cap'; col: string; colD: string; beard?: string; hair?: string };
type Arms = 'gladius' | 'sword' | 'spear' | 'knife' | 'club' | 'bow' | 'sling';
interface Shield { k: 'scutum' | 'oval' | 'board' | 'round'; col: string; colD: string; colH?: string; boss: string }
interface Kit {
  leg: string; legD: string; foot: string;
  /** below the belt: a tunic's or coat's skirt down to row `to` (21 short, 24 knee, 26 shin) */
  low?: { col: string; colD: string; to: number; straps?: boolean; scale?: string };
  top: string; topD: string; topH?: string; scale?: string; belt?: string; torc?: boolean;
  /** a cloak hanging behind the shoulders */
  cloak?: string;
  sleeve?: string;
  head: Head; arms: Arms; shield: Shield | null;
  /** no shield: a cloak wrapped round the off arm, which takes the blows */
  wrap?: string;
  neck?: string;
}

const pick = <T,>(a: readonly T[], v: number) => a[((v % a.length) + a.length) % a.length]!;

/** What each people throws or shoots in a skirmish. Britons and Judaeans the sling, the East and
 *  the steppe the bow, Germans the spear thrown, legionaries the pilum (a spear here), the
 *  streets stones (thrown as a sling is). HISTORY has the sources. */
const MISSILE: Record<Body, Arms> = { roman: 'spear', legion: 'spear', briton: 'sling', german: 'spear', tough: 'sling', judaean: 'sling', eastern: 'bow', steppe: 'bow' };

/** The kit, with what changes for a rider or a skirmisher: a rider of the section carries the
 *  cavalry's flat oval shield and a spear, not the scutum; a man who shoots carries no shield. */
export function kitOf(look: Look): Kit {
  const k = baseKit(look);
  if (look.ride && (look.body === 'roman' || look.body === 'legion') && k.shield) {
    k.shield = { ...k.shield, k: 'oval' }; k.arms = 'spear';
  }
  if (look.missile) {
    k.arms = MISSILE[look.body];
    if (k.arms === 'bow' || k.arms === 'sling') { k.shield = null; k.wrap = undefined; }
  }
  return k;
}

function baseKit(look: Look): Kit {
  const v = look.v ?? 0;
  switch (look.body) {
    case 'roman': case 'legion': {
      // the section: mail, the red tunic, the galea, the curved scutum, the gladius. The other
      // side in 69 carries the same kit with its own legion's shield: blue here.
      const you = look.mark === 'you', other = look.body === 'legion';
      const bronzeHelm = you || (other && v % 3 === 2);
      return {
        leg: C.skin, legD: C.skinM, foot: C.earthM,
        low: { col: C.red, colD: C.redM, to: 21, straps: true },
        top: C.ironM, topD: C.iron, topH: C.ironL, belt: C.bronzeM,
        head: { k: 'helmet', col: bronzeHelm ? C.bronzeL : C.ironL, colD: bronzeHelm ? C.bronze : C.iron, band: C.bronzeH, cheek: true },
        arms: 'gladius',
        shield: other ? { k: 'scutum', col: C.blueL, colD: C.blue, colH: C.blueH, boss: C.bronzeL } : { k: 'scutum', col: C.redL, colD: C.red, colH: C.redH, boss: you ? C.bronzeH : C.bronzeL },
        neck: look.mark === 'kaeso' ? C.blueL : undefined,
      };
    }
    case 'briton': {
      const bare = v % 2 === 0;
      const legs = pick([[C.olive, C.ochre], [C.earthL, C.ochreD], [C.blue, C.blueL], [C.oliveL, C.olive]], v);
      const sh = pick([[C.oliveM, C.olive], [C.blueD, C.blue], [C.redM, C.red], [C.earth, C.earthL]], v);
      return {
        leg: legs[0]!, legD: legs[1]!, foot: C.earth,
        top: bare ? C.skin : pick([C.blueL, C.oliveL], v >> 1), topD: bare ? C.skinM : C.blueD, belt: C.earthM, torc: true,
        sleeve: C.skinL,
        head: { k: 'hair', col: pick([C.ochreL, C.ochreD, C.ochreH, C.earthL], v), long: true, moust: pick([C.ochreL, C.ochreD, C.ochreH, C.earthL], v) },
        arms: 'sword', shield: { k: 'oval', col: sh[1]!, colD: sh[0]!, boss: C.bronze },
      };
    }
    case 'german': {
      // Chauci and Chatti (Tacitus, Germania 6): few swords, the framea (a spear with a short
      // narrow head), shields painted in chosen colours, little armour, naked or in a short cloak.
      // Every fourth man is a deserter in an auxiliary's mail with a sword (Annals 11.18).
      const deserter = v % 4 === 3;
      const hair = pick([C.ochreH, C.earthL, C.ochreL, C.earthM], v);
      const sh = pick([[C.redM, C.red, C.redH], [C.blueD, C.blue, C.blueH], [C.ochreD, C.ochre, C.ochreH], [C.oliveM, C.olive, C.oliveH]], v);
      if (deserter) return {
        leg: C.earthM, legD: C.earthD, foot: C.earthD,
        low: { col: C.stoneD, colD: C.earthH, to: 21 },
        top: C.ironM, topD: C.iron, topH: C.ironL, belt: C.earthM, sleeve: C.skinL,
        head: { k: 'hair', col: C.earthM, long: false, beard: C.earthM },
        arms: 'sword', shield: { k: 'oval', col: C.olive, colD: C.oliveM, boss: C.ironL },
      };
      const cloak = v % 4 === 1;
      return {
        leg: pick([C.earth, C.skin, C.oliveM], v), legD: pick([C.earthM, C.skinM, C.oliveD], v), foot: C.earthM,
        top: v % 4 === 2 ? C.earthL : C.skin, topD: v % 4 === 2 ? C.earth : C.skinM, belt: C.earthM,
        cloak: cloak ? C.olive : undefined, sleeve: C.skinL,
        head: { k: 'hair', col: hair, long: true, beard: hair },
        arms: 'spear', shield: { k: 'board', col: sh[1]!, colD: sh[0]!, colH: sh[2], boss: C.ironY },
      };
    }
    case 'tough': {
      // the streets of Rome in 48: carters and hired men, tunics, cudgels and knives, a cloak
      // wrapped round the arm for a shield. Judgement, not sourced.
      const tunic = pick([[C.stoneL, C.stone], [C.ochreL, C.ochre], [C.earthL, C.earth], [C.redL, C.red]], v);
      return {
        leg: C.skin, legD: C.skinM, foot: C.earth,
        low: { col: tunic[0]!, colD: tunic[1]!, to: 22 },
        top: tunic[0]!, topD: tunic[1]!, belt: C.earthM, sleeve: C.skin,
        head: { k: 'hair', col: pick([C.earthM, C.earthD, C.earthL, C.ironX], v), long: false, beard: v % 3 === 1 ? C.earthM : undefined },
        arms: v % 2 ? 'knife' : 'club', shield: null, wrap: v % 2 ? pick([C.stoneD, C.earthL], v >> 1) : undefined,
      };
    }
    case 'judaean': {
      // Judaea under Cumanus and Felix: the crowd, and the daggermen with the knife under the
      // cloak (Josephus, Jewish War 2.254-257). The dress is judgement, not sourced.
      const tunic = pick([[C.marble, C.stone], [C.stoneL, C.stoneD], [C.dust, C.ochreL], [C.earthL, C.earth]], v);
      const daggerman = v % 4 === 3;
      return {
        leg: C.skinM, legD: C.skinD, foot: C.earth,
        low: { col: tunic[0]!, colD: tunic[1]!, to: 25 },
        top: tunic[0]!, topD: tunic[1]!, belt: pick([C.blue, C.earthM, C.redM], v), sleeve: tunic[0]!,
        cloak: daggerman ? C.earthM : v % 2 ? C.blueD : undefined,
        head: daggerman ? { k: 'cloth', col: C.earthM, colD: C.earthD, beard: C.earthD }
          : v % 4 === 1 ? { k: 'cloth', col: C.marble, colD: C.stone, beard: C.earthM }
            : { k: 'hair', col: C.earthD, long: false, beard: C.earthM },
        arms: daggerman || v % 4 === 0 ? 'knife' : 'club', shield: null, wrap: daggerman ? undefined : C.stoneD,
      };
    }
    case 'eastern': {
      // Armenians and Iberians: trousers, a belted tunic with sleeves, a soft cap; spears and
      // swords, small round shields; the nobles in scale. The dress is judgement, not sourced.
      const noble = v % 4 === 3;
      const trousers = pick([[C.red, C.redM], [C.blue, C.blueD], [C.ochre, C.ochreD], [C.earthL, C.earth]], v);
      const tunic = pick([[C.ochreL, C.ochre], [C.oliveL, C.olive], [C.blueL, C.blue], [C.redL, C.red]], v + 1);
      return {
        leg: trousers[0]!, legD: trousers[1]!, foot: C.earthM,
        low: noble ? { col: C.bronze, colD: C.bronzeM, to: 23, scale: C.bronzeD } : { col: tunic[0]!, colD: tunic[1]!, to: 22 },
        top: noble ? C.bronze : tunic[0]!, topD: noble ? C.bronzeM : tunic[1]!, scale: noble ? C.bronzeD : undefined,
        belt: C.earthM, sleeve: tunic[0]!,
        head: noble ? { k: 'conical', col: C.ironL, colD: C.iron, hair: C.earthD, beard: C.earthD }
          : { k: 'cap', col: pick([C.redH, C.ochreH, C.stoneL], v), colD: pick([C.redL, C.ochreL, C.stone], v), beard: C.earthD, hair: C.earthD },
        arms: v % 2 ? 'sword' : 'spear',
        shield: v % 4 === 1 ? { k: 'round', col: C.ochreL, colD: C.ochre, boss: C.bronze } : null,
      };
    }
    case 'steppe': {
      // the Bosporus in 49, Mithridates' allies from the steppe: long coats of scale on some,
      // trousers, conical caps or helmets, the long lance on foot. Judgement, not sourced.
      const scale = v % 3 !== 2;
      return {
        leg: pick([C.earth, C.oliveM, C.redM], v), legD: pick([C.earthM, C.oliveD, C.redD], v), foot: C.earthD,
        low: scale ? { col: v % 2 ? C.ironL : C.bronze, colD: v % 2 ? C.iron : C.bronzeM, to: 24, scale: v % 2 ? C.iron : C.bronzeD } : { col: C.earthH, colD: C.earthL, to: 24 },
        top: scale ? (v % 2 ? C.ironL : C.bronze) : C.earthH, topD: scale ? (v % 2 ? C.iron : C.bronzeM) : C.earthL,
        scale: scale ? (v % 2 ? C.iron : C.bronzeD) : undefined, belt: C.earthM, sleeve: C.earthH,
        head: v % 2 ? { k: 'conical', col: C.ironL, colD: C.iron, hair: C.ochreL } : { k: 'conical', col: C.earthL, colD: C.earth, hair: C.ochre, beard: C.ochre },
        arms: v % 4 === 2 ? 'sword' : 'spear', shield: null,
      };
    }
  }
}

/** Pose parameters: torso lean, legs, weapon arm, shield. */
const POSE: Record<Exclude<Pose, 'down'>, { lean: number; legs: 'stand' | 'step' | 'wide' | 'back'; arm: 'low' | 'thrust'; shield: 'front' | 'up' | 'back' | 'low' }> = {
  stand: { lean: 0, legs: 'stand', arm: 'low', shield: 'front' },
  step: { lean: 1, legs: 'step', arm: 'low', shield: 'front' },
  strike: { lean: 1, legs: 'step', arm: 'thrust', shield: 'back' },
  block: { lean: 0, legs: 'wide', arm: 'low', shield: 'up' },
  hit: { lean: -2, legs: 'back', arm: 'low', shield: 'low' },
};

function head(b: Px, h: Head, hx: number, look: Look) {
  rect(b, hx + 2, 8, 4, 5, C.skinL); rect(b, hx + 2, 8, 1, 5, C.skin); // face
  put(b, hx + 4, 9, C.line); // the eye
  const beard = (col: string | undefined) => { if (col) { rect(b, hx + 3, 11, 3, 2, col); put(b, hx + 5, 10, col); put(b, hx + 3, 10, col); } };
  if (h.k === 'helmet') {
    // the named men: Celer's grey beard, Varro's black one
    if (look.mark === 'celer') beard(C.steel);
    if (look.mark === 'varro') beard(C.earthD);
    beard(look.beard);
    rect(b, hx - 1, 4, 7, 4, h.col); rect(b, hx - 1, 4, 2, 4, h.colD); rect(b, hx, 3, 5, 1, h.col); put(b, hx + 2, 2, C.bronzeH);
    rect(b, hx - 1, 7, 8, 1, h.band); // brow band and peak
    rect(b, hx - 2, 8, 3, 2, h.colD); // neck guard
    if (h.cheek) rect(b, hx + 1, 8, 2, 4, h.col); // cheek piece
  } else if (h.k === 'hair') {
    if (h.long) { rect(b, hx - 1, 3, 7, 5, h.col); rect(b, hx - 2, 5, 3, 7, h.col); rect(b, hx, 2, 4, 1, h.col); put(b, hx + 6, 5, h.col); }
    else { rect(b, hx - 1, 4, 7, 4, h.col); rect(b, hx, 3, 5, 1, h.col); rect(b, hx - 1, 8, 2, 2, h.col); }
    if (h.moust) { rect(b, hx + 3, 10, 3, 1, h.moust); put(b, hx + 5, 11, h.moust); put(b, hx + 3, 11, h.moust); }
    beard(h.beard);
  } else if (h.k === 'cloth') {
    // a headcloth falling to the shoulders behind
    beard(h.beard);
    rect(b, hx - 1, 4, 7, 4, h.col); rect(b, hx, 3, 5, 1, h.col); rect(b, hx - 2, 6, 4, 7, h.col); rect(b, hx - 2, 6, 1, 7, h.colD);
    rect(b, hx + 1, 8, 1, 4, h.col); rect(b, hx - 1, 7, 7, 1, h.colD);
  } else if (h.k === 'cap') {
    // a soft cap, its crown folded forward; hair at the neck
    beard(h.beard);
    if (h.hair) rect(b, hx - 1, 7, 3, 4, h.hair);
    rect(b, hx - 1, 4, 7, 4, h.col); rect(b, hx - 1, 4, 2, 4, h.colD); rect(b, hx, 3, 5, 1, h.col); rect(b, hx + 2, 2, 3, 1, h.col); put(b, hx + 5, 2, h.colD); put(b, hx + 6, 3, h.colD);
    rect(b, hx - 1, 7, 2, 4, h.colD); // the flap at the neck
  } else {
    // a conical cap or helmet, hair long behind
    beard(h.beard);
    if (h.hair) rect(b, hx - 2, 7, 3, 5, h.hair);
    rect(b, hx - 1, 5, 7, 3, h.col); rect(b, hx - 1, 5, 2, 3, h.colD); rect(b, hx, 4, 5, 1, h.col); rect(b, hx + 1, 3, 3, 1, h.col); put(b, hx + 2, 2, h.col); put(b, hx + 2, 1, h.colD);
    rect(b, hx - 1, 7, 7, 1, h.colD);
  }
}

/** A line of single pixels from one point to another. */
export function line(b: Px, x0: number, y0: number, x1: number, y1: number, col: string) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) put(b, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), col);
}
/** A bow, held low in front, or drawn: the bow arm out, the string to the cheek, the arrow on it. */
function bow(b: Px, t: number, drawn: boolean, arm: string) {
  const bx = drawn ? t + 11 : t + 8, top = drawn ? 9 : 11;
  const curve = [0, 1, 1, 2, 2, 2, 2, 1, 1, 0];
  curve.forEach((d, i) => put(b, bx + d, top + i, C.earthL));
  if (drawn) {
    rect(b, t + 4, 14, 7, 1, arm); // the bow arm, out
    line(b, bx, top, t + 5, 13, C.stoneL); line(b, t + 5, 13, bx, top + 9, C.stoneL); // the string pulled back
    rect(b, t + 5, 13, 9, 1, C.earthH); put(b, t + 14, 13, C.steel); // the arrow
  } else {
    rect(b, t + 5, 15, 3, 2, arm); rect(b, bx, top, 1, 10, C.stoneL); // the bow arm and the string
    for (const [i, d] of curve.entries()) put(b, bx + d, top + i, C.earthL);
  }
}
/** A sling: hanging from the hand, or whirled above the head with the stone in it. */
function sling(b: Px, ax: number, whirl: boolean, arm: string) {
  if (whirl) {
    rect(b, ax + 1, 9, 2, 6, arm); put(b, ax + 1, 8, C.skinL); put(b, ax + 2, 8, C.skinL);
    put(b, ax + 3, 7, C.earthH); put(b, ax + 4, 6, C.earthH); put(b, ax + 5, 6, C.earthH); put(b, ax + 6, 7, C.earthH);
    rect(b, ax + 6, 8, 2, 2, C.stoneD);
  } else {
    rect(b, ax + 1, 15, 2, 4, arm); put(b, ax + 1, 18, C.skinL); put(b, ax + 2, 18, C.skinL);
    put(b, ax + 2, 19, C.earthH); put(b, ax + 2, 20, C.earthH); put(b, ax + 3, 21, C.earthH); rect(b, ax + 3, 22, 2, 2, C.stoneD);
  }
}

/** One figure, in one pose, facing right, feet on row FOOT. */
export function figure(look: Look, pose: Pose): Px {
  const b = buf();
  const k = kitOf(look);
  const tint = () => { const T = look.tone; if (T) b.c = b.c.map((c) => (c === C.skinM ? T[0] : c === C.skin ? T[1] : c === C.skinL ? T[2] : c)); };
  if (pose === 'down') { lying(b, k); tint(); outline(b); return b; }
  const p = POSE[pose], L = p.lean;
  // a cloak hangs behind first, so all else is in front of it
  const t = 10 + L; // the torso's left edge
  if (k.cloak) { rect(b, t - 2, 12, 3, 9, k.cloak); rect(b, t - 1, 21, 2, 1, k.cloak); }
  // legs
  const legs: number[] = p.legs === 'stand' ? [11, 14] : p.legs === 'step' ? [10, 16] : p.legs === 'wide' ? [9, 16] : [9, 13];
  legs.forEach((x, i) => {
    rect(b, x, 22, 2, 5, i === 0 ? k.legD : k.leg);
    rect(b, x, 27, 2, 2, k.foot); put(b, x + 2, 28, k.foot);
  });
  // below the belt
  if (k.low) {
    const to = k.low.to, w = to > 22 ? 8 : 7, x0 = to > 22 ? t - 1 : t;
    rect(b, x0, 20, w, to - 19, k.low.col); rect(b, x0, to, w, 1, k.low.colD);
    if (k.low.scale) for (let y = 21; y < to; y += 2) for (let x = x0 + ((y >> 1) % 2); x < x0 + w; x += 2) put(b, x, y, k.low.scale);
    if (k.low.straps) { for (const x of [t + 3, t + 4]) rect(b, x, 20, 1, 3, C.bronzeM); }
  } else rect(b, t, 19, 7, 3, k.leg); // trousers to the belt
  // the body
  rect(b, t, 13, 7, 6, k.top); rect(b, t, 13, 1, 6, k.topD);
  if (k.topH) rect(b, t, 13, 7, 2, k.topH);
  if (k.scale) for (let y = 14; y < 19; y += 2) for (let x = t + ((y >> 1) % 2); x < t + 7; x += 2) put(b, x, y, k.scale);
  if (k.top === C.skin) put(b, t + 4, 15, C.skinM);
  if (k.belt) { rect(b, t, 19, 7, 1, k.belt); if (k.belt === C.bronzeM) put(b, t + 5, 19, C.bronzeH); }
  if (k.torc) rect(b, t + 2, 12, 4, 1, C.bronzeL);
  const hx = t + 1;
  head(b, k.head, hx, look);
  if (k.neck) { rect(b, hx + 1, 12, 6, 1, k.neck); rect(b, hx, 13, 1, 3, k.neck); put(b, hx + 6, 12, C.blue); }
  // the weapon arm and weapon
  const ax = t + 4, arm = k.sleeve ?? C.skin;
  if (k.arms === 'bow') bow(b, t, p.arm === 'thrust', arm);
  else if (k.arms === 'sling') sling(b, ax, p.arm === 'thrust', arm);
  else if (p.arm === 'thrust') {
    rect(b, ax, 15, 5, 2, arm); put(b, ax + 4, 16, C.skinL);
    if (k.arms === 'spear') { rect(b, ax - 6, 15, 17, 1, C.earthL); rect(b, ax + 11, 15, 3, 1, C.steel); put(b, ax + 11, 14, C.ironL); put(b, ax + 11, 16, C.ironL); }
    else if (k.arms === 'club') { rect(b, ax + 5, 14, 5, 2, C.earthL); rect(b, ax + 9, 13, 2, 3, C.earth); }
    else {
      const n = k.arms === 'gladius' ? 5 : k.arms === 'sword' ? 7 : 2;
      put(b, ax + 5, 15, C.bronzeM); put(b, ax + 5, 16, C.bronzeM);
      rect(b, ax + 6, 15, n, 1, C.steel); put(b, ax + 6, 16, C.ironL);
    }
  } else {
    rect(b, ax + 1, 15, 2, 4, arm); put(b, ax + 1, 18, C.skinL); put(b, ax + 2, 18, C.skinL);
    // the spear held upright in front of the body, its butt on the ground
    if (k.arms === 'spear') { rect(b, ax + 2, -1, 1, 29, C.earthL); rect(b, ax + 2, -4, 1, 3, C.steel); put(b, ax + 1, -2, C.ironL); put(b, ax + 3, -2, C.ironL); }
    else if (k.arms === 'club') { put(b, ax + 3, 18, C.earthL); put(b, ax + 4, 19, C.earthL); put(b, ax + 5, 20, C.earth); put(b, ax + 6, 20, C.earth); put(b, ax + 5, 21, C.earth); }
    else {
      const n = k.arms === 'gladius' ? 4 : k.arms === 'sword' ? 6 : 2;
      rect(b, ax + 3, 18, n, 1, C.steel); put(b, ax + 2, 18, C.bronzeM);
    }
  }
  // the shield, in front
  const sh = k.shield;
  const sx = t + (p.shield === 'back' ? 5 : p.shield === 'up' ? 8 : 7), sy = p.shield === 'up' ? 10 : p.shield === 'low' ? 15 : 12;
  if (sh?.k === 'scutum') {
    // the scutum's curved board seen from the side
    rect(b, sx, sy, 3, 13, sh.col); rect(b, sx + 2, sy, 1, 13, sh.colH ?? sh.col); rect(b, sx, sy, 1, 13, sh.colD);
    rect(b, sx, sy, 3, 1, C.bronzeH); rect(b, sx, sy + 12, 3, 1, C.bronzeH);
    rect(b, sx + 2, sy + 5, 2, 3, sh.boss);
  } else if (sh?.k === 'oval') {
    rect(b, sx, sy + 1, 3, 11, sh.col); rect(b, sx + 1, sy, 1, 13, sh.col); rect(b, sx, sy + 1, 1, 11, sh.colD);
    rect(b, sx + 1, sy + 4, 2, 5, sh.boss); put(b, sx + 2, sy + 6, C.bronzeH);
  } else if (sh?.k === 'board') {
    // a flat board, painted: a light stripe on its face
    rect(b, sx, sy, 3, 12, sh.col); rect(b, sx, sy, 1, 12, sh.colD); rect(b, sx + 2, sy + 1, 1, 10, sh.colH ?? sh.col);
    rect(b, sx + 1, sy + 5, 2, 2, sh.boss);
  } else if (sh?.k === 'round') {
    rect(b, sx, sy + 2, 3, 7, sh.col); rect(b, sx + 1, sy + 1, 1, 9, sh.col); rect(b, sx, sy + 2, 1, 7, sh.colD); put(b, sx + 2, sy + 5, sh.boss);
  } else if (k.wrap) {
    // the cloak wound round the forearm, up when it takes a blow
    if (p.shield === 'up') rect(b, sx, sy + 1, 3, 5, k.wrap); else rect(b, t + 6, 15, 2, 5, k.wrap);
  } else if (p.shield === 'up') {
    rect(b, t + 6, 11, 2, 5, arm); // the off arm raised
  }
  tint();
  outline(b);
  return b;
}

/** A man down: on his back on the ground, the shield fallen across his legs. He lies still. */
function lying(b: Px, k: Kit) {
  const y = 25;
  rect(b, 3, y + 1, 7, 2, k.low && k.low.to > 22 ? k.low.col : k.leg); // legs
  rect(b, 10, y, 7, 3, k.top); // body
  rect(b, 17, y, 4, 3, C.skinL); // head
  const h = k.head;
  if (h.k === 'helmet') rect(b, 18, y - 1, 5, 2, h.col);
  else if (h.k === 'hair') rect(b, 19, y - 1, 4, h.long ? 4 : 3, h.col);
  else rect(b, 19, y - 1, 4, 3, h.col);
  const sh = k.shield;
  if (sh) { rect(b, 4, y - 1, 9, 2, sh.col); rect(b, 4, sh.k === 'scutum' ? y - 1 : y, 9, 1, sh.k === 'scutum' ? (sh.colH ?? sh.col) : sh.colD); }
  else if (k.arms === 'spear') rect(b, 1, y + 3, 24, 1, C.earthL);
  else if (k.cloak || k.wrap) rect(b, 6, y + 2, 8, 1, k.cloak ?? k.wrap!);
}

/** Mirror a figure, to face left. */
export function mirror(p: Px): Px {
  const c = new Array(p.c.length).fill(null);
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) c[y * p.w + (p.w - 1 - x)] = p.c[y * p.w + x];
  return { w: p.w, h: p.h, c };
}
