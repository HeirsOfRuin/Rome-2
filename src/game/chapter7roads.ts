// Chapter 7's words, the two later roads (FRAME-chapter7 R6, R7): Vespasian's, which ends at Cremona,
// and the patron's, which ends at the Guard's camp in Rome. The shared road is chapter7.ts.
//
// History (docs/HISTORY.md; Tacitus, Histories):
// - Cremona, 24-25 October 69: begun about nine at night (3.22); the engine "of remarkable size" of the
//   Fifteenth, and the two soldiers who took shields from the dead and cut its ropes, "instantly slain,
//   and their names have consequently been lost" (3.23); the moon behind Vespasian's men (3.23); the
//   Third greets the sunrise, and it is taken for Mucianus arriving (3.24-25); the son who killed his
//   father (3.25); the fair, and the sack of the city, four days (3.32-33). What is told of the sack here
//   is what the section does not do and cannot stop, and no more (the frame's tone).
// - Rome, 20-21 December: the crowd that watched and cheered (3.83); the Guard's camp, "this is his
//   country, and this his home" (3.84); Vitellius led past his own statues, "Yet I was your Emperor" (3.85).
// - Mucianus (4.11), who had Calpurnius Galerianus killed at the fortieth milestone.
// Fiction: Volusenus, and everything he does. He marches as Antonius Primus did.

import type { Run } from './career/state';
import { bandWord } from './words';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;

// ---- Cremona, October -----------------------------------------------------------------------------------

export function cremonaOpening(s: Run): string {
  const sh = shoulderOf(menOf(s)), late = s.finale.switched || s.finale.oath === 'vespasian';
  const why = s.finale.switched ? 'You were somebody else\'s men in the spring. So was everyone here. They have been polite about it.'
    : late ? 'You were Otho\'s men in the spring. So was half of this army. It has come back to the same road to have the same battle again, and win it.'
      : 'You said in January that you were his, when he had said nothing. He has said it now. He is in Egypt, seeing to the corn. It is two thousand miles away, and there has not been a letter.';
  return `The Fourteenth went home to Britain over the mountains. You are on the strength of the Seventh now, the section and whatever other odd men had stayed, at the end of the line, in a field you know. It is five miles from the vines. They have not finished burying the last lot.

${why}

You fought all day, and won, and it was agreed that everyone would rest. Then the scouts brought word that six more legions had marched thirty miles since the morning, and were coming straight on without stopping to eat.

That was at sunset. It is quite dark now, with cloud. You can hear them. There is a great deal of metal moving about in the dark, a long way to the left and a long way to the right. ${sh.name ? `${sh.name} asks what the watchword is. You tell him. "It'll be no good by midnight," he says. "Everyone will know it."` : 'Somebody asks for the watchword, and is told it, rather too loud.'}

"How will we know which ones they are?" a boy says, behind you. He joined in the summer.

"They'll be the ones who are facing you," you say.`;
}
const CREMONA_EX = [
  'You fight a noise. It has a shield, and it breathes, and it is quite as frightened as you are. Now and then something catches a bit of light, an edge, or a row of teeth, and you put your sword at it.',
  '"Watchword!" You give it. He gives it back. You both stand there. He has the watchword, and an accent from the Rhine, and he is waiting to see what you will do about it; and he is just that little bit slower than you.',
  'They have got one of your standards, and are waving it to bring your own side to them. A good many go. The Seventh has lost six of its senior centurions already, and orders are being given by whoever has the loudest voice. After a time you notice that it is yours.',
];
const CREMONA_LAST = 'Women have come out from the city, with baskets. They go up and down behind their line in the dark, giving the men bread. Some of them have come too far, and are among you before they know. Everybody stops. They have to be taken by the elbow and turned round; and then you all begin again.';
export const cremonaExchange = (i: number, n: number) => (i >= n - 1 ? CREMONA_LAST : CREMONA_EX[i] ?? '');
export const cremonaTurn = () => `You hear it before anything else. A creak; and then a kind of cough; and then there is a gap in the rank where four men were. You did not see what did it. It was going too fast, and it was black.

They have dragged an engine up on to the causeway. It belongs to the Fifteenth, and it is as big as a house, and it throws stones that two men could not lift. It has got your distance. There is a creak again. You can count the time that it takes them to wind it.

"Somebody will have to go and stop that," says an officer, to nobody. Then they are on you, all along the line, and it is hands and knives and whatever you can get hold of.`;
export function cremonaAfter(result: string, rescued: boolean, m: Men): string {
  const f = friendOf(m), sh = shoulderOf(m);
  const sack = 'The city had a fair on. It was full of people who had come to sell things. It takes four days, and it is not going to be told here. The section does not go in. That is all that can be said for it. You find a farm, with a well, and you put a man at the gate of it, and some people get in there who would not have got in anywhere else; and for four days nobody in the section will look at the smoke.';
  const moon = 'Late in the night the moon came up. It came up behind you. It threw your shadows out in front of you as long as trees, and they shot at the shadows, and you could see their faces.';
  if (result === 'down') return `${rescued ? `You go down. There is a man on top of you, and he turns out to be one of yours: he has lain down on you on purpose, and he stays there while two armies walk over the pair of you.` : 'You go down, and are left. You lie on your back. It is oddly restful. You think for some time that the thing that you are looking at is a lamp.'} ${moon} At dawn the Third turned round to greet the sun, as they do in Syria, and somebody shouted that it was the army of the East come at last. It was not. But it had won the battle before anyone could say so.

${sack}`;
  if (result === 'lost') return `You are pushed off the causeway, and into the field, and across the field. Someone else goes by you, and up on to it, and does what you could not. ${moon} At dawn it was finished. ${sh.name ? `${sh.name} has found a man he knew on the Rhine. He has put the man's cloak straight. "He owed me money," he says, and then has to go and stand behind a cart.` : 'All over the field there are men going from one to another of the dead, afraid of whom they will find.'} There was a soldier of the Seventh who had killed a man in the dark, and began to go through his purse, and it was his father. He was digging the grave himself. People who had been killing each other all night came and helped him.

${sack}`;
  return `${moon} Then you went forward. ${result === 'decisive' ? 'The section went first. There was a time when you were by yourselves on that causeway, in the moonlight, among their carts, with everything running away from you in both directions.' : 'It was a yard, and then it was ten, and then they were in among their own carts, and could not get out of each other\'s way.'}${f ? ` ${f} was singing, if you could call it that.` : ''} At dawn the Third turned round to greet the sun, as they do in Syria, and somebody shouted that it was the army of the East come at last, and that was the end of it. There was a soldier of the Seventh who had killed a man in the dark, and began to go through his purse, and it was his father. He was digging the grave himself. People who had been killing each other all night came and helped him.

${sack}`;
}

// ---- the patron: July, and Rome in December ----------------------------------------------------------------

export function switchText(s: Run): string {
  const near = s.favour.patron >= 5;
  return `Volusenus has a room in a customs house, at the end of a bridge. There is a map in it, and four chairs, and he has sent everyone else away.

He was a boy with a purple stripe when he first looked you in the face. He is not far off fifty now, with bad eyes. He has been careful for twenty-six years. He was careful under Claudius, and quiet under Nero, and when they were killing everyone who knew Piso he was at his house in the country, being ill. You can see that he is tired of it.

"Vespasian has declared," he says. "In Egypt, on the first of the month, and then everywhere, all at once; it was well arranged. All along this river they are going to swear to him, because there isn't anybody else. That is the only reason. I have asked them." He puts a finger on the map. "It is twelve days from here to Aquileia. He is two thousand miles away, and he is counting corn. Whoever takes these legions over the mountains first will have Italy. It needn't be in his name."

He does not ask you. ${near ? '"You will tell me if it is stupid," he says. "Nobody else is going to."' : 'He has spent some time finding out what the section is worth, and he has laid it on the table, politely, with the rest.'}

**What the section could do for him:** ${bandWord(s, 'patron')}.

Outside, the soldiers are calling out a name. It is quite a good noise, from here. You cannot tell which name it is. There is a man at the bridge, with a spare horse, who is riding to Vespasian's people tonight. A man could still be on that horse.`;
}

export function guardOpening(s: Run): string {
  const sh = shoulderOf(menOf(s));
  return `He did it. He took them over the mountains in September, five legions, with his bad eyes and his four chairs. He won at Cremona, in the dark, while you were holding a bridge behind him. And this morning, in the middle of the Saturnalia, you came down the Flaminian Way into Rome, with the shops open.

They have been fighting in the streets since the morning, and the people have come out to look at it. They lean out of the windows. They clap. When a man runs into a shop to hide, they call down to tell you which. There was a drunk, sitting on the steps of a bath-house with a garland on, who shook his cup at you as you went by, and wished you luck, and wished the other side luck too.

Nobody will call out from any windows here. This is the camp of the Guard, by the Viminal Gate, and what is left of Vitellius's men has gone into it and shut the gates, and nobody has offered them anything, and they have not asked. The old Guardsmen are out here with you: Otho's men, the ones who carried him. It is their own beds they are looking at. They want it more than they have ever wanted anything.

"He says he'd like it by dark," says a tribune. He means Volusenus. He is a little way behind, on a horse, where people can see him. He has never been any good on a horse.

${sh.name ? `${sh.name} looks up at the wall. "It's always a wall," he says.` : 'You look up at the wall. You have been looking at walls since you were a boy.'}`;
}
const GUARD_EX = [
  'They throw everything they have down at you, and then they start on the building. Tiles; a drain; the bronze feet of somebody\'s statue. They are doing it quite calmly. It is not as if they were going to need it.',
  'The gate comes down inwards, and there is a yard, with washing hung across it. They have made a line behind the washing. Nobody has told them to. There are not enough of them to reach from one side to the other, and so they have spread out.',
  'He is old enough to be somebody\'s grandfather, and he has got his medals on. He puts them on for this, you think; he went and got them. He knows all the things that you know. The two of you go through them one after another, like men at a dance.',
];
const GUARD_LAST = 'They will not go back through the door. Behind the door is the room where they keep the standards. The last of them have their backs against it. They are all facing the same way, and it is towards you.';
export const guardExchange = (i: number, n: number) => (i >= n - 1 ? GUARD_LAST : GUARD_EX[i] ?? '');
export const guardTurn = () => 'You are on the stairs of a barrack block when the noise goes away. It has gone somewhere else. There is a passage, with eight doors in it, and boots standing outside each of the doors in pairs. A man comes out of the last one and pulls it to behind him, as you would if there were someone asleep in there. He is by himself. He looks at your hands, and your feet, and settles his shield. There is only room for the two of you.';
export function guardAfter(result: string, rescued: boolean, m: Men): string {
  const f = friendOf(m);
  const vit = 'Towards evening they bring Vitellius past the end of the street, with his hands tied and a rope on his neck. He has torn his clothes. Somebody is holding a sword under his chin, so that he will have to look up. He is a big man, with a limp, and a red face. He looks like somebody who has been enjoying his dinner, and has been told something. A tribune says a thing to him, and he answers it. "I was your emperor, though," he says. They take him on, down the steps.';
  if (result === 'down') return `${rescued ? 'You go down in the yard, under the washing, and one of the section gets you by the strap and pulls you out backwards, through the gate, swearing at you the whole time in a steady voice.' : 'You go down in the yard. They fight across you, and then they fight somewhere else. A sheet has come down over you, and after a while you see the sun go off it.'} The camp is taken without you. Every one of them inside it was killed from in front.

${vit}`;
  if (result === 'lost') return `They put you out of the gate again. There is no other way to say it. They were fewer than you, and tired, and you come out of that gate a good deal faster than you went in, and stand in the road with your hands on your knees. An hour later the old Guard goes in past you, over the wall, home.

${vit}`;
  return `${result === 'decisive' ? 'It was the section that opened that door in the end. Nobody inside had surrendered. You go through the room where the standards are, and none of you likes to be the first to touch one.' : 'It is done, and it is quiet, and there is washing trodden into the mud all over the yard.'} Every one of them had been killed from in front.${f ? ` ${f} goes along the passage with the eight doors, and puts the boots straight.` : ''}

${vit}`;
}

// ---- how a road is told as it turns; the endings are ending.ts --------------------------------------------

export const ROAD_FATES: Record<string, (a?: string) => string> = {
  over: () => 'You take the horse. You ride the first night with your back cold, waiting for somebody to call out. In the morning you swear to Vespasian, before a legate called Antonius Primus, who is very pleased with you, and with himself, and asks what Volusenus is like. Volusenus does not try it alone. He swears to Vespasian in the same week, with all the others. He sends you your cloak, which you had left on the back of the chair. **You are Vespasian\'s man, and people know when you became it.**',
  kept: () => 'You hear the horse go off across the bridge. Volusenus has gone on looking at the map. "I thought that you would take it," he says, after a time. He pulls out the chair next to his own. **You have stayed with him.** There will not be another horse.',
  sworn: () => 'You put your hand up in a stable, with a mule-dealer for a witness. It is your fourth emperor since the new year. **You are Vespasian\'s man.** The mule-dealer has a list, and he writes you down on it, at the bottom of the second page.',
};
