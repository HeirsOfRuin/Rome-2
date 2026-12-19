// The battle strip on the screen (docs/FRAME-battle-strip.md): a 400 × 160 canvas in the scene
// art's place on a fight's screens. It plays the screen's clip once, a frame every FRAME_MS, then
// holds the last frame and stops: nothing runs while the reader reads. Under reduced motion it
// shows the last frame only. The player can turn it off (Menu, The screen); the scene art returns.
import { useEffect, useRef } from 'preact/hooks';
import type { Strip as StripData } from '../../game/strip';
import { lsGet, lsSet } from '../storage.js';
import { clip, paint, FRAME_MS, W, H } from './scene';

/** localStorage key for the strip's switch; a preference, never renamed. */
export const STRIP_KEY = 'martial-victorious.strip.v1';
export const stripOn = () => lsGet(STRIP_KEY) !== 'off';
export const setStripOn = (on: boolean) => lsSet(STRIP_KEY, on ? 'on' : 'off');
const still = () => { try { return !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

/** Hidden from screen readers: it shows what the words below already say. */
export function Strip({ strip }: { strip: StripData }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const frames = clip(strip);
    const draw = (n: number) => { const c = paint(strip, frames[n]!); ctx.putImageData(new ImageData(c.data, W, H), 0, 0); cv.dataset.frame = String(n); };
    if (still() || frames.length === 1) { draw(frames.length - 1); cv.dataset.done = '1'; return; }
    let n = 0;
    draw(0);
    const id = setInterval(() => {
      n++;
      draw(n);
      if (n >= frames.length - 1) { clearInterval(id); cv.dataset.done = '1'; }
    }, FRAME_MS);
    return () => clearInterval(id);
  }, [JSON.stringify(strip)]);
  return <figure class="scene-art strip"><canvas ref={ref} width={W} height={H} aria-hidden="true" /></figure>;
}
