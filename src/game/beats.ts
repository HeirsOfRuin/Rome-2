// The fight's beats in words (FRAME-decisions-and-prose 6): each approach's button, the turn of
// events, and what happened, told as it fell. Placeholder prose until calibration (Phase 2) sets
// the voice; the rules are data.ts OPENINGS, EVENTS, ENDINGS and COVER, and nothing here is read
// by them. Odds are words, never numbers (the author, 2026-12-10: "Don't add numbers").
import { serviceTold } from './service';
import { kitTold } from './kit';
import { QUIET_WORDS, QUIET_BACK, QUIET_ORDERS, TRANSIT_ORDERS } from './quiet';
import { QUIET_NIGHTS, QUIET_DUTIES, TRANSIT_DUTIES } from './quietnights';
import {
  OPENINGS, EVENTS, ENDINGS, DUTIES, NIGHTS, MOMENTS, SECTION, BRIEF, INTO, STEPS, EDGE, MISSIONS, SAFE_CITY, beatChance, shutWhy, latinHere, readsHere, bestStyle,
  type Run, type Kind, type Key, type Style, type Approach, type FightFx, type Reads, type Query, type Told, type Way, type ThreadKind, beatOf,
} from './career/index';
import { KIND_NAMES, KEY_NAMES, CONTACT_NAMES, PLACE_NAMES, pickBy, toldLine, chanceWord, strong } from './words';
import { postingKind } from './career/postings';
import { craftKeys } from './career/fight';
import { CROSSING_WORDS, CROSSING_BG } from './crossing';
import { BRITAIN_DUTIES, REVOLT_DUTIES, BRITAIN_NIGHTS } from './britain';
import { CHAPTER2_NIGHTS as NIGHTS2 } from './chapter2nights';
import { CHAPTER3_NIGHTS } from './chapter3nights';
import { CHAPTER4_NIGHTS } from './chapter4nights';
import { GARRISON_NIGHTS } from './garrisonnights';
import { CHAPTER5_NIGHTS } from './chapter5nights';
import { REVOLT_NIGHTS, RECKONING_DUTIES } from './chapter6nights';
import { CHAPTER7_WORDS, CHAPTER7_BACK, KEY_TITLES7, bedriacumOpening, bedriacumExchange, bedriacumTurn, bedriacumAfter, fateTold } from './chapter7';
import { cremonaOpening, cremonaExchange, cremonaTurn, cremonaAfter, guardOpening, guardExchange, guardTurn, guardAfter } from './chapter7roads';
import { DUTIES_68, DUTIES_69, CIVILWAR_NIGHTS, ORDERS_YEAR } from './chapter7nights';
import { CHAPTER6_WORDS, CHAPTER6_BACK, KEY_TITLES6, ORDERS_61, familyLine, onTheRoads, ROADS_OPENING, monaOpening, monaExchange, monaTurn, monaAfter, battleOpening, battleExchange, battleTurn, battleAfter } from './chapter6';
import { CHAPTER5_WORDS, CHAPTER5_BACK, KEY_TITLES5, olivesOpening, olivesExchange, olivesTurn, olivesAfter, volandumOpening, volandumExchange, volandumTurn, volandumAfter } from './chapter5';
import { BRIEF_FELIX, EDGE_FELIX, INTO_FELIX, STEPS_FELIX, CLIMAX_FELIX, AFTER_FELIX, TOLD_FELIX } from './chapter5judaea';
import { BRIEF_ARTAXATA, EDGE_ARTAXATA, INTO_ARTAXATA, STEPS_ARTAXATA, CLIMAX_ARTAXATA, AFTER_ARTAXATA, TOLD_ARTAXATA } from './chapter5armenia';
import { GARRISON_WORDS, GARRISON_BACK, GARRISON_ORDERS, KEY_TITLES_GARRISON, homecoming, queenOpening, queenExchange, queenTurn, queenAfter } from './garrison';
/** the nights told by place, chapters 2 and 3 (the posting's id) */
const CHAPTER2_NIGHTS: typeof CHAPTER3_NIGHTS = { ...NIGHTS2, ...CHAPTER3_NIGHTS, ...CHAPTER4_NIGHTS, ...CHAPTER5_NIGHTS, garrison: GARRISON_NIGHTS, revolt: REVOLT_NIGHTS, quiet: QUIET_NIGHTS, civilwar: CIVILWAR_NIGHTS };
import { MOMENT1_WORDS, riverOpening, riverExchange, riverTurn, riverAfter, KEY_TITLES } from './chapter1';
import { SECTION_WORDS, SECTION_BACK } from './section';
import { THREADS1_WORDS, THREADS1_BACK, VELVINNA_MET, VELVINNA_HOME, isVelvinna } from './threads1';
import { BRIEF_BOSPORUS, EDGE_BOSPORUS, INTO_BOSPORUS, STEPS_BOSPORUS, CLIMAX_BOSPORUS, AFTER_BOSPORUS, TOLD_BOSPORUS } from './chapter3bosporus';
import { BRIEF_CHATTI, EDGE_CHATTI, INTO_CHATTI, STEPS_CHATTI, CLIMAX_CHATTI, AFTER_CHATTI, TOLD_CHATTI } from './chapter3chatti';
import { CHAPTER3_WORDS, CHAPTER3_BACK, KEY_TITLES3, aorsiOpening, aorsiExchange, aorsiTurn, aorsiAfter } from './chapter3';
import { BRIEF_ARMENIA, EDGE_ARMENIA, INTO_ARMENIA, STEPS_ARMENIA, CLIMAX_ARMENIA, AFTER_ARMENIA, TOLD_ARMENIA } from './chapter4armenia';
import { BRIEF_JUDAEA, EDGE_JUDAEA, INTO_JUDAEA, STEPS_JUDAEA, CLIMAX_JUDAEA, AFTER_JUDAEA, TOLD_JUDAEA } from './chapter4judaea';
import { CHAPTER4_WORDS, CHAPTER4_BACK, KEY_TITLES4, wallOpening, wallExchange, wallTurn, wallAfter, cloistersOpening, cloistersExchange, cloistersTurn, cloistersAfter } from './chapter4';
import { CHAPTER2_WORDS, CHAPTER2_BACK, KEY_TITLES2, raidersOpening, raidersExchange, raidersTurn, raidersAfter, INTO_GERMANY, STEPS_GERMANY, CLIMAX_GERMANY, AFTER_GERMANY, TOLD_GERMANY, INTO_ROME, STEPS_ROME, CLIMAX_ROME, CLIMAX_ROME_OUT, AFTER_ROME, TOLD_ROME } from './chapter2';

/** Every moment's words (data.ts MOMENTS): the crossing's (crossing.ts), chapter 1's (chapter1.ts)
 *  and the section's (section.ts). */
export const MOMENT_WORDS = { ...CROSSING_WORDS, ...MOMENT1_WORDS, ...SECTION_WORDS, ...THREADS1_WORDS, ...CHAPTER2_WORDS, ...CHAPTER3_WORDS, ...CHAPTER4_WORDS, ...GARRISON_WORDS, ...CHAPTER5_WORDS, ...CHAPTER6_WORDS, ...QUIET_WORDS, ...CHAPTER7_WORDS };
/** A section moment's read-back line: what the earlier scene's answer left behind. */
const backOf = (s: Run, id: string) => { const f = THREADS1_BACK[id] ?? CHAPTER2_BACK[id] ?? CHAPTER3_BACK[id] ?? CHAPTER4_BACK[id] ?? GARRISON_BACK[id] ?? CHAPTER5_BACK[id] ?? CHAPTER6_BACK[id] ?? QUIET_BACK[id] ?? CHAPTER7_BACK[id]; if (f) return f(s); const b = SECTION_BACK[id]; return b ? b.by[s.said[b.of] ?? ''] ?? b.else : ''; };
/** A moment's approach as it stands for him: the tribune's favour is not given by a moment whose
 *  `favourFrom` he is below (rules 14: the centurion's errand, not the tribune's). */
const asKnown = (s: Run, id: string, a: Approach): Approach => {
  const m = MOMENTS[id];
  if (m?.favourFrom === undefined || s.said[`${id}:known`] !== 'no') return a;
  const strip = (fx: FightFx) => ({ ...fx, favour: undefined });
  return { ...a, clean: strip(a.clean), price: strip(a.price), wrong: strip(a.wrong) };
};

type Lines = { label: string; clean: string; price: string; wrong: string };

/** Talk among Romans, in Italy, 67 to 69 (rules 27): there is no tongue to be strange in. */
const LATIN_WORDS: Record<string, Lines> = {
  talk: { label: 'Talk first. They are Romans too.', clean: 'You ask him where he is from. It turns out that there is nothing between you that either of you started. He lowers the knife, and you both go home.', price: 'He listens long enough to give you the first move.', wrong: 'He lets you get as far as "comrade", and comes at you.' },
  calm: { label: 'Speak to them, as one of their own.', clean: 'They listen. Somebody laughs. The man in front of you finds that he has no friends behind him.', price: 'They hear you, and do nothing.', wrong: 'They have had soldiers being reasonable at them all year. They press closer.' },
};

/** The openings, by approach id (data.ts OPENINGS). */
export const OPEN_WORDS: Record<string, Lines> = {
  // The line's three, calibration first batch (2026-12-14): the house voice for the author's
  // verdict. Every outcome agrees with data.ts OPENINGS.line; the effect sentence follows it.
  shields: {
    label: 'Lock shields, and let them come to you.',
    clean: 'You set your feet and bring the shield in hard against the man beside you, rim to rim, and the whole file does the same. They hit it at a run. The shock goes up your arm into your teeth. But the wall does not move, and the man in front of you has nowhere to go, and his chest is right there over the rim.',
    price: 'They hit the wall at a run and it holds, just. You are pushing back with your whole weight, boots sliding, the boss jammed in your shoulder. When the pressure eases you are dragging air in through your mouth, and the real fighting has not started.',
    wrong: 'They hit the wall where you stand. Your back foot slides, and for a moment the shield is all that keeps you up. When you get your feet again the line is a pace in front of you, and the man beside you is shouting at you to close up.',
  },
  volley: {
    label: 'Throw your pilum, and close at the run.',
    clean: 'You throw on the shout with the rest of the rank. Your pilum takes his shield high and the soft iron bends, and now he has a yard of shaft dragging his arm down. He tries to shake it loose. You are on him before he can, and he goes back a step with your boss in his face.',
    price: 'The volley goes over in a dark rush and comes down among them, and you run in after it with your heart going like a hammer. They have closed up again by the time you get there. You arrive blowing like a horse, with nothing to show for the run.',
    wrong: 'Your throw goes high and wide, into nobody. You run anyway, because the rank is running. You get there late and blown, and they come at you before you have your feet under you. You give ground.',
  },
  shoulder: {
    label: 'Keep close to the man beside you, whatever happens.',
    clean: 'You go in with your shoulder touching his, step for step, as if the two of you were one man with two swords. When a spear comes at his open side your shield is already there. When one comes at you, his is. The man in front of you sees no gap anywhere, and hesitates.',
    price: 'You keep with him. It means watching his feet as much as the enemy, and holding your own blow until he is set. Nobody gets in between you. But the man in front of you has the first stroke, and he takes it.',
    wrong: 'You look to your left to find him in the press, and when you look back the man in front of you is already on you. You take it on the shield, badly, and go back a step. The man beside you goes back with you.',
  },
  measure: { label: 'Circle, and take his measure first.', clean: 'You see how he sets his feet. You will know his first move.', price: 'You learn a little, and circling costs you breath.', wrong: 'He does not wait to be measured; he comes in while you watch.' },
  boast: { label: 'Answer his boast, so the army hears.', clean: 'The army laughs with you; he comes on angry and careless.', price: 'Your words fall flat. Nobody will remember them.', wrong: 'He has the better of the words, and the watching men cheer him.' },
  straight: { label: 'Go straight in.', clean: 'You are on him before he is set.', price: 'He is ready for you; the rush costs breath and gains nothing.', wrong: 'You run onto his point.' },
  talk: { label: 'Talk first, in their own tongue.', clean: 'He hears his own language and lowers the knife. It ends without a blow.', price: 'He hesitates long enough to give you the first move.', wrong: 'Your words come out wrong. He hears a soldier, and comes at you.' },
  first: { label: 'Strike first, with the knife.', clean: 'You have him before he knows you have moved.', price: 'You strike first, but he cuts you as you close.', wrong: 'He saw it coming; his blade finds you first.' },
  wall: { label: 'Put your back to a wall.', clean: 'No one can get behind you, and he must come at you on your terms.', price: 'The wall keeps your back safe, and it will be short.', wrong: 'You back into a corner and give him the ground.' },
  ground: { label: 'Go to ground and wait.', clean: 'From cover you watch how they move. You will read the first of them.', price: 'You wait, cold and cramped, and it costs you.', wrong: 'They find you before you are settled.' },
  high: { label: 'Take the high ground.', clean: 'From the rise your first stones fall among them.', price: 'You make the rise, blown.', wrong: 'The climb is longer than it looked; you reach the top spent and a step behind.' },
  rush: { label: 'Rush them before they are ready.', clean: 'You are among them before they can loose.', price: 'You are among them, but a stone finds you on the way.', wrong: 'A stone takes you in the run; you arrive hurt and blown.' },
  flank: { label: 'Ride at their flank.', clean: 'You come in on their open side.', price: 'They turn to meet you; the ride costs your horse its wind for nothing.', wrong: 'They are ready for it, and you are thrown back.' },
  wing: { label: 'Hold the wing together.', clean: 'The wing rides as one, and their charge loses heart.', price: 'You keep them together. No more.', wrong: 'Your orders are lost in the noise, and their riders take heart.' },
  standard: { label: 'Stay with the standard and the men around it.', clean: 'Close by the standard, no one is caught alone.', price: 'You keep your station, and your horse tires.', wrong: 'You lose the standard in the dust and fall a step behind.' },
};

/** The turns of events (data.ts EVENTS): what happens, and each answer. */
export const EVENT_WORDS: Record<string, { text: string; answers: Record<string, Lines> }> = {
  // gap, shield and centurion: calibration first batch (2026-12-14). Dealt wherever the line is
  // fought, so they name no people and no ground. `shield` comes in close work too: no ranks in it.
  gap: { text: 'The man in front of you goes down, and the one behind him does not step up. For a breath there is a hole in their line as wide as a door. Through it you can see the ground behind them, their baggage, a boy holding horses.', answers: {
    push: { label: 'Go into the gap.', clean: 'You are through it before it closes. Men on both sides turn to look at you, and their line folds back from the hole like cloth from a tear.', price: 'You get through, and somebody on the side you were not watching opens your arm for it.', wrong: 'It closes behind you. A blade finds you, and now there are two of them.' },
    close: { label: 'Stay where you are, and close up the file.', clean: 'You let it go and lock shields with the men either side. The gap fills on their side too, but your file is tighter than it was, and you can feel it.', price: 'You hold your place and let the hole close. Nothing gained by it, and nothing lost.', wrong: 'While you are shuffling into line, the man who fills the gap comes straight at you, and you give a step.' },
    call: { label: 'Shout for the lads to come through with you.', clean: 'You go in shouting, and they come behind you, the whole file. It is ragged and loud and it works. Later the optio asks who led it.', price: 'Some of them hear you. You get in a pace together before the gap shuts.', wrong: 'Nobody hears you over the noise. You have stepped out of the file, and the men either side of you are left with your place empty between them.' },
  } },
  shield: { text: 'A blow lands on the top of your shield, hard, and you feel it go. The board has split down the grain from the rim to the boss, and the two halves are flapping on the leather.', answers: {
    take: { label: 'Grab a shield off the ground.', clean: 'There is one at your feet, its owner beyond needing it. You have it up before his next blow, though the stoop leaves you gasping.', price: 'You bend for one, and he drives you back a step while your hand is down.', wrong: 'You fumble the grip, and give ground. The shield you come up with is warped and too small.' },
    half: { label: 'Fight on behind what is left of it.', clean: 'You turn the good half to him. It still takes most of what he sends.', price: 'Half a shield is half a shield. You feel every blow now.', wrong: 'The loose half swings into your face as you lift it, and his blade comes in behind it.' },
    back: { label: 'Drop back, and let the man behind you take your place.', clean: 'You shout and step back, and the man behind you steps through without a word. You stand behind him with your hands on your knees until you can breathe again.', price: 'You drop back and he comes through. It costs you a pace.', wrong: 'You step back into the man behind you, and the two of you tangle. By the time it is sorted out you have given two paces.' },
  } },
  // "A centurion", not "the": it holds at every rank, his own centurion's or the next century's.
  centurion: { text: 'A centurion is down. One moment he is beside you, shouting, his crest above the rest. The next he is on his knees with a spear through his thigh, still shouting.', answers: {
    place: { label: 'Take his place, and give the orders.', clean: 'You step into his place and start shouting the step, and they move to it. The enemy sees who is shouting. You have their attention now, all of them.', price: 'You take his place and the men hold. Across the line, a dozen of them have marked you as the one to kill.', wrong: 'They know an officer when they hear one. The first man at you is the best of them, and he cuts you before you have finished your first order.' },
    drag: { label: 'Drag him back behind the line.', clean: 'You get him by the harness and haul. The lads close over the place where he was. He swears at you all the way back.', price: 'You get him back. It costs the file a pace while you do it, and he barely knows who has him.', wrong: 'You get him back. One of them comes after the two of you, and opens your leg before the lads drive him off.' },
    on: { label: 'Leave him to the others, and fight on.', clean: 'You leave him. Someone behind will get to him, or no one will.', price: 'You leave him. Someone behind will get to him, or no one will.', wrong: 'You leave him. Someone behind will get to him, or no one will.' },
  } },
  second: { text: 'A second man comes at you from the side.', answers: {
    turn: { label: 'Turn to meet him.', clean: 'You put him down before he is set.', price: 'You put him down, but your first man gets a blow in.', wrong: 'You turn too late. He cuts you, and he is still there.' },
    wall: { label: 'Get your back to a wall.', clean: 'With a wall behind you they come one at a time, and it will be short.', price: 'The wall helps, but the second man stays with you.', wrong: 'There is no wall near enough.' },
    shout: { label: 'Shout for a mate.', clean: 'A mate comes and takes him off you.', price: 'A mate comes, and takes a cut doing it.', wrong: 'No one hears you.' },
  } },
  begs: { text: 'He drops his blade and begs.', answers: {
    spare: { label: 'Spare him. He may know something.', clean: 'He talks, and the tribune will want to hear it.', price: 'You let him live. He knows nothing.', wrong: 'It was a trick: a knife from his belt.' },
    kill: { label: 'Finish him.', clean: 'It is done. One of the lads looks away.', price: 'It is done. One of the lads looks away.', wrong: 'It is done. One of the lads looks away.' },
  } },
  crowd: { text: 'The crowd closes in around you.', answers: {
    calm: { label: 'Calm them in their own tongue.', clean: 'They listen, and the man in front of you loses his friends.', price: 'They hear you, and do nothing.', wrong: 'They hear a foreigner, and press closer.' },
    force: { label: 'Force a way through.', clean: 'You shove through and gain a step.', price: 'You get through, cut by someone you never saw.', wrong: 'Someone in the crowd cuts you.' },
    wait: { label: 'Stand, and wait for the section.', clean: 'The section comes up and the crowd thins.', price: 'The section is slow, and the fight goes on longer.', wrong: 'While you wait, he takes a step from you.' },
  } },
  slinger: { text: 'Stones come from a slinger in the rocks.', answers: {
    after: { label: 'Go after him.', clean: 'You flush him out, and the others lose heart.', price: 'He gets away, and you are blown from the chase.', wrong: 'A stone takes you as you climb.' },
    shoot: { label: 'Shoot back.', clean: 'Your stone finds him, and the others shrink back.', price: 'You keep his head down.', wrong: 'Your shots go wide.' },
    cover: { label: 'Shield up and wait it out.', clean: 'You get your breath back under the shield.', price: 'You wait.', wrong: 'While you shelter, they take a step from you.' },
  } },
  trees: { text: 'They fall back toward the trees.', answers: {
    pursue: { label: 'Go after them.', clean: 'You catch them at the treeline.', price: 'You catch them, and get cut doing it.', wrong: 'There were more in the trees.' },
    hold: { label: 'Hold, and get your breath.', clean: 'You let them go, and breathe.', price: 'You hold.', wrong: 'You hold.' },
  } },
  slips: { text: 'He slips in the mud.', answers: {
    finish: { label: 'Finish it while he is down.', clean: 'He does not get up.', price: 'He gets up, a step behind.', wrong: 'He rolls clear.' },
    up: { label: 'Let him get up.', clean: 'The army sees it, and the section\'s name grows.', price: 'Some of them see it.', wrong: 'Some see it, and he comes up angry.' },
  } },
  army: { text: 'The watching army cheers for him.', answers: {
    answer: { label: 'Answer them.', clean: 'You turn the cheering your way, and he falters.', price: 'Nobody hears you.', wrong: 'They jeer you, and he takes heart.' },
    ignore: { label: 'Shut them out and watch his feet.', clean: 'You see his next move coming.', price: 'You keep your eyes on him.', wrong: 'You keep your eyes on him.' },
  } },
  horse: { text: 'Your horse is hit and going down.', answers: {
    jump: { label: 'Jump clear.', clean: 'You land on your feet, a step behind.', price: 'You land hard, winded and a step behind.', wrong: 'You land badly.' },
    hold: { label: 'Hold on and keep it going.', clean: 'The horse stays up.', price: 'The horse stays up, but you take a blow.', wrong: 'It goes down on your leg.' },
  } },
  scatter: { text: 'Their riders break and scatter.', answers: {
    ride: { label: 'Ride them down.', clean: 'You cut down two before they reach the trees.', price: 'You catch one.', wrong: 'One turns on you.' },
    rally: { label: 'Rally the wing on you.', clean: 'The wing forms on you, and the officers see it.', price: 'The wing forms slowly.', wrong: 'The wing forms slowly.' },
  } },
};

/** When the enemy breaks (data.ts ENDINGS). */
export const END_WORDS: Record<string, Lines> = {
  // Calibration first batch (2026-12-14). Asked after every kind of fight in every place, so they
  // name no ground and no people: no torcs to strip from the dead at Bedriacum.
  pursue: { label: 'Go after them.', clean: 'You run them down across the open ground, and they throw away shields and food and anything that slows them. You come back with a bronze bowl and a good knife, and the army watched you do it.', price: 'You chase them a long way and catch nobody worth catching. But the whole army saw the section run them off.', wrong: 'One of them has stopped where the ground drops away, with a spear, and it goes in above your knee before you see him.' },
  tend: { label: 'Stay, and see to the lads.', clean: 'You go along the file with a waterskin and your spare tunic torn into strips. Men you have hardly spoken to hold still and let you.', price: 'You do what you can. It is not much, and you are not a surgeon, but you are there.', wrong: "There is not much anyone could do. You kneel with your hands full of a man's blood until the surgeon's boy comes." },
  strip: { label: 'Strip the dead.', clean: 'A sword better than your own, a purse, a ring worked off a swollen finger. One of the lads who keeps a little altar in his pack watches you at it, and turns away.', price: 'A few coins and a brooch. One of the lads turns his back on you while you work.', wrong: 'Hardly anything: a handful of bronze, a bent pin. You go through every one of them for it, and the lads see you do it.' },
};

/** The paragraph that opens a fight, by kind (q_open's {open_line}). Only the line is written
 *  (calibration first batch); the others show nothing yet. It names no officer, place or people:
 *  the same words serve any year, any rank, and 69, when the men across the gap are Romans. */
export const OPEN_LINE: Partial<Record<Kind, string>> = {
  line: 'The two lines are a long throw apart and closing. Across the gap they are beating on their shields and shouting things you would understand in any language. Somewhere down the rank a voice is saying the same few words to every man, over and over. Your mouth has gone dry. The man at your shoulder shifts his feet, and you can smell him: wool fat, old sweat, the onion he ate at dawn. The cornu will sound soon.',
};

/** "your legion drill", "your spatha from horseback" (not "your the spatha"). */
const yours = (k: Key) => `your ${KEY_NAMES[k].replace(/^the /, '')}`;
/** What an approach leans on, in words. */
export function readsWord(r: Reads, kind: Kind, st: Style): string {
  if (r === 'style') return yours(st);
  if (r === 'exp') return `your experience of ${KIND_NAMES[kind]}`;
  if (r === 'section') return 'the section';
  if (r === 'lang') return 'the tongue spoken here';
  if (r === 'none') return 'nothing';
  return yours(r as Key);
}
/** The chance as a soldier says it. */
export const oddsWord = (p: number) => (p >= 0.999 ? 'no risk in it' : p >= 0.75 ? 'you are strong here' : p >= 0.5 ? 'you could do this' : p >= 0.25 ? 'a stretch for you' : 'a long shot');

/** What an outcome does, in plain words, no numbers. */
export function fxWords(fx: FightFx): string[] {
  const w: string[] = [];
  if (fx.end === 'quiet') w.push('it ends without a blow');
  if (fx.end === 'won') w.push('the fight is over');
  if (fx.footing) w.push(fx.footing >= 2 ? 'two steps gained' : fx.footing > 0 ? 'a step gained' : fx.footing <= -2 ? 'two steps lost' : 'a step lost');
  if (fx.blood) w.push(fx.blood <= -2 ? 'two wounds' : 'a wound');
  if (fx.breath && fx.breath < 0) w.push('breath spent');
  if (fx.breath && fx.breath > 0) w.push('breath back');
  if (fx.edge1) w.push(fx.edge1 > 0 ? 'the better of the next exchange' : 'the worse of the next exchange');
  if (fx.readNext) w.push(fx.readNext >= 1 ? 'you will read his next move' : 'a better read of his next move');
  if (fx.guard) w.push(fx.guard > 0 ? 'your guard stronger for the rest of the fight' : 'your guard weaker for the rest of the fight');
  if (fx.press) w.push('your press stronger for the rest of the fight');
  if (fx.enemy) w.push(fx.enemy < 1 ? 'the enemy shaken' : 'the enemy fired up');
  if (fx.second === true) w.push('a second man on you');
  if (fx.second === false) w.push('the second man dealt with');
  if (fx.mates) w.push(fx.mates < 1 ? 'the men beside you safer this fight' : 'the men beside you more exposed');
  if (fx.exchanges) w.push(fx.exchanges < 0 ? 'the fight will be shorter' : 'the fight will be longer');
  if (fx.fame) w.push(fx.fame > 0 ? "the section's name grows" : "the section's name suffers");
  if (fx.money) w.push('spoils');
  if (fx.bond) w.push(fx.bond > 0 ? "the lads' trust grows" : "the lads' trust falls a little");
  if (fx.favour) w.push(fx.favour > 0 ? 'the patron hears of it' : 'the patron hears of it, and thinks less of you');
  if (fx.hurt) w.push('a wound that will last the season');
  if (fx.mateHurt) w.push('a mate hurt');
  return w;
}
const sentence = (parts: string[]) => (parts.length ? `${parts[0]!.charAt(0).toUpperCase()}${parts[0]!.slice(1)}${parts.slice(1).map((p) => `, ${p}`).join('')}.` : '');
const result = (parts: string[]) => strong(sentence(parts));

/** A button: what it is, what it leans on and how strong he is in it, and what it risks. */
export function approachLine(s: Run, a: Approach, words: Lines, kind: Kind, st: Style, danger: number) {
  const p = beatChance(s, a, kind, st, danger);
  const lean = a.reads === 'none' ? '' : ` Leans on ${readsWord(readsHere(s, a.reads), kind, st)}: ${oddsWord(p)}.`;
  const good = fxWords(a.clean), bad = fxWords(a.wrong);
  const risk = a.reads === 'none' ? '' : ` If it goes well: ${good.length ? good.join(', ') : 'nothing lost'}. If not: ${bad.length ? bad.join(', ') : 'nothing lost'}.`;
  return `${words.label}${lean}${risk}`;
}

/** The text variables of the beat screens (module.ts reads these; the screens compute nothing). */
export function beatVar(s: Run, q: Query | null, name: string): string | undefined {
  if (/^opt_\d$/.test(name)) { // the nth approach the career offers, in the order it offers them
    if (q?.q !== 'open' && q?.q !== 'event') return '';
    const id = q.options[Number(name.slice(4)) - 1];
    if (!id) return '';
    if (q.q === 'open') return approachLine(s, OPENINGS[q.kind].find((x) => x.id === id)!, (latinHere(s) && LATIN_WORDS[id]) || OPEN_WORDS[id]!, q.kind, q.style, q.danger);
    const ev = EVENTS.find((e) => e.id === q.id)!;
    return approachLine(s, ev.answers.find((x) => x.id === id)!, (latinHere(s) && LATIN_WORDS[id]) || EVENT_WORDS[ev.id]!.answers[id]!, q.kind, q.style, q.danger);
  }
  if (name.startsWith('rout_')) {
    if (q?.q !== 'end') return '';
    const id = name.slice(5), a = ENDINGS.find((x) => x.id === id)!;
    return approachLine(s, a, END_WORDS[id]!, q.kind, s.lastFight?.style ?? 'drill', q.danger);
  }
  if (name === 'event_line') return q?.q === 'event' ? EVENT_WORDS[q.id]!.text : '';
  if (name === 'open_line') return q?.q === 'open' && !s.keyFight ? OPEN_LINE[q.kind] ?? '' : '';
  // a key fight's own words (chapter1.ts): the opening on the style screen, an exchange's, the turn
  if (name === 'key_line') {
    if (q?.q === 'style' && onTheRoads(s)) return ROADS_OPENING;
    if (s.keyFight === 'river') {
      if (q?.q === 'style') return riverOpening(s);
      if (q?.q === 'move') return riverExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return riverTurn(s);
    }
    if (s.keyFight === 'aorsi') {
      if (q?.q === 'style') return aorsiOpening(s);
      if (q?.q === 'move') return aorsiExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return aorsiTurn(s);
    }
    if (s.keyFight === 'wall') {
      if (q?.q === 'style') return wallOpening(s);
      if (q?.q === 'move') return wallExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return wallTurn(s);
    }
    if (s.keyFight === 'cloisters') {
      if (q?.q === 'style') return cloistersOpening(s);
      if (q?.q === 'move') return cloistersExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return cloistersTurn(s);
    }
    if (s.keyFight === 'mona') {
      if (q?.q === 'style') return monaOpening(s);
      if (q?.q === 'move') return monaExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return monaTurn(s);
    }
    if (s.keyFight === 'battle') {
      if (q?.q === 'style') return battleOpening(s);
      if (q?.q === 'move') return battleExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return battleTurn(s);
    }
    if (s.keyFight === 'olives') {
      if (q?.q === 'style') return olivesOpening(s);
      if (q?.q === 'move') return olivesExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return olivesTurn(s);
    }
    if (s.keyFight === 'volandum') {
      if (q?.q === 'style') return volandumOpening(s);
      if (q?.q === 'move') return volandumExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return volandumTurn(s);
    }
    if (s.keyFight === 'queen') {
      if (q?.q === 'style') return queenOpening(s);
      if (q?.q === 'move') return queenExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return queenTurn(s);
    }
    if (s.keyFight && KEY_TITLES7[s.keyFight]) { // 69 (rules 25)
      const w = YEAR_FIGHTS[s.keyFight]!;
      if (q?.q === 'style') return w.opening(s);
      if (q?.q === 'move') return w.exchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return w.turn(s);
    }
    if (s.keyFight === 'raiders') {
      if (q?.q === 'style') return raidersOpening(s);
      if (q?.q === 'move') return raidersExchange(q.ex.i, q.ex.n);
      if (q?.q === 'turn') return raidersTurn(s);
    }
    return '';
  }
  if (name === 'fight_title') return q?.q === 'style' && onTheRoads(s) ? 'The roads out of the colony' : (s.keyFight && (KEY_TITLES[s.keyFight] ?? KEY_TITLES2[s.keyFight] ?? KEY_TITLES3[s.keyFight] ?? KEY_TITLES4[s.keyFight] ?? KEY_TITLES_GARRISON[s.keyFight] ?? KEY_TITLES5[s.keyFight] ?? KEY_TITLES6[s.keyFight] ?? KEY_TITLES7[s.keyFight])) || 'A fight';
  if (name === 'shut_line') {
    if (q?.q !== 'open' && q?.q !== 'event') return '';
    const list = q.q === 'open' ? OPENINGS[q.kind] : EVENTS.find((e) => e.id === q.id)!.answers;
    const words = (id: string) => (latinHere(s) && LATIN_WORDS[id]) || (q.q === 'open' ? OPEN_WORDS[id]! : EVENT_WORDS[q.id]!.answers[id]!);
    return list.filter((a) => shutWhy(s, a)).map((a) => `Shut to you: "${words(a.id).label}" (${shutWhy(s, a)}).`).join(' ');
  }
  if (name === 'cover_strike') return q?.q === 'cover' ? `Strike his man from the side: ${oddsWord(q.strike)}. In time, no ground given; too late, and the blow lands on him.` : '';
  if (name === 'cover_shout') return q?.q === 'cover' ? `Shout a warning: ${oddsWord(q.shout)}. It costs you nothing; if he does not hear, the blow lands on him.` : '';
  return undefined;
}
export const BEAT_VARS = [
  'opt_1', 'opt_2', 'opt_3',
  ...Object.keys(END_WORDS).map((id) => `rout_${id}`),
  'event_line', 'open_line', 'shut_line', 'cover_strike', 'cover_shout', 'key_line', 'fight_title',
];

/** A beat answered, told as it fell: the story line, then what it did. */
export function beatTold(t: Extract<Told, { e: 'beat' }>): string {
  const lines = (t.latin && LATIN_WORDS[t.a]) ? LATIN_WORDS[t.a] : t.q === 'open' ? OPEN_WORDS[t.a] : t.q === 'end' ? END_WORDS[t.a] : EVENT_WORDS[t.id]?.answers[t.a];
  const a = t.q === 'open' ? OPENINGS[t.kind].find((x) => x.id === t.a) : t.q === 'end' ? ENDINGS.find((x) => x.id === t.a) : EVENTS.find((e) => e.id === t.id)?.answers.find((x) => x.id === t.a);
  if (!lines || !a) return '';
  const what = fxWords(a[t.grade]).filter((w) => w !== 'spoils');
  const head = t.q === 'event' ? `${EVENT_WORDS[t.id]!.text} ` : '';
  return `${head}${lines[t.grade]}${what.length ? ` ${result(what)}` : ''}`;
}

/** The man in front driven off, and the next one. */
export const newmanTold = (t: Extract<Told, { e: 'newman' }>) =>
  `He goes down, and another takes his place: ${/^[aeiou]/.test(t.temper) ? 'an' : 'a'} ${t.temper} man. Read him afresh.`;

/** Covering by strike or shout (fight.ts), told as it fell; step across is words.ts coverTold. */
export function coverWayTold(t: Extract<Told, { e: 'cover' }>): string {
  const n = t.name, key = `${n}:${t.fight ?? 0}:${t.i ?? 0}`;
  const fate = t.died ? '' : ' He is hurt.'; // a death is told by its own line (words.ts fallenTold, 'late')
  if (t.how === 'strike') {
    if (t.grade === 'clean') return `${pickBy(key, [`You killed the man going for ${n} from the side, before his blow could fall.`, `You took the man on ${n} in the ribs as he raised his arm.`])} No ground given. He will remember it.`;
    if (t.grade === 'price') return `Your blow drove off the man going for ${n}, and you gave a step turning from your own. He will remember it.`;
    return `You went for the man on ${n} and were too late: the blow landed on him.${fate}`;
  }
  if (t.grade === 'clean') return `You shouted, and ${n} turned the blow himself.`;
  if (t.grade === 'price') return `You shouted. ${n} half-turned it and took a light wound.`;
  return `You shouted too late: the blow landed on ${n}.${fate}`;
}

/** A friend's word saved him from disgrace, and the friend is spent (state.ts disgrace). */
const savedTold = (c: string) => {
  const who = (CONTACT_NAMES[c] ?? 'a friend').replace(/^a /, 'A ').replace(/^the /, 'The ').replace(/^([a-z])/, (x) => x.toUpperCase());
  return `It should have been the end of you. A report was written, and it had your name in it. ${who}${who.includes(',') ? ',' : ''} heard of it in time, and spoke for you to the men who read such things, and the report went no further. That was a debt paid in full, and more: you will not be able to ask again.`;
};

/** 69's three key fights (rules 25): the opening, the exchanges, the turn and the after. */
const YEAR_FIGHTS: Record<string, { opening: (s: Run) => string; exchange: (i: number, n: number) => string; turn: (s: Run) => string; after: (r: string, rescued: boolean, m: (string | null)[]) => string }> = {
  bedriacum: { opening: bedriacumOpening, exchange: bedriacumExchange, turn: bedriacumTurn, after: bedriacumAfter },
  cremona: { opening: cremonaOpening, exchange: cremonaExchange, turn: cremonaTurn, after: cremonaAfter },
  guardcamp: { opening: guardOpening, exchange: guardExchange, turn: guardTurn, after: guardAfter },
};

/** Every told record in words: the fight's beats here, the rest in words.ts. */
export function told(t: Told): string {
  if (t.e === 'beat') return beatTold(t);
  if (t.e === 'newman') return newmanTold(t);
  if (t.e === 'duty') return dutyTold(t);
  if (t.e === 'plan') return planTold(t);
  if (t.e === 'thread') return threadTold(t);
  if (t.e === 'woman') return womanTold(t);
  if (t.e === 'service') return serviceTold(t);
  if (t.e === 'kit') return kitTold(t);
  if (t.e === 'fate') return fateTold(t);
  if (t.e === 'key') return YEAR_FIGHTS[t.name] ? YEAR_FIGHTS[t.name]!.after(t.result, t.rescued, t.men) : t.name === 'mona' ? monaAfter(t.result, t.rescued, t.men) : t.name === 'battle' ? battleAfter(t.result, t.rescued, t.men) : t.name === 'river' ? riverAfter(t.result, t.rescued, t.men) : t.name === 'raiders' ? raidersAfter(t.result, t.rescued, t.men) : t.name === 'aorsi' ? aorsiAfter(t.result, t.rescued, t.men) : t.name === 'wall' ? wallAfter(t.result, t.rescued, t.men) : t.name === 'cloisters' ? cloistersAfter(t.result, t.rescued, t.men) : t.name === 'queen' ? queenAfter(t.result, t.rescued, t.men) : t.name === 'olives' ? olivesAfter(t.result, t.rescued, t.men) : t.name === 'volandum' ? volandumAfter(t.result, t.rescued, t.men) : '';
  if (t.e === 'mission') return missionTold(t);
  if (t.e === 'saved') return savedTold(t.contact);
  if (t.e === 'cover' && (t.how === 'strike' || t.how === 'shout')) return coverWayTold(t);
  return toldLine(t);
}

// ---- the season's beats (FRAME-decisions-and-prose 5, rules 5) ------------------------------

/** The orders in Britain's first year: the army ashore and going inland, toward the river and
 *  the Thames, against the sons of Cunobelinus (Dio 60.20; docs/HISTORY.md). Until rules 11 every
 *  year in Britain said "west from the Thames", two months and a river too early for 43. */
const ORDERS_43 = 'The army is ashore and going inland, after the sons of Cunobelinus, toward a great river and the Thames beyond it.';
export const ordersFor = (place: string, year: number) => (place === 'britannia' && year === 43 ? ORDERS_43 : place === 'garrison' ? GARRISON_ORDERS[year] ?? ORDERS.garrison! : place === 'revolt' && year === 61 ? ORDERS.reckoning! : place === 'civilwar' ? ORDERS_YEAR[year] ?? ORDERS.civilwar! : place === 'quiet' ? QUIET_ORDERS[year] ?? ORDERS.quiet! : ORDERS[place] ?? '');
/** The orders: one line, where the legion is going and why, by place (DESIGN 4). */
export const ORDERS: Record<string, string> = {
  britannia: 'The legion pushes north and west from the Thames, fort by fort, against the tribes that have not yet come in.',
  garrison: 'The legion holds the frontier forts on the Welsh march. Patrols, convoys, and the tribes in the hills watching.',
  revolt: 'The province is burning behind the army. The governor marches to meet the rebels with what he can gather.',
  reckoning: ORDERS_61, // 61 (rules 22)
  quiet: 'Peace of a kind in the province. The legion builds roads, guards the tribute, and keeps its edge on patrol.',
  transit: TRANSIT_ORDERS, // 67 (rules 24)
  civilwar: 'Rome has more than one emperor, and the legions march against each other.',
};

/** The duties (data.ts DUTIES): what happens, and each answer. */
export const DUTY_WORDS: Record<string, { text: string; answers: Record<string, Lines> }> = {
  ford: { text: 'The column must cross a river in spate, and the far bank is wooded.', answers: {
    rope: { label: 'Swim the first rope across yourself.', clean: 'You make the far bank and the rope goes taut. The column crosses dry and ready.', price: 'You get the rope over, half drowned.', wrong: 'The current takes the rope, and a mate goes under before they haul him out.' },
    bridge: { label: 'Lash a raft-bridge from the timber on the bank.', clean: 'The bridge holds, and the prefect asks who built it.', price: 'It holds, just, and the column crosses.', wrong: 'It takes all day, and they are waiting in the trees when you cross.' },
    upstream: { label: 'Find a ford upstream, away from the trees.', clean: 'A shallow place a mile up. Whoever waited in the trees waited for nothing.', price: 'You find a ford, after a long search.', wrong: 'The ford you find is the one they were watching.' },
  } },
  forage: { text: 'The section is sent out to forage. The farms nearby have hidden their grain.', answers: {
    barter: { label: 'Talk to the farmers in their own tongue, and buy.', clean: 'They sell, and one of them tells you where the war band is lying up.', price: 'They sell, sullen.', wrong: 'Your words give you away as a soldier who can be followed home.' },
    take: { label: 'Take it, with the section behind you.', clean: 'You take the grain and a little more besides. The lads eat well.', price: 'You take what you can carry.', wrong: 'The farmers run to the hills, and come back with friends.' },
    range: { label: 'Range wide, and find their hidden stores.', clean: 'A pit of grain under a byre, and the tracks of men who use it.', price: 'You find a little.', wrong: 'You turn an ankle in a bog and limp home with nothing.' },
  } },
  watch: { text: 'Night watch on the rampart. Something is moving in the dark.', answers: {
    still: { label: 'Stand your post, still and silent.', clean: 'You see them before they see you. The alarm is yours.', price: 'Whatever it was, it goes away.', wrong: 'They are over the ditch before you know it.' },
    rounds: { label: 'Walk the line and keep the others awake.', clean: 'Every man on the wall is awake when it matters.', price: 'The night passes.', wrong: 'You find two of the lads asleep and have to report it.' },
    listen: { label: 'Go out past the ditch and listen.', clean: 'You hear them gathering, and are back with the word before they move.', price: 'You hear nothing, and come back cold.', wrong: 'They hear you first.' },
  } },
  fort: { text: 'The legion stops to build a marching camp before dark.', answers: {
    ditch: { label: 'Lay out the ditch yourself, the way it should be done.', clean: 'A ditch the centurion stops to look at. Nothing will cross it tonight.', price: 'A ditch, and a lesson in digging one.', wrong: 'A collapsing bank, and a spade in your leg.' },
    drive: { label: 'Drive the men hard to finish first.', clean: 'Your stretch is done first, and the prefect sees it. The men curse you.', price: 'Done, and the men curse you.', wrong: 'Done badly, in the dark, and the enemy finds the weak place.' },
    share: { label: 'Dig beside them, and share the work.', clean: 'You dig beside the lads all evening. They will remember it.', price: 'You dig with them until dark.', wrong: 'You dig until your back gives out.' },
  } },
  village: { text: 'A village to search for weapons. The people stand and watch.', answers: {
    headman: { label: 'Speak to the headman in his own tongue.', clean: 'He gives up the spears, and the name of the man who brought them.', price: 'He gives up a few old spears.', wrong: 'He hears your accent and lies. The spears are used on you later.' },
    search: { label: 'Search the thatch and the storage pits.', clean: 'Spears in the thatch and silver in a pit. The tribune is pleased.', price: 'You find little worth the trouble.', wrong: 'A mate is knifed in a dark hut.' },
    example: { label: 'Make an example of them.', clean: 'They will not hide spears again. Some of the lads do not like what was done.', price: 'It is done. The lads do not like it.', wrong: 'The village empties into the woods, and the woods fill with men.' },
  } },
  prisoner: { text: 'A prisoner to bring in to the tribune, a day\'s march back.', answers: {
    question: { label: 'Question him on the road, in his tongue.', clean: 'He talks. The tribune hears it from you first.', price: 'He says nothing you can use.', wrong: 'He shouts in his own tongue, and someone hears.' },
    tend: { label: 'See to his wounds, so he lives to talk.', clean: 'He lives, and talks to the tribune. The lads see you are no butcher.', price: 'He lives, and says little.', wrong: 'He dies on the road anyway.' },
    hurry: { label: 'Hurry him along and be back before dark.', clean: 'You are back before dark, and on the wall when the attack comes.', price: 'You are back, footsore, after dark.', wrong: 'You drive yourself as hard as him, and pay for it.' },
  } },
  march: { text: 'A long march in the rain, with the baggage strung out behind.', answers: {
    pace: { label: 'Keep the pace, whatever it costs.', clean: 'The section is the first into camp. The legate sees it.', price: 'You keep up, and no more than that.', wrong: 'Something tears in your leg on the last mile.' },
    feet: { label: 'See to the men\'s feet at every halt.', clean: 'Not a man limping by evening. They know who to thank.', price: 'You do what you can.', wrong: 'One of the lads goes lame anyway.' },
    screen: { label: 'Walk the flank, out where the trees are.', clean: 'You see the ambush before it is sprung.', price: 'Nothing in the trees.', wrong: 'They were in the trees.' },
  } },
  despatch: { text: 'A despatch must reach the next fort before the week is out.', answers: {
    ride: { label: 'Ride it there yourself.', clean: 'It is there in two days. The commander notes your name.', price: 'It is there in time, and you with it.', wrong: 'You come off the horse on a bad road.' },
    road: { label: 'Take the back ways, where no one waits.', clean: 'There and back unseen, and you saw where they gather.', price: 'There and back, slowly, with nothing seen.', wrong: 'The back ways are theirs too.' },
    copy: { label: 'Copy it fair and add what you know of the road.', clean: 'The commander reads your note twice.', price: 'The despatch goes, and nobody remarks on it.', wrong: 'A mistake in your copy, and you are blamed for it.' },
  } },
  fever: { text: 'Fever in the barracks. Three of the section are down with it.', answers: {
    nurse: { label: 'Nurse them yourself.', clean: 'All three are on their feet in a week.', price: 'They mend, slowly, and the section is short-handed for a month.', wrong: 'One of them comes out of it weaker.' },
    surgeon: { label: 'Write to the surgeon and get them seen.', clean: 'The surgeon comes, and the tribune hears you asked.', price: 'The surgeon comes, late.', wrong: 'The surgeon never comes.' },
    move: { label: 'Move the tents off the low ground.', clean: 'Off the marsh, the fever lifts.', price: 'It helps a little. The fever runs its course.', wrong: 'It spreads anyway.' },
  } },
  stores: { text: 'The quartermaster\'s stores are short, and someone will pay for it.', answers: {
    ledger: { label: 'Go through the ledger and find the fault.', clean: 'A clerk\'s fraud, found by you. There is a reward.', price: 'You find nothing.', wrong: 'Your name is on the wrong page of the ledger.' },
    clerk: { label: 'Make a friend of the clerk.', clean: 'The clerk sees the section right, and a little over.', price: 'The clerk is a little kinder.', wrong: 'The clerk tells the quartermaster you tried it on.' },
    night: { label: 'Take what the section needs, at night.', clean: 'The section eats well, and no one knows.', price: 'You get away with a little.', wrong: 'You are caught, and beaten for it.' },
  } },
  tribute: { text: 'The section guards the tribute on its way in from the tribes.', answers: {
    count: { label: 'Count it in yourself, coin by coin.', clean: 'Every coin is there. The procurator\'s man is pleased.', price: 'It is counted, and the procurator\'s man says nothing.', wrong: 'It is short, and you counted it.' },
    talk: { label: 'Talk to the chiefs as they bring it in.', clean: 'They pay, and grumble to you instead of to their spears.', price: 'They pay, and look at you as if they will remember your face.', wrong: 'One of them takes your words for an insult.' },
    escort: { label: 'Keep the escort tight and watchful.', clean: 'Nobody gets near the carts.', price: 'Nothing happens, and nothing is said of it.', wrong: 'Someone gets near the carts.' },
  } },
  pickets: { text: 'Their pickets are within shouting distance. Last year they were your own side.', answers: {
    hail: { label: 'Hail them, as old comrades.', clean: 'They shout back, and there is no fight today.', price: 'They do not answer.', wrong: 'They answer with javelins.' },
    slip: { label: 'Slip past them in the dark.', clean: 'You are behind them before they know it.', price: 'You get past them, and learn nothing.', wrong: 'They see you, and the alarm goes up.' },
    drive: { label: 'Drive them in.', clean: 'They run, and the army sees who drove them.', price: 'They fall back a little way, and wait.', wrong: 'They do not fall back.' },
  } },
};

/** A duty's words for one place, where they are written: the same answers and effects as the
 *  duty (data.ts DUTIES), told on that ground. Words only: the deck is unchanged. The ford in
 *  Britain, calibration first batch (2026-12-14); the revolt is the same country. */
const FORD_BRITAIN = { text: 'The column has come down to a river brown with three days of rain, too wide to throw a pilum across. It is carrying whole branches past, turning them over. On the far bank the alders grow down to the water, thick, and nothing moves in them. The tribune wants the column across before dark.', answers: {
  rope: { label: 'Strip, take the rope in your teeth, and swim it.', clean: 'The cold knocks the breath out of you, and then you are swimming. You crawl out under the alders with the rope and make it fast, and the column crosses hand over hand with dry weapons.', price: 'The river carries you a long way down before you reach the far side. You get the rope across, and lie in the mud coughing.', wrong: 'The current takes the rope out of your hands. One of the lads goes in after it and comes out grey, with his leg torn open on a snag.' },
  bridge: { label: 'Cut timber, and lash a bridge of rafts.', clean: 'Barrels from the baggage, timber off the bank, rope from everywhere. It holds. The prefect walks across it twice and asks who built it.', price: 'It sways and takes water, and it holds. The column crosses with wet feet.', wrong: 'It takes until dusk. When the first men step off at the far end, the alders are full of them.' },
  upstream: { label: 'Go upstream, and look for a ford away from the trees.', clean: 'Two miles up, where cattle have trodden the bank to mud, the river spreads wide and shallow. Whoever was waiting in the alders waits all night for nothing.', price: 'You find a ford, late, and the column crosses in the last of the light.', wrong: 'There is a ford. The cattle tracks lead down to it, and so do the tracks of men. They are waiting for you.' },
} };
export const DUTY_PLACE_WORDS: Record<string, Record<string, { text: string; answers: Record<string, Lines> }>> = {
  ford: { britannia: FORD_BRITAIN, revolt: FORD_BRITAIN },
  // the rest of Britain's deck, 43-46 (britain.ts, FRAME-chapter1 C6)
  // the revolt's, 60-61 (britain.ts REVOLT_DUTIES)
  ...Object.fromEntries(Object.keys(BRITAIN_DUTIES).map((id) => [id, { britannia: BRITAIN_DUTIES[id]!, ...(REVOLT_DUTIES[id] ? { revolt: REVOLT_DUTIES[id] } : {}) }])),
};

// the quiet years', 62 and 66, and 67 in Italy (quietnights.ts, rules 24)
for (const [place, words] of [['quiet', QUIET_DUTIES], ['transit', TRANSIT_DUTIES], ['civilwar', DUTIES_68], ['civilwar69', DUTIES_69]] as const)
  for (const [id, w] of Object.entries(words)) (DUTY_PLACE_WORDS[id] ??= {})[place] = w;

/** The nights in camp (data.ts NIGHTS); `{man}` is the man it is about. */
export const NIGHT_WORDS: Record<string, { text: string; answers: Record<string, Lines> }> = {
  dice: { text: '{man} has lost at dice to another of the section, and they are at each other\'s throats.', answers: {
    settle: { label: 'Settle it, as the man in charge.', clean: 'You settle it fairly, and both of them accept it.', price: 'They accept it, grudging.', wrong: '{man} thinks you took the other man\'s side.' },
    laugh: { label: 'Laugh it off and get the section laughing.', clean: 'The section laughs, and the quarrel goes out of it.', price: 'It goes quiet, for tonight.', wrong: '{man} thinks you are laughing at him.' },
    pay: { label: 'Pay his debt yourself.', clean: '{man} will not forget it.', price: '{man} will not forget it.', wrong: '{man} will not forget it.' },
  } },
  // The letter, calibration first batch (2026-12-14). The greeting keeps the form of soldiers'
  // letters on papyrus ("before all else I pray that you are well"): from memory, unchecked (docs/HISTORY.md).
  letter: { text: '{man} comes and sits beside you while you are oiling your boots. He turns a bit of wax tablet over and over in his hands. He has had it since spring. He cannot write, and his mother cannot read, but there is a man in her town who reads letters out for a copper coin, and he wants her to have one before the winter closes the roads.', answers: {
    write: { label: 'Write it for him, as he says it.', clean: '"{man} to his mother, greeting. Before all else I pray that you are well, as I am." He goes on: the food, his feet, a dog that follows the section. Then a long stop. "Tell her I think about the fig tree," he says. You write it, and read it back, and he takes the tablet and holds it for a while without looking at it.', price: 'You write what he says. It comes out stiff, nothing like his voice, and he knows it. He thanks you anyway.', wrong: "Your hand is worse than you thought in the cold, and you spell his mother's name the way you would say it at home. He sees you get it wrong. He thanks you." },
    listen: { label: 'Take him to the headquarters clerk, and talk the man into writing it.', clean: 'The clerk wants a sestertius and his supper first. You talk him out of the sestertius. {man} says it all to him, the fig tree and the dog, while you stand at the door so he does not have to look at you.', price: 'The clerk writes it, quick and bored, in the words clerks use. It is a letter. {man} is pleased with it.', wrong: "The clerk has no time for a soldier's mother, not tonight, not for you. {man} puts the tablet back inside his tunic." },
  } },
  fear: { text: '{man} is afraid of the coming season. He has not said so, but you can see it.', answers: {
    drill: { label: 'Drill with him until he stops shaking.', clean: 'An hour with the practice swords, and he is steadier, and better.', price: 'He is a little steadier.', wrong: 'He thinks you are mocking him.' },
    talk: { label: 'Talk to him, quietly, away from the others.', clean: 'He tells you. It helps, saying it.', price: 'He says a little, and that is something.', wrong: 'He will not talk.' },
    leave: { label: 'Leave him be. Every man is afraid.', clean: 'You leave him be.', price: 'You leave him be.', wrong: 'You leave him be.' },
  } },
  fire: { text: 'The section sits late round the fire, talking of home.', answers: {
    story: { label: 'Tell them a story.', clean: 'They are still repeating it the next morning, and the next cohort hears it too.', price: 'They laugh, and the night goes on.', wrong: 'It falls flat, and someone else tells a better one.' },
    listen: { label: 'Listen to theirs.', clean: 'You learn more about them in an evening than in a year.', price: 'You listen, half asleep.', wrong: 'You fall asleep.' },
    sleep: { label: 'Go to sleep. Tomorrow is long.', clean: 'You turn in early and sleep like the dead.', price: 'You turn in early and sleep like the dead.', wrong: 'You turn in early and sleep like the dead.' },
  } },
  sick: { text: '{man} is sick with a fever, and the surgeon has others to see.', answers: {
    nurse: { label: 'Sit up with him and nurse him.', clean: 'He comes through it, and he knows who sat with him.', price: 'He comes through, weaker.', wrong: 'He lives, but the fever takes something from him.' },
    surgeon: { label: 'Go and make the surgeon come.', clean: 'The surgeon comes. He lives.', price: 'The surgeon comes late.', wrong: 'The surgeon does not come in time to help much.' },
  } },
  theft: { text: 'Money is missing from the section\'s common chest, and they say {man} took it.', answers: {
    judge: { label: 'Hear it out, and judge it yourself.', clean: 'The truth comes out, and the section trusts your word.', price: '{man} is cleared, but thinks you doubted him.', wrong: 'You get it wrong, and everyone knows it.' },
    alibi: { label: 'Say he was with you that night.', clean: '{man} knows what you did for him. The centurion suspects.', price: '{man} knows what you did for him. The centurion suspects.', wrong: '{man} knows what you did for him. The centurion suspects.' },
    report: { label: 'Report it to the centurion.', clean: 'The centurion approves. {man} does not.', price: '{man} does not forgive it.', wrong: '{man} does not forgive it, and nor do the others.' },
  } },
};

type SeasonQ = 'duty' | 'camp' | 'moment';
const seasonWords = (q: SeasonQ, id: string, place?: string | null) =>
  (q === 'duty' ? (place ? DUTY_PLACE_WORDS[id]?.[place] : undefined) ?? DUTY_WORDS[id] : q === 'moment' ? MOMENT_WORDS[id]
    : (place === 'britannia' ? BRITAIN_NIGHTS[id] : place ? CHAPTER2_NIGHTS[place]?.[id] : undefined) ?? NIGHT_WORDS[id]);
/** Where a season beat is told: a duty's own place; a night in camp in chapter 1's years is
 *  Britain's (britain.ts BRITAIN_NIGHTS), one in chapter 2's posting is Lower Germany's or
 *  Ostia's (chapter2nights.ts), else the general words. */
const nightPlace = (year: number, mission?: string | null) => (year >= 43 && year <= 46 ? 'britannia' : year >= 53 && year <= 56 ? 'garrison' : year === 60 ? 'revolt' : year >= 62 && year <= 66 ? 'quiet' : year === 68 ? 'civilwar' : mission && CHAPTER2_NIGHTS[mission] ? mission : null);
/** A duty's words by where it is, and the war's by year: 68 is told apart from 69. */
const dutyPlace = (place: string | null | undefined, year?: number) => (place === 'civilwar' && year === 69 ? 'civilwar69' : place);
const placeOf = (s: Run, q: Query) => (q.q === 'duty' ? dutyPlace(q.place, s.year) : q.q === 'camp' ? nightPlace(s.year, s.where.mission) : null);
const seasonList = (q: SeasonQ, id: string) => (q === 'duty' ? DUTIES.find((d) => d.id === id)! : q === 'moment' ? MOMENTS[id]! : NIGHTS.find((d) => d.id === id)!).answers;
/** The men a season beat's words name: the man it is about, and the section's other veteran. */
const manOf = (s: Run, q: Query) => (q.q === 'camp' || q.q === 'moment' ? s.lads[q.lad]?.name ?? '' : '');
const fillMen = (s: Run, t: string, man: string, q0?: Query) =>
  t.replace(/\{man\}/g, man || 'a man of the section').replace(/\{old\}/g, s.lads[SECTION.startVeterans[1]!]?.name ?? 'the old hand')
    .replace(/\{bg\}/g, q0 && q0.q === 'moment' ? CROSSING_BG[s.background]?.[q0.id] ?? '' : '')
    .replace(/\{back\}/g, q0 && q0.q === 'moment' ? backOf(s, q0.id) : '');

/** What a season beat does, in words: the fight-side words, and the season's own. */
export function seasonFxWords(fx: FightFx, autumn = false): string[] {
  // a wound taken at the season's end is carried into the next (season.ts moment, rules 13)
  const w = fxWords(fx).filter((x) => x !== 'spoils').map((x) => (autumn && x === 'a wound that will last the season' ? 'a wound you will carry into the spring' : x));
  if (fx.money && fx.money > 0) w.push('some silver');
  if (fx.next) w.push(fx.next > 0 ? 'the next fight begun a step up' : 'the next fight begun a step down');
  if (fx.avoid) w.push('a fight spared the section');
  if (fx.deed) w.push('a deed to your name, and a chance of a decoration');
  if (fx.ambush) w.push('an ambush');
  if (fx.learn) w.push(`something learned of ${Object.keys(fx.learn).map((k) => KEY_NAMES[k as Key]).join(' and ')}`);
  if (fx.man) w.push(fx.man > 0 ? 'his trust in you grows' : 'his trust in you falls');
  if (fx.manGone) w.push(fx.manGone === 'deserted' ? 'he is gone by morning' : 'he dies for it'); // rules 24: a loss is named on the button
  if (fx.manSkill) w.push(fx.manSkill > 0 ? 'he is a better soldier for it' : 'he is the weaker for it');
  if (fx.levies) w.push(fx.levies > 0 ? "the king's levies steadier in the line" : "the king's levies shakier in the line"); // rules 17
  if (fx.disgrace) w.push(fx.disgrace >= 0.5 ? 'an even chance you are reported, and disgraced unless a friend speaks for you' : 'a chance you are reported'); // rules 17
  if (fx.impact) w.push(fx.impact >= 1 ? 'he listens' : 'he half listens'); // rules 26
  if (fx.standing) w.push(fx.standing >= 2 ? 'the plan goes forward' : fx.standing > 0 ? 'the plan goes forward a little' : 'the plan goes back'); // a posting's moment (rules 16)
  return w;
}
/** A season beat's button: what it leans on, how strong he is in it, and what it risks. */
export function seasonLine(s: Run, a: Approach, words: Lines, danger: number, man = '') {
  const p = beatChance(s, a, 'line', bestStyle(s, 'line'), danger);
  const lean = a.reads === 'none' ? '' : ` Leans on ${readsWord(readsHere(s, a.reads), 'line', bestStyle(s, 'line'))}: ${oddsWord(p)}.`;
  const good = seasonFxWords(a.clean, s.phase === 'autumn'), bad = seasonFxWords(a.wrong, s.phase === 'autumn');
  const cost = a.cost ? ` It costs ${a.cost} sesterces.` : '';
  const risk = a.reads === 'none' ? (good.length ? ` ${sentence(good)}` : '') : ` If it goes well: ${good.length ? good.join(', ') : 'nothing more'}. If not: ${bad.length ? bad.join(', ') : 'nothing lost'}.`;
  const named = man ? risk.replace(/\b[Hh]is trust\b/g, `${man}'s trust`).replace(/\bhe is (a better soldier|the weaker)\b/g, `${man} is $1`) : risk;
  return `${words.label.replace(/\{man\}/g, man)}${lean}${named}${cost}`;
}

/** The text variables of the season's beat screens. */
export function seasonVar(s: Run, q: Query | null, name: string): string | undefined {
  if (name === 'orders_line') return q?.q === 'duty' ? ordersFor(q.place, s.year) : '';
  if (name === 'family_line') return q?.q === 'family' ? familyLine(s) : '';
  if (name === 'season_line') {
    if (q?.q === 'duty') return (q.place === 'revolt' && s.year === 61 ? RECKONING_DUTIES[q.id] : undefined) ?? seasonWords('duty', q.id, dutyPlace(q.place, s.year))!.text;
    if (q?.q === 'camp' || q?.q === 'moment') return fillMen(s, seasonWords(q.q, q.id, placeOf(s, q))!.text, manOf(s, q), q);
    return '';
  }
  if (name === 'moment_title') return q?.q === 'moment' ? MOMENT_WORDS[q.id]!.title : '';
  if (name === 'season_shut') {
    if (q?.q !== 'duty' && q?.q !== 'camp' && q?.q !== 'moment') return '';
    const list = seasonList(q.q, q.id), words = seasonWords(q.q, q.id, placeOf(s, q))!;
    const why = (a: Approach) => shutWhy(s, a) ?? (q.q === 'moment' ? q.shut[a.id] : undefined); // a moment's man dead: season.ts moment
    return list.filter((a) => why(a)).map((a) => `Shut to you: "${words.answers[a.id]!.label.replace(/\{man\}/g, manOf(s, q) || 'him')}" (${why(a)}).`).join(' ');
  }
  if (/^sea_\d$/.test(name)) {
    if (q?.q !== 'duty' && q?.q !== 'camp' && q?.q !== 'moment') return '';
    const id = q.options[Number(name.slice(4)) - 1];
    if (!id) return '';
    const a0 = seasonList(q.q, q.id).find((x) => x.id === id)!, a = q.q === 'moment' ? asKnown(s, q.id, a0) : a0;
    return seasonLine(s, a, seasonWords(q.q, q.id, placeOf(s, q))!.answers[id]!, q.q === 'camp' ? 1 : q.danger, manOf(s, q));
  }
  return undefined;
}
export const SEASON_VARS = ['orders_line', 'season_line', 'season_shut', 'sea_1', 'sea_2', 'sea_3', 'moment_title', 'family_line'];

/** A duty or a night, told as it fell. */
export function dutyTold(t: Extract<Told, { e: 'duty' }>): string {
  const w = seasonWords(t.q, t.id, t.q === 'camp' ? nightPlace(t.year ?? 0, t.place) : dutyPlace(t.place, t.year)), a = seasonList(t.q, t.id).find((x) => x.id === t.a);
  if (!w || !a) return '';
  const what = seasonFxWords(t.nofavour ? { ...a[t.grade], favour: undefined } : a[t.grade], t.q === 'moment' && t.id in SECTION_WORDS).filter((x) => x !== 'some silver');
  const man = t.man ?? 'he';
  return `${w.answers[t.a]![t.grade].replace(/\{man\}/g, man)}${what.length ? ` ${strong(sentence(what).replace(/\bhis trust\b/i, `${man}'s trust`))}` : ''}`;
}

// ---- the posting's plan (FRAME-decisions-and-prose 4, rules 6) ------------------------------

/** Each posting's official objective and its real one, revealed with the way. Placeholders from
 *  memory until the postings are framed and the history checked (docs/HISTORY, SPEC 15). */
export const OBJECTIVES: Record<string, { official: string; real: string }> = {
  // Tacitus has Gannascus lead the Chauci, and die by a trap of Corbulo's (Annals 11.18-19); the
  // Frisii were another campaign. The calibration draft's, taken by the author (2026-12-15).
  gannascus: { official: 'Clear the Chauci raiders from the coast of Lower Germany.', real: 'Find Gannascus among the Chauci, and make sure he does not come home from the talks Corbulo has offered him.' },
  // Not the palace: the Praetorians and the German guard kept it. The harbour at Ostia was begun in
  // 42 (Suetonius, Claudius 20); legionaries on the works is plausible, not sourced (FRAME-chapter2).
  messalina: { official: 'Guard the works at the Emperor\'s new harbour at Ostia, under a freedman of the palace.', real: 'Get word of what the Empress is doing to Narcissus before her friends can stop it.' },
  bosporus: { official: "Escort the allied king's column east.", real: "Keep the steppe horsemen from going over to the deposed king." },
  chatti: { official: 'Pursue the Chatti raiders back across the Rhine.', real: "Find the men of Varus's legions still held among the Chatti, forty years on, and bring them out." },
  gorneae: { official: 'Reinforce the garrison of Gorneae.', real: 'Get word of the prefect\'s dealing to the governor of Syria before the fortress is sold.' }, // reworded 2026-12-22 (FRAME-chapter4 R2): the king dies whatever the section does
  cumanus: { official: 'Keep order in Jerusalem at the Passover.', real: 'Find who is buying blades for the Galileans before the feud becomes a massacre.' },
  felix: { official: 'Hunt the bandits in the hills of Judaea.', real: 'Find the daggermen inside the city before they kill again at a feast.' },
  artaxata: { official: 'March with Corbulo on Artaxata and Tigranocerta.', real: 'Take Tigranocerta without a siege the army cannot afford.' }, // reworded 2026-12-23 (FRAME-chapter5 R2): the climax falls in 59, after Artaxata fell
};
const HAND_TO: Record<string, string> = {
  gannascus: "Corbulo's own officers", messalina: "Narcissus's freedmen", bosporus: "the allied king's men", chatti: 'the legate',
  gorneae: "the Armenian lord's men", cumanus: "the Temple's own guard", felix: "the governor's men", artaxata: "Corbulo's staff",
};

type PlanLines = { text: string; answers: Record<string, Lines> };
export const BRIEF_WORDS: PlanLines = { text: 'Before you march: the briefing. {official} How do you make ready?', answers: {
  ground: { label: 'Prepare in what the work will need most.', clean: 'You go in knowing what the work will ask of you.', price: 'You know a little more than you did.', wrong: 'What you learned turns out to be wrong.' },
  guide: { label: 'Find someone who knows the place and speaks its tongue.', clean: 'You find a man who knows it well, and he talks.', price: 'You find someone, who knows a little.', wrong: 'The man you find talks to others too.' },
  ready: { label: 'Make the section ready for what is coming.', clean: 'The section goes in sharp, and you have your plan.', price: 'The section is ready, at least.', wrong: 'The drill goes badly, and nothing is gained.' },
} };
export const INTO_WORDS: PlanLines = { text: 'You have been here a season. To get anything done, you need a footing.', answers: {
  force: { label: 'Make your presence felt: go in hard.', clean: 'They know your name here now, and they step aside.', price: 'They step aside, and a man of the section is hurt doing it.', wrong: 'It goes badly, and the whole place turns against you.' },
  skill: { label: 'Learn how the place works.', clean: 'You learn who matters and how things are done.', price: 'You learn a little.', wrong: 'You ask the wrong questions, and people notice.' },
  people: { label: 'Make friends: the right people, the right words.', clean: 'You have friends here now.', price: 'A few doors open.', wrong: 'Someone takes offence, and word spreads.' },
} };
export const STEP_WORDS: Record<Way, [PlanLines, PlanLines]> = {
  force: [
    { text: 'They hold what you need. It has to be taken.', answers: {
      strike: { label: 'Lead the assault yourself.', clean: 'You are first in, and it is yours.', price: 'It is yours, and a man of the section paid for it.', wrong: 'They throw you back.' },
      section: { label: 'Go in as a section, shields together.', clean: 'The section goes in as one, and nothing stops it.', price: 'You take it, with men hurt.', wrong: 'The section is broken up and thrown back.' },
      lead: { label: 'Plan it, and put each man where he is needed.', clean: 'Every man where he should be. It is over quickly.', price: 'It works, roughly.', wrong: 'The plan comes apart in the first moments.' },
    } },
    { text: 'They are falling back to their last ground.', answers: {
      ground: { label: 'Choose the ground for the last fight.', clean: 'You choose it, and they must come to you.', price: 'The ground is good enough.', wrong: 'They chose better.' },
      drive: { label: 'Drive them before they can dig in.', clean: 'They have no time to dig in.', price: 'They are driven back, and it costs you.', wrong: 'You run into them dug in.' },
      show: { label: 'Show them the whole cohort, and let them think about it.', clean: 'They look, and they think, and some of them leave.', price: 'Some of them waver.', wrong: 'They are not impressed.' },
    } },
  ],
  craft: [
    { text: 'You need to get close without being seen for what you are.', answers: {
      pass: { label: 'Pass as a local, in their own tongue.', clean: 'No one looks at you twice.', price: 'A few look twice, and let it go.', wrong: 'Someone knows a soldier when he hears one.' },
      watch: { label: 'Watch from cover until you know the pattern.', clean: 'You know when they come and go.', price: 'You learn some of it, slowly.', wrong: 'You are seen watching.' },
      coin: { label: 'Pay your way in.', clean: 'Silver opens the door.', price: 'Silver opens the door.', wrong: 'Silver opens the door.' },
    } },
    { text: 'Now to find the one thing that matters.', answers: {
      read: { label: 'Work it out from what you know.', clean: 'It falls into place.', price: 'You have part of it.', wrong: 'You work it out wrong.' },
      follow: { label: 'Follow the trail where it leads.', clean: 'The trail leads where you hoped.', price: 'It leads somewhere useful.', wrong: 'The trail leads into a trap.' },
      man: { label: 'Send a man of the section who can pass.', clean: 'He comes back with it. He did you a favour, and he knows it.', price: 'He brings back part of it.', wrong: 'He is found out.' },
    } },
  ],
  people: [
    { text: 'You need someone on the inside.', answers: {
      friend: { label: 'Call on your friend here.', clean: 'He opens every door you need.', price: 'He opens one door.', wrong: 'He is afraid, and says no.' },
      patron: { label: "Use the patron's name.", clean: "The patron's name is enough.", price: 'It opens a door, grudgingly.', wrong: "The patron's name means nothing here." },
      talk: { label: 'Win them over yourself.', clean: 'They like you, and they help.', price: 'They help, a little.', wrong: 'They do not like you.' },
    } },
    { text: 'They will help, for a price.', answers: {
      tongue: { label: 'Persuade them in their own tongue.', clean: 'They agree, and mean it.', price: 'They agree, and may not mean it.', wrong: 'Your words offend them.' },
      bribe: { label: 'Pay them.', clean: 'They are paid, and they help.', price: 'They are paid, and they help.', wrong: 'They are paid, and they help.' },
      man: { label: 'Let a man of the section with friends here do the talking.', clean: 'His friends help, for his sake. It spends some of his goodwill.', price: 'They help, a little.', wrong: 'His friends will not.' },
    } },
  ],
};
export const CLIMAX_WORDS: Record<string, string> = {
  sure: 'Make sure of it: take what you can be certain of. Less credit.',
  all: 'Go for all of it. More credit if it works; less likely to.',
  hand: 'Hand it to {hand_to} to finish, their way. Less sure; but the patron is grateful for the credit.',
};
export const AFTER_WORDS: Record<string, { label: string; told: string }> = {
  patron: { label: 'Let the patron take the credit.', told: 'The patron takes the credit, and remembers who gave it to him.' },
  friend: { label: 'Make sure your friend here is thanked and remembered.', told: 'Your friend here is thanked, and will remember it.' },
  section: { label: 'Give it to the section: they earned it.', told: 'You give the credit to the section. The lads will not forget it.' },
};
/** What going wrong brings, by the way the plan has taken (postings.ts complicate). */
const COMP_HINT: Record<Way | 'none', string> = {
  none: 'a man of the section may be hurt', force: 'it may come to a fight', craft: 'they will start watching you', people: 'it may cost silver to put right',
};
/** The briefing's edge in the steps (data.ts EDGE), keyed by its approach id. */
export const EDGE_WORDS: Record<string, { label: string; clean: string; price: string; wrong: string; opened: string }> = {
  scouted: { label: 'Use what you scouted before you came: the way in no one watches.', clean: 'The ground is as you learned it, and it serves you.', price: 'Some of it has changed, but enough is as you learned it.', wrong: 'It has all changed since the briefing. Nothing lost but time.', opened: 'What you learned of the ground will serve you later in the work.' },
  guided: { label: 'Ask the man you found before you came: he knows who and where.', clean: 'He knows exactly who and where, and takes you there.', price: 'He knows some of it.', wrong: 'He does not know this part. Nothing lost but time.', opened: 'The man you found will be useful later in the work.' },
  drilled: { label: 'Use the drill you put the section through before you came.', clean: 'The section does it as drilled, without a word from you.', price: 'Most of them remember the drill.', wrong: 'The drill does not fit what you find. Nothing lost but time.', opened: 'The drill will serve you later in the work.' },
};
const COMP_WORDS: Record<string, string> = {
  hurt: 'A man of the section is hurt in it.',
  suspicion: 'Now they are watching you: the plan suffers again.',
  money: 'It costs silver to put right.',
  fight: 'It ends in a fight.',
};
/** A posting's own briefing and edges, where written: the same answers and effects as BRIEF and
 *  EDGE (data.ts), told in that place. Words only. Lower Germany in 47, calibration first batch
 *  (2026-12-14; Tacitus, Annals 11.18-20, from memory, unchecked: docs/HISTORY.md). A clean answer opens an
 *  edge only it can name, so the edge may name what was found. Before a way is chosen a
 *  complication is always a man hurt (PLAN.complication), and the screen says so after it: the
 *  guide gone wrong is a knife drawn, not a spy. */
export const BRIEF_POSTING: Record<string, PlanLines> = {
  bosporus: BRIEF_BOSPORUS, chatti: BRIEF_CHATTI, gorneae: BRIEF_ARMENIA, cumanus: BRIEF_JUDAEA, felix: BRIEF_FELIX, artaxata: BRIEF_ARTAXATA,
  gannascus: { text: `Ara Ubiorum stinks of tar and river. The quay is crowded with warships brought up from the sea, and men are caulking hulls on the mud while the river is low. On the way in you pass a fresh grave by the road. The lads have it from the ferrymen: a soldier, put to death because the new legate found him digging at the rampart without his sword.

You see Corbulo once, at the end of the quay: a head taller than anyone round him, talking with his hands, and every officer within reach of his voice standing straighter.

It is the prefect of the fleet who briefs you, in a shed full of rope. He has the coast drawn on a board in charcoal, a wavering line, the estuaries smudged where his thumb has been. "Raiders," he says. "Chauci, mostly, and anyone else who wants a share. Led by a deserter who knows how we think." He looks at you. "You've got until the boats are ready. Make the most of it."

Your orders: {official} How do you make ready?`, answers: {
    ground: { label: 'Learn the coast: every report of every raid, and the men who saw them.', clean: 'You spend three days in the shed with the reports and two more on the river wall with the fishermen. By the end you know which creeks the raiders use and why: the ones where the mud is hard at low water, where a boat can be run up and hidden in the reeds. The prefect looks at what you have marked on his board and does not rub any of it out.', price: 'You learn what you can. Half the reports contradict the other half, and the fishermen tell you what they think you want to hear. Still, you know the shape of the coast now, and where not to put a boat.', wrong: 'You learn the coast as the reports describe it. On the first day out you find they were written by men who never left the ship. None of it is any use.' },
    guide: { label: 'Find a man who knows the Chauci, and speaks their tongue.', clean: 'In a drinking hut by the ferry you find an old Canninefas with one ear, who served in the same auxiliary cohort as Gannascus, years back. He does not like him. He talks for a whole jug: how Gannascus thinks, who he trusts, how he likes to come in at dawn with the tide behind him. When you leave, the men at the next table are looking at you with a new kind of interest.', price: 'You find a Frisian trader who has sold salt to the Chauci, and who will talk for silver. He knows the names of two villages, and which headman is greedy. It is something.', wrong: 'You find a man who says he knows the Chauci. He knows the drinking huts better, and owes money in all of them. Before the night is out a knife comes out over who pays.' },
    ready: { label: 'Drill the section for fighting from boats and on mud.', clean: 'You borrow a boat and a sand bar, and drill the section until they hate you: in and out over the side, shields up in water to the thigh, back to back on mud that sucks the boots off them. By the last day they are doing it without a word from you. The prefect comes down to watch, and asks how you thought of it.', price: 'You drill them on the sand bar. It is cold and miserable, and a good half of it sticks. They will be quicker over the side, at least, when it counts.', wrong: 'You drill them on the sand bar until somebody nearly drowns in a hole nobody saw. After that the lads go through the motions, and watch you sideways.' },
  } },
};
const EDGE_POSTING: Record<string, typeof EDGE_WORDS> = {
  bosporus: EDGE_BOSPORUS, chatti: EDGE_CHATTI, gorneae: EDGE_ARMENIA, cumanus: EDGE_JUDAEA, felix: EDGE_FELIX, artaxata: EDGE_ARTAXATA,
  gannascus: {
    scouted: { label: "Use the creek you marked on the prefect's board: the one with hard mud at low water.", clean: 'It is just as you marked it. The boat runs up on hard mud, and you are in the reeds before anyone on the bank has looked round.', price: 'The creek has silted since the report was written, but the mud still holds, near enough.', wrong: 'The tide is wrong for it. You lose half a day waiting, and nothing else.', opened: 'What you learned of the coast will be useful later.' },
    guided: { label: 'Ask the one-eared man: he knows where Gannascus sleeps.', clean: 'He takes you there himself, through the marsh, by paths only a man born here could find.', price: 'He knows where Gannascus slept last year. It is a start.', wrong: 'He shrugs. Gannascus has moved, and nobody has told him where. Nothing lost but time.', opened: 'The one-eared man will be useful later.' },
    drilled: { label: 'Go in over the side, the way you drilled it on the sand bar.', clean: 'They do it as drilled, without a word, and you are a fighting line on the mud before the boat has stopped moving.', price: 'Most of them remember the drill. You are ashore and formed, if not quickly.', wrong: 'The mud here is nothing like the sand bar. Nothing lost but time.', opened: 'The drill on the sand bar will be useful later.' },
  },
};
/** A posting's own footing and steps, where written (chapter2.ts): the same answers and effects
 *  as INTO and STEPS, told in that place. */
const INTO_POSTING: Record<string, PlanLines> = { gannascus: INTO_GERMANY, messalina: INTO_ROME, bosporus: INTO_BOSPORUS, chatti: INTO_CHATTI, gorneae: INTO_ARMENIA, cumanus: INTO_JUDAEA, felix: INTO_FELIX, artaxata: INTO_ARTAXATA };
const STEP_POSTING: Record<string, Record<Way, [PlanLines, PlanLines]>> = { gannascus: STEPS_GERMANY, messalina: STEPS_ROME, bosporus: STEPS_BOSPORUS, chatti: STEPS_CHATTI, gorneae: STEPS_ARMENIA, cumanus: STEPS_JUDAEA, felix: STEPS_FELIX, artaxata: STEPS_ARTAXATA };
/** The climax's scene and the credit's, and the posting's end, where written. */
const CLIMAX_POSTING: Record<string, string> = { gannascus: CLIMAX_GERMANY, messalina: CLIMAX_ROME, bosporus: CLIMAX_BOSPORUS, chatti: CLIMAX_CHATTI, gorneae: CLIMAX_ARMENIA, cumanus: CLIMAX_JUDAEA, felix: CLIMAX_FELIX, artaxata: CLIMAX_ARTAXATA };
const AFTER_POSTING: Record<string, string> = { gannascus: AFTER_GERMANY, messalina: AFTER_ROME, bosporus: AFTER_BOSPORUS, chatti: AFTER_CHATTI, gorneae: AFTER_ARMENIA, cumanus: AFTER_JUDAEA, felix: AFTER_FELIX, artaxata: AFTER_ARTAXATA };
const TOLD_POSTING: Record<string, Record<'met' | 'part' | 'failed', string>> = { gannascus: TOLD_GERMANY, messalina: TOLD_ROME, bosporus: TOLD_BOSPORUS, chatti: TOLD_CHATTI, gorneae: TOLD_ARMENIA, cumanus: TOLD_JUDAEA, felix: TOLD_FELIX, artaxata: TOLD_ARTAXATA };
const planWords = (q: 'brief' | 'into' | 'step', way?: Way, n?: number, post?: string) =>
  (q === 'brief' ? (post ? BRIEF_POSTING[post] : undefined) ?? BRIEF_WORDS
    : q === 'into' ? (post ? INTO_POSTING[post] : undefined) ?? INTO_WORDS
    : (post ? STEP_POSTING[post]?.[way!]?.[(n ?? 1) - 1] : undefined) ?? STEP_WORDS[way!][(n ?? 1) - 1]!);
const planList = (q: 'brief' | 'into' | 'step', way?: Way, n?: number): Approach[] =>
  (q === 'brief' ? BRIEF : q === 'into' ? INTO : [...STEPS[way!][(n ?? 1) - 1]!, ...Object.values(EDGE)]);
/** An approach's words, the briefing's edge included. */
const edgeWords = (id: string, post?: string) => (post ? EDGE_POSTING[post]?.[id] : undefined) ?? EDGE_WORDS[id];
const planAnswer = (q: 'brief' | 'into' | 'step', id: string, way?: Way, n?: number, post?: string): Lines =>
  edgeWords(id, post) ?? planWords(q, way, n, post).answers[id]!;
/** What the plan's standing does, in words. */
function planFxWords(fx: FightFx): string[] {
  const w = seasonFxWords({ ...fx, standing: undefined, complication: undefined } as FightFx);
  if (fx.standing) w.unshift(fx.standing >= 2 ? 'the plan goes forward' : fx.standing > 0 ? 'the plan goes forward a little' : 'the plan goes back');
  return w;
}
/** Where the plan stands, in words. The chance itself is shown at the climax: before it, the
 *  standing is still being built (it starts at nothing and averages about 6 by the climax). */
export function standingLine(standing: number) {
  const w = standing < 1 ? 'barely begun' : standing < 3 ? 'under way' : standing < 5 ? 'going well' : standing < 7 ? 'well forward' : 'as far forward as it can be';
  return `The plan so far: ${w}.`;
}

/** The text variables of the plan's screens. */
export function planVar(s: Run, q: Query | null, name: string): string | undefined {
  const pq = q?.q === 'brief' || q?.q === 'into' || q?.q === 'step' ? q : null;
  if (name === 'plan_line') {
    if (!pq) return '';
    return planWords(pq.q, pq.q === 'step' ? pq.way : undefined, pq.q === 'step' ? pq.n : undefined, pq.id).text.replace('{official}', OBJECTIVES[pq.id]!.official);
  }
  if (name === 'plan_standing') {
    if (pq) return pq.q === 'brief' ? '' : standingLine(pq.standing);
    return q?.q === 'climax' ? standingLine(q.standing) : '';
  }
  if (name === 'plan_shut') {
    if (!pq) return '';
    const way = pq.q === 'step' ? pq.way : undefined, n = pq.q === 'step' ? pq.n : undefined;
    return Object.entries(pq.shut).map(([id, why]) => `Shut to you: "${planAnswer(pq.q, id, way, n, pq.id).label}" (${why}).`).join(' ');
  }
  if (/^pl_\d$/.test(name)) {
    if (!pq) return '';
    const id = pq.options[Number(name.slice(3)) - 1];
    if (!id) return '';
    const way = pq.q === 'step' ? pq.way : undefined, n = pq.q === 'step' ? pq.n : undefined;
    const a = planList(pq.q, way, n).find((x) => x.id === id)!;
    const kind = postingKind(pq.id), st = bestStyle(s, kind);
    const p = beatChance(s, a, kind, st, MISSIONS[pq.id]!.danger);
    const words = planAnswer(pq.q, id, way, n, pq.id);
    const lean = a.reads === 'none' ? '' : ` Leans on ${planReads(s, a.reads, kind, st, pq.id)}: ${oddsWord(p)}.`;
    const good = planFxWords(a.clean), bad = planFxWords(a.wrong);
    if (pq.q === 'brief' && EDGE[id]) good.push('a way in for later in the work');
    const risk = a.reads === 'none' ? ` ${sentence(good)}` : ` If it goes well: ${good.join(', ') || 'nothing more'}. If not: ${bad.length ? bad.join(', ') : 'nothing gained'}${a.wrong.complication ? `, and ${COMP_HINT[way ?? 'none']}` : ''}.`;
    return `${words.label}${lean}${risk}${a.cost ? ` It costs ${a.cost} sesterces.` : ''}`;
  }
  if (name === 'climax_scene') return q?.q === 'climax' ? `${CLIMAX_POSTING[q.id] ?? ''}${q.id === 'messalina' && s.said.master === 'out' ? `\n\n${CLIMAX_ROME_OUT}` : ''}` : '';
  if (name === 'after_scene') return q?.q === 'after' ? AFTER_POSTING[q.id] ?? 'It is done: the real objective is met. The report goes up with someone\'s name on it. Whose?' : '';
  if (name === 'real_line') return q?.q === 'way' || q?.q === 'climax' || q?.q === 'step' ? `The real objective: ${OBJECTIVES[q.id]!.real}` : '';
  if (name.startsWith('climax_')) {
    if (q?.q !== 'climax') return '';
    const c = name.slice(7);
    return `${CLIMAX_WORDS[c]!.replace('{hand_to}', HAND_TO[q.id] ?? 'others')} Meeting it this way is ${chanceWord(q.chances[c]!)}.`;
  }
  if (name.startsWith('after_')) return q?.q === 'after' ? AFTER_WORDS[name.slice(6)]!.label.replace('your friend here', CONTACT_NAMES[MISSIONS[q.id]!.contact] ?? 'your friend here') : '';
  return undefined;
}
function planReads(s: Run, r: Reads, kind: Kind, st: Style, id: string) {
  if (r === 'craft1' || r === 'craft2') { const k = craftKeys(s)[r === 'craft1' ? 0 : 1] ?? craftKeys(s)[0]; return k ? yours(k) : 'nothing you have'; }
  if (r === 'contact') return CONTACT_NAMES[MISSIONS[id]!.contact] ?? 'your friend here';
  if (r === 'favour') return "the patron's favour";
  return readsWord(r, kind, st);
}
export const PLAN_VARS = ['climax_scene', 'after_scene', 'plan_line', 'plan_standing', 'plan_shut', 'pl_1', 'pl_2', 'pl_3', 'pl_4', 'real_line', 'climax_sure', 'climax_all', 'climax_hand', 'after_patron', 'after_friend', 'after_section'];

/** A beat of the plan, told as it fell. */
export function planTold(t: Extract<Told, { e: 'plan' }>): string {
  if (t.q === 'climax') return `${t.a === 'sure' ? 'You go for what you can be sure of.' : t.a === 'all' ? 'You go for all of it.' : 'You hand it on, and let others finish it.'}`;
  if (t.q === 'after') return (AFTER_WORDS[t.a]?.told ?? '').replace('Your friend here', CONTACT_NAMES[MISSIONS[t.id]?.contact ?? ''] ?? 'Your friend here').replace(/^([a-z])/, (c) => c.toUpperCase());
  const a = planList(t.q, t.way, t.n).find((x) => x.id === t.a);
  if (!a || !t.grade) return '';
  const what = planFxWords(a[t.grade]).filter((x) => x !== 'some silver');
  const opened = t.q === 'brief' && t.grade === 'clean' && EDGE[t.a] ? ` ${edgeWords(EDGE[t.a]!.id, t.id)!.opened}` : '';
  return `${planAnswer(t.q, t.a, t.way, t.n, t.id)[t.grade]}${what.length ? ` ${result(what)}` : ''}${t.comp ? ` ${COMP_WORDS[t.comp]}` : ''}${opened}`;
}

// ---- the threads (FRAME-decisions-and-prose 7, rules 7) ---------------------------------------

/** Each thread beat's situation and answers. {who}: the contact or the man by name. Placeholder
 *  prose, fiction: written for the frame, not yet the house voice. */
export const THREAD_WORDS: Record<string, { text: string | string[]; answers: Record<string, Lines> }> = {
  contact_want: { text: '{Who} has a favour to ask. His nephew wants a place with the army\'s suppliers, and a word from a soldier who is known would help.', answers: {
    pay: { label: 'Pay what it takes to get the boy the place.', clean: 'The boy has his place. {Who} will not forget it.', price: 'The boy has his place. {Who} will not forget it.', wrong: 'The boy has his place. {Who} will not forget it.' },
    speak: { label: 'Put in a word for the boy, on the patron\'s name.', clean: 'Your word is enough, and {who} is grateful. The patron hears his name was used.', price: 'Nothing comes of it, but {who} knows you tried. The patron hears his name was used.', wrong: 'The wrong man hears it, and {who} is embarrassed.' },
    refuse: { label: 'Tell him you cannot.', clean: '{Who} says he understands. You do not hear from him again.', price: '{Who} says he understands. You do not hear from him again.', wrong: '{Who} says he understands. You do not hear from him again.' },
  } },
  contact_test: { text: '{Who} asks you, as a friend, where the cohort marches in the spring. It would help his trade. It is the section\'s business, and the centurion\'s.', answers: {
    tell: { label: 'Tell him.', clean: 'He has what he wanted. Word gets round the section that you talk.', price: 'He has what he wanted. Word gets round the section that you talk.', wrong: 'He has what he wanted. Word gets round the section that you talk.' },
    refuse: { label: 'Tell him it is not yours to tell.', clean: 'He takes it badly. He thought you were his friend.', price: 'He takes it badly. He thought you were his friend.', wrong: 'He takes it badly. He thought you were his friend.' },
    half: { label: 'Tell him something true and useless.', clean: 'He goes away content, and nothing is given away.', price: 'He sees through it.', wrong: 'He sees through it, and the section hears you were asked.' },
  } },
  woman_want: { text: 'She wants money sent to her family, who are going hungry this winter.', answers: {
    pay: { label: 'Send it.', clean: 'Her family eats this winter.', price: 'Her family eats this winter.', wrong: 'Her family eats this winter.' },
    promise: { label: 'Promise her you will see to it, and find a way.', clean: 'You find a way, and she knows you kept your word.', price: 'You find some of it. She says nothing.', wrong: 'You cannot find it. She would rather you had said no.' },
    refuse: { label: 'Tell her you have nothing to spare.', clean: 'She says nothing.', price: 'She says nothing.', wrong: 'She says nothing.' },
  } },
  woman_test: { text: 'The night the child is born, the patron sends for you: an errand, tonight, and he does not ask twice.', answers: {
    go: { label: 'Go.', clean: 'The patron has his errand done. She had the child without you.', price: 'The patron has his errand done. She had the child without you.', wrong: 'The patron has his errand done. She had the child without you.' },
    stay: { label: 'Stay with her.', clean: 'You are there when the child comes. The patron hears you would not come.', price: 'You are there when the child comes. The patron hears you would not come.', wrong: 'You are there when the child comes. The patron hears you would not come.' },
    send: { label: 'Send a man of the section in your place.', clean: 'He does it well. The patron is content, and you stay.', price: 'He does it, badly, and the patron notices.', wrong: 'He makes a mess of it, and she knows what you tried.' },
  } },
  man_want: { text: ['{Who} wants something of you: money sent home to his mother, and a letter with it in words she can have read to her.', '{Who} wants something of you: his brother is in debt at home, and the lender wants silver and a letter saying more will come.', '{Who} wants something of you: a girl in the settlement, money for her father, and a letter to say he means it.'], answers: {
    give: { label: 'Send the money for him.', clean: 'It is sent.', price: 'It is sent.', wrong: 'It is sent.' },
    write: { label: 'Write the letter for him.', clean: 'It is a good letter.', price: 'It is written.', wrong: 'The letter comes out wrong, and {who} is hurt by it.' },
    later: { label: 'Tell him it will have to wait: a winter beside him might do it.', clean: 'He says he understands. The want is still there.', price: 'He says he understands. The want is still there.', wrong: 'He says he understands. The want is still there.' },
  } },
  man_test: { text: ['{Who} was not where he should have been on watch, and the optio is asking. He asks you to swear he was with you.', 'Wine is missing from the century\'s stores, and {who} was on the store-room door. He asks you to swear the jars were short when he came on.', '{Who} struck a man of another century in a quarrel, and that man\'s centurion wants a name. {Who} asks you to say it was not him.'], answers: {
    lie: { label: 'Swear it for him.', clean: '{Who} is safe. No one believes you, and it reaches the patron.', price: '{Who} is safe. No one believes you, and it reaches the patron.', wrong: '{Who} is safe. No one believes you, and it reaches the patron.' },
    report: { label: 'Tell the truth.', clean: '{Who} is punished. He will not forget who said it.', price: '{Who} is punished. He will not forget who said it.', wrong: '{Who} is punished. He will not forget who said it.' },
    pay: { label: 'Pay to make it go away.', clean: 'It goes away, for silver.', price: 'It goes away, for silver.', wrong: 'It goes away, for silver.' },
  } },
  rival_test: { text: 'The rival patron\'s freedman finds you. His master would like to know what your patron writes to you, and would be grateful.', answers: {
    give: { label: 'Show him the letters.', clean: 'The rival is grateful. Your patron will hear of it, in time.', price: 'The rival is grateful. Your patron will hear of it, in time.', wrong: 'The rival is grateful. Your patron will hear of it, in time.' },
    refuse: { label: 'Send him away.', clean: 'Your patron hears you were loyal. The rival does not forget it.', price: 'Your patron hears you were loyal. The rival does not forget it.', wrong: 'Your patron hears you were loyal. The rival does not forget it.' },
    both: { label: 'Give him something that pleases both and costs neither.', clean: 'The rival is pleased, and your patron loses nothing.', price: 'Nothing comes of it either way.', wrong: 'Both of them hear what you tried.' },
  } },
};
/** A beat's situation: some have several, one for each man by his name (the same man, the same one). */
function textOf(id: string, who: string) {
  const t = THREAD_WORDS[id]!.text;
  return typeof t === 'string' ? t : t[[...who].reduce((a, c) => a + c.charCodeAt(0), 0) % t.length]!;
}
/** Who a thread beat is about, by name. */
function whoName(kind: ThreadKind, who: string) {
  return kind === 'contact' ? (CONTACT_NAMES[who] ?? 'your friend').replace(/^a /, 'the ') : kind === 'man' ? who : kind === 'woman' ? 'she' : 'the rival patron';
}
const fillWho = (t: string, name: string) => t.replace(/\{Who\}/g, name[0]!.toUpperCase() + name.slice(1)).replace(/\{who\}/g, name);
/** What a thread beat does, in words. */
function threadFxWords(fx: FightFx, kind: ThreadKind, name: string): string[] {
  const w = seasonFxWords({ ...fx, favour: undefined, warmth: undefined, slight: undefined, rival: undefined, owed: undefined } as FightFx);
  if (fx.favour) w.push(fx.favour > 0 ? 'the patron thinks better of you' : 'the patron thinks less of you');
  if (fx.bond) { const i = w.findIndex((x) => /lads|section/.test(x)); if (i >= 0) w.splice(i, 1); w.push(fx.bond > 0 ? "the section's trust in you grows" : "the section's trust in you falls"); }
  if (fx.warmth) w.push(fx.warmth > 0 ? `${name} warmer towards you` : fx.warmth <= -3 ? `${name} no longer your friend` : `${name} cooler towards you`);
  if (fx.slight) w.push(fx.slight > 0 ? 'she holds it against you' : 'she thinks better of you');
  if (fx.rival) w.push(fx.rival > 0 ? "the rival patron's favour grows" : "the rival patron's favour falls");
  if (fx.owed) w.push(`${name} owes you`);
  return w.map((x) => x.replace(/\bhis trust in you\b/, `${kind === 'man' ? `${name}'s` : 'his'} trust in you`));
}
/** The text variables of a thread beat's screen. */
export function threadVar(s: Run, q: Query | null, name: string): string | undefined {
  const tq = q?.q === 'thread' ? q : null;
  if (name === 'thread_line') return tq ? fillWho(textOf(tq.id, tq.who), whoName(beatOf(tq.id).kind, tq.who)) : '';
  if (name === 'thread_shut') {
    if (!tq) return '';
    const w = THREAD_WORDS[tq.id]!, who = whoName(beatOf(tq.id).kind, tq.who);
    return Object.entries(tq.shut).map(([id, why]) => `Shut to you: "${fillWho(w.answers[id]!.label, who)}" (${why}).`).join(' ');
  }
  if (/^th_\d$/.test(name)) {
    if (!tq) return '';
    const id = tq.options[Number(name.slice(3)) - 1];
    if (!id) return '';
    const b = beatOf(tq.id), a = b.answers.find((x) => x.id === id)!, who = whoName(b.kind, tq.who);
    const p = beatChance(s, a, 'line', bestStyle(s, 'line'), 1);
    const lean = a.reads === 'none' ? '' : ` Leans on ${readsWord(readsHere(s, a.reads), 'line', bestStyle(s, 'line'))}: ${oddsWord(p)}.`;
    const good = threadFxWords(a.clean, b.kind, who), bad = threadFxWords(a.wrong, b.kind, who);
    const risk = a.reads === 'none' ? (good.length ? ` ${sentence(good)}` : ' Nothing changes, for now.') : ` If it goes well: ${good.length ? good.join(', ') : 'nothing given away'}. If not: ${bad.length ? bad.join(', ') : 'nothing lost'}.`;
    return `${fillWho(THREAD_WORDS[tq.id]!.answers[id]!.label, who)}${lean}${risk}${a.cost ? ` It costs ${a.cost} sesterces.` : ''}`;
  }
  return undefined;
}
export const THREAD_VARS = ['thread_line', 'thread_shut', 'th_1', 'th_2', 'th_3'];
/** A thread beat, told as it fell. */
export function threadTold(t: Extract<Told, { e: 'thread' }>): string {
  const b = beatOf(t.id), a = b.answers.find((x) => x.id === t.a), w = THREAD_WORDS[t.id]?.answers[t.a];
  if (!a || !w) return '';
  const who = whoName(b.kind, t.who), what = threadFxWords(a[t.grade], b.kind, who).filter((x) => x !== 'some silver');
  return `${fillWho(w[t.grade], who)}${what.length ? ` ${result(what)}` : ''}`;
}

// ---- the women and a posting's result (rules 8; the author, 2026-12-10) ------------------------

/** Where she is: the safe city of a posting (data.ts SAFE_CITY). */
const cityOf = (post: string) => SAFE_CITY[post] ?? 'the town';
/** Each woman is met first, in a scene of her own, by where he is. Placeholder prose, fiction. */
export const WOMAN_MET: Record<string, string> = {
  britain: 'In the settlement outside the fort there is a woman who keeps the bread oven by the gate. She laughs at your Celtic, and corrects it. You find reasons to buy bread.',
  gannascus: 'At Ara Ubiorum a widow keeps a wine shop by the river. She asks where your legion is from, and remembers the answer the next time.',
  messalina: 'At Ostia a woman keeps the accounts for a grain merchant. She is the only person in the port who wants nothing from a soldier.',
  bosporus: 'In Byzantium a woman sells fish at the harbour, and haggles with you in a Greek you cannot follow. She lets you win the last obol.',
  chatti: 'At Mogontiacum a freedwoman mends cloaks for the legion. She sews a tear in yours and will not take the coin.',
  gorneae: 'In Antioch a woman sings in a tavern off the colonnaded street. Between songs she asks about the mountains, and listens to the answer.',
  cumanus: 'In Caesarea a woman sells oil at the harbour market. She knows every rumour in the city a day before the procurator does.',
  felix: 'In Caesarea a woman sells oil at the harbour market. She knows every rumour in the city a day before the procurator does.',
  artaxata: 'In Antioch a woman sings in a tavern off the colonnaded street. Between songs she asks about the mountains, and listens to the answer.',
  civilwar: 'In Verona a woman runs her dead husband\'s inn, and feeds whichever army is passing. She feeds yours a little better.',
};
export function womanTold(t: Extract<Told, { e: 'woman' }>): string {
  const city = cityOf(t.post);
  if (t.stage === 'met') return 'You find a reason to speak with her, and then another. Nothing is promised. Next winter, perhaps.';
  if (t.stage === 'gone') return `The woman in ${city} did not wait. She has married a man of the town.`;
  if (t.stage === 'follow') return `She packs what the household owns and follows you to ${city}. The journey costs, and a city is dearer to live in, but she will not be far.`;
  return `She stays in ${city}, where her home is. You go on without her.`;
}
export function missionTold(t: Extract<Told, { e: 'mission' }>): string {
  const own = TOLD_POSTING[t.id]?.[t.result];
  if (own) return own;
  if (t.result === 'met') return 'The posting is done, and its real objective met. The patron thinks better of you.';
  if (t.result === 'part') return 'The posting is done, and its objective met in part: something to show for it, not all. The patron thinks a little better of you.';
  return 'The posting is done, and its objective not met. The patron thinks less of you.';
}
/** The household's and the follow question's words. */
export function womanVar(s: Run, q: Query | null, name: string): string | undefined {
  if (name === 'woman_met' && q?.q === 'woman' && q.post === 'britain' && s.year <= 46) return VELVINNA_MET;
  if (name === 'woman_met') return q?.q === 'woman' ? WOMAN_MET[q.post] ?? `In ${cityOf(q.post)} there is a woman who notices you.` : '';
  if (name === 'woman_line') {
    if (q?.q !== 'household') return '';
    if (isVelvinna(s)) return `${VELVINNA_HOME}${q.last ? ' She will not wait another winter.' : ''}`;
    return `The woman you met in ${cityOf(q.post)} would make a home with you.${q.last ? ' She will not wait another winter.' : ''}`;
  }
  if (name === 'woman_not') return q?.q === 'household' && q.last ? 'Let her go.' : 'Not this winter.';
  if (q?.q !== 'follow') return name === 'follow_line' || name === 'follow_go' || name === 'follow_home' ? '' : undefined;
  if (name === 'follow_line' && q.to === 'britain' && s.year >= 53 && s.year <= 56) return homecoming(cityOf(q.from), cityOf(q.to));
  if (name === 'follow_line') return `You are posted to ${q.to === 'britain' ? 'Britain again' : PLACE_NAMES[q.to] ?? cityOf(q.to)}. She is in ${cityOf(q.from)}. She cannot go with you on the posting itself, but she could follow, and wait for you in ${cityOf(q.to)}.`;
  if (name === 'follow_go') return `Bring her to ${cityOf(q.to)}. The journey costs, and a city is dearer to live in; but she will be near.`;
  if (name === 'follow_home') return `Leave her to make her home in ${cityOf(q.from)}. Cheaper, and out of whatever is coming where you go; but you will be apart, no child will come of it, and she may not wait.`;
  return undefined;
}
export const WOMAN_VARS = ['woman_met', 'woman_line', 'woman_not', 'follow_line', 'follow_go', 'follow_home'];
