// How the three later named men come to the section (the author, 2026-12-31: "Go ahead"): a scene each,
// with nothing to decide, shown before the next question. Until then a man who would matter for twenty
// years turned up as a name in a list.
//
// Words only. The rules put a named man in a place at the end of a winter (winter.ts), a year or more after
// one of the first three is gone, always a recruit; the scene reads that and changes nothing. He may join in
// any province (of 600 bot careers: Pudens in 441, Fronto in 254, Silvanus in 57), so no place is named. What
// each of them has behind him is not told here: he tells it later, if he is asked for (owed.ts MAN_WANT).

import type { Run } from './career/index';
import { NAMED, NAMED_START } from './career/names';

export interface ArrivalScene { title: string; text: string; go: string }

/** The man whose place he has come into, dead or over the wall: a line of his own, for whoever it was. */
export const GONE: Record<string, string> = {
  Kaeso: 'You have turned round to tell Kaeso about it before you remember.',
  Varro: 'Varro would have asked him who his people were. Nobody asks.',
  Celer: 'Celer would have begun with his boots. So you look at his boots.',
};

export const ARRIVALS: Record<string, ArrivalScene> = {
  Pudens: { title: 'Who is on watch', text: `The recruits come in at dusk, eleven of them, in a string, with their cloaks still creased from the store. One of them is yours. The clerk reads out "Pudens", and a man steps forward who has been standing at the back, where he could see everybody.

He is older than the others. He has a good pair of shoulders, and pale eyes with red rims to them.

You show him the bunk. You tell him where the latrine is, and when they feed you, and which of them snores. He listens to all of it politely. Then he asks who is on watch.

"Tonight?" you say. "The next century."

"But who?"

You do not know. It has never struck you that a man could want to. "What are they called?" says Pudens. "Are they any good?"

{gone}

He lies down when the rest of you do, with his boots on. Some time in the night you wake, and the bunk is empty. You find him up at the top of the steps, in the cold, talking in a low voice to a sentry, who looks surprised, and rather touched. He has found out his name.`, go: 'Go back to bed. One of you should.' },
  Fronto: { title: 'In with the blankets', text: `There is a new man. It is written down that there is, and the clerk has a mark against him; he came in on the supply cart with the blankets. "Fronto," says the clerk. "Signed for." But nobody has seen him.

You look in the barrack. You look in the bath-house, and the cookhouse, and you ask at the gate. The optio says that if he has run already then it is some sort of record.

In the end it is a mule that finds him. They have unharnessed it and turned it round, and it will not back up, and somebody goes to see why. He is still on the cart. He is under the blankets, on his back, with his hands folded, like a tombstone of somebody who had led a good life.

"Is this it?" says Fronto. He sits up and looks round at the legion with real interest. "It's bigger than I thought." He has straw on him, and a small feather. He has a bag, and there is half a boiled egg in it, wrapped up in a cloth by someone who had taken trouble.

{gone}

You carry the bag for him. He tells you about the journey, which was twelve days, and of which he can remember two. By the time that you have found him a bunk he has stopped in the middle of a word.`, go: 'Take his boots off for him.' },
  Silvanus: { title: 'The one the mules liked', text: `The new man is called Silvanus, and that is all that anybody has been able to get out of him. He is thin, and brown, and stands with his weight on one leg. He has answered every question that the clerk put to him. When the clerk came to look at the answers there was nothing in them.

You bring him down through the lines. You are telling him about the centurion. After a time you notice that you are telling nobody, and you look back.

He has stopped by the mules. There is a big grey brute at the end that has broken two men's arms, and has a rag tied to its tail for a warning. It has put its whole head inside his cloak. He is standing quite still, and is saying something to it. It is more than he has said to the army.

"That one kicks," you tell him.

"She's got a bad tooth," says Silvanus. He takes his hand out of her mouth, and wipes it. "I'd kick."

{gone}

He does not talk that evening. He sits on the end of his bunk with a knife, and a bit of a broken tent-peg. In the morning there are shavings on the floor, swept into a heap. He has not said what it was going to be, and it has gone into his bag before you could see.`, go: 'Send for somebody about the tooth.' },
};

/** The named men who joined between two moments of a career and are still in the section. */
export function joinedSince(before: Run, after: Run): string[] {
  return NAMED.slice(NAMED_START + before.namedJoined, NAMED_START + after.namedJoined).filter((n) => after.lads.some((l) => l.alive && l.name === n));
}
/** His scene, with the line for whoever left the place he has come into: the first newcomer after the first
 *  of the three to go, the second after the second. */
export function arrivalScene(s: Run, name: string): ArrivalScene {
  const a = ARRIVALS[name]!, nth = (NAMED as readonly string[]).indexOf(name) - NAMED_START;
  const gone = s.fallen.filter((f) => f.named !== null && f.named < NAMED_START)[nth]?.name ?? '';
  return { ...a, text: a.text.replace('{gone}\n\n', GONE[gone] ? `${GONE[gone]}\n\n` : '') };
}
