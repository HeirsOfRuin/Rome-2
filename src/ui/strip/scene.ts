// The battle strip's scene and clips (docs/FRAME-battle-strip.md): the ground, where the men stand
// for each kind of fight, and the told events turned into short runs of frames. Pure: a Strip in,
// frames and pixels out, so the tests and the contact sheet use the same code as the screen.
//
// The view is from the side. The section stands on the left facing right, the enemy on the right.
// A line fight is three files deep in the picture (three rows, back to front), each file's front
// man engaged; a close fight is knots across the width; a single fight is two men alone with the
// section watching; a skirmish is loose and wide, with men who throw and shoot; a mounted fight
// is riders on both sides.

import type { Strip, StripEvent } from '../../game/strip';
import { figure, mirror, FOOT, C, type Body, type Look, type Pose, type Px } from './figure';
import { rider, RFOOT } from './rider';
import { chariot, CFOOT } from './chariot';

export const W = 400, H = 160;
/** One frame is held this long; an event is about five frames (FRAME section 3: about 1.5 s). */
export const FRAME_MS = 250;

export interface Actor {
  id: string; look: Look; x: number; y: number; face: 1 | -1; pose: Pose; gone?: boolean;
  /** a thing in the air, not a man: an arrow, a sling stone or a thrown spear, flying `face`-ward */
  shot?: 'arrow' | 'stone' | 'spear';
}
export type Frame = Actor[];

const ROWS = [97, 112, 127, 143]; // feet, back row to front
const GAP = 21, RIDE_GAP = 30; // two men engaged, shield to shield; two riders
const you = (f: Frame) => f.find((a) => a.id === 'you')!;
/** The other side: every body but the section's (the civil war's other legion included). */
const theirs = (a: Actor) => !a.shot && a.look.body !== 'roman';
const ours = (a: Actor) => !a.shot && a.look.body === 'roman';
/** Who the enemy is, drawn: one body for each set (FRAME section 4). */
export const FOE_BODY: Record<Strip['foe'], Body> = {
  britons: 'briton', germans: 'german', toughs: 'tough', judaeans: 'judaean', easterns: 'eastern', steppe: 'steppe', legion: 'legion',
};
const clone = (f: Frame): Frame => f.map((a) => ({ ...a, look: { ...a.look } }));

/** Where everyone stands when the screen opens. Mates are the living men of the section, those
 *  the events name first, so a man who covers or falls is on screen. */
export function opening(s: Strip): Frame {
  const named = new Set<number>();
  for (const e of s.events) {
    if (e.t === 'cover' || e.t === 'fallen') named.add(e.who);
    if (e.t === 'ex' && e.saved !== null && e.saved >= 0) named.add(e.saved);
  }
  const order = [...named, ...s.mates.map((_, i) => i)].filter((i, k, a) => i >= 0 && a.indexOf(i) === k && s.mates[i]?.alive);
  const mate = (k: number): Actor | null => {
    const i = order[k];
    if (i === undefined) return null;
    return { id: `m${i}`, look: { body: 'roman', mark: s.mates[i]!.mark, ride: s.kind === 'mounted' }, x: 0, y: 0, face: 1, pose: 'stand' };
  };
  let foeN = 0;
  const body = FOE_BODY[s.foe];
  const ride = s.kind === 'mounted';
  const car = (x: number, y: number, missile: boolean): Actor => { const a = foe(x, y, missile); a.look = { ...a.look, chariot: true }; return a; };
  const foe = (x: number, y: number, missile = false): Actor => ({ id: `f${foeN}`, look: { body, v: foeN++, ride, missile }, x, y, face: -1, pose: 'stand' });
  const me: Actor = { id: 'you', look: { body: 'roman', mark: 'you', ride, ...s.me }, x: 0, y: 0, face: 1, pose: 'stand' };
  // men of the section first, then men of the other sections: the legion beyond his own eight
  let k = 0, r = 0;
  const ours = (x: number, y: number, missile = false): Actor[] => {
    const m = mate(k++);
    const a: Actor = m ? { ...m, x, y } : { id: `r${r++}`, look: { body: 'roman', ride }, x, y, face: 1, pose: 'stand' };
    if (missile) a.look = { ...a.look, missile: true };
    return [a];
  };
  const [R0, R1, R2, R3] = ROWS as [number, number, number, number];
  const f: Frame = [];
  if (s.kind === 'line') {
    // the two lines meet across the band: four rows deep in the picture, each with men behind
    f.push(...ours(186, R1), ...ours(169, R1), ...ours(182, R2), ...ours(165, R2), ...ours(173, R3));
    f.push(...ours(194, R0), ...ours(177, R0), ...ours(160, R0), ...ours(148, R2), ...ours(152, R1));
    f.push({ ...me, x: 190, y: R3 });
    for (const [x, y] of [[211, R3], [228, R3], [203, R2], [220, R2], [238, R2], [207, R1], [224, R1], [215, R0], [232, R0], [250, R1], [256, R3]] as const) f.push(foe(x, y));
    for (const [x, y] of [[96, R0], [80, R1], [64, R0], [112, R1]] as const) f.push(...ours(x, y)); // the reserve
    // their crowd; Britons have a chariot standing off behind it
    for (const [x, y] of [[300, R0], [318, R1], [336, R0], [352, R2], [372, R1]] as const) if (!(body === 'briton' && x === 336)) f.push(foe(x, y));
    if (body === 'briton') f.push(car(366, R0 - 6, false));
  } else if (s.kind === 'close') {
    // knots across the ground
    f.push(...ours(90, R1), foe(111, R1), ...ours(250, R0), foe(271, R0), foe(287, R0));
    f.push(...ours(300, R2), foe(321, R2), ...ours(150, R2), foe(171, R2), ...ours(60, R3));
    f.push({ ...me, x: 196, y: R3 }, foe(217, R3), foe(352, R1), foe(372, R0));
  } else if (s.kind === 'single') {
    // two men alone; the section watches from the left, theirs from the right
    for (const [x, y] of [[60, R1], [76, R2], [92, R1], [52, R3], [108, R2], [124, R1], [84, R0]] as const) f.push(...ours(x, y));
    f.push({ ...me, x: 190, y: R3 }, foe(211, R3));
    for (const [x, y] of [[296, R1], [314, R2], [330, R1], [348, R0], [344, R3]] as const) f.push(foe(x, y));
  } else if (s.kind === 'mounted') {
    // riders: the section with the ala on the left, their horse on the right; in the East and on
    // the steppe some of theirs are archers
    // (a horse is twice a man's height: the rows sit lower so the riders keep to the ground)
    const archers = body === 'eastern' || body === 'steppe';
    const [M0, M1, M2, M3] = [108, 123, 138, 154] as const;
    f.push(...ours(118, M0), ...ours(84, M1), ...ours(140, M2), ...ours(46, M2));
    f.push({ ...me, x: 180, y: M3 }, foe(180 + RIDE_GAP, M3));
    // British horse rides with the chariots (Caesar, Gallic War 4.33: the two fight together)
    for (const [x, y, m] of [[262, M0, archers], [300, M1, false], [340, M2, archers], [372, M0, archers]] as const)
      f.push(body === 'briton' && (x === 300 || x === 372) ? car(x === 300 ? 304 : 356, y, true) : foe(x, y, m));
  } else {
    // a skirmish: loose and wide; the men behind throw and shoot
    f.push(...ours(80, R0, true), ...ours(128, R1, true), ...ours(52, R2, true), ...ours(110, R3));
    f.push({ ...me, x: 176, y: R3 }, foe(203, R3));
    for (const [x, y, m] of [[262, R0, true], [244, R1, false], [306, R1, true], [338, R2, true], [362, R0, false]] as const)
      f.push(body === 'briton' && x === 338 ? car(350, y, true) : foe(x, y, m));
  }
  // draw back to front
  return f.sort((a, b) => a.y - b.y);
}

/** The enemy facing a man: the nearest living foe on his right in his row. */
function facing(f: Frame, a: Actor): Actor | undefined {
  // a chariot is never the man in front: it throws from the back and stands off (chariot.ts)
  return f.filter((o) => theirs(o) && !o.look.chariot && !o.gone && o.pose !== 'down' && o.y === a.y && o.x > a.x)
    .sort((p, q) => p.x - q.x)[0];
}
const set = (f: Frame, id: string | undefined, d: Partial<Actor>) => { const a = f.find((x) => x.id === id); if (a) Object.assign(a, d); };

/** The frames of one event, starting from `f` (not changed). The last frame is where it holds. */
export function act(f0: Frame, e: StripEvent): Frame[] {
  const out: Frame[] = [];
  const f = clone(f0);
  // in a skirmish or a fight on horseback the men behind loose at each exchange and cover: a
  // volley across the gap, which falls between the lines
  const shooters = e.t === 'ex' || e.t === 'cover' ? f.filter((a) => a.look.missile && !a.gone && a.pose !== 'down') : [];
  let tick = 0;
  const volley = () => {
    tick++;
    for (let i = f.length - 1; i >= 0; i--) {
      const a = f[i]!;
      if (!a.shot) continue;
      a.x += a.face * 36; a.y += tick === 3 ? 3 : 0;
      if (tick >= 4) f.splice(i, 1);
    }
    if (tick === 1) for (const a of shooters) {
      a.pose = 'strike';
      const shot: Actor['shot'] = a.look.chariot || a.look.body === 'roman' || a.look.body === 'legion' || a.look.body === 'german' ? 'spear' : a.look.body === 'eastern' || a.look.body === 'steppe' ? 'arrow' : 'stone';
      f.push({ id: `s${a.id}`, look: a.look, x: a.x + a.face * 12, y: a.y - (a.look.ride ? 26 : 16), face: a.face, pose: 'stand', shot });
    }
    if (tick === 2) for (const a of shooters) a.pose = 'stand';
  };
  const push = () => { out.push(clone(f)); if (shooters.length) volley(); };
  const me = you(f), foe = facing(f, me);
  const GAP_ = me.look.ride ? RIDE_GAP : GAP;
  const home = { me: me.x, foe: foe?.x };
  const back = () => { set(f, 'you', { x: home.me, pose: 'stand' }); if (foe && foe.pose !== 'down' && !foe.gone) set(f, foe.id, { x: home.foe, pose: 'stand' }); };
  if (e.t === 'ex') {
    if (e.won) {
      set(f, 'you', { pose: 'step', x: home.me + 2 }); push();
      set(f, 'you', { pose: 'strike', x: home.me + 3 }); if (foe) set(f, foe.id, { pose: e.theirs === 'guard' ? 'block' : 'strike' }); push();
      if (foe) set(f, foe.id, { pose: 'hit', x: home.foe! + 2 }); push();
      if (foe && e.big) { set(f, foe.id, { x: home.foe! + 6 }); push(); }
      else push();
      // he has gained a step; the man in front stands off, further after a big blow
      set(f, 'you', { pose: 'stand', x: home.me + 2 }); if (foe) set(f, foe.id, { pose: 'stand', x: home.me + 2 + GAP_ + (e.big ? 4 : 0) }); push();
    } else {
      if (foe) set(f, foe.id, { pose: 'step', x: home.foe! - 2 }); push();
      if (foe) set(f, foe.id, { pose: 'strike', x: home.foe! - 3 }); set(f, 'you', { pose: e.mine === 'guard' ? 'block' : 'strike' }); push();
      if (e.saved !== null) {
        // a man of the section took the blow for him: he steps in from behind and strikes
        const saver = f.find((a) => a.id === `m${e.saved}`) ?? f.find((a) => ours(a) && a.id !== 'you' && a.pose !== 'down');
        if (saver) set(f, saver.id, { pose: 'strike', x: saver.x + 6 });
        if (foe) set(f, foe.id, { pose: 'hit', x: home.foe! }); set(f, 'you', { pose: 'block' }); push(); push();
        if (saver) set(f, saver.id, { pose: 'stand', x: saver.x - 6 });
      } else {
        set(f, 'you', { pose: 'hit', x: home.me - 2 }); push();
        set(f, 'you', { pose: 'block', x: home.me - (e.big ? 5 : 2) }); push();
      }
      set(f, 'you', { pose: 'stand', x: home.me - 2 }); if (foe) set(f, foe.id, { pose: 'stand', x: home.me - 2 + GAP_ }); push();
    }
  } else if (e.t === 'cover') {
    const m = f.find((a) => a.id === `m${e.who}`);
    const mf = m && facing(f, m);
    if (m && mf) {
      set(f, mf.id, { pose: 'step', x: mf.x - 2 }); push();
      set(f, mf.id, { pose: 'strike', x: mf.x - 1 }); set(f, m.id, { pose: e.ok ? 'block' : 'hit' }); push();
      set(f, 'you', { pose: 'strike' }); push();
      if (e.died) { set(f, m.id, { pose: 'down' }); push(); }
      else { set(f, m.id, { pose: e.ok ? 'stand' : 'block' }); set(f, mf.id, { pose: 'hit', x: mf.x + 2 }); push(); }
      set(f, 'you', { pose: 'stand' }); set(f, mf.id, { pose: 'stand' }); push();
    } else push();
  } else if (e.t === 'fallen') {
    const m = f.find((a) => a.id === `m${e.who}`);
    const mf = m && facing(f, m);
    if (m) {
      if (mf) { set(f, mf.id, { pose: 'strike', x: mf.x - 2 }); push(); }
      set(f, m.id, { pose: 'hit' }); push();
      set(f, m.id, { pose: 'down' }); if (mf) set(f, mf.id, { pose: 'stand', x: mf.x }); push(); push();
    } else push();
  } else if (e.t === 'newman') {
    // the man in front driven off; another comes up in his place
    if (foe) { set(f, foe.id, { pose: 'step', x: foe.x + 14, face: 1 }); push(); set(f, foe.id, { gone: true }); }
    const id = `n${f.length}`, v = f.filter((a) => theirs(a)).length;
    const like = (foe ?? f.find(theirs))?.look ?? { body: 'briton' as Body };
    f.push({ id, look: { body: like.body, ride: like.ride, v }, x: (home.foe ?? home.me + GAP_) + 16, y: me.y, face: -1, pose: 'step' }); push();
    set(f, id, { x: home.foe ?? home.me + GAP_ }); push();
    set(f, id, { pose: 'stand' }); push();
  } else if (e.t === 'end') {
    if (e.result === 'decisive' || e.result === 'won') {
      // the enemy gives way: the front men break and go, those behind with them
      for (const a of f) if (theirs(a) && a.pose !== 'down') { a.pose = 'step'; a.face = 1; a.x += 8; }
      push();
      for (const a of f) if (theirs(a) && a.pose !== 'down') a.x += 14;
      for (const a of f) if (ours(a) && a.pose !== 'down') { a.pose = 'step'; a.x += 3; }
      push();
      for (const a of f) if (theirs(a) && a.pose !== 'down') { a.x += 30; if (e.result === 'decisive') a.gone = true; }
      push();
      for (const a of f) if (ours(a) && a.pose !== 'down') a.pose = 'stand';
      push();
    } else if (e.result === 'lost') {
      for (const a of f) if (ours(a) && a.pose !== 'down') { a.pose = 'block'; a.x -= 4; }
      for (const a of f) if (theirs(a) && a.pose !== 'down') { a.pose = 'step'; a.x -= 3; }
      push();
      for (const a of f) if (ours(a) && a.pose !== 'down') a.x -= 6;
      push(); push();
    } else if (e.result === 'down') {
      if (foe) set(f, foe.id, { pose: 'strike', x: (home.foe ?? 0) - 2 }); push();
      set(f, 'you', { pose: 'hit' }); push();
      set(f, 'you', { pose: 'down' }); if (foe) set(f, foe.id, { pose: 'stand' }); push(); push();
    } else { back(); push(); }
  }
  // the volley is over by the time the screen holds: no shot hangs in the air, no one mid-throw
  const hold = out[out.length - 1];
  if (hold && shooters.length) { const h = hold.filter((a) => !a.shot); for (const a of h) if (a.look.missile && a.pose === 'strike') a.pose = 'stand'; out[out.length - 1] = h; }
  return out;
}

/** Every frame of a strip: the opening, then each event's. A screen with no events is the opening. */
export function clip(s: Strip): Frame[] {
  const frames: Frame[] = [opening(s)];
  for (const e of s.events) frames.push(...act(frames[frames.length - 1]!, e));
  return frames;
}

// ---------------------------------------------------------------------------------------------
// Pixels

const RGB = new Map<string, readonly [number, number, number]>();
const hex = (h: string) => { let v = RGB.get(h); if (!v) { v = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)] as const; RGB.set(h, v); } return v; };
const cache = new Map<string, Px>();
function sprite(look: Look, pose: Pose, face: 1 | -1): Px {
  const k = `${look.body}:${look.mark ?? ''}:${look.v ?? 0}:${look.ride ? 'r' : ''}${look.missile ? 'm' : ''}${look.chariot ? 'c' : ''}${look.tone?.[1] ?? ''}${look.beard ?? ''}:${pose}:${face}`;
  let p = cache.get(k);
  if (!p) { p = look.chariot ? chariot(look, pose) : look.ride ? rider(look, pose) : figure(look, pose); if (face < 0) p = mirror(p); cache.set(k, p); }
  return p;
}
/** A small fixed noise, so ground texture is the same on every frame and every device. */
const noise = (x: number, y: number) => (((x * 374761393 + y * 668265263) ^ (x * y)) >>> 0) % 97;

export class Canvas {
  data: Uint8ClampedArray<ArrayBuffer>;
  constructor(public w = W, public h = H) { this.data = new Uint8ClampedArray(new ArrayBuffer(w * h * 4)); }
  px(x: number, y: number, col: string) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const [r, g, b] = hex(col), i = (y * this.w + x) * 4;
    this.data[i] = r; this.data[i + 1] = g; this.data[i + 2] = b; this.data[i + 3] = 255;
  }
  rect(x: number, y: number, w: number, h: number, col: string) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, col); }
  blit(p: Px, x: number, y: number, clipBelow = this.h) {
    for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) { const c = p.c[j * p.w + i]; if (c && y + j < clipBelow) this.px(x + i, y + j, c); }
  }
}

const HORIZON = 62;
/** Sky by place: the Channel's grey-green in the north, warm dust in the East, Italy's blue. */
const SKIES: Record<string, [string, string]> = {
  north: [C.mist, C.mistL], east: [C.fireH, C.dust], italy: [C.blueP, C.mistL], street: [C.mist, C.mistL],
};
function sky(c: Canvas, k: keyof typeof SKIES, to = HORIZON) { const [a, b] = SKIES[k]!; for (let y = 0; y < to; y++) c.rect(0, y, W, 1, y < 34 ? a : b); }
/** A floor of one colour with a fixed speckle of two others. */
function floor(c: Canvas, y0: number, col: string, dark: string, light: string) {
  c.rect(0, y0, W, H - y0, col);
  for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) { const n = noise(x, y); if (n < 6) c.px(x, y, dark); else if (n > 93) c.px(x, y, light); }
}
/** Water from bank to bank, with the light catching its ripples. */
function water(c: Canvas, y0: number, col: string, ripple: string) {
  c.rect(0, y0, W, H - y0, col);
  for (let y = y0 + 2; y < H; y += 4) for (let x = 0; x < W; x++) if (noise(x >> 3, y) < 22) c.px(x, y, ripple);
}
function treeline(c: Canvas, base: number, lo: number, hi: number, cols: [string, string]) {
  for (let x = 0; x < W; x++) { const h = lo + (noise(x >> 2, 1) % (hi - lo)); c.rect(x, base - h, 1, h, x % 7 === 0 ? cols[0] : cols[1]); }
}
/** Firs along a hillside: triangles, the same every frame. */
function firs(c: Canvas, base: number, lo: number, hi: number, col: string, seed: number) {
  for (let x = -6; x < W + 6; x += 4 + (noise(x, seed) % 5)) {
    const h = lo + (noise(x, seed + 9) % (hi - lo));
    for (let j = 0; j < h; j++) { const w = 1 + Math.floor((j * 7) / h); c.rect(x - (w >> 1), base - h + j, w, 1, col); }
  }
}
/** The ground behind the men, by place. */
function ground(c: Canvas, g: Strip['ground']) {
  const g0 = HORIZON + 3;
  switch (g) {
    case 'field': case 'river': case 'reeds':
      sky(c, 'north'); treeline(c, HORIZON, 5, 12, [C.oliveM, C.sea]); c.rect(0, HORIZON, W, 3, C.oliveM);
      if (g === 'field') floor(c, g0, C.olive, C.oliveM, C.oliveL);
      else { water(c, g0, C.sea, C.seaM); if (g === 'reeds') { c.rect(0, 148, W, H - 148, C.earth); for (let x = 0; x < W; x++) if (noise(x, 3) < 20) c.px(x, 148, C.earthM); } }
      return;
    case 'mud': {
      // the tidal flats of the Frisian coast: flat to the sky, the channels full on the flood
      sky(c, 'north', HORIZON + 6); c.rect(0, HORIZON + 4, W, 2, C.seaL);
      for (let x = 0; x < W; x++) if (noise(x >> 3, 5) < 30) c.rect(x, HORIZON + 2, 1, 2, C.seaM); // a far mound
      c.rect(0, HORIZON + 6, W, H - HORIZON - 6, C.earth);
      // long channels of water lying across the mud, the light on them
      for (let y = HORIZON + 6; y < H; y++) for (let x = 0; x < W; x++) {
        const n = noise((x + (y * 3)) >> 5, y >> 3);
        if (n < 30) c.px(x, y, (noise(x >> 2, y) < 12) ? C.seaM : C.sea); else if (noise(x, y) > 94) c.px(x, y, C.earthL);
      }
      return;
    }
    case 'forest':
      // the Chatti's hills, dark with trees
      sky(c, 'north'); firs(c, HORIZON + 2, 20, 34, C.oliveD, 1); firs(c, HORIZON + 2, 10, 18, C.oliveM, 2);
      c.rect(0, HORIZON + 2, W, 1, C.oliveD); floor(c, g0, C.oliveM, C.oliveD, C.olive);
      return;
    case 'street': {
      // Rome by the river: warehouse fronts, doors and windows, tiles, then the paving
      sky(c, 'street', 26);
      c.rect(0, 26, W, 54, C.stone);
      for (let x = 0; x < W; x += 48) {
        c.rect(x, 22, 46, 4, C.redL); c.rect(x, 26, 46, 1, C.red); // the tiles' edge
        c.rect(x + 46, 22, 2, 58, C.stoneD); // the party wall
        c.rect(x + 8, 34, 4, 5, C.ironX); c.rect(x + 30, 34, 4, 5, C.ironX); // windows
        c.rect(x + 16, 54, 12, 26, C.earthM); c.rect(x + 16, 54, 12, 1, C.stoneD); c.rect(x + 22, 54, 1, 26, C.earthD); // the door
      }
      c.rect(0, 78, W, 2, C.stoneD);
      c.rect(0, 80, W, H - 80, C.stoneD);
      for (let y = 80; y < H; y += 5) { c.rect(0, y, W, 1, C.earthH); for (let x = (y % 10 ? 0 : 7); x < W; x += 14) c.rect(x, y, 1, 5, C.earthH); }
      return;
    }
    case 'town':
      // Judaea: flat roofs of limestone, a hot sky, dust
      sky(c, 'east', 80);
      for (let x = 0; x < W; x += 34) {
        const top = 40 + (noise(x, 2) % 14);
        c.rect(x, top, 32, 80 - top, C.stoneL); c.rect(x, top, 32, 2, C.marble); c.rect(x + 32, top, 2, 80 - top, C.stoneD);
        c.rect(x + 12, top + 10, 4, 6, C.earthM); if (noise(x, 4) % 2) c.rect(x + 22, top + 10, 4, 6, C.earthM);
      }
      floor(c, 80, C.ochreH, C.ochreL, C.dust);
      return;
    case 'hills':
      // Armenia: mountains with snow on them, then dry upland
      sky(c, 'east');
      for (let x = 0; x < W; x++) {
        const tri = (p: number, o: number) => Math.abs(((x + o) % p) - p / 2) * 2 / p; // 0..1
        const h = Math.round(12 + 30 * Math.max(1 - tri(150, 40), 0.7 * (1 - tri(90, 10))));
        c.rect(x, HORIZON - h, 1, h, C.seaM); if (h > 32) c.rect(x, HORIZON - h, 1, Math.min(6, h - 32), C.marble);
      }
      c.rect(0, HORIZON, W, 3, C.ochre); floor(c, g0, C.ochreL, C.ochre, C.ochreH);
      return;
    case 'steppe':
      // the steppe above the Bosporus: low horizon, dry grass to the end of the world
      sky(c, 'east', HORIZON + 8); c.rect(0, HORIZON + 6, W, 2, C.oliveH);
      floor(c, HORIZON + 8, C.oliveP, C.oliveH, C.dust);
      return;
  }
}
const WADE = 4;
/** Grounds where the men stand in water to the knee. */
const WADING = new Set<Strip['ground']>(['river', 'mud']);
/** Reeds in front of the men: thin stalks, olive and ochre, the same every frame. */
function reeds(c: Canvas) {
  for (let x = 2; x < W; x += 3 + (noise(x, 9) % 6)) {
    const h = 10 + (noise(x, 11) % 14), col = noise(x, 12) % 3 === 0 ? C.ochre : noise(x, 12) % 3 === 1 ? C.olive : C.oliveL;
    c.rect(x, 156 - h, 1, h, col);
    if (noise(x, 13) < 25) { c.px(x - 1, 156 - h, col); c.rect(x, 156 - h - 3, 1, 3, C.earthL); }
  }
}

/** A thing in the air: an arrow, a sling stone, a thrown spear, pointing the way it flies. */
function shot(c: Canvas, a: Actor) {
  const x = Math.round(a.x), y = a.y, d = a.face;
  if (a.shot === 'stone') { c.rect(x - 1, y - 1, 4, 4, C.line); c.rect(x, y, 2, 2, C.stoneD); return; }
  const n = a.shot === 'arrow' ? 6 : 10;
  for (let i = 0; i < n; i++) c.px(x - d * i, y, i < 2 ? C.steel : C.earthH);
  if (a.shot === 'arrow') { c.px(x - d * (n - 1), y - 1, C.stoneL); c.px(x - d * (n - 1), y + 1, C.stoneL); }
}
/** Paint one frame: the ground, the men back to front, then what stands in front of them. */
const grounds = new Map<string, Uint8ClampedArray>();
export function paint(s: Strip, f: Frame, c = new Canvas()): Canvas {
  // the ground is the same on every frame: painted once, then copied
  let g = grounds.get(s.ground);
  if (!g) { const gc = new Canvas(); ground(gc, s.ground); g = gc.data; grounds.set(s.ground, g); }
  c.data.set(g);
  for (const a of [...f].sort((p, q) => p.y - q.y)) {
    if (a.gone) continue;
    if (a.shot) { shot(c, a); continue; }
    const foot = a.look.chariot ? CFOOT : a.look.ride ? RFOOT : FOOT;
    const p = sprite(a.look, a.pose, a.face), x0 = Math.round(a.x - p.w / 2), y0 = a.y - foot;
    if (!WADING.has(s.ground) || a.pose === 'down') { c.blit(p, x0, y0); continue; }
    // in the river the water is at his knees: the legs below it are not drawn, the surface breaks
    // white-grey against them
    c.blit(p, x0, y0, a.y - WADE);
    for (let i = 0; i < p.w; i++) if (p.c[(foot - WADE) * p.w + i]) { c.px(x0 + i - 1, a.y - WADE, C.seaL); c.px(x0 + i + 1, a.y - WADE, C.seaL); c.px(x0 + i, a.y - WADE, C.mist); }
  }
  if (s.ground === 'reeds') reeds(c);
  // his man, marked: a small blue pointer over the head (the bronze helmet alone is lost in a crowd)
  const m = f.find((a) => a.id === 'you');
  if (m && !m.gone && m.pose !== 'down') {
    const x = Math.round(m.x) - 1, y = m.y - (m.look.ride ? RFOOT - 2 : FOOT);
    c.rect(x - 1, y, 5, 1, C.line); c.rect(x, y + 1, 3, 1, C.blueP); c.px(x - 1, y + 1, C.line); c.px(x + 3, y + 1, C.line);
    c.px(x + 1, y + 2, C.blueP); c.px(x, y + 2, C.line); c.px(x + 2, y + 2, C.line); c.px(x + 1, y + 3, C.line);
    c.rect(x, y, 3, 1, C.blueH);
  }
  return c;
}

/** The colours a frame may use: every one is the master palette's (tests hold it). */
export const STRIP_COLOURS = new Set<string>(Object.values(C));
