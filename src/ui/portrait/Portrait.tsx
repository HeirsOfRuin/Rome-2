// The soldier on the screen: his whole figure, or his face (a crop of the same drawing), and the
// editor's rows. The words and every value come from src/game/looks.ts.
import { useEffect, useRef } from 'preact/hooks';
import { PARTS, step, type Looks, type Life, type Part } from '../../game/looks';
import { portrait, PW, PH, FACE } from './portrait';

/** `scale`: screen pixels to a drawn pixel. */
export function Portrait({ looks, life, face, scale = 1, alt }: { looks: Looks; life: Life; face?: boolean; scale?: number; alt: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const box = face ? FACE : { x: 0, y: 0, w: PW, h: PH };
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const p = portrait(looks, life), img = new ImageData(box.w, box.h);
    for (let y = 0; y < box.h; y++) for (let x = 0; x < box.w; x++) {
      const c = p.c[(y + box.y) * p.w + x + box.x];
      if (c) img.data.set([parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255], (y * box.w + x) * 4);
    }
    ctx.putImageData(img, 0, 0);
  }, [JSON.stringify([looks, life, face])]);
  return <canvas class="portrait" ref={ref} width={box.w} height={box.h} role="img" aria-label={alt} style={{ width: `${box.w * scale}px`, height: `${box.h * scale}px` }} />;
}

/** One row a part: back, what it is now, on. */
export function PartRows({ parts, looks, set }: { parts: readonly Part[]; looks: Looks; set: (l: Looks) => void }) {
  return <div class="parts">{parts.map((p) => (
    <div class="part" role="group" aria-label={PARTS[p].label}>
      <button data-act={`${p}-back`} aria-label={`${PARTS[p].label}: the one before`} onClick={() => set(step(looks, p, -1))}>‹</button>
      <span><small>{PARTS[p].label}</small><strong aria-live="polite">{PARTS[p].names[looks[p]]}</strong></span>
      <button data-act={`${p}-on`} aria-label={`${PARTS[p].label}: the next`} onClick={() => set(step(looks, p, 1))}>›</button>
    </div>))}</div>;
}
