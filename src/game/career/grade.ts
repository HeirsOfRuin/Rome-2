// The grade at the end of 69, or at death or discharge (SPEC section 11, DESIGN 6.8). A port of
// the kill-gate model's grade(), accepted as set for now.

import { GRADE, SECTION, SERVICE } from './data';
import { namedLived, type Run } from './state';

export function grade(s: Run) {
  const G = GRADE;
  let g = 0;
  if (s.ending === 'alive') g += G.alive;
  if (s.finale.won) g += s.finale.changed ? G.throneChanged : s.finale.oath === 'vespasian' || (s.finale.switched && s.finale.order) ? G.throneLate : G.throneWon;
  if (s.finale.part) g += G.partPlayed;
  g += G.rank * s.rank;
  g += Math.min(G.decorationsCap, G.decoration * s.decorations);
  // the six named men alike (FRAME question 7); his children by every woman kept or estranged
  g += G.writtenLad * namedLived(s) + G.otherVeteran * s.lads.filter((l) => l.alive && l.named === null && l.skill >= SECTION.veteranSkill).length;
  // a man who went home with his time served counts as he would alive, if he stood long beside him (rules 23)
  g += G.otherVeteran * s.retired.filter((l) => l.named === null && l.skill >= SECTION.veteranSkill && l.year - l.joined >= SERVICE.stood).length;
  if (s.household && s.household.alive) g += G.household;
  g += G.child * [...s.pastHouseholds, ...(s.household ? [s.household] : [])].filter((h) => h.alive || h.estranged).reduce((a, h) => a + h.children, 0);
  g += Math.min(G.wealthCap, s.money / G.wealthPer);
  if (s.equestrian) g += G.equestrian;
  g += Math.min(G.contactsCap, G.contact * s.contacts.length);
  g += G.fameTier * (s.fameTier - 1);
  return g * G.ending[s.ending!]!;
}
