// His kit in words (rules 28, data.ts KIT): the armourer's twelve winters, what each piece is called,
// and what it trades. The trade is worked out from the numbers, never written by hand, so the words
// cannot promise what the rules do not give.
//
// History: twin patterns of helmet, mail beside hinged plate, the short straight sword beside the
// long one, and owners' names punched on helmets are all from memory (HISTORY.md, unchecked). The prices are tuned.
import { KINDS, KIT, SLOTS, pieceOf, kitSum, type Run, type Query, type Told, type Slot, type KitFx, type Kind } from './career/index';

export const SLOT_NAMES: Record<Slot, string> = { helmet: 'Helmet', body: 'Armour', shield: 'Shield', sword: 'Sword', dagger: 'Dagger', boots: 'Boots' };
export const PIECES: Record<string, string> = {
  helmet: 'the army\'s helmet', deep: 'a helmet with a deep neck-guard', cap: 'an old bronze cap',
  mail: 'the army\'s mail', plates: 'a coat of iron plates', short: 'a short mail shirt',
  scutum: 'the army\'s shield', thick: 'a thicker shield', oval: 'a flat oval shield',
  gladius: 'the army\'s sword', shortsword: 'a short straight sword', long: 'a horseman\'s long sword',
  pugio: 'the army\'s dagger', broad: 'a broad dagger', thin: 'a thin dagger',
  boots: 'the army\'s boots', nails: 'boots with twice the nails', soft: 'boots with soft soles',
};
const cap = (t: string) => t.slice(0, 1).toUpperCase() + t.slice(1);
const list = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

// ---- what it trades ---------------------------------------------------------------------------------
const IN: Record<Kind, string> = { line: 'in the line', single: 'in single combat', close: 'in close work', skirmish: 'in a skirmish', mounted: 'on a horse' };
/** Each thing a piece can change, as the end of "better ...", with its size on an exchange. */
function parts(of: (f: (x: KitFx) => number | undefined) => number): [string, number][] {
  return [
    ...KINDS.map((k) => [IN[k], of((x) => x.kinds?.[k])] as [string, number]),
    ['when you press', of((x) => x.press)], ['when you guard', of((x) => x.guard)], ['when you feint', of((x) => x.feint)],
    ['at reading his next move', of((x) => x.read) * 2.5], // a chance, put beside the others: 0.06 shows as they do
  ];
}
/** A fifth or more on an exchange is said plainly; less is "a little". */
const PLAIN = 0.195;
function say(p: [string, number][]): string {
  const g = (sign: number, big: boolean) => list(p.filter(([, v]) => v * sign > 0.005 && Math.abs(v) >= PLAIN === big).map(([n]) => n));
  const side = (sign: number, word: string) => [[true, word], [false, `a little ${word}`]].map(([b, w]) => (g(sign, b as boolean) ? `${w} ${g(sign, b as boolean)}` : '')).filter(Boolean);
  const up = side(1, 'better'), down = side(-1, 'worse');
  return cap([up.join(', '), down.join(', ')].filter(Boolean).join('; '));
}
/** What one piece does, against the army's issue. */
export const tradeOf = (id: string) => say(parts((f) => f(pieceOf(id).fx) ?? 0)) || 'Neither better nor worse at anything';
/** What the six pieces come to together. */
export const kitTotal = (s: Run) => say(parts((f) => kitSum(s, f)));
/** What he has on, for the Soldier page. */
export const kitRows = (s: Run): [string, string][] => SLOTS.map((x) => {
  const id = s.kit[x], issue = id === KIT[x][0]!.id;
  return [SLOT_NAMES[x], issue ? 'army issue' : `${PIECES[id]}. ${tradeOf(id)}`];
});
/** Before a fight: what his kit does in this kind of it, or nothing. */
export function kitLine(s: Run, kind: Kind): string {
  const v = kitSum(s, (f) => f.kinds?.[kind]);
  if (Math.abs(v) < 0.005) return '';
  const big = Math.abs(v) >= PLAIN;
  return v > 0 ? (big ? 'Your kit is right for this.' : 'Your kit will help a little here.') : big ? 'Your kit is wrong for this.' : 'Your kit is a little against you here.';
}

// ---- the armourer ------------------------------------------------------------------------------------
/** By the winter: each slot comes up twice, and the second time he is an old soldier. */
const SCENES: Record<number, { title: string; text: string }> = {
  44: { title: 'The cobbler', text: `A cobbler has set up inside the gate, with a brazier and a mouthful of nails. He does the whole section in an afternoon. He asks each man the same thing, without looking up. "Road or woods?"

He means what you want under your feet. With more iron on them you will stand like a gatepost when the line is shoving, and they will hear you coming in the next valley. With less, nobody will hear you at all, until somebody leans on you and you slide.` },
  45: { title: 'Heads', text: `The armourer has helmets in a row along a plank. Some of them have had owners.

"Put that on," he says, and you do, and his mouth goes on moving. You take it off again. "That's what's wrong with it," he is saying.

It comes down behind like a shelf, and nothing is going to get through it. At the other end of the plank there is a plain bronze cap, older than you are. You could hear a mouse in that. It would not stop the mouse.` },
  46: { title: 'More glue than wood', text: `Your shield has been in four summers, and there is more glue in it now than wood. The armourer holds it up to the door and looks at the daylight through it.

"I can mend it," he says, "or you can have one that hasn't been hit."

He has a thick one, which is a wall with a handle; you can stand behind it all day, and you will not want to go anywhere with it. He has a flat one, that some auxiliary has finished with. It is light. In a line there would be a good deal of you sticking out of it.` },
  47: { title: 'A tray of daggers', text: `A man comes round the winter quarters with a tray hung from his neck, and on the tray there are daggers.

"You'll use it twice in your life," he says. "You won't have time, then, to wish it was the other one."

There is one as broad as your hand, for when it is dark and there is a man on top of you. There is one that is hardly wider than a finger, for a gap in somebody's armour, if he will keep still, and if there is only the one of him.` },
  48: { title: 'The sword', text: `The armourer draws your sword and looks along it, and makes a noise through his teeth. It can be saved. He says it as you would say it of an old dog.

He has two others on the bench. The short one is the new pattern, straight all the way down, and it is for working with your elbows in. He calls it a butcher's tool, and he means it kindly. The long one was a horseman's. "He'd no more use for it," says the armourer. It would keep one man a long way off, or a man on a horse. In a doorway you would be hitting the door.` },
  49: { title: 'Like a cupboard', text: `There is a new sort of armour on the wagon, and everyone has come out to laugh at it. It is made of iron hoops, hinged at the back, and a man gets into it as if it were a cupboard.

"Hit me," says the armourer, who is wearing it. Somebody does. He seems pleased. But when he bends down to pick up his hammer you can hear him all over the camp, and he has to be helped.

He has cut some of the old mail down short, as well, for men who would sooner not be there when the blow comes.` },
  52: { title: 'Nine pairs', text: `You have worn out nine pairs of boots, by your own count. The cobbler says that it will be more than that. He has seen how you walk.

He turns your foot over in his hand as if he were going to buy it. "Same again?" he says. He does not think that you will change. They never do, he says, after ten years of it; it is only the boys who want to be quiet.` },
  54: { title: 'The shed', text: `They are clearing out a shed. It is full of shields, right up to the roof, and they are putting them out on the grass in the rain, in rows, as if there were men behind them.

Every one of them has a name painted on the inside, by the grip. You read some. The clerk says that you can take what you like, if you give him something for it, and that the paint comes off with sand.` },
  56: { title: 'Rust', text: `Your mail has got heavier. It is the same mail. The armourer lifts the shoulder of it with one finger, and lets it fall, and is polite about it.

"It's the rust," he says. "Rust weighs more than you would think."

You have been at this for fourteen years. He has some other things that you might like to look at, he says, now that you know what you want one for.` },
  58: { title: 'Three names', text: `The armourer is a boy. He has your helmet in his lap, and he is reading the back of it, where the names are punched. There are three. Yours is the last.

"What happened to the others?" he says.

You tell him that they handed it in. He looks at the dent over the ear, and at you. He asks if you want it beaten out, or if you would rather have a different one.` },
  60: { title: 'Sorted', text: `There are more swords this winter than there are men. They have been coming in off the field by the cartload, and a clerk has been set to sort them: the ones that can be used, and the ones that can be melted. He has got them into heaps by length.

"Take one," says the clerk. "Take two." He has to write down a price. He is a tidy man, and it bothers him that he does not know whose they were.` },
  62: { title: 'The same tray', text: `It is a different man, but you would swear that it is the same tray.

"You'll use it twice in your life," he begins.

You have heard this one. He stops, and looks you over: the hands, and then the ear. "Well," he says. "How many?" You tell him. He whistles, and wipes one of them on his sleeve, and holds it out to you by the blade, as one does with a customer who knows.` },
};

/** The winters the armourer has words for (a test holds that they are the winters he comes). */
export const KIT_YEARS = Object.keys(SCENES).map(Number);
export const KIT_VARS = ['kit_title', 'kit_text', 'kit_1', 'kit_2', 'kit_3', 'kit_line'];
export function kitVar(s: Run, q: Query | null, name: string): string | undefined {
  if (!KIT_VARS.includes(name)) return undefined;
  if (name === 'kit_line') return q?.q === 'style' ? kitLine(s, q.kind) : '';
  if (q?.q !== 'kit') return '';
  if (name === 'kit_title') return SCENES[s.year]!.title;
  if (name === 'kit_text') return SCENES[s.year]!.text;
  const id = q.options[Number(name.slice(4)) - 1];
  if (!id) return '';
  const p = id === 'keep' ? q.now : id, cost = id === 'keep' ? 0 : pieceOf(id).cost;
  const what = KIT[q.slot][0]!.id === p ? 'It does everything well enough' : tradeOf(p);
  return `${id === 'keep' ? 'Keep' : 'Take'} ${id === 'keep' ? PIECES[p]!.replace(/^an? /, 'the ') : PIECES[p]}. ${what}.${id === 'keep' ? '' : cost ? ` ${cost} sesterces.` : ' It costs nothing.'}`;
}

const TOLD: Record<string, string> = {
  helmet: 'You go back to the one that everybody has. Nobody notices, and you had forgotten how much you liked that.',
  deep: 'You wear it round the camp for a week, to get used to it. People have to say things to you twice.',
  cap: '"My grandfather had one of those," says the sentry. You tell him that you know. You can hear him perfectly.',
  mail: 'You put the old weight back on your shoulders, and they know what to do with it.',
  plates: 'It takes two of them to get you into it and three to get you out. By the spring you can do it by yourself, in the dark, with a good deal of swearing.',
  short: 'You feel the wind in places where you have not felt it for years. You find that you are standing on your toes.',
  scutum: 'It smells of new glue. By the end of the winter it smells of you.',
  thick: 'You carry it twice round the camp, and sit down. But then you get one of the section to hit it with a pick-handle, and it is the pick-handle that breaks.',
  oval: 'You find that you can run with it. One of them says that you look like a Gaul, and you show him how fast a Gaul can hit him.',
  gladius: 'It goes back into the scabbard with the sound that you are used to.',
  shortsword: 'It is no longer than your forearm, or it feels like it. You spend the winter learning how close that is.',
  long: 'You cut the lamp-hook off the barrack wall with it, the first night, without meaning to.',
  pugio: 'It is a plain thing, and it cuts cheese.',
  broad: 'It is a great ugly leaf of a thing. The section wants to know if you mean to dig with it.',
  thin: 'You put it down on the table, and it rolls. It goes through three folds of a leather tent as if they were bread.',
  boots: 'They squeak, and then they pinch, and then you forget about them.',
  nails: 'You strike sparks off the road going home. On the wooden floor of the barrack you sound like a horse.',
  soft: 'You come up behind the sentry, to see if you can. He does not see the funny side.',
};
export function kitTold(t: Extract<Told, { e: 'kit' }>): string {
  if (t.kept) return `You keep what you have. **${cap(PIECES[t.piece]!.replace(/^an? /, 'the '))}, still.**`;
  return `${TOLD[t.piece]} **You have ${PIECES[t.piece]} now.${KIT[t.slot][0]!.id === t.piece ? '' : ` ${tradeOf(t.piece)}.`}**`;
}
