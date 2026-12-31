// The side screens' words (DESIGN 10: the section, the soldier, the household, the record).
// Everything the screens show is computed here from the career's run, so the screens compute
// nothing. Placeholder wording for Phase 1; every empty or locked state says why (F35).
import { kitRows, kitTotal } from './kit';
import { SERVICE } from './career/data';
import { served, termUp, namedLived, type Lad } from './career/state';
import type { GameState } from './state';
import { playedOf } from './module';
import {
  grade, alive, STYLES, SKILLS, LANGS, RANKS, PROMOTION, MONEY, FAME, KINDS, KINDX, kindExp, SAFE_CITY,
  type Run, type Key, type Need, type MoneyWhy,
} from './career/index';
import { KEY_NAMES, CAND_NAMES, CONTACT_NAMES, PLACE_NAMES, WAY_NAMES, warmthWord, namedAlive, bondWord, keyLevel, rankName, burdenLine, bandWord, placeLine, DEAD_MARK, KIND_NAMES } from './words';

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const REGION = { britain: 'Britain', rhine: 'the Rhine camps', east: 'the East', italy: 'Italy' } as const;

export type Row = [string, string];
export interface Block { title: string; rows: Row[]; note?: string }
export interface Sheet { section: Block[]; soldier: Block[]; home: Block[]; record: Block[] | null }

function needLine(s: Run, n: Need | null | undefined): string {
  if (!n) return 'No higher rank: you hold the highest a ranker can reach.';
  const part = (pairs: [Key, number][], join: string) =>
    pairs.map(([k, v]) => `${KEY_NAMES[k]} ${v} (you: ${s.lv[k].toFixed(1)})`).join(join);
  const bits: string[] = [];
  if (n.anyOf) bits.push(`one of ${part(n.anyOf, ', ')}`);
  if (n.all) bits.push(part(n.all, ' and '));
  if (n.fame) bits.push(`fame ${n.fame}${n.orFavour ? ` or a patron's favour of ${n.orFavour}` : ''} (you: ${Math.round(s.fame)})`);
  if (n.favour) bits.push(`a patron's favour of ${n.favour} (you: ${+s.favour.patron.toFixed(1)})`);
  if (n.years) bits.push(`${n.years} years in your rank (you: ${s.year - s.rankSince})`);
  return `${cap(RANKS[s.rank + 1]!)} needs ${bits.join('; ')}.`;
}

/** A man's years in the legions, and when he is next free to go (rules 23). */
function serviceLine(s: Run, l: Lad): string {
  const n = served(s, l), over = Math.max(0, n - SERVICE.term);
  if (n < 1) return 'a recruit, in his first year';
  const left = n < SERVICE.term ? SERVICE.term - n : (SERVICE.more - over % SERVICE.more) % SERVICE.more;
  return `${n} ${n === 1 ? 'year' : 'years'} served${l.held ? ', his time up and not released' : termUp(s, l) ? ', his time up this winter' : left <= 3 && s.year + left < SERVICE.heldFrom ? `, ${left} to go` : ''}`;
}
function sectionOf(s: Run): Block[] {
  // the named men first, in the order they joined; then the others
  const order = s.lads.map((_, i) => i).sort((a, b) => {
    const A = s.lads[a]!, B = s.lads[b]!;
    return Number(B.named !== null) - Number(A.named !== null) || (A.named ?? 0) - (B.named ?? 0) || a - b;
  });
  const out: Block[] = [{
    title: `The section: ${alive(s).length} of ${s.lads.length} standing`,
    rows: order.map((i) => {
      const l = s.lads[i]!;
      const who = l.named !== null ? '' : `${l.voice}; `;
      const since = l.joined > 42 && s.year > l.joined ? `; with you since ${l.joined}` : l.joined > 42 ? '; new this year' : '';
      const thread = l.owed ? '; owes you, and knows it' : l.want === 'open' ? '; wants something of you (sit with him in winter)' : l.grudge ? '; holds a grudge' : '';
      const link = l.link ? `; speaks ${KEY_NAMES[l.link]}` : '';
      return [l.name, l.alive ? `${who}${bondWord(l.bond)}; ${l.skill >= 1.5 ? 'a veteran' : l.skill >= 1 ? 'steady' : 'green'}; ${serviceLine(s, l)}${link}${thread}${since}` : `${DEAD_MARK} dead this year; a new man takes his place in winter`] as Row;
    }),
    note: `${namedAlive(s)} of the men whose stories you follow are with you. At ${SERVICE.term} years a man signs on for ${SERVICE.more} more, or goes${s.year >= SERVICE.heldFrom ? ', but no one is being released now' : '; the more he trusts you, the more your word weighs'}.`,
  }];
  if (s.retired.length) out.push({
    title: 'Home, with their time served',
    rows: s.retired.map((f) => [f.name, `left in AD ${f.year}, after ${f.served} years`] as Row),
    note: 'Alive, and out of it. The named men count in the end as if they stood beside you; so does any veteran who served five years with you.',
  });
  if (s.fallen.length) out.push({
    title: 'The fallen',
    rows: s.fallen.map((f) => [f.name, `${DEAD_MARK} AD ${f.year}`] as Row),
    note: `${DEAD_MARK}: theta nigrum, the mark set against a dead man's name on a legion's roster.`,
  });
  return out;
}

function soldierOf(s: Run): Block[] {
  const keys = (list: readonly Key[]) => list.map((k) => [KEY_NAMES[k], keyLevel(s, k)] as Row);
  return [
    { title: `${cap(rankName(s))}, ${s.year < 43 ? 'not yet sworn' : `AD ${s.year}`}`, rows: [
      ['Where', placeLine(s)],
      ['Served', s.year <= 42 ? 'newly sworn' : s.year - 42 > SERVICE.term ? `${s.year - 42} years, ${s.year - 42 - SERVICE.term} past your term` : `${s.year - 42} of ${SERVICE.term} years`],
      ['Fame', `tier ${s.fameTier} (${Math.round(s.fame)})`],
      ['Wounds that stayed', s.lasting ? `${s.lasting}` : 'none'],
      ['Decorations', s.decorations ? `${s.decorations}` : 'none yet'],
    ], note: `${burdenLine(s)} ${needLine(s, PROMOTION.needs[s.rank + 1])}` },
    { title: 'Arms and armour', rows: kitRows(s), note: kitTotal(s) ? `All together, against the army's issue: ${kitTotal(s)[0]!.toLowerCase()}${kitTotal(s).slice(1)}.` : 'All of it is what the army gives every man: good enough at everything. In some winters there is an armourer.' },
    { title: 'Ways of fighting', rows: keys(STYLES), note: 'A style at 2 or more lets you change to it when a fight changes kind.' },
    { title: 'Fighting experience', rows: KINDS.map((k) => [cap(KIND_NAMES[k]), s.kx[k]
      ? `${s.stats.fought[k]} fought, ${s.stats.won[k]} won; experience ${kindExp(s, k).toFixed(1)} of ${KINDX.cap}`
      : 'never fought'] as Row),
      note: `Experience in a kind of fight sharpens your read of it and your strength in it, whatever you fight with: a point for every ${KINDX.per} fights of the kind.${s.hurt ? ` This season you carry ${s.hurt === 1 ? 'a wound' : 'two wounds'} from a lost fight: ${s.hurt === 1 ? 'one blood' : 'two blood'} fewer in every fight until winter.` : ''}` },
    { title: 'Skills', rows: keys(SKILLS) },
    { title: 'Languages', rows: keys(LANGS) },
  ];
}

// Typed on every reason, so a new one cannot reach the screen unnamed (the smoke found "+20
// undefined" on 2026-12-14: spoils, duty, camp, plan and thread had no short label).
const MONEY_SHORT: Record<Exclude<MoneyWhy, 'trade'> | 'tradeUp' | 'tradeDown', string> = {
  pay: 'pay put by', plunder: 'plunder', mission: 'a posting met', missionPart: 'a posting met in part', move: 'her journey after you', missionFailed: "part-pay from a failed posting", upkeep: "the household's keep",
  court: 'gift to the patron', courtRival: "gift to the patron's rival", tradeUp: 'a venture came back', tradeDown: 'a venture lost', bribe: 'a word bought', kit: 'kit lost in a fight', arms: 'the armourer',
  spoils: 'spoils of the beaten', duty: 'a duty', camp: 'the peace of the section', plan: "the posting's plan", thread: 'keeping faith',
};
function homeOf(s: Run): Block[] {
  const h = s.household;
  const out: Block[] = [{
    title: 'Purse and household',
    rows: [
      ['Savings', `${Math.round(s.money).toLocaleString('en')} sesterces`],
      ['The equestrian census', s.equestrian ? `reached (${s.equestrian === 'rank' ? 'by rank' : 'by wealth'})` : `${MONEY.census.toLocaleString('en')} sesterces and a patron to vouch`],
      ['Household', h ? (h.alive ? `a woman in ${SAFE_CITY[h.post] ?? REGION[h.where]}, ${h.follows ? 'following you' : 'where she made her home'}${h.children ? `, ${h.children} ${h.children === 1 ? 'child' : 'children'}` : ''}` : h.estranged ? `she gave you up while you were away${h.children ? `; the ${h.children === 1 ? 'child is' : 'children are'} still yours` : ''}` : 'lost') : 'none'],
      ...s.pastHouseholds.map((p, i) => [`Before, ${i + 1}`, `a woman in ${SAFE_CITY[p.post] ?? REGION[p.where]}, ${p.estranged ? 'who gave you up' : 'lost'}${p.children ? `; ${p.children} ${p.children === 1 ? 'child' : 'children'}` : ''}`] as Row),
    ],
    note: h ? (h.alive ? 'At each change of posting she follows you, to the safe city nearest it, or stays where her home is. Following costs the journey and a dearer keep in a city; staying, while you are away she may give you up, and no child is born.' : 'You may take up with another woman, one at a time, up to three over the career: you will meet her first, and she waits two winters.') : 'No household: a soldier may not marry, but most keep one near the camp. Not in your first three years: you will meet her first, in winter quarters, and she waits two winters.',
  }, {
    title: 'Patrons and contacts',
    rows: [
      ["A patron's favour", `${+s.favour.patron.toFixed(1)}`],
      ["Corbulo's favour", `${+s.favour.corbulo.toFixed(1)}`],
      ["His rival's favour", s.rivalActive ? `${+s.favour.rival.toFixed(1)} (favour with one costs some with the other)` : 'no rival has noticed you yet'],
      ...s.contacts.map((c) => [cap(CONTACT_NAMES[c] ?? c), `${warmthWord(s.warmth[c] ?? 0)}${(s.warmth[c] ?? 0) >= 2 ? '; counts in 69' : '; a winter letter warms him'}`] as Row),
      ...Object.entries(s.ways).map(([ch, w]) => [cap(PLACE_NAMES[s.chosen[Number(ch)]!]!), `done ${WAY_NAMES[w]}`] as Row),
    ],
    note: s.contacts.length ? undefined : 'No contacts yet: a posting whose objective you meet leaves you a man there who remembers you.',
  }];
  // money in and out, by year, newest first (the author's playtest: "Money was hard to follow")
  const byYear = new Map<number, string[]>();
  for (const t of s.told) if (t.e === 'money' && t.delta !== 0) {
    const l = byYear.get(t.year) ?? []; byYear.set(t.year, l);
    l.push(`${t.delta > 0 ? '+' : '−'}${Math.abs(Math.round(t.delta)).toLocaleString('en')} ${MONEY_SHORT[t.why === 'trade' ? (t.delta > 0 ? 'tradeUp' : 'tradeDown') : t.why]}`);
  }
  const years = [...byYear.keys()].sort((a, b) => b - a).slice(0, 4);
  out.splice(1, 0, {
    title: 'Money in and out',
    rows: years.map((y) => [`AD ${y}`, byYear.get(y)!.join('; ')] as Row),
    note: `Pay is put by each winter (${MONEY.savedPerYear[s.rank]!.toLocaleString('en')} a year at your rank). A household costs ${MONEY.upkeep} a year and ${MONEY.perChild} a child; plunder comes with campaigns; a posting met pays its reward and the patron's gift. The last four years shown.`,
  });
  if (s.year >= 68) out.push({ title: 'The year of four emperors', rows: (['otho', 'vespasian', 'patron'] as const).map((c) => [CAND_NAMES[c], bandWord(s, c)] as Row) });
  return out;
}

function recordOf(s: Run): Block[] {
  const g = grade(s);
  return [{
    title: 'The record',
    rows: [
      ['How it ended', s.finale.walked ? 'discharged, in June of 69' : s.ending === 'alive' ? 'alive at the end of 69' : `${s.ending} in AD ${s.endYear}`],
      ['Grade', g.toFixed(1)],
      ['Rank', cap(rankName(s))],
      ['The named men', `${namedLived(s)} lived; ${s.fallen.filter((f) => f.named !== null).length + s.lads.filter((l) => !l.alive && l.named !== null).length} fell`],
      ['The section', `${alive(s).length} of ${s.lads.length}`],
      ['Household', s.household ? (s.household.alive ? `kept, ${s.household.children} children` : s.household.estranged ? 'she gave you up' : 'lost') : 'none'],
      ['Friends who count in 69', `${s.contacts.filter((c) => (s.warmth[c] ?? 0) >= 2).length} of ${s.contacts.length}`],
      ['In 69', s.finale.won ? (s.finale.changed ? 'your side won, and history changed' : 'your side won') : s.finale.part ? 'you played a part' : 'it passed you by'],
    ],
    note: `Fame tier ${s.fameTier} of ${FAME.tiers.length}.`,
  }];
}

export function sheet(state: GameState): Sheet {
  const { run, pending } = playedOf(state.career);
  return {
    section: sectionOf(run),
    soldier: soldierOf(run),
    home: homeOf(run),
    record: run.ending && !pending ? recordOf(run) : null,
  };
}
