// The drawing tools the soldier's portrait and his keepsakes share: filled shapes lit from the upper
// left as if round, single-pixel lines, and the dark outline. Colours come in five steps, dark to light.
import { C } from '../strip/figure';

export interface Pic { w: number; h: number; c: (string | null)[] }
export type Ramp = readonly string[]; // five steps, dark to light
export type Pt = [number, number];
/** A closed curve through the points, so limbs and faces are not made of boxes. */
export function curve(p: Pt[], n = 8): Pt[] {
  const o: Pt[] = [], L = p.length;
  for (let i = 0; i < L; i++) {
    const a = p[(i + L - 1) % L]!, b = p[i]!, c = p[(i + 1) % L]!, d = p[(i + 2) % L]!;
    for (let k = 0; k < n; k++) {
      const t = k / n, f = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      o.push([f(0), f(1)]);
    }
  }
  return o;
}

export interface Fill { sharp?: boolean; /** lighter or darker overall */ lift?: number; /** darker toward the foot */ fall?: number; edge?: boolean; tex?: (x: number, y: number, i: number) => number }

/** A blank picture `w` by `h` and the tools that draw on it. `done` gives it back outlined. */
export function pen(w: number, h: number) {
  const c: (string | null)[] = new Array(w * h).fill(null);
  const put = (x: number, y: number, col: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) c[y * w + x] = col; };
  const row = (x: number, y: number, n: number, col: string) => { for (let i = 0; i < n; i++) put(x + i, y, col); };
  /** Filled and lit from the upper left as if round; the far side and the foot carry a dark edge. */
  const shape = (pts: Pt[], r: Ramp, o: Fill = {}) => {
    const P = o.sharp ? pts : curve(pts);
    const ys = P.map((p) => p[1]), y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(h - 1, Math.ceil(Math.max(...ys)));
    const inside = (x: number, y: number) => {
      let r = false;
      for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i]!, b = P[j]!; if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) r = !r; }
      return r;
    };
    for (let y = y0; y <= y1; y++) {
      let a = -1, b = -1;
      for (let x = 0; x < w; x++) if (inside(x + 0.5, y + 0.5)) { if (a < 0) a = x; b = x; }
      if (a < 0) continue;
      for (let x = a; x <= b; x++) {
        if (!inside(x + 0.5, y + 0.5)) continue;
        const u = b > a ? (2 * (x - a)) / (b - a) - 1 : 0, v = (y - y0) / Math.max(1, y1 - y0);
        const light = -u * 0.5 + Math.sqrt(Math.max(0, 1 - u * u)) * 0.75 + (o.lift ?? 0) - (o.fall ?? 0.15) * v;
        let i = light > 0.86 ? 4 : light > 0.55 ? 3 : light > 0.12 ? 2 : 1;
        if (o.tex) i = o.tex(x, y, i);
        if (o.edge !== false && (!inside(x + 1.5, y + 0.5) || !inside(x + 0.5, y + 1.5))) i = 0;
        put(x, y, r[Math.max(0, Math.min(4, i))]!);
      }
    }
  };
  const seg = (x0: number, y0: number, x1: number, y1: number, col: string) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) put(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, col); };
  // the outline, so it reads on any ground
  const done = (): Pic => {
    const o = c.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!c[y * w + x] && ([[1, 0], [-1, 0], [0, 1], [0, -1]] as Pt[]).some(([i, j]) => x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && c[(y + j) * w + x + i])) o[y * w + x] = C.line;
    return { w, h, c: o };
  };
  return { c, put, row, shape, seg, done };
}
