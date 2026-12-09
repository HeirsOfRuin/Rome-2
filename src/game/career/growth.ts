// Rank (SPEC section 8): what each step needs, and promotion. A port of the kill-gate model's
// meets() and promote(). Fame and training are in state.ts (addFame, grow), which every rule reads.

import { RANKS, type Key, type Need } from './data';
import { lvl, say, type Run } from './state';

export function meets(s: Run, need: Need | null | undefined) {
  if (!need) return false;
  if (need.all && !need.all.every(([k, v]) => lvl(s, k as Key) >= v)) return false;
  if (need.anyOf && !need.anyOf.some(([k, v]) => lvl(s, k as Key) >= v)) return false;
  if (need.fame && s.fame < need.fame && !(need.orFavour && s.favour.patron >= need.orFavour)) return false;
  if (need.favour && s.favour.patron < need.favour) return false;
  if (need.years && s.year - s.rankSince < need.years) return false;
  return true;
}

export function promote(s: Run, why: string) {
  s.rank++; s.rankSince = s.year;
  if (s.rank === 4 && s.stats.centurionYear === null) s.stats.centurionYear = s.year;
  if (s.rank === 5 && !s.equestrian) s.equestrian = 'rank';
  say(s, `promoted ${RANKS[s.rank]} (${why})`);
}
