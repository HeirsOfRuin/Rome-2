// Types for rng.js, the game-scaffold kit's seeded RNG (copied unchanged; not edited here).
export interface Rng {
  next(): number;
  state: number;
  int(n: number): number;
  range(lo: number, hi: number): number;
  float(lo: number, hi: number): number;
  chance(p: number): boolean;
  pick<T>(arr: readonly T[]): T;
  weighted<T extends Record<string, unknown>>(entries: T[], key?: string): T;
  normal(mean?: number, sd?: number): number;
  shuffle<T>(arr: T[]): T[];
}
export function hashString(str: string): number;
export function makeRng(seed: number): Rng;
export function streamFor(seed: number, period: number | string, label: string): Rng;
