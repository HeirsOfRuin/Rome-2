// The golden set: twelve fixed careers, hashed. A neutral refactor leaves every hash as it is;
// a change meant to move the numbers rewrites them with `npm run golden` (GOLDEN=write), and
// its commit says so and carries the re-measured gate. Replaced the kill-gate equivalence test
// when the frame of 2026-12-09 changed the rules.
import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { playPolicy, policySource, grade } from '../src/game/career/index';

const FILE = new URL('./golden.json', import.meta.url);
const CASES: [string, string, number][] = [
  ['specialist', 'farmer', 1], ['generalist', 'gaul', 2], ['mates', 'camp', 3], ['loneblade', 'freedman', 4],
  ['climber', 'farmer', 5], ['quiet', 'gaul', 6], ['moneymaker', 'camp', 7], ['specialist', 'freedman', 8],
  ['mates', 'farmer', 9], ['climber', 'gaul', 10], ['quiet', 'camp', 11], ['generalist', 'freedman', 12],
];
const hashOf = ([policy, background, seed]: [string, string, number], reader: boolean) => {
  const s = playPolicy(seed, { policy, background } as never, policySource(policy, reader));
  // told is what the player is told (state.ts Told): the rules never read it, so its words never move a number
  const { rng: _rng, told: _told, ...rest } = s as unknown as Record<string, unknown>;
  return createHash('sha256').update(JSON.stringify({ ...rest, grade: grade(s) })).digest('hex').slice(0, 16);
};

describe('the golden set', () => {
  it('twelve careers, each played by the model rule and by the careful reader', () => {
    const now = Object.fromEntries(CASES.map((c) => [`${c.join('/')}`, [hashOf(c, false), hashOf(c, true)]]));
    if (process.env.GOLDEN === 'write' || !existsSync(FILE)) { writeFileSync(FILE, JSON.stringify(now, null, 2) + '\n'); return; }
    expect(now).toEqual(JSON.parse(readFileSync(FILE, 'utf8')));
  });
});
