// The fight's beats in words (FRAME-decisions-and-prose 6): each approach's button, the turn of
// events, and what happened, told as it fell. Placeholder prose until calibration (Phase 2) sets
// the voice; the rules are data.ts OPENINGS, EVENTS, ENDINGS and COVER, and nothing here is read
// by them. Odds are words, never numbers (the author, 2026-12-10: "Don't add numbers").
import {
  OPENINGS, EVENTS, ENDINGS, DUTIES, NIGHTS, beatChance, shutWhy, bestStyle,
  type Run, type Kind, type Key, type Style, type Approach, type FightFx, type Reads, type Query, type Told,
} from './career/index';
import { KIND_NAMES, KEY_NAMES, pickBy, toldLine } from './words';

type Lines = { label: string; clean: string; price: string; wrong: string };

/** The openings, by approach id (data.ts OPENINGS). */
export const OPEN_WORDS: Record<string, Lines> = {
  shields: { label: 'Lock shields and take their charge.', clean: 'Their rush breaks on the shield wall, and the first blow is yours.', price: 'You hold, but it takes the wind out of you.', wrong: 'The wall gives where you stand; you are a step back before you begin.' },
  volley: { label: 'Throw your pilum and close at the run.', clean: 'Your pilum drags his shield down; you are on him before he can clear it.', price: 'The volley lands, but the run costs you breath.', wrong: 'Your throw goes wide and the run leaves you blown, a step behind.' },
  shoulder: { label: 'Keep the man beside you close.', clean: 'You and the man at your shoulder move as one; neither of you will be caught alone.', price: 'You keep your file, but it slows your first blow.', wrong: 'You look to your file and the enemy is on you first.' },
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
  gap: { text: 'A gap opens in their line, right in front of you.', answers: {
    push: { label: 'Push into the gap.', clean: 'You drive into it and their line folds back.', price: 'You get in, and take a cut from the side for it.', wrong: 'The gap closes on you, and a second man is on you.' },
    close: { label: 'Close up and hold the line.', clean: 'You lock shields and hold; your guard is the stronger for it.', price: 'You hold. Nothing gained, nothing lost.', wrong: 'In closing up you give a step.' },
    call: { label: 'Call the lads through with you.', clean: 'They come through behind you, and the centurion sees who led.', price: 'They come, and you gain a step.', wrong: 'They do not hear you; the men beside you are left open.' },
  } },
  shield: { text: 'Your shield splits down the middle.', answers: {
    take: { label: 'Snatch a shield from the dead.', clean: 'You have a new one before he can use it, though it costs you breath.', price: 'You get one, and give a step doing it.', wrong: 'You fumble it: a step back, and the new shield is a poor one.' },
    half: { label: 'Fight on with what is left of it.', clean: 'Half a shield still turns most of his blows.', price: 'Half a shield is half a guard.', wrong: 'The half-shield fails you.' },
    back: { label: 'Drop back a rank and let the man behind take your place.', clean: 'You step back, get your breath, and come again.', price: 'You give a step.', wrong: 'Dropping back, you give two steps.' },
  } },
  centurion: { text: 'The centurion goes down beside you.', answers: {
    place: { label: 'Take his place.', clean: 'You take his post and the men follow you. The enemy marks you as the man to kill.', price: 'You hold his post. The enemy marks you.', wrong: 'The enemy goes for the new officer at once.' },
    drag: { label: 'Drag him back behind the line.', clean: 'You get him back alive. He will not forget it, and nor will the patron.', price: 'You get him back, and give ground doing it.', wrong: 'You get him back, at a step and a wound.' },
    on: { label: 'Leave him to the others and fight on.', clean: 'You leave him and fight on.', price: 'You leave him and fight on.', wrong: 'You leave him and fight on.' },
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
  pursue: { label: 'Go after them.', clean: 'You run them down. There is plunder, and the army sees it.', price: 'You run them a long way, and the army sees it.', wrong: 'They turn on you in the wood.' },
  tend: { label: 'Hold, and see to the lads.', clean: 'You see to the wounded, and the lads see you do it.', price: 'You do what you can for the wounded.', wrong: 'There is little you can do for them.' },
  strip: { label: 'Strip the dead.', clean: 'Good iron and a purse. Some of the lads do not like it.', price: 'A little silver. Some of the lads do not like it.', wrong: 'Little worth taking, and some of the lads do not like it.' },
};

/** What an approach leans on, in words. */
export function readsWord(r: Reads, kind: Kind, st: Style): string {
  if (r === 'style') return `your ${KEY_NAMES[st]}`;
  if (r === 'exp') return `your experience of ${KIND_NAMES[kind]}`;
  if (r === 'section') return 'the section';
  if (r === 'lang') return 'the tongue spoken here';
  if (r === 'none') return 'nothing';
  return `your ${KEY_NAMES[r as Key]}`;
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
  if (fx.favour) w.push('the patron hears of it');
  if (fx.hurt) w.push('a wound that will last the season');
  if (fx.mateHurt) w.push('a mate hurt');
  return w;
}
const sentence = (parts: string[]) => (parts.length ? `${parts[0]!.charAt(0).toUpperCase()}${parts[0]!.slice(1)}${parts.slice(1).map((p) => `, ${p}`).join('')}.` : '');

/** A button: what it is, what it leans on and how strong he is in it, and what it risks. */
export function approachLine(s: Run, a: Approach, words: Lines, kind: Kind, st: Style, danger: number) {
  const p = beatChance(s, a, kind, st, danger);
  const lean = a.reads === 'none' ? '' : ` Leans on ${readsWord(a.reads, kind, st)}: ${oddsWord(p)}.`;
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
    if (q.q === 'open') return approachLine(s, OPENINGS[q.kind].find((x) => x.id === id)!, OPEN_WORDS[id]!, q.kind, q.style, q.danger);
    const ev = EVENTS.find((e) => e.id === q.id)!;
    return approachLine(s, ev.answers.find((x) => x.id === id)!, EVENT_WORDS[ev.id]!.answers[id]!, q.kind, q.style, q.danger);
  }
  if (name.startsWith('rout_')) {
    if (q?.q !== 'end') return '';
    const id = name.slice(5), a = ENDINGS.find((x) => x.id === id)!;
    return approachLine(s, a, END_WORDS[id]!, q.kind, s.lastFight?.style ?? 'drill', q.danger);
  }
  if (name === 'event_line') return q?.q === 'event' ? EVENT_WORDS[q.id]!.text : '';
  if (name === 'shut_line') {
    if (q?.q !== 'open' && q?.q !== 'event') return '';
    const list = q.q === 'open' ? OPENINGS[q.kind] : EVENTS.find((e) => e.id === q.id)!.answers;
    const words = (id: string) => (q.q === 'open' ? OPEN_WORDS[id]! : EVENT_WORDS[q.id]!.answers[id]!);
    return list.filter((a) => shutWhy(s, a)).map((a) => `Shut to you: "${words(a.id).label}" (${shutWhy(s, a)}).`).join(' ');
  }
  if (name === 'cover_strike') return q?.q === 'cover' ? `Strike his man from the side: ${oddsWord(q.strike)}. In time, no ground given; too late, and the blow lands on him.` : '';
  if (name === 'cover_shout') return q?.q === 'cover' ? `Shout a warning: ${oddsWord(q.shout)}. It costs you nothing; if he does not hear, the blow lands on him.` : '';
  return undefined;
}
export const BEAT_VARS = [
  'opt_1', 'opt_2', 'opt_3',
  ...Object.keys(END_WORDS).map((id) => `rout_${id}`),
  'event_line', 'shut_line', 'cover_strike', 'cover_shout',
];

/** A beat answered, told as it fell: the story line, then what it did. */
export function beatTold(t: Extract<Told, { e: 'beat' }>): string {
  const lines = t.q === 'open' ? OPEN_WORDS[t.a] : t.q === 'end' ? END_WORDS[t.a] : EVENT_WORDS[t.id]?.answers[t.a];
  const a = t.q === 'open' ? OPENINGS[t.kind].find((x) => x.id === t.a) : t.q === 'end' ? ENDINGS.find((x) => x.id === t.a) : EVENTS.find((e) => e.id === t.id)?.answers.find((x) => x.id === t.a);
  if (!lines || !a) return '';
  const what = fxWords(a[t.grade]).filter((w) => w !== 'spoils');
  const head = t.q === 'event' ? `${EVENT_WORDS[t.id]!.text} ` : '';
  return `${head}${lines[t.grade]}${what.length ? ` ${sentence(what)}` : ''}`;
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

/** Every told record in words: the fight's beats here, the rest in words.ts. */
export function told(t: Told): string {
  if (t.e === 'beat') return beatTold(t);
  if (t.e === 'newman') return newmanTold(t);
  if (t.e === 'duty') return dutyTold(t);
  if (t.e === 'cover' && (t.how === 'strike' || t.how === 'shout')) return coverWayTold(t);
  return toldLine(t);
}

// ---- the season's beats (FRAME-decisions-and-prose 5, rules 5) ------------------------------

/** The orders: one line, where the legion is going and why, by place (DESIGN 4). */
export const ORDERS: Record<string, string> = {
  britannia: 'The legion pushes west from the Thames, fort by fort, against the tribes that have not yet come in.',
  garrison: 'The legion holds the frontier forts on the Welsh march. Patrols, convoys, and the tribes in the hills watching.',
  revolt: 'The province is burning behind the army. The governor marches to meet the rebels with what he can gather.',
  quiet: 'Peace of a kind in the province. The legion builds roads, guards the tribute, and keeps its edge on patrol.',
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

/** The nights in camp (data.ts NIGHTS); `{man}` is the man it is about. */
export const NIGHT_WORDS: Record<string, { text: string; answers: Record<string, Lines> }> = {
  dice: { text: '{man} has lost at dice to another of the section, and they are at each other\'s throats.', answers: {
    settle: { label: 'Settle it, as the man in charge.', clean: 'You settle it fairly, and both of them accept it.', price: 'They accept it, grudging.', wrong: '{man} thinks you took the other man\'s side.' },
    laugh: { label: 'Laugh it off and get the section laughing.', clean: 'The section laughs, and the quarrel goes out of it.', price: 'It goes quiet, for tonight.', wrong: '{man} thinks you are laughing at him.' },
    pay: { label: 'Pay his debt yourself.', clean: '{man} will not forget it.', price: '{man} will not forget it.', wrong: '{man} will not forget it.' },
  } },
  letter: { text: '{man} cannot write, and wants a letter sent home to his mother.', answers: {
    write: { label: 'Write it for him.', clean: 'You write it as he says it, and read it back. He is quiet a long time.', price: 'You write it, more or less.', wrong: 'You get it wrong, and he can tell.' },
    listen: { label: 'Tell him to say it to you, and send word with a trader.', clean: 'He says it all. It does him good.', price: 'He says a little, and that is something.', wrong: 'He says nothing.' },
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

const seasonWords = (q: 'duty' | 'camp', id: string) => (q === 'duty' ? DUTY_WORDS[id] : NIGHT_WORDS[id]);
const seasonList = (q: 'duty' | 'camp', id: string) => (q === 'duty' ? DUTIES.find((d) => d.id === id)! : NIGHTS.find((d) => d.id === id)!).answers;

/** What a season beat does, in words: the fight-side words, and the season's own. */
export function seasonFxWords(fx: FightFx): string[] {
  const w = fxWords(fx).filter((x) => x !== 'spoils');
  if (fx.money && fx.money > 0) w.push('some silver');
  if (fx.next) w.push(fx.next > 0 ? 'the next fight begun a step up' : 'the next fight begun a step down');
  if (fx.avoid) w.push('a fight spared the section');
  if (fx.ambush) w.push('an ambush');
  if (fx.learn) w.push(`something learned of ${Object.keys(fx.learn).map((k) => KEY_NAMES[k as Key]).join(' and ')}`);
  if (fx.man) w.push(fx.man > 0 ? 'his trust in you grows' : 'his trust in you falls');
  if (fx.manSkill) w.push(fx.manSkill > 0 ? 'he is a better soldier for it' : 'he is the weaker for it');
  return w;
}
/** A season beat's button: what it leans on, how strong he is in it, and what it risks. */
export function seasonLine(s: Run, a: Approach, words: Lines, danger: number, man = '') {
  const p = beatChance(s, a, 'line', bestStyle(s, 'line'), danger);
  const lean = a.reads === 'none' ? '' : ` Leans on ${readsWord(a.reads, 'line', bestStyle(s, 'line'))}: ${oddsWord(p)}.`;
  const good = seasonFxWords(a.clean), bad = seasonFxWords(a.wrong);
  const cost = a.cost ? ` It costs ${a.cost} sesterces.` : '';
  const risk = a.reads === 'none' ? (good.length ? ` ${sentence(good)}` : '') : ` If it goes well: ${good.length ? good.join(', ') : 'nothing more'}. If not: ${bad.length ? bad.join(', ') : 'nothing lost'}.`;
  return `${words.label.replace(/\{man\}/g, man)}${lean}${risk}${cost}`;
}

/** The text variables of the season's beat screens. */
export function seasonVar(s: Run, q: Query | null, name: string): string | undefined {
  if (name === 'orders_line') return q?.q === 'duty' ? ORDERS[q.place] ?? '' : '';
  if (name === 'season_line') {
    if (q?.q === 'duty') return DUTY_WORDS[q.id]!.text;
    if (q?.q === 'camp') return NIGHT_WORDS[q.id]!.text.replace(/\{man\}/g, s.lads[q.lad]?.name ?? 'a man of the section');
    return '';
  }
  if (name === 'season_shut') {
    if (q?.q !== 'duty' && q?.q !== 'camp') return '';
    const list = seasonList(q.q, q.id), words = seasonWords(q.q, q.id)!;
    return list.filter((a) => shutWhy(s, a)).map((a) => `Shut to you: "${words.answers[a.id]!.label}" (${shutWhy(s, a)}).`).join(' ');
  }
  if (/^sea_\d$/.test(name)) {
    if (q?.q !== 'duty' && q?.q !== 'camp') return '';
    const id = q.options[Number(name.slice(4)) - 1];
    if (!id) return '';
    const a = seasonList(q.q, q.id).find((x) => x.id === id)!;
    return seasonLine(s, a, seasonWords(q.q, q.id)!.answers[id]!, q.q === 'duty' ? q.danger : 1, q.q === 'camp' ? s.lads[q.lad]?.name : '');
  }
  return undefined;
}
export const SEASON_VARS = ['orders_line', 'season_line', 'season_shut', 'sea_1', 'sea_2', 'sea_3'];

/** A duty or a night, told as it fell. */
export function dutyTold(t: Extract<Told, { e: 'duty' }>): string {
  const w = seasonWords(t.q, t.id), a = seasonList(t.q, t.id).find((x) => x.id === t.a);
  if (!w || !a) return '';
  const what = seasonFxWords(a[t.grade]).filter((x) => x !== 'some silver');
  const man = t.man ?? 'he';
  return `${w.answers[t.a]![t.grade].replace(/\{man\}/g, man)}${what.length ? ` ${sentence(what).replace(/\bhis trust\b/i, `${man}'s trust`)}` : ''}`;
}
