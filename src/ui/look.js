// Day or night: the player's choice of look, or the device's (DESIGN 11, "Vigilia").
//
// The choice is a preference, not part of a save: it lives under its own key, and losing it
// costs nothing but the choice. index.html runs the same resolution inline before the first
// paint, so a night device never flashes the marble screen; this module keeps it current after.
import { lsGet, lsSet } from './storage.js';

/** localStorage key for the look; a preference, never renamed. */
export const LOOK_KEY = 'martial-victorious.look.v1';
/** The browser bar's colour for each look (the ground of each). */
const BAR = { day: '#ECEBE6', night: '#121A21' };

const dark = () => {
  try { return globalThis.matchMedia?.('(prefers-color-scheme: dark)') ?? null; } catch { return null; }
};

/** The stored choice: 'auto' (follow the device), 'day' or 'night'. */
export function lookPref() {
  const v = lsGet(LOOK_KEY);
  return v === 'day' || v === 'night' ? v : 'auto';
}

/** Paint the page for a choice. */
export function applyLook(pref = lookPref()) {
  const look = pref === 'auto' ? (dark()?.matches ? 'night' : 'day') : pref;
  const root = document.documentElement;
  root.dataset.look = look;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[look]);
  return look;
}

/** Store and paint a choice. */
export function setLook(pref) {
  lsSet(LOOK_KEY, pref);
  applyLook(pref);
}

/** Follow the device while the choice is 'auto': a phone that turns to night at sunset follows. */
export function watchDevice() {
  const mq = dark();
  if (!mq) return;
  const on = () => { if (lookPref() === 'auto') applyLook('auto'); };
  if (mq.addEventListener) mq.addEventListener('change', on); else mq.addListener?.(on);
}
