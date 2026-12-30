// The year 69 (SPEC section 11, DESIGN 6.7): the candidate, changing sides, the key fight, and
// whether history changes. A port of the kill-gate model's impactOf() and finale(), put in the
// order it happened in rules 25.

import { FINALE, CONTACT, HOUSEHOLD, KEYFIGHTS, CHAPTER7, SEAL, SECTION, type Cand } from './data';
import { ask, lvl, off, alive, served, tell, say, end, veterans, logistic, disgrace, thread, type Run } from './state';
import { fight } from './fight';
import { moment } from './season';
import { replace, signChance } from './winter';

/** What the player is told as the year turns; the rules never read it. */
const fate = (s: Run, id: string, a?: string) => tell(s, { e: 'fate', id, a, year: s.year });

/** A child born by HOUSEHOLD.grownBy, of a woman kept or estranged: grown in 69. */
export const grownChild = (s: Run) => [...s.pastHouseholds, ...(s.household ? [s.household] : [])]
  .some((h) => (h.alive || h.estranged) && h.born.some((y) => y <= HOUSEHOLD.grownBy));

export function impactOf(s: Run, cand: Cand) {
  const I = FINALE.impact;
  let v = s.fame / I.famePer + I.veteran * veterans(s) + I.rank * s.rank
    + I.contact * FINALE.contacts[cand].filter((c) => (s.warmth[c] ?? 0) >= CONTACT.impactFrom).length
    + I.presence * lvl(s, 'presence') + I.command * lvl(s, 'command')
    + I.owed * s.lads.filter((l) => l.alive && l.owed).length + (grownChild(s) ? I.grownChild : 0);
  if (cand === 'patron') v += I.patronFavour * (off(s, 'roads') ? s.favour.patron : Math.min(FINALE.favourCap, s.favour.patron));
  return v;
}

/** What a candidate needs: the threshold to change history, or for Vespasian, to have played a part. */
export const needOf = (c: Cand) => (c === 'vespasian' ? FINALE.threshold.vespasianPart : FINALE.threshold[c]);

/** Whether the candidate's side fails him: death or disgrace, less for a man with friends. True if his story ended. */
function falls(s: Run, cand: 'otho' | 'patron') {
  const r = s.rng.finale, shield = 1 - FINALE.contactShield * s.contacts.length;
  let death = FINALE.loserDeath[cand] * shield;
  if (cand === 'otho' && s.rank >= 4 && !off(s, 'roads')) { // Vitellius's officers come for the centurions
    const spared = s.favour.rival >= FINALE.rivalFrom;
    death *= spared ? FINALE.rivalSpares : FINALE.centurion;
    fate(s, spared ? 'spared' : 'listed');
    if (spared) { thread(s, 'rival:spared'); say(s, 'his name is taken off the list of centurions to be killed'); }
  }
  if (r.chance(Math.max(0, death))) end(s, 'killed', `killed on ${cand}'s losing side`);
  else if (r.chance(Math.max(0, FINALE.loserDisgrace[cand] * shield))) disgrace(s, `ruined with ${cand}`);
}

/** The attempt on the throne: does `cand` hold it? */
function bid(s: Run, cand: 'otho' | 'patron', wonFight: boolean) {
  const impact = impactOf(s, cand) + (wonFight ? FINALE.impact.keyFight : 0) + (s.finale.spoke ?? 0);
  s.finale.impact = impact; s.finale.final = cand;
  const won = s.rng.finale.chance(logistic((impact - FINALE.threshold[cand]) * FINALE.slope));
  s.finale.won = won; s.finale.changed = won; s.finale.part = won;
  if (cand === 'otho') fate(s, won ? 'otho-holds' : 'otho-falls', s.said.brixellum);
  say(s, won ? `HISTORY CHANGED: ${cand} holds the throne (impact ${impact.toFixed(1)})` : `${cand} falls (impact ${impact.toFixed(1)})`);
  if (!won) falls(s, cand);
}

/** Vespasian takes Rome whatever he does: was he there at the deciding moment? */
function besideVespasian(s: Run, wonFight: boolean, late: boolean) {
  const impact = impactOf(s, 'vespasian') + (wonFight ? FINALE.impact.keyFight : 0) + (late ? FINALE.switchImpact : 0);
  s.finale.impact = impact; s.finale.final = 'vespasian'; s.finale.won = true;
  s.finale.part = s.rng.finale.chance(logistic((impact - FINALE.threshold.vespasianPart) * FINALE.slope));
  say(s, `Vespasian takes Rome${s.finale.part ? ', and he was there at the deciding moment' : ''} (impact ${impact.toFixed(1)})`);
}

const askCandidate = (s: Run) => { s.finale.cand = s.force.cand || (ask(s, { q: 'candidate', options: ['otho', 'vespasian', 'patron'] }) as Cand); return s.finale.cand; };

/** While there is time: to Vespasian, and be seen to. True if he went. */
function goesOver(s: Run, cand: 'otho' | 'patron') {
  const est = impactOf(s, cand) + FINALE.impact.keyFight * 0.5;
  if (ask(s, { q: 'switch', cand, est, need: needOf(cand), options: ['switch', 'stay'] }) !== 'switch') { fate(s, 'kept'); return false; }
  s.finale.switched = true;
  fate(s, 'over');
  say(s, `turns from ${cand} to Vespasian while there is time`);
  if (s.rng.finale.chance(FINALE.switchRisk)) disgrace(s, 'a turncoat, and seen to be one');
  return true;
}
const beat = (res: string) => res === 'won' || res === 'decisive';

// ---- the year in its order (rules 25, FRAME-chapter7 5: "Yes to all seven, go ahead") ---------------

/** January to July 69: the choice; Bedriacum, which every man fights, his legion being Otho's;
 *  then Otho's fate, decided in the spring as it was; and the last oath. Until rules 25 the choice
 *  came in the autumn, when Otho had been dead since April. */
export function spring69(s: Run, next: number) {
  s.phase = 'spring';
  const cand = askCandidate(s);
  s.finale.order = true;
  if (grownChild(s)) thread(s, 'household:grown');
  const k = KEYFIGHTS.bedriacum!;
  const res = fight(s, k.kind, k.danger, next, 'bedriacum');
  if (s.ending) return;
  if (cand === 'otho') {
    if (!off(s, 'roads') && alive(s).length) { s.finale.spoke = moment(s, CHAPTER7.brixellum!).impact ?? 0; if (s.ending) return; }
    bid(s, 'otho', beat(res));
    if (s.ending || s.finale.won) return;
    if (seal(s)) return;
    s.finale.oath = ask(s, { q: 'oath', options: ['vespasian', 'home'] }) as 'vespasian' | 'home';
    if (s.finale.oath === 'vespasian') fate(s, 'sworn');
    say(s, s.finale.oath === 'home' ? 'goes home to Britain with the legion, and out of it' : 'swears to Vespasian, as the beaten legions did');
  } else {
    fate(s, 'otho-far');
    if (seal(s)) return;
    if (cand === 'patron') goesOver(s, 'patron');
  }
}

/** June: Vitellius lets anyone go who asks. The men held back in 67 have come for it, and his own
 *  tablet is in the same box. True if he walked out himself. */
function seal(s: Run): boolean {
  if (off(s, 'roads')) return false;
  const held = s.lads.flatMap((l, i) => (l.alive && l.held ? [i] : []));
  const a = ask(s, { q: 'seal', held, options: held.length ? ['let', 'ask', 'walk'] : ['on', 'walk'] });
  thread(s, `seal:${a}`);
  if (a === 'on') fate(s, 'on');
  for (const i of held) {
    const l = s.lads[i]!, promised = s.said.held === 'promise';
    // asked, he answers by his trust, as at 25 (winter.ts); a man given a word and kept back remembers it
    const stays = a === 'ask' && s.rng.service.chance(signChance(s, l, 'torn', 'stay'));
    tell(s, { e: 'service', name: l.name, named: l.named !== null, stage: stays ? 'stayed' : 'sealed', served: served(s, l), year: s.year });
    const others = (n: number) => { for (const o of s.lads) if (o !== l && o.alive) o.bond = Math.min(SECTION.bondMax, Math.max(0, o.bond + n)); };
    if (a === 'ask' && promised) { l.bond = Math.max(0, l.bond + SEAL.asked); others(SEAL.heard); }
    if (stays) { l.held = false; l.pressed = true; continue; }
    if (a === 'let' && promised) others(SEAL.kept);
    s.retired.push({ name: l.name, named: l.named, written: l.written, skill: l.skill, joined: l.joined, year: s.year, served: served(s, l) });
    replace(s, l, null); // a man from one of the beaten legions, or a recruit
  }
  if (a !== 'walk') return false;
  s.finale.walked = true;
  say(s, 'takes his discharge, and walks out of the gate');
  end(s, 'alive', 'discharged in June 69, after twenty-seven years');
  return true;
}
/** Out of the war: home with the legion after Otho. */
export const wentHome = (s: Run) => s.finale.oath === 'home';

/** October, Cremona; or December, the Guard's camp in Rome. Otho's fate is long decided. */
export function autumn69(s: Run) {
  const f = s.finale;
  if (f.final === 'otho' && f.won) return; // he holds: the year is over
  if (wentHome(s)) return;
  const patron = f.cand === 'patron' && !f.switched;
  s.phase = patron ? 'winter' : 'finale';
  const key = patron ? 'guardcamp' : 'cremona', k = KEYFIGHTS[key]!;
  const res = fight(s, k.kind, k.danger, 0, key);
  if (s.ending) return;
  if (patron) bid(s, 'patron', beat(res));
  else besideVespasian(s, beat(res), f.switched || f.oath === 'vespasian');
}

/** The finale before rules 25 (the `chapter7` switch off): choice, change of side and one fight, in the autumn. */
export function finale(s: Run) {
  let cand: Cand = askCandidate(s);
  if (cand !== 'vespasian' && goesOver(s, cand)) { cand = 'vespasian'; if (s.ending) return; }
  if (grownChild(s)) thread(s, 'household:grown');
  const [kind, danger] = FINALE.keyFight[cand];
  const won = beat(fight(s, kind, danger));
  if (s.ending) return;
  if (cand === 'vespasian') besideVespasian(s, won, s.finale.switched); else bid(s, cand, won);
}
