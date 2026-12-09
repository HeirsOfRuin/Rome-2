// The year 69 (SPEC section 11, DESIGN 6.7): the candidate, changing sides, the key fight, and
// whether history changes. A port of the kill-gate model's impactOf() and finale().

import { FINALE, CONTACT, HOUSEHOLD, type Cand } from './data';
import { ask, lvl, say, end, veterans, logistic, disgrace, thread, type Run } from './state';

/** A child born by HOUSEHOLD.grownBy, of a woman kept or estranged: grown in 69. */
export const grownChild = (s: Run) => [...s.pastHouseholds, ...(s.household ? [s.household] : [])]
  .some((h) => (h.alive || h.estranged) && h.born.some((y) => y <= HOUSEHOLD.grownBy));
import { fight } from './fight';

export function impactOf(s: Run, cand: Cand) {
  const I = FINALE.impact;
  let v = s.fame / I.famePer + I.veteran * veterans(s) + I.rank * s.rank
    + I.contact * FINALE.contacts[cand].filter((c) => (s.warmth[c] ?? 0) >= CONTACT.impactFrom).length
    + I.presence * lvl(s, 'presence') + I.command * lvl(s, 'command')
    + I.owed * s.lads.filter((l) => l.alive && l.owed).length + (grownChild(s) ? I.grownChild : 0);
  if (cand === 'patron') v += I.patronFavour * s.favour.patron;
  return v;
}

/** What a candidate needs: the threshold to change history, or for Vespasian, to have played a part. */
export const needOf = (c: Cand) => (c === 'vespasian' ? FINALE.threshold.vespasianPart : FINALE.threshold[c]);

export function finale(s: Run) {
  const r = s.rng.finale;
  let cand: Cand = s.force.cand || (ask(s, { q: 'candidate', options: ['otho', 'vespasian', 'patron'] }) as Cand);
  s.finale.cand = cand;
  if (cand !== 'vespasian') {
    const est = impactOf(s, cand) + FINALE.impact.keyFight * 0.5;
    if (ask(s, { q: 'switch', cand, est, need: needOf(cand), options: ['switch', 'stay'] }) === 'switch') {
      s.finale.switched = true;
      say(s, `turns from ${cand} to Vespasian while there is time`);
      cand = 'vespasian';
      if (r.chance(FINALE.switchRisk) && disgrace(s, 'a turncoat, and seen to be one')) return;
    }
  }
  if (grownChild(s)) thread(s, 'household:grown');
  const [kind, danger] = FINALE.keyFight[cand];
  const res = fight(s, kind, danger);
  if (s.ending) return;
  let impact = impactOf(s, cand) + (res === 'won' || res === 'decisive' ? FINALE.impact.keyFight : 0);
  if (s.finale.switched) impact += FINALE.switchImpact;
  s.finale.impact = impact;
  s.finale.final = cand;
  if (cand === 'vespasian') {
    s.finale.won = true;
    s.finale.part = r.chance(logistic((impact - FINALE.threshold.vespasianPart) * FINALE.slope));
    say(s, `Vespasian takes Rome${s.finale.part ? ', and he was there at the deciding moment' : ''} (impact ${impact.toFixed(1)})`);
    return;
  }
  const won = r.chance(logistic((impact - FINALE.threshold[cand]) * FINALE.slope));
  s.finale.won = won; s.finale.changed = won; s.finale.part = won;
  if (won) { say(s, `HISTORY CHANGED: ${cand} holds the throne (impact ${impact.toFixed(1)})`); return; }
  say(s, `${cand} falls (impact ${impact.toFixed(1)})`);
  const shield = 1 - FINALE.contactShield * s.contacts.length;
  if (r.chance(Math.max(0, FINALE.loserDeath[cand] * shield))) return end(s, 'killed', `killed on ${cand}'s losing side`);
  if (r.chance(Math.max(0, FINALE.loserDisgrace[cand] * shield))) disgrace(s, `ruined with ${cand}`);
}
