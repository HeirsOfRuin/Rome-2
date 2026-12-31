// The soldier on the screen: his whole figure, or his face (a crop of the same drawing), and the
// editor's rows. The words and every value come from src/game/looks.ts.
import { useEffect, useRef, useState } from 'preact/hooks';
import { PARTS, step, type Looks, type Life, type Part } from '../../game/looks';
import type { Keepsake } from '../../game/keepsakes';
import { portrait, PW, PH, FACE } from './portrait';
import { icon } from './icons';
import type { Pic } from './draw';

function paint(el: HTMLCanvasElement | null, p: Pic, box: { x: number; y: number; w: number; h: number }) {
  const ctx = el?.getContext('2d');
  if (!ctx) return;
  const img = new ImageData(box.w, box.h);
  for (let y = 0; y < box.h; y++) for (let x = 0; x < box.w; x++) {
    const c = p.c[(y + box.y) * p.w + x + box.x];
    if (c) img.data.set([parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255], (y * box.w + x) * 4);
  }
  ctx.putImageData(img, 0, 0);
}

/** `scale`: screen pixels to a drawn pixel. */
export function Portrait({ looks, life, face, scale = 1, alt }: { looks: Looks; life: Life; face?: boolean; scale?: number; alt: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const box = face ? FACE : { x: 0, y: 0, w: PW, h: PH };
  useEffect(() => {
    paint(ref.current, portrait(looks, life), box);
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

function Thing({ k }: { k: Keepsake['icon'] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const p = icon(k); paint(ref.current, p, { x: 0, y: 0, w: p.w, h: p.h }); }, [k]);
  return <canvas class="portrait" ref={ref} width={32} height={32} aria-hidden="true" />;
}

/** What he has kept (src/game/keepsakes.ts): tap a thing to read where it came from. The newest is open. */
export function PackGrid({ items }: { items: Keepsake[] }) {
  const [at, setAt] = useState<string | null>(null);
  const open = items.find((k) => k.id === at) ?? items[items.length - 1];
  if (!open) return null;
  return <section class="block pack"><h3>What he carries</h3>
    <div class="things">{items.map((k) => (
      <button data-act={`keep-${k.id}`} aria-label={k.name} aria-pressed={k === open} onClick={() => setAt(k.id)}><Thing k={k.icon} /></button>))}</div>
    <div class="kept" aria-live="polite"><strong>{open.name}</strong>{open.year && <small> AD {open.year}</small>}<p>{open.line}</p></div>
    <p class="hint">Things he has kept. They change nothing but the weight of the pack.</p></section>;
}
