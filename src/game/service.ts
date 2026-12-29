// A man's time in the legions is up (rules 23, data.ts SERVICE): the winter scene in which he says
// how he leans and the hero says his word, and how it is told after. The author, 2026-12-24: "anytime
// one hits 25, he gets the choice to sign on for 5 more years, or retire, and that is something you
// can help influence, depending how much trust you have with him".
// Words only. The three founding named men have scenes of their own, each by how he leans.
// History: docs/HISTORY.md (the old soldiers): men kept on past their time under the standard
// (Annals 1.17); veterans who settled where they had served (14.27).

import { SERVICE } from './career/data';
import { heldTold } from './quiet';
import { sealTold } from './chapter7';
import { pickBy } from './words';
import type { Lean, Query, Run, Told } from './career/state';

const NUM: Record<number, string> = { 25: 'twenty-five', 30: 'thirty', 35: 'thirty-five', 40: 'forty', 45: 'forty-five' };
const years = (n: number) => NUM[n] ?? `${n}`;
const cap = (t: string) => t[0]!.toUpperCase() + t.slice(1);

/** The first three, each in his own words, the first time his term is up. */
const OWN: Record<string, Record<Lean, string>> = {
  Celer: {
    go: `Celer has his kit laid out on the bunk, all of it, in the order the army likes. He is not packing. He is looking at it.

"Twenty-five years," he says. "I had it worked out to the day once. Then I stopped, because it's bad luck." He turns his old knife over, and puts it down again. "There's a man I know has a wine shop. He says he needs somebody who can look at a drunk and make him go home. I can do that. I've been doing it to you lot for years."

He rubs his knee without noticing. He has already half gone.`,
    torn: `Celer has been to see the clerk, and come back, and said nothing about it all day. That night he sits down beside you with his bad leg out straight.

"They'd have me for another five," he says. "The clerk didn't even look up. Sign here, he says, as if it was boots." He is quiet a while. "I don't know how to do anything else. That's the truth. And I don't know how much longer I can do this. That's the truth as well."

He looks round at the section, asleep or pretending to be. "What do you think?" In all the years you have known him he has never asked you that.`,
    stay: `"I'm supposed to be pleased," Celer says. He is cutting a strap, and does not look up from it. "Twenty-five years, and there's the gate, and off you go. Go where? Everyone I know is in this room, or under a stone on the Rhine."

He tests the strap and cuts another.

"The knee's all right in the summer," he says, which is not true. "Somebody has to stop you all getting killed."`,
  },
  Kaeso: {
    go: `You and Kaeso took the oath in the same week. His time is up in the same winter as yours, and he has known what he will do for years.

"There's the farm," he says. "It's my brother's, but he's got no sons, and he's written. He can write now. He's got a man who does it for him." He laughs, and stops. "I've been lucky. I know I have. I keep thinking, it's twenty-five years, there can't be any luck left in the jar."

He looks at you as he looked at you on the ship. "You'd be all right," he says. It is nearly a question.`,
    torn: `"Do you remember the oath?" Kaeso says. "I was sick after. Behind the granary. I never told you."

He told you that night, and has told you most winters since. You let him tell it.

"I thought I'd be old," he says. "I thought when it was up I'd be some old man. I'm forty-odd. I could have a wife. I could have a cow." He picks at the edge of the table. "And then I think of you lot going out on some road without me, and I can't stand it. So I don't know. You tell me. You always did."`,
    stay: `"I've told the clerk five more," Kaeso says. "Well. I've told him I'd tell him tomorrow."

He has brought a jug, which he puts down between you. He is trying to look like a man who has thought it over.

"I know what you'll say. But we came in together. I'm not walking out of a gate and leaving you on the other side of it." He pours. "Unless you've got something against it."`,
  },
  Varro: {
    go: `Varro finds you, which he does not usually do.

"I am going," he says. "I thought you should hear it from me and not from the clerk. My family has land. I believe I mentioned it." He nearly smiles. It has been a joke against him for twenty-five years, and it seems he has always known.

He does not leave at once. "I had expected to be a centurion," he says. "I expected it every winter. I find I would like to be somewhere I am not expecting it."`,
    torn: `"You will have an opinion," Varro says. He has his discharge in one hand, not sealed, and he has clearly been carrying it about since the morning. "You always do. I may as well have it."

He sits, very upright, on the end of a bunk that is not his.

"My father is dead, and the land is my cousin's now. There would be something for me. A house. Not a large one." He looks at the tablet. "I came here to be better than all of you. It has taken me twenty-five years to notice that I stopped trying."`,
    stay: `"Five years," Varro says. "I have signed for nothing yet. But I have looked at what is being sent to us from the depot, and somebody will have to show them how to stand in a line."

He says it as if it were a complaint. He has polished his belt.

"I suppose you will tell me I have earned a rest," he says. "I should like to see you try it."`,
  },
};

/** Any other man, by how he leans. */
const LINES: Record<Lean, string[]> = {
  go: [
    `{Years} years, and {man} has counted all of them. He has a plan, and he tells it to anyone who sits still: a piece of ground, a few animals, a door that shuts. He has already given away his spare cloak.`,
    `{man} has gone quiet, the way men do when they have decided and do not like to say it. His name is on the clerk's list. He has asked twice what day they open the gate.`,
    `"I'm done," {man} says. "I'm not ashamed of it. {Years} years. I've seen men stay on, and I've helped to bury them." He looks at his hands. "I'd like to find out what I'm like in the mornings, when nobody's shouting."`,
    `There is a woman in the settlement, and there has been for a long time, and {man} says she has given him until spring. "She means it," he says. "She's never meant anything before. I think I'd better go."`,
  ],
  torn: [
    `{man} has been to the clerk's door three times and come away again. "It's {years} years," he says. "You'd think I'd know." He has asked everyone in the section what they would do, and no two of them have told him the same.`,
    `"If I go, I'm nobody," {man} says. "Some old man in a town who talks about the army. If I stay, I'm dead in a ditch, most likely." He thinks about it. "I'm making it sound worse than it is. Both of them."`,
    `{man} has his grant worked out on a tablet, what it would buy and how long it would last. He has worked it out a good many times. On the other side of the tablet he has scratched the names of the section, and he turns it over, and turns it over again.`,
    `{Years} years. The clerk has two lists, and {man}'s name is on neither. "He's given me till the end of the month," he says. "I keep hoping somebody'll do something stupid, and that'll settle it."`,
  ],
  stay: [
    `"What would I do out there?" {man} says. "I've had a man tell me when to get up for {years} years. I'd lie there till noon and then I'd die." He is joking. He is mostly joking.`,
    `{man} went to see an old friend who took his discharge two winters ago. He came back the same night. "He talks to his dog," he says. "He was pleased to see me. He was so pleased I couldn't stand it."`,
    `The clerk has {man} down for five more, scratched lightly in the wax, so that it can be rubbed out. "I told him it wanted thinking about," {man} says. "I've thought about it. I'm not going to get any better at anything else."`,
    `"Somebody's got to carry the pot," {man} says, when you ask him. {Years} years, and the gate is open, and he has gone and mended his boots for the spring.`,
  ],
};
/** A later term, however he leans. */
const AGAIN: Record<Lean, string> = {
  go: `The five years {man} signed for are up, and he will not be signing again if he is left to himself. {Years} years. He gets up in the dark now, before the horn, because it takes him that long to stand straight. "I said five," he says. "I did five."`,
  torn: `{Years} years. {man} has been here before, at this table, with this clerk, and he liked it no better then. "It was easy last time," he says. "I thought I'd still be the same man at the end of it. I'm slower. You've seen it. Don't say you haven't."`,
  stay: `The clerk asked {man} if he was sure, and {man} asked the clerk how old he was, and that was the end of that. {Years} years. He means to go on until something stops him. He says so quite cheerfully.`,
};

const trustLine = (b: number, man: string) => b >= 2 ? `${man} would take a blow for you. What you say to him now will very nearly settle it.`
  : b >= 1 ? `${man} trusts you. He will listen, and then he will make up his own mind.`
  : b >= 0.3 ? `${man} is only beginning to know you. Your word will not weigh much with him.`
  : b >= 0 ? `${man} barely knows you. You can say what you like; it will not move him.`
  : `${man} holds a grudge against you. Whatever you advise, he will be the likelier to do the other thing.`;

const fill = (t: string, man: string, n: number) => t.replaceAll('{man}', man).replaceAll('{years}', years(n)).replaceAll('{Years}', cap(years(n)));

/** How many men have had this scene: the next one is told another way. */
const spoken = (s: Run) => s.told.filter((t) => t.e === 'service' && t.stage !== 'due').length;

export const SERVICE_VARS = ['service_line', 'service_trust', 'service_man'];
export function serviceVar(s: Run, q: Query | null, name: string): string | undefined {
  if (!SERVICE_VARS.includes(name)) return undefined;
  if (q?.q !== 'service') return '';
  const l = s.lads[q.lad]!;
  if (name === 'service_man') return l.name;
  if (name === 'service_trust') return trustLine(l.bond, l.name);
  if (q.served > SERVICE.term) return fill(AGAIN[q.lean], l.name, q.served);
  return OWN[l.name]?.[q.lean] ?? fill(LINES[q.lean][(s.seed + spoken(s)) % LINES[q.lean].length]!, l.name, q.served);
}

const SIGNED = {
  stay: ['{man} looks at you for a while. "All right," he says. "Five. But you owe me a drink for every one of them."', '"If you\'re asking," {man} says. You are asking. He goes to find the clerk before he can think better of it.'],
  go: ['{man} hears you out, and thanks you, and signs for five years. "It was good advice," he says.', '"You\'re right," {man} says. "You\'re quite right." In the morning his name is on the other list.'],
  leave: ['{man} takes three days over it, and signs. Nobody asked him to. He seems to stand a little straighter for that.', '"Well, then," {man} says, when you will not choose for him, and he chooses. He is staying, and it is his own doing.'],
};
const RETIRED = {
  stay: ['{man} is sorry. He says so twice. But he is going. You walk with him as far as the gate, and he does not look back, because he told you he would not.', '"I would," {man} says, "if it was only you." He leaves on a dry morning with everything he owns on one mule.'],
  go: ['{man} listens, and something goes out of his shoulders that has been there as long as you have known him. The section walks him to the gate. He shakes every man\'s hand, and then starts again at the beginning.', '"I wanted somebody to say it," {man} says. He goes on a market day, with a cart, and sits up on the front of it like a senator.'],
  leave: ['{man} makes up his own mind, and goes. The section gets drunk, and he pays, and in the morning there is a bunk with nothing on it.', 'It is his to decide, and {man} decides. He leaves you his good whetstone, and a great deal of advice.'],
};
export function serviceTold(t: Extract<Told, { e: 'service' }>): string {
  if (t.stage === 'due') return `${t.served > SERVICE.term ? `${t.name}'s five more years are up this winter` : `${t.name}'s ${years(t.served)} years are up this winter`}. He must sign on again or go.`;
  if (t.stage === 'held') return heldTold(t.name);
  if (t.stage === 'sealed' || t.stage === 'stayed') return sealTold(t.name, t.stage);
  const line = fill(pickBy(`${t.name}:${t.year}`, (t.stage === 'signed' ? SIGNED : RETIRED)[t.a!]), t.name, t.served);
  return t.stage === 'signed' ? `${line} **${t.name} signs on for five more years.**`
    : `${line} **${t.name} retires after ${years(t.served)} years, alive.** Another man takes his place.`;
}
