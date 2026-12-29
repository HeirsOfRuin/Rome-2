// The career in words: every number the screens show comes from the career layer, and these
// functions only name it. Placeholder wording for Phase 1; calibration (Phase 2) sets the voice.
import {
  MISSIONS, SEGMENTS, RANKS, FINALE, ENEMY, SECTION, CAP, DOWN, STYLES, SKILLS, LANGS, WAY, MONEY, FIGHT,
  power, bestStyle, impactOf, needOf, objectiveChance, wayOpen, lvl, rpsOf,
  type Run, type Way, type Kind, type Key, type Style, type Cand, type Query, type Told, type MoneyWhy, type ExchangeState, type FightMarks,
} from './career/index';
import { fragment } from './fragments';

export const KIND_NAMES: Record<Kind, string> = { line: 'the line', single: 'single combat', close: 'close work', skirmish: 'a skirmish', mounted: 'a mounted fight' };
export const KEY_NAMES: Record<Key, string> = {
  drill: 'legion drill', spear: 'spear and pilum', knife: 'knife and fists', sling: 'sling and bow', horse: 'the spatha from horseback',
  fieldcraft: 'fieldcraft', swimming: 'swimming', engineering: 'engineering', medicine: 'medicine', letters: 'letters', command: 'command', presence: 'presence',
  greek: 'Greek', celtic: 'Celtic', germanic: 'Germanic', aramaic: 'Aramaic',
};
export const PLACE_NAMES: Record<string, string> = {
  britannia: 'the invasion of Britain', garrison: 'garrison duty', revolt: 'Britain in revolt', quiet: 'the quiet years', transit: 'waiting in northern Italy', civilwar: 'the civil war',
  gannascus: 'Lower Germany, against Gannascus', messalina: 'Rome and Ostia, at the harbour works', bosporus: 'the Bosporus, with an allied king',
  chatti: 'Upper Germany, after the Chatti', gorneae: 'Armenia, the fortress of Gorneae', cumanus: 'Judaea, under Cumanus',
  felix: 'Judaea, under Felix', artaxata: 'Armenia, with Corbulo',
};
export const WAY_NAMES: Record<Way, string> = { force: 'by force', craft: 'by craft', people: 'through people' };
export const WAY_WHAT: Record<Way, string> = {
  force: 'one more fight, and the army sees it if it works',
  craft: 'no more fighting; your own skills carry it',
  people: 'no more fighting, little credit, and what you lean on is spent',
};
/** The men who can open a door (FRAME 2): one for each place a posting goes. Fictional. */
export const CONTACT_NAMES: Record<string, string> = {
  corbulo: "Corbulo's household", rome: 'a freedman in the palace', bosporus: "the allied king's steward",
  germany: 'a Ubian headman', armenia: 'an Armenian lord', judaea: 'a merchant of Caesarea',
  paulinus: "Suetonius Paulinus's household", // rules 22 (FRAME-chapter6 R6): the governor of 60, Otho's general in 69
  britain: 'Camulorix, the hide trader', // rules 14 (FRAME-britain-threads): made at the fort's market in 46
};
export const warmthWord = (w: number) => (w >= 3 ? 'a friend' : w >= 2 ? 'warm' : w >= 1 ? 'remembers you' : 'cold');
/** The way question: each way's chance, what it costs, or why it is shut (rule 6), in words. */
export function wayLine(s: Run, id: string, way: Way) {
  const name = `${WAY_NAMES[way][0]!.toUpperCase()}${WAY_NAMES[way].slice(1)}`;
  if (!wayOpen(s, id, way)) return `${name}: ${chanceWord(objectiveChance(s, id, way))}; ${WAY_WHAT[way]}.`;
  const m = MISSIONS[id]!;
  if (way === 'craft') {
    const keys = Object.keys(m.obj).filter((k) => !(STYLES as string[]).includes(k)).map((k) => KEY_NAMES[k as Key]);
    return `${name}: shut. It needs one of ${keys.slice(0, -1).join(', ')} or ${keys[keys.length - 1]}, and you have none of them yet.`;
  }
  return `${name}: shut. No one here would open a door for you. It needs ${CONTACT_NAMES[m.contact]} to remember you, a patron's favour of ${WAY.people.needFavour} (you have ${s.favour.patron}), or a man of the section who speaks ${KEY_NAMES[m.lang]} and trusts you.`;
}
export const CAND_NAMES: Record<Cand, string> = { otho: 'Otho', vespasian: 'Vespasian', patron: 'the patron' };
/** Placeholder names for the three written lads until the slice's frame names them. */

/** Every man has a name (the author, 2026-12-09); the named men are the ones with stories. */
export const ladName = (s: Run, i: number) => s.lads[i]?.name ?? 'a man of the section';
/** The named men alive: the first three, and any of the later three who have joined. */
export const namedAlive = (s: Run) => s.lads.filter((l) => l.alive && l.named !== null).length;
export function bondWord(b: number) {
  if (b >= 2) return 'would take a blow for you';
  if (b >= 1.5) return 'would drag you out';
  if (b >= 1) return 'trusts you';
  if (b >= 0) return 'barely knows you';
  return 'holds a grudge';
}
/** The warning a man needs before a fall (his save, 2026-12-14: killed with no one at "would drag
 *  you out", and nothing had said what that cost). Words only, and only when it is true. */
export const rescueLine = (s: Run) =>
  s.lads.some((l) => l.alive && l.bond >= DOWN.rescueBond) ? ''
    // the depot, 42: they have only just met him, so the same fact is said as what is to be earned
    : s.year <= 42 ? 'Nobody in this room would come for you yet if you fell. That is earned, and there is a winter to start.'
      : 'If you fell tomorrow, no man of the section would come for you.';
export const levelWord = (v: number, cap: number) => (v <= 0 ? 'untried' : `${v.toFixed(1)} of ${cap}`);
export const keyLevel = (s: Run, k: Key) => levelWord(s.lv[k], CAP[(STYLES as string[]).includes(k) ? 'style' : (SKILLS as string[]).includes(k) ? 'skill' : 'lang']);

/** How a style serves this kind of fight, against his best for it. */
export function fitWord(s: Run, st: Style, kind: Kind) {
  const p = power(s, st, kind), b = power(s, bestStyle(s, kind), kind);
  if (p >= b - 1e-9) return 'your best here';
  if (p >= 0.8 * b) return 'nearly as good';
  if (p >= 0.6 * b) return 'a poor fit';
  return 'a bad fit';
}

export function readLine(q: Extract<Query, { q: 'move' }>) {
  const m = q.read.moves.map((x) => x);
  if (q.read.how === 'sure') return `He will ${m[0]}. You are sure of it.`;
  if (q.read.how === 'likely') return `He will likely ${m[0]}.`;
  return `He will ${m[0]} or ${m[1]}: you cannot tell which.`;
}
/** The man in front of him, with what his temper means (fight.ts TEMPERS): the read's context. */
const TEMPER_WHAT: Record<string, string> = { aggressive: 'he presses more than most', steady: 'he guards more than most', cunning: 'he feints more than most' };
export const temperLine = (t: string) => `${/^[aeiou]/.test(t) ? 'An' : 'A'} ${t} man in front of you: ${TEMPER_WHAT[t] ?? 'you cannot tell how he fights'}.`;

/** A number of breaths or wounds as a person counts them: 1½, not 1.5. */
const half = (v: number) => `${v < 0 ? '−' : ''}${Math.floor(Math.abs(v)) || (Math.abs(v) % 1 ? '' : '0')}${Math.abs(v) % 1 ? '½' : ''}`;
/** Breath below nothing is spent: the rules keep counting (a guard gives back half), so the number stays. */
const breathWord = (b: number) => (b > 0 ? `breath ${half(b)}` : b === 0 ? 'breath spent' : `breath spent (${half(b)})`);
const signed = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');

/** Where the fight stands (DESIGN 6.1): footing first, because it decides the fight. */
export function exchangeLine(q: { ex: ExchangeState }) {
  const e = q.ex;
  const winded = e.breath <= 0 ? ' Out of breath: you fight weaker until a guard gives some back.' : '';
  return `Exchange ${e.i + 1} of ${e.n}. Footing ${signed(e.footing)}: at +${FIGHT.footingToWin} he breaks; not ahead after the last exchange, the fight is lost. Blood ${e.blood}, ${e.breath > 0 ? `breath ${half(e.breath)} of ${FIGHT.breath}` : breathWord(e.breath)}.${winded}${marksLine(e.marks)}`;
}
/** What the fight's turns have left on it until it ends (fight.ts F), in words. */
export function marksLine(m: FightMarks | undefined) {
  if (!m) return '';
  const w: string[] = [];
  if (m.guard) w.push(m.guard > 0 ? 'your guard counts for more' : 'your guard counts for less');
  if (m.press) w.push('your press counts for more');
  if (m.enemy < 0.999) w.push('the enemy is shaken');
  if (m.enemy > 1.001) w.push('the enemy is fired up');
  if (m.second) w.push('a second man is on you: every exchange you lose costs an extra wound');
  return w.length ? ` For the rest of this fight: ${w.join('; ')}.` : '';
}

// ---- what the player is told (state.ts Told): each exchange, the purse, the fallen --------------

const MOVE_WORD = { press: 'press', guard: 'guard', feint: 'feint', special: "style's own move" } as const;
/** One exchange, as it fell: what met what, who was stronger, and where it leaves him. */
export function exTold(t: Extract<Told, { e: 'ex' }>) {
  const mine = t.mine === 'special' ? 'press' : t.mine;
  const r = rpsOf(mine, t.theirs);
  const met = r > 0 ? `your ${MOVE_WORD[t.mine]} beat his ${t.theirs}`
    : r < 0 ? `his ${t.theirs} beat your ${MOVE_WORD[t.mine]}`
    : `your ${MOVE_WORD[t.mine]} met his ${t.theirs}`;
  const how = t.won
    ? `${r < 0 ? ', but you were the stronger' : r === 0 ? ', and you were the stronger' : ''}: ${t.big ? 'you drove him back two steps' : 'you gained a step'}`
    : `${r > 0 ? ', but he was the stronger' : r === 0 ? ', and he was the stronger' : ''}: you lost a step${t.saved ? ` and ${t.saved} took the blow meant for you` : t.big ? ' and took two wounds' : ' and took a wound'}`;
  const image = fragment(t.kind, t.style, t.mine, t.theirs, t.won, t.big, t.saved !== null, pickBy, `${t.i}:${t.mine}:${t.theirs}:${t.footing}:${t.blood}`);
  return `${image ? `${image} ` : ''}**Exchange ${t.i + 1}: ${met}${how}.** Footing ${signed(t.footing)}, blood ${t.blood}, ${breathWord(t.breath)}.`;
}
/** What an outcome did, set in bold on the screen (`**`, src/ui/App.tsx `rich`): the author's
 *  playtest, 2026-12-15, "bolding the actual action wording, so you can skim it and find the real
 *  outcome". */
export const strong = (t: string) => (t ? `**${t}**` : '');
/** A fixed pick from a list of tellings, by a key the rules already settled (a name, a year, an
 *  exchange): the same event is always told the same way, and no stream is drawn. */
export function pickBy<T>(key: string, list: readonly T[]): T {
  let h = 5381;
  for (let i = 0; i < key.length; i++) h = ((h << 5) + h + key.charCodeAt(i)) >>> 0;
  return list[h % list.length]!;
}
/** Covering a mate, told as it fell (the author's second playtest: "it should be worded that you
 *  block the blow, or kill his man from the side, or are too late"). The rules settle the wound;
 *  these say how. */
const COVER_TELLING: Record<0 | 1 | 2, ((n: string) => string)[]> = {
  0: [
    (n) => `You got your shield across ${n} in time and took the blow on its boss`,
    (n) => `You killed the man going for ${n} from the side, before his blow could fall`,
    (n) => `You hauled ${n} back by his belt and stood in the gap yourself`,
    (n) => `You caught the blade meant for ${n} on your own and turned it`,
  ],
  1: [
    (n) => `You were a moment late: you caught the blow meant for ${n}, but it opened your arm`,
    (n) => `You stepped in front of ${n}, and the point found you under the rim of your shield`,
    (n) => `You put the man going for ${n} down from the side, but not before he cut you across the thigh`,
  ],
  2: [
    (n) => `You threw yourself between ${n} and the knife and took it twice before his man went down`,
    (n) => `You took the blow meant for ${n} full on, and it put you on your knees`,
  ],
};
export function coverTold(t: Extract<Told, { e: 'cover' }>) {
  const w = (Math.min(2, Math.max(0, t.wounded)) as 0 | 1 | 2);
  const how = pickBy(`${t.name}:${t.fight ?? t.year ?? 0}:${t.i ?? 0}:${t.kind ?? ''}`, COVER_TELLING[w])(t.name);
  const cost = w === 0 ? 'No wound to you' : w === 2 ? 'Two wounds' : 'A wound';
  return `${how}. ${strong(`${cost}, and a step of ground given while you turned from your own man.`)} He will remember it.`;
}

const MONEY_WHY: Record<MoneyWhy, string> = {
  pay: "a year's pay, put by", plunder: 'your share of the plunder', mission: "the posting's reward and the patron's gift",
  missionFailed: 'a little from a posting that failed', missionPart: "part of the posting's reward, for part of its objective",
  move: 'her journey, following you to your new posting', upkeep: "the household's keep for the year", court: 'a gift for the patron',
  courtRival: "a gift for the patron's rival", trade: '', bribe: 'the price of a word in the right ear',
  kit: 'kit lost in the fight, stopped from your pay', spoils: 'what you took from the beaten enemy',
  duty: 'what came of a duty', camp: 'paid to keep the peace in the section', plan: "spent on the posting's plan", thread: 'spent keeping faith with someone',
};
export const money = (v: number) => `${Math.round(v).toLocaleString('en-GB')} sesterces`;
/** Every sesterce in or out, with why and what is left (the author's playtest: "Money was hard to follow"). */
export function moneyTold(t: Extract<Told, { e: 'money' }>) {
  const why = t.why === 'trade' ? (t.delta >= 0 ? "the trader's venture came back with profit" : "the trader's venture lost money") : MONEY_WHY[t.why];
  return `${t.delta >= 0 ? '+' : '−'}${money(Math.abs(t.delta))}: ${why}. Savings ${money(t.balance)}.`;
}
/** θ, theta nigrum: the mark set against a dead man's name on a Roman roster. */
export const DEAD_MARK = 'θ';
/** How a man died on campaign, by where the season was (placeholders until the places are written;
 *  the author's second playtest: six men in one career all died "lost on campaign"). */
const CAMPAIGN_DEATH: Record<string, string[]> = {
  britannia: ['taken by the marsh fever in the camp', 'drowned at a ford when the bank gave way under him', 'killed by a slingstone from the trees on the march', 'dead of a wound that went bad'],
  garrison: ['knifed on a foraging party that did not come back', 'dead of the fever that comes up off the marshes', 'killed when a patrol was caught in the open'],
  revolt: ['killed when the column was ambushed on the road south', 'cut down on a burnt farm the rebels had not left', 'dead of his wounds on the march'],
  quiet: ['dead of a fever in the winter barracks', 'killed in a tavern brawl that went too far', 'crushed when a wagon went over on a road works'],
  transit: ['dead of the river fever', 'knifed by deserters on the river road', 'drowned when a barge went over at the landing'],
  civilwar: ["killed by the other side's scouts on the march", 'dead of the sickness that ran through the camps'],
  gannascus: ["lost when a raider's boat came in under the mist", 'drowned when a boat went over in the estuary', 'killed on a beach watch at night'],
  messalina: ['found in the Tiber', 'killed in a street fight below the Palatine', 'taken by a fever in the city'],
  bosporus: ["killed when the allied king's men broke and left the flank open", 'dead of fever on the steppe', 'lost on a scouting ride and never found'],
  chatti: ['killed in an ambush in the forest', 'drowned crossing the river in spate', 'lost on a night patrol among the trees'],
  gorneae: ['struck by an arrow from the walls', 'dead of the flux inside the fortress', 'killed on a sally that went wrong'],
  cumanus: ['knifed in a crowded street', 'killed by a stone thrown from a roof', 'dead of a fever in Caesarea'],
  felix: ['knifed in the crowd at a feast day', 'killed on the road by men who came out of the hills', 'dead of the heat on the march'],
  artaxata: ['dead of the cold in the mountain passes', 'killed by an arrow from a hill fort', 'fell from the mountain track in the snow'],
};
const UNCOVERED_DEATH: Record<string, string[]> = {
  line: ['cut down in the line at your shoulder while you held your own place', 'killed beside you in the line when the man in front of him got under his shield'],
  close: ['knifed in the press beside you while you fought your own man', 'killed in the crush beside you, a blade you saw too late to stop'],
};
/** The first deaths (FRAME-chapter1 section 11): a written line for each of the first named men
 *  killed in Britain, 43-46, in place of "His story ends here." By how he died: beside you in a
 *  fight (`fight`: uncovered or too late), or taken by the campaign (`campaign`). No other man of
 *  the section is named in them: any of them may be dead too. Later deaths keep the plain line
 *  until their chapters are written. */
export const FIRST_DEATHS: Record<string, { fight: string; campaign: string }> = {
  Kaeso: {
    fight: 'You get to him when it is over. He has the look on his face he had at the depot the first night, as if somebody has told him a joke and he has not understood it yet. You close his eyes, because nobody else is going to. That night his place in the tent stays empty, and nobody puts their kit in it.',
    campaign: 'You were not there. They tell you at the evening fire, and you go and look at him anyway, wrapped in his cloak by the wagons, smaller than he was. He was the first man who spoke to you at the depot. Nobody in the section says his name that night, and every man of it is thinking it.',
  },
  Varro: {
    fight: 'Whatever there was between you is finished now, and not settled, and you find you are angry with him for that. When the section burns its dead, somebody has to put a coin in his mouth for the ferryman. It is you. You do not know why.',
    campaign: 'Two days ago you had words with him; you cannot now remember what about. The old hands say that is how it always goes: there is always something you meant to say. You never did mean to say anything to Varro. You find you would like the chance.',
  },
  Celer: {
    fight: 'He saw everything coming. He always did. Not this. The section stands round him not knowing what to do, because he was the one who would have told them. In the end somebody has to say it, and it is you: pick him up. We do not leave him in the mud.',
    campaign: 'Twenty years on the Rhine, and one wet summer in Britain does it. He would have had something to say about that, something short and dirty that made the new men laugh. Nobody else can think what it would have been. The section is quieter after, in a way you cannot fix.',
  },
};
export function fallenTold(t: Extract<Told, { e: 'fallen' }>) {
  const key = `${t.name}:${t.year ?? 0}`;
  const how = t.how === 'uncovered'
    ? `${pickBy(key, UNCOVERED_DEATH[t.kind ?? 'line'] ?? UNCOVERED_DEATH.line!)}: you did not step across for him`
    : t.how === 'late' ? 'killed by the blow you were too late to stop'
    : t.how === 'executed' ? 'put to death by the general\'s order, for leaving his colours'
    : t.how === 'deserted' && (t.year ?? 0) >= 67 ? 'over the wall in the night, with twenty-five years behind him and no seal on his tablet'
    : t.how === 'deserted' ? 'gone over the snow in the night, and not dead, as far as anyone knows; but gone'
    : pickBy(key, CAMPAIGN_DEATH[t.place ?? ''] ?? ['lost on campaign']);
  const first = t.named && (t.year ?? 99) <= 46 ? FIRST_DEATHS[t.name]?.[t.how === 'campaign' ? 'campaign' : 'fight'] : undefined;
  return t.how === 'deserted' ? `${t.name} is gone from the section, ${how.replace(/^gone over/, 'over')}.` : `${DEAD_MARK} ${t.name} is dead, ${how}.${first ? ` ${first}` : t.named ? ' His story ends here.' : ''}`;
}
/** What a lost fight cost him (data.ts LOSS): one thing, said plainly, with how long it lasts. */
export function lossTold(t: Extract<Told, { e: 'loss' }>) {
  switch (t.cost) {
    case 'trust': return `The lads saw you give ground: ${strong("every man's trust in you falls a little.")}`;
    case 'fame': return t.n > 0 ? `Word goes round that you gave ground: ${strong("the section's name suffers.")}` : 'Word goes round that you gave ground, but the section has no name yet to lose.';
    case 'wound': return `A cut that will not close before winter: ${strong(`${t.n >= 2 ? 'two blood' : 'one blood'} fewer in every fight for the rest of the season.`)}`;
    case 'kit': return t.n > 0 ? `Your shield was lost in the fight. ${strong('A new one is stopped from your pay.')}` : 'Your shield was lost in the fight, and you have nothing to pay for a new one: the quartermaster lets it go this once.';
  }
}
export function toldLine(t: Told) {
  switch (t.e) {
    case 'loss': return lossTold(t);
    case 'ex': return exTold(t);
    case 'cover': return coverTold(t);
    case 'money': return moneyTold(t);
    case 'fallen': return fallenTold(t);
    default: return ''; // the fight's beats: beats.ts told
  }
}
/** A fight's end, and what winning or losing it is worth (fight.ts: fame and learning). */
export function fightEndLine(kind: Kind, res: string) {
  const k = cap(KIND_NAMES[kind]);
  if (res === 'decisive') return `${k}, won: he broke. The section's name grows, half again for a rout.`;
  if (res === 'won') return `${k}, won: you ended it ahead on footing. The section's name grows.`;
  if (res === 'quiet') return `${k}: it ended without a blow. Nothing for the section's name, and nothing learned of your style, but no one hurt.`;
  if (res === 'lost') return `${k}, lost: you ended it giving ground. No credit to the section's name, and less learned from it.`;
  return `${k}: you went down.`;
}
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** The odds of a trader's venture, from the rules' own numbers (data.ts MONEY.trade). */
export function tradeLine(s: Run) {
  const stake = Math.min(MONEY.trade.maxStake, s.money * MONEY.trade.share);
  const mean = MONEY.trade.mean + MONEY.trade.perContact * s.contacts.length;
  const lose = normalCdf(-mean / MONEY.trade.sd);
  return `Put ${money(stake)} of your ${money(s.money)} into a trader's venture. On average it comes back ${Math.round(mean * 100)}% larger; about ${Math.round(lose * 10)} in 10 lose money.`;
}
function normalCdf(z: number) { // Abramowitz and Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
}
export const courtCost = (s: Run) => money(MONEY.courtCost * (1 + s.rank));

export const dangerWord = (d: number) => (d >= 1.3 ? 'very dangerous' : d >= 1.1 ? 'dangerous' : d >= 0.9 ? 'hard' : 'quieter than most');
export const chanceWord = (p: number) => (p >= 0.8 ? 'likely' : p >= 0.6 ? 'more likely than not' : p >= 0.4 ? 'an even chance' : p >= 0.2 ? 'unlikely' : 'very unlikely');

/** The fame burden in words (DESIGN 6.4): how much stronger enemies are for the section's name. */
export function burdenLine(s: Run) {
  const pct = Math.round((100 * s.fame) / ENEMY.fameBurden);
  if (pct < 3) return 'The section has no name yet. Nobody sends you anywhere for it.';
  return `Your name goes ahead of you. They will send you where the enemy is best: about ${pct}% harder fights than a section without a name would see.`;
}

/** What a posting will need (DESIGN 6.4): its kinds of fight, and what its objective reads. */
/** A line of story above a posting's facts, where written (calibration first batch, 2026-12-14). */
export const POSTING_STORY: Record<string, string> = {
  gannascus: "A new legate has come to Lower Germany, and the coast of Gaul is burning. A man called Gannascus, who learned his trade in Rome's own auxiliaries, has gone over to the Chauci and leads them raiding in light boats. The new legate is Domitius Corbulo, and the stories about him have already crossed the sea.",
  messalina: "The Emperor is building a harbour at Ostia, where the Tiber meets the sea: two great arms of stone out into the water, and a lighthouse founded on the hulk of the ship that brought an obelisk from Egypt for the last emperor, filled with concrete and sunk where it lay. The works need guarding, and the freedman who has charge of them needs men he can trust, because Rome is full of people watching to see who the palace trusts.",
};
export function postingLine(s: Run, id: string) {
  const m = MISSIONS[id]!;
  const kinds = Object.entries(m.kinds).sort((a, b) => b[1]! - a[1]!).map(([k]) => KIND_NAMES[k as Kind]);
  const styleFor = (k: Kind) => STYLES.filter((st) => st !== 'horse' || m.ala || s.ala).reduce((a, st) => (power(s, st, k) > power(s, a, k) ? st : a));
  const mounted = m.kinds.mounted ? ' Mounted fights: you ride with an allied cavalry wing. Spear or horse.' : '';
  const needs = Object.keys(m.obj).map((k) => {
    const v = lvl(s, k as Key), mark = v >= 2 ? 'you have it' : v >= 1 ? 'you are near' : 'you lack it';
    return `${KEY_NAMES[k as Key]} (${mark})`;
  }).join(', ');
  return `${POSTING_STORY[id] ? `${POSTING_STORY[id]} ` : ''}${PLACE_NAMES[id]![0]!.toUpperCase()}${PLACE_NAMES[id]!.slice(1)}. ${dangerWord(m.danger)[0]!.toUpperCase()}${dangerWord(m.danger).slice(1)}. Fights: ${kinds.join(', ')}; your best style for the first is ${KEY_NAMES[styleFor(Object.keys(m.kinds)[0] as Kind)]}.${mounted} The objective will need ${needs}, or force, or friends there. As you stand now, meeting it is ${chanceWord(objectiveChance(s, id))}.`;
}

/** 69 shown as bands, never the number (DESIGN 14, question 4). */
export function bandWord(s: Run, c: Cand) {
  const v = impactOf(s, c) + FINALE.impact.keyFight * 0.5, need = needOf(c);
  if (v >= need + 1) return 'enough, if the day goes well';
  if (v >= need - 1) return 'close: one good day could do it';
  if (v >= need - 3) return 'not yet enough to turn a battle';
  return 'far short';
}

export const rankName = (s: Run) => RANKS[s.rank]!;
export function placeLine(s: Run) {
  const id = s.where.mission ?? s.where.seg;
  return id ? PLACE_NAMES[id] ?? id : 'the depot on the Rhine';
}

/** Log lines the player hears another way: the fallen and a debt paid come as Told lines. */
/** The household's end in the revolt, told as itself (rules 22, FRAME-chapter6 R3). */
const REVOLT_NEWS: Record<string, string> = {
  'patronletter: seen doing it': 'They find the letter in the lining of your scabbard. It is only three lines about a horse. It is enough.',
  'corbulo: seen doing it': 'You are a man of Corbulo\'s, and said so, in front of a clerk. It is enough, that year.',
  'goes home to Britain with the legion, and out of it': 'You march north over the Alps with the legion, and take ship, and you are out of it.',
  'takes his discharge, and walks out of the gate': 'You take your tablet from the clerk. The wax is still warm. You walk out of the gate, and nobody stops you.',
  'his name is taken off the list of centurions to be killed': 'Vitellius\'s officers have a list of the bravest centurions on the other side, and yours was on it. Somebody has drawn a line through it. It is Titus Cominius, of all people, who had it done.',
  'swears to Vespasian, as the beaten legions did': 'You swear to Vespasian. It is your fourth emperor in a year.',
  'his household lost at Camulodunum': 'Your household did not get out of Camulodunum. You ask everyone who came away from it, for as long as there is anyone to ask, and nobody saw them on the road.',
  'his household got out of Camulodunum before the end': 'Your household got out of Camulodunum. They are found on the road, in the crowd, with what they could carry, alive.',
};
const TOLD_ELSEWHERE = [/^a mate lost on campaign/, /^a mate killed beside him/, / takes a blow meant for him: the debt paid$/, /^meets a woman /, /: a mate (executed|deserted)$/];
/** Ids in the rules' log, as the player names them. */
const LOG_NAMES: Record<string, string> = {
  britain: 'Britain', rhine: 'the Rhine camps', east: 'the East', germany: 'Germany', armenia: 'Armenia', judaea: 'Judaea',
  rome: 'Rome', otho: 'Otho', vespasian: 'Vespasian', patron: 'the patron', people: 'through people', force: 'by force', craft: 'by craft',
};
/** A log line from the rules, as news for the player; null when it is told another way. Ids
 *  become names, then he becomes you, then the first letter is raised: raised first, "the civic
 *  crown: he saved" became "Tyou civic crown" (the author's playtest, 2026-12-09). */
export function newsWord(line: string): string | null {
  let t = line.replace(/^\d+ \| /, '').replace(/^ENDING \w+: /, '').replace(/ \(p [\d.]+\)$/, '').replace(/ \(impact [\d.]+\)$/, '');
  if (TOLD_ELSEWHERE.some((r) => r.test(t))) return null;
  if (REVOLT_NEWS[t]) return REVOLT_NEWS[t]!;
  // a moment's disgrace, bought off by a friend: the reason in words, not the moment's id
  t = t.replace(/ \((\w+): seen doing it\)$/, (_m, id: string) => ` (${id === 'patronletter' ? "Volusenus's letter" : id === 'corbulo' ? "Corbulo's name" : 'what he was seen to do'})`);
  t = t.replace(/\bby (people|force|craft)\b/g, (_m, w: string) => LOG_NAMES[w]!)
    .replace(/^(\w+):/, (m, id: string) => (PLACE_NAMES[id] ? `${PLACE_NAMES[id]}:` : m))
    .replace(/posted to (\w+)/, (m, id: string) => (PLACE_NAMES[id] ? `posted to ${PLACE_NAMES[id]}` : m))
    .replace(/by his friend in (\w+)/, (m, id: string) => (CONTACT_NAMES[id] ? `by ${CONTACT_NAMES[id]}, his friend` : m))
    .replace(/\b(britain|rhine|east|germany|armenia|judaea|rome|otho|vespasian)\b/g, (w) => LOG_NAMES[w]!)
    .replace(/\b(from|by) patron\b/g, '$1 the patron').replace(/^patron falls/, 'the patron falls')
    .replace(/^promoted (.+) \((winter|in the field)\)$/, (_m, rank: string, why: string) => `promoted to ${rank} ${why === 'winter' ? 'at the winter review' : 'in the field, after the battle'}`)
    .replace(/\bhe\b/g, 'you').replace(/\bhis\b/g, 'your').replace(/\bhim\b/g, 'you');
  return cap(t) + '.';
}

export const ALL_KEYS = [...STYLES, ...SKILLS, ...LANGS] as Key[];
export { SEGMENTS, SECTION };
