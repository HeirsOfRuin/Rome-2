// Chapter 6's key fights and moments (FRAME-chapter6, approved 2026-12-23: "1. yes 2. yes 3. yes 4.
// yes"): the shore of Mona and the battle, written by exchange; the warning, the strait, the groves,
// Londinium and the wagons in 60; the hunted man in 61. Words only: the rules are data.ts
// KEYFIGHTS.mona/battle, CHAPTER6 and BATTLE.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations):
// - Mona (Annals 14.29-30): flat-bottomed boats, the horse fording or swimming; "women, in black
//   attire like the Furies, with hair dishevelled, waving brands"; the Druids "lifting up their hands
//   to heaven"; the soldiers "as if their limbs were paralysed"; the groves destroyed; altars covered
//   "with the blood of captives".
// - The colony (14.31-32): no wall, two hundred men sent "without regular arms", the statue of
//   Victory fallen on its face, the temple stormed after two days; the Ninth's infantry destroyed.
// - Londinium (14.33): given up, "nor did the tears and weeping of the people ... deter him";
//   "receiving into his army all who would go with him".
// - The battle (14.34-37): about ten thousand; the defile with a forest behind it; the wagons at the
//   plain's edge; the javelins, then the wedge; the women and the baggage animals killed with the
//   rest; "a loss to our soldiers of about four hundred". Eighty thousand Britons: told as what was said.
// - 61 (14.38): "ravaged with fire and sword"; famine, for they had not sown.
// The section's place in all of it, the grove's old men, the baker at Londinium and the byre are
// invented. The wagons are told as Tacitus tells them, without relish and without looking away.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;
/** How a moment of the year went: its answer's grade, from the record. */
const gradeOfMoment = (s: Run, id: string) => {
  const t = s.told.find((x) => x.e === 'duty' && x.q === 'moment' && x.id === id);
  return t?.e === 'duty' ? t.grade : null;
};

// ---- Mona ----------------------------------------------------------------------------------------

/** The opening, on the style screen: the shore, as the strait left him. */
export function monaOpening(s: Run): string {
  const sh = shoulderOf(menOf(s)), g = gradeOfMoment(s, 'strait'), a = s.said.strait;
  const how = a === 'swim' && g !== 'wrong'
    ? 'You are wet to the hair from the strait and so cold that your teeth knock together, and you have been on this beach longer than any man in the legion.'
    : a === 'boats' && g !== 'wrong'
      ? 'The section came out of the boat in its order and is standing in its order now, dressed on the standard, which is more than can be said for the centuries on either side.'
      : 'The section has come ashore the way everyone has, in a tangle, up to the thighs in mud, and is still finding its places.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name}, beside you, is an old soldier, and has seen everything there is. His lips are moving. You realise he is praying.` : `${sh.name}, beside you, has stopped with one foot in front of the other, like a man in a dream.`)
    : 'You stand alone at your place in the line.';
  return `They are waiting at the top of the beach, thick as a wall, and they are not what anybody expected.

There are warriors, in ranks, with their shields up. Between the ranks there are women, running, in black, with their hair down and torches in their hands, like something off the wall of a temple. And behind them, and all along the line, there are old men in white with their arms lifted to the sky, and the old men are cursing you. You do not need the language. It goes on and on, rising and falling, a hundred voices, and it is about you.

${how}

${shoulder} The whole line has stopped. The legion that swam the first river in Britain is standing on a beach with its shields down, letting itself be killed. A man two files along is hit by a javelin and does not even lift his arm.

Behind you the governor is shouting, the same thing, over and over: are you afraid of women? Somebody has to move first.`;
}

const MONA_EX = [
  'You take a step, and the ground does not open. You take another. On your right somebody laughs, a high mad laugh, and then the standard goes past you up the beach, tilted forward, with the bearer running, and after that there is nothing for it but to go after him.',
  'A woman comes out of the smoke straight at you with a torch in both hands and her mouth open, and goes past, and behind her is the man she was hiding, with a long sword already on its way down.',
  'The cursing has not stopped. It is nearer now, and there are fewer voices in it. The turf is burning in patches where the torches have fallen, and men are fighting across the fires.',
];
const MONA_LAST = 'You are off the beach and on the grass, and in front of you, with his back to the trees, is one man, not young, with a gold ring on his arm and nobody left on either side of him. Behind him, among the trunks, the old men in white have finally gone quiet.';

export function monaExchange(i: number, n: number): string {
  return i >= n - 1 ? MONA_LAST : MONA_EX[i] ?? '';
}

export function monaTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `Then the spell goes, all at once, all down the beach. The line does not so much charge as fall forward, and it goes into them with its whole weight and breaks up inside them, and there is no line any more: only smoke, torches, and men at arm's length.${f ? ` ${f} is somewhere on your left, roaring.` : ''} It is close work now.`;
}

export function monaAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `It ends quickly, once it starts to end. The warriors are pushed back into their own fires, and nobody on the beach is in a mood to take prisoners, because every man of you is ashamed of how long he stood there. By noon the grass is black and the smoke is blowing out over the strait.${f ? ` ${f} asks you which of you moved first. You find you honestly do not know.` : ''} The centurion does. He says so in his report, and he says it was the section.`;
  if (result === 'won') return `They go back into the trees, and the legion goes after them, and by noon there is nothing on the shore but smoke. Nobody says anything about how it began.${sh.name ? ` ${sh.name} sits on an upturned boat and holds his hands out in front of him, and turns them over, as if to see whether they still work.` : ''}`;
  if (result === 'lost') return 'The shore is taken, but not by you. The section is driven back down into the shallows and stands there up to its knees, holding, while the next cohort goes past it up the beach and does what the section could not. They are decent about it afterwards, which is worse.';
  if (result === 'down') return rescued
    ? 'You go down in the smoke with the cursing still in your ears, and think, quite calmly, that it has worked. Then somebody has you by the neck of your mail and is dragging you backwards over wet stones, swearing at you in plain camp Latin, and it is the best sound you have ever heard.'
    : 'You go down in the smoke. When you wake you are lying in one of the flat boats with the sky going past overhead, and a dozen other men, and nobody rowing hard. The island is behind you. It is still burning.';
  return '';
}

// ---- the battle ----------------------------------------------------------------------------------

/** The opening, on the style screen: the ground, the wagons, the queen, as the season left him. */
export function battleOpening(s: Run): string {
  const sh = shoulderOf(menOf(s)), l = s.said.londinium, lg = gradeOfMoment(s, 'londinium');
  const state = s.said.battle === 'hurt'
    ? 'You should not be here. You were in one of the hospital carts until last night, when a centurion came down the line of them asking each man one question, which was whether he could stand. You could stand.'
    : l === 'gather' && lg !== 'wrong' ? 'Behind the wood, with the baggage, are the people the section brought out of Londinium. You can hear a child back there, quite clearly, in the gaps.'
      : l === 'back' && lg === 'clean' ? 'The baker\'s wife from Londinium is behind the wood with the baggage. She came along the lines at dawn with bread, and gave the section twice its share.'
        : 'You think about the people at the gate of Londinium. You think every man here is thinking about them, and that the governor knows it, and is counting on it.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} looks at it for a long time. "Well," he says, "they can't all get at us at once," and spits on his hands.` : `${sh.name} is trying to count them. You tell him to stop.`)
    : 'You stand alone at your place in the front rank.';
  return `The governor has chosen the ground, and it is good. There is a gap in the hills, narrow, with thick wood at the back of it where nobody can come, and the army is stood across the mouth of the gap like a cork in a bottle: the Fourteenth in the middle, the old soldiers of the Twentieth beside it, the light troops on either hand and the horse on the wings. Ten thousand, near enough. It is every man there is. The Second was sent for and has not come.

In front the ground opens out into a plain, and the plain is full.

You have never seen so many people. They go back and back until they are only a colour. They are shouting to each other and singing, and chariots go up and down in front of them. And right at the far edge, in a great curve from one side to the other, they have drawn up their wagons, with their wives and their children standing on them to see. They have brought their families to watch.

A chariot goes slowly along the front with a tall woman in it and two girls. You are too far off to hear a word. You can hear what it does to them.

${state}

${shoulder}

The governor rides along the ranks. He is not a man for speeches and he does not make one. Close up. Throw your javelins when I say, and not before. Then shields and swords, and keep going, and do not stop to pick anything up. Win, he says, and it is all yours.

Then it is quiet in the ranks, and the ground begins to shake.`;
}

const BATTLE_EX = [
  'You stand. It is the hardest thing there is, to stand, with that coming up the slope at you. The centurion\'s voice goes on in the same tone as on the drill field: wait. Wait. You can see faces. Wait. Then the word, and ten thousand arms go forward together, and the front of the crowd goes down as if a rope had been pulled across it.',
  'The second javelin goes after the first, straight into them, at a distance where nobody can miss. They come on over their own dead. They have to: there are so many behind that the ones in front could not stop now if they wanted to. The gap squeezes them together, tighter and tighter, until they cannot lift their arms.',
  'You are past being tired. Shield, step, sword, step. It is like cutting a field. The man on your left goes down and the man behind him steps up, and you never see who either of them was.',
];
const BATTLE_LAST = 'And then there is light in front of you where there has not been any all day. They are going back. But they cannot go back: the wagons are behind them, wheel to wheel right across the plain, and they are piling up against their own families. The man in front of you has seen it too. He looks over his shoulder once, at somebody on the wagons, and turns round again, and sets his feet.';

export function battleExchange(i: number, n: number): string {
  return i >= n - 1 ? BATTLE_LAST : BATTLE_EX[i] ?? '';
}

export function battleTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The trumpets, all of them together. The hands are empty now, the javelins are gone, and the line folds itself forward from the middle, the way you have drilled it a thousand times and never once done it, into a wedge. The point of it is the first cohort. The section is a little behind the point.${f ? ` ${f} is against your shoulder.` : ''} Then the whole Fourteenth goes down the slope at a run and in, and it is shields and faces and nothing else.`;
}

export function battleAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `It is finished. You know it when you put your sword up for the next one and there is no next one. The section is far out in the plain, ahead of the cohort, ahead of nearly everybody, standing in a ring of its own with the standard, and it is so quiet that you can hear a horse breathing.${f ? ` ${f} is sitting on the ground, laughing or crying, and does not know which.` : ''} The governor comes by with his staff, picking his way. One of them is a young tribune named Agricola, who has a wax tablet and writes everything down. "Whose are these?" the governor says, and somebody tells him, and he looks at each of you, one after another, as if he means to know you again.`;
  if (result === 'won') return `It is finished. The Fourteenth stops because there is nothing left in front of it, and men stand where they are with their mouths open, looking at their own hands.${sh.name ? ` ${sh.name} is trying to put his sword back in its sheath, and missing, and trying again.` : ''} The governor rides along what is left of the front, asking whose section this is, and this, and this. He asks about yours. He nods. In the evening the army is told the count: four hundred dead. Of the other side they say eighty thousand, and nobody argues, because nobody could have counted.`;
  if (result === 'lost') return 'The battle is won. The section\'s piece of it was not: you were stopped, and pushed back into the rank behind, and stood there jammed and useless while the wedge went on without you. By the end it did not matter. The governor, riding by, asks whose men these are that are all in one piece, and it takes you a moment to understand that it was not a compliment. But you stood. Not everyone who was sent for came at all.';
  if (result === 'down') return rescued
    ? 'You go down under the feet of your own side, which is how most men die in a wedge. A shield comes down over you, and another next to it, and two men stand on either side of you with the whole battle going past them, and will not move. When it is over they lift the shields off, and there is the sky, and somebody says that you won.'
    : 'You go down, and the battle goes over you. When you come up out of it, it is evening, and there are lamps moving about on the plain, very many and very small, and people calling names. You call out your own. It takes a long time before one of the lamps turns and comes towards you.';
  return '';
}

export const KEY_TITLES6: Record<string, string> = { mona: 'The shore of Mona', battle: 'The battle' };

// ---- the household's question --------------------------------------------------------------------

/** The news of the colony, for a man whose household is in it (questions.yaml q_family). */
export function familyLine(s: Run): string {
  const w = s.said.warning, g = gradeOfMoment(s, 'warning');
  const sent = w === 'rider' ? 'The rider you paid in the spring came back and said he had put the word into her own hand. You do not know what she did with it. The colony was laughing at rumours then.'
    : w === 'letter' && g !== 'wrong' ? 'Your letter reached her in the spring. She answered it: she would see, she said, the neighbours thought it was nothing, she would not leave it too late.'
      : w === 'letter' ? 'You wrote to her in the spring. No answer ever came. You had been telling yourself that was the post.'
        : w === 'staff' ? 'You told the governor\'s staff in the spring what you had heard, and they thanked you. You did not tell her. You meant to.'
          : 'Nobody had told you anything. She had written about the price of oil.';
  return `The messenger finds the governor among the ashes of the groves, and by the time he has finished speaking everyone near enough to hear has gone still.

The Iceni are up, and the Trinovantes with them, and more every day. It is the queen of the Iceni who leads them. When her husband died the procurator's men came for his kingdom, and they flogged her, and they did worse to her daughters. She has gone to the colony first.

Camulodunum has no wall. Nobody ever got round to building one. They asked the procurator for soldiers, and he sent two hundred, without proper arms. The rest got into the temple and shut the doors, and that was the last anyone knew. The Ninth marched to help, and its foot are dead to a man, and its legate got away on a horse.

Your household is at Camulodunum. ${sent}

It is the whole width of Britain from here. The column cannot be there in less than ten days or so, if it is let. But the governor is not waiting for the column: he is riding for Londinium tonight, with the horse, through the middle of it. A man who can stay on a horse might be let go with them. From Londinium he could look along the roads, among the people coming away.`;
}

/** The fight on the roads, if he rides with the governor's horse: its opening. A fight like any
 *  other to the rules (season.ts: 'close', 1.4), so it is told only on the style screen. */
export const onTheRoads = (s: Run) => s.year === 60 && s.said.rode === 'go' && !s.said.londinium && !s.keyFight;
export const ROADS_OPENING = `They give you a dead man's horse, and you ride with the governor for five days, along the whole length of the thing, through villages with nobody in them. In Londinium you ask for an hour, and are given it, and it becomes three days.

The roads out of the colony are full. They come with handcarts, and with nothing. You go against the stream of them, looking at faces, and saying a name. Some of them shake their heads, and some of them look at your belt and ask you where you were.

On the third day, a mile past the last of them, there are people on the road who are not coming away from anything. They are looking through what the others have dropped. They look up.`;

// ---- the moments ---------------------------------------------------------------------------------

export const CHAPTER6_WORDS: Record<string, CrossingWords> = {
  warning: { title: 'What they are saying', text: `{back}

It is only talk. But it is the same talk, from people who do not know each other. The king of the Iceni is dead, and Rome's clerks have been in his house, and something was done there that nobody will say aloud in front of a soldier. At the colony the veterans are putting people out of their farms as if there were no end to farms. The statue of Victory there has fallen down on its face, in the night, with nobody near it. The smiths are busy, and there is nothing to show for it. And it is the season for sowing, and nobody is sowing.

The legion marches in a few days, west, as far from the colony as a man can go and still be in Britain. Your household is in the colony.`, answers: {
    rider: { label: 'Pay a man with a good horse to ride there and tell her to get out.',
      clean: 'You find a trader\'s son who owes nobody anything, and pay him half, and show him the other half. He is back in nine days with a lame horse. He put it into her own hand, he says, and she read it twice, and asked him if you were eating.',
      price: 'You find a trader\'s son who owes nobody anything, and pay him half, and show him the other half. He is back in nine days with a lame horse. He put it into her own hand, he says, and she read it twice, and asked him if you were eating.',
      wrong: 'You find a trader\'s son who owes nobody anything, and pay him half, and show him the other half. He is back in nine days with a lame horse. He put it into her own hand, he says, and she read it twice, and asked him if you were eating.' },
    letter: { label: 'Write to her, and send it with the army\'s post.',
      clean: 'You write it so that a clerk who opens it will see a soldier fussing about a leaking roof, and she will see what you mean. Her answer comes the day before you march. She has understood about the roof.',
      price: 'You write it plainly, and then lie awake over who else might read it. But it gets there. Her answer comes the day before you march, and is mostly about her neighbours, who say that it is nothing.',
      wrong: 'You write it. The post goes to the colony by way of the procurator\'s office, where they are very busy this spring. You hear nothing. You march.' },
    staff: { label: 'Take it to the governor\'s staff, all of it, and leave it with them.',
      clean: 'You tell it to a young tribune named Agricola, who, unlike most of them, writes it down, and asks you good questions. He takes it to the governor. The governor says that he has an island to take, that it is where all this comes from, and that he will deal with the rest when he comes back. But he asks who brought it. It is not until you are on the road that you think how easily you could have sent her a line.',
      price: 'You tell it to a young tribune named Agricola, who, unlike most of them, writes it down, and asks you good questions. He takes it to the governor. The governor says that he has an island to take, that it is where all this comes from, and that he will deal with the rest when he comes back. But he asks who brought it. It is not until you are on the road that you think how easily you could have sent her a line.',
      wrong: 'You tell it to a young tribune named Agricola, who, unlike most of them, writes it down, and asks you good questions. He takes it to the governor. The governor says that he has an island to take, that it is where all this comes from, and that he will deal with the rest when he comes back. But he asks who brought it. It is not until you are on the road that you think how easily you could have sent her a line.' },
  } },
  strait: { title: 'The strait', text: `The end of the land. Across a mile of grey water, moving fast, is Mona. Everyone who has ever run from Rome in Britain has run there in the end, and the old men who teach the rest of them to hate you live there, in the woods.

The governor wants it. There is a general in the East called Corbulo, who has been given Armenia to win, and the governor would like something to put beside it. He has had boats built, flat as trays, to go in over the shoals. The foot will cross in the boats. The horse will ford it where it can and swim where it cannot, each man in the water beside his animal.

You have done this before, or the section has: a river, seventeen years ago, on the other side of the island. There is hardly a man left in the legion who was there. You hear yourself telling them about it, and see their faces, and realise that you are the old soldier in the story.

{man} does not like the water, and does not like what he has heard about the island, and is saying so, too often.`, answers: {
    swim: { label: 'Go in with the horse, at the head of them, and swim it.',
      clean: 'You go in at the slack with your hand in the mane of somebody else\'s horse. In the middle there is nothing under you, and the cold gets its hand inside your chest and shuts it. The animal knows more than you do. You come up out of the sea on the far side with the first dozen, streaming, in front of the whole army, and stand there alone on that beach for what feels like a year.',
      price: 'You get across. The horse gets you across, to be honest about it, with your arm round its neck and your face mostly under water. But you are over, and the men who saw you go in did not think you would be.',
      wrong: 'The current takes the horse one way and you the other. A boat picks you up by the hair. You are put ashore with the rest, half drowned, with your knee laid open on an oar-pin.' },
    boats: { label: 'Take the section over in the boats, and have them come out of them in order.',
      clean: 'You make them practise it in the shallows, in and out, until the sailors are laughing. Then the boat grounds in thigh-deep mud under a rain of stones, and they go out over the front of it two and two, and form up on you as if there were a line painted on the beach.',
      price: 'You tell them each his place and make them say it back. It mostly holds. They come out of the boat a mob, and are a section again in the time it takes to swear at them.',
      wrong: 'You tell them each his place. Then the boat grounds on a shoal a long way out and swings sideways, and everybody gets out where he can.' },
    steady: { label: 'Sit with {man} in the boat, and keep him talking.',
      clean: 'You ask him about home. You do not let him look at the island. You ask what they grew, and who had the next farm, and whether the daughter was pretty, until he is arguing with you about how to stack hay. The others lean in to listen. When the boat touches, he is the first out of it, still telling you that you are wrong.',
      price: 'You keep him talking. Not much of it makes sense. But he goes over the side when the rest do, and does not have to be pushed.',
      wrong: 'You ask him about home, and it turns out that is the last thing you should have asked him about.' },
  } },
  groves: { title: 'The groves', text: `The wood is oak, very old, and nobody has ever cut anything in it. It is dark inside, and there is no birdsong. Things hang from the branches. In the clearings there are flat stones, and the stones are stained, and you do not have to ask with what: their gods like to be asked questions, and this is how the questions are put. Some of what is hanging there was wearing Roman boots.

The order is to cut it all down and burn it. No one is to be left in it.

The section's share is a clearing with a stone, a pool, and a hut. The pool has gold at the bottom of it, a great deal, arm-rings and bridle-bits, thrown in for the gods. In the hut are five old men and a boy of about ten, who carries their water. They have not tried to run. {man} has the axe. The centurion is at the next clearing, and will be along.`, answers: {
    burn: { label: 'Do it, the way it was ordered. All of it.',
      clean: 'It is done by dark. The old men go on talking to the trees right up to the end, and the trees do not do anything. The boy does not say a word. {man} cuts, and cuts, long after the tree is down. The centurion counts, and tells the governor\'s staff that there is nothing left in that clearing, and that is true.',
      price: 'It is done by dark. The old men go on talking to the trees right up to the end, and the trees do not do anything. The boy does not say a word. {man} cuts, and cuts, long after the tree is down. The centurion counts, and tells the governor\'s staff that there is nothing left in that clearing, and that is true.',
      wrong: 'It is done by dark. The old men go on talking to the trees right up to the end, and the trees do not do anything. The boy does not say a word. {man} cuts, and cuts, long after the tree is down. The centurion counts, and tells the governor\'s staff that there is nothing left in that clearing, and that is true.' },
    spare: { label: 'Burn the trees, and tell the centurion these six are prisoners.',
      clean: 'You have them roped together and sitting down by the time the centurion comes, and you tell him, before he can ask, that the tribune will want somebody who can say where the rest have gone. You say it as if it had been his own idea. He looks at the boy. "Well," he says, "write it down, then." They go over the strait in the last boat. {man} carries the boy, who bites him.',
      price: 'The centurion wants to know who gave you leave to have ideas. You stand there and go on having it. In the end he takes the old men away himself, and does not say where, and pretends he has not seen the boy.',
      wrong: 'The centurion does not argue. He has it done by another section, in front of yours, and has you stand and watch it, and says that he will remember that you needed telling twice.' },
    take: { label: 'Send the centurion a lot of smoke, and get what is in the pool.',
      clean: 'Two men make smoke, a great deal of it, and four go into the water. It is so cold it burns. You bring up rings and torcs, and something that was a sword. By the time the centurion comes there is a fire you could see from Gaul, and six wet men standing round it drying themselves. He does not ask about the old men. Nor, you notice later, did any of you.',
      price: 'You get an armful before the centurion comes. The rest is still down there. By then the hut is alight; somebody else\'s section has done it, coming through.',
      wrong: 'He catches you with your arms in it to the shoulder. It was the gods\', he says, and now it is the Emperor\'s, and it was never, at any time, yours.' },
  } },
  londinium: { title: 'Londinium', text: `{back}

Londinium is not a colony, nor anything else with a name in law. It is a landing place that has done well: wharves, warehouses, a street of shops, the smell of new timber and fish. The people in it are from everywhere. When they saw the governor ride in they rang bells.

He looked at it for one day. He looked at how many men he had, and he thought about the Ninth. There is no wall here either. This morning the word was given. The army will not stand here. It will leave the town where it is, and go and find a better place, and fight there. Anyone who can keep up may come.

They are in the street now, on both sides, all the way to the gate. They are not shouting any more. They hold up children for you to look at. The old ones have not even come out of their houses. An old woman has taken hold of {man} by the strap of his pack and is walking along beside him, not saying anything, just holding on.

The horns are blowing for the column to close up. You are the last section but two.`, answers: {
    march: { label: 'Eyes front, and keep the section closed up. One town, to save the rest.',
      clean: 'You tell them to look at the neck of the man in front, and you do it yourself. {man} opens the old woman\'s fingers, one at a time, quite gently. The section goes out of the gate in step, with its gaps closed, and the governor, sitting his horse at the roadside with a face like a shut door, sees it go by. He was right. You all know he was right. Two days later there is smoke in the sky behind you, and nobody turns round.',
      price: 'You get them through the gate. {man} is looking at the ground, and there is a strap hanging loose from his pack. Two days later there is smoke in the sky behind you, and nobody turns round.',
      wrong: 'You keep them marching. Then a woman tries to put a baby into {man}\'s arms, and he takes it before he knows he has, and it has to be given back. He does not speak to you that day, nor the next.' },
    gather: { label: 'Take as many as the section can bring, and keep them moving.',
      clean: 'You do it like a drill: packs on the mules, children on the packs, each man answerable for three. The old woman goes on a shield between two of them, sitting up very straight, like a queen. You are four hours behind the column by nightfall, and you come in with fifty-one people, and the sentries count them past the ditch without a word. Two days later there is smoke in the sky.',
      price: 'You bring out about thirty. You also bring out their hens, a loom, and a dog, and you do not sleep for two nights, and the section is asleep on its feet. But they are out. Two days later there is smoke in the sky.',
      wrong: 'There are too many. They will not leave their things, and then they will not leave each other. On the second morning horsemen come out of a wood, and by the time the section has got its shields up one of the lads is hurt and most of the people have run, back the way they came.' },
    back: { label: 'Go back in for the ones who have not come out of their houses.',
      clean: 'You and {man} go back through the empty street, knocking on doors. A baker\'s wife will not leave her husband, who cannot walk; so you take the door off its hinges and put him on it. There are others. You go out of the far end of the town with a line of handcarts as the first riders come in at the near end. You could see the colour of their horses.',
      price: 'You find a few, and get them moving. {man} carries a man on his back as far as the river. Then stones start coming over the roofs, and one of them finds you, and that is as many as you are going to find.',
      wrong: 'You stay for one more door. There is nobody behind it. When you come out into the street again it is not empty.' },
  } },
  wagons: { title: 'The wagons', text: `The wagons stopped them. That is what everyone will say afterwards: they would have got away, or a good many would, but for their own wagons.

The legion has come up against them now, all along the line, and it has not stopped. It has been standing still, or running away, or being cursed, all summer; it walked out of Londinium with its eyes on the ground. Now it is killing everything in front of it. The men who were fighting are dead. It is killing the oxen in the yokes. It is killing the people on the wagons, who came to watch.

Nobody gave an order for this. Nobody has given one to stop it. The governor said not to think of plunder until it was won, and it is won.

There is a wagon in front of the section with a painted tail-board. There are women on it, and some children, and an old man standing in front of them with a tent-pole. {man} has one foot up on the wheel, and has turned to look at you.`, answers: {
    kill: { label: 'Let it go on. Go with it.',
      clean: 'It does not take long. Afterwards the section goes on to the next wagon, and the next, as the whole army does, until it is too dark. It was a great victory, as great as any in the old days, and there will be a song about it by the winter. The song does not have the wagons in it. {man} never speaks of it to you, nor you to him, and each of you knows exactly what the other is not saying.',
      price: 'It does not take long. Afterwards the section goes on to the next wagon, and the next, as the whole army does, until it is too dark. It was a great victory, as great as any in the old days, and there will be a song about it by the winter. The song does not have the wagons in it. {man} never speaks of it to you, nor you to him, and each of you knows exactly what the other is not saying.',
      wrong: 'It does not take long. Afterwards the section goes on to the next wagon, and the next, as the whole army does, until it is too dark. It was a great victory, as great as any in the old days, and there will be a song about it by the winter. The song does not have the wagons in it. {man} never speaks of it to you, nor you to him, and each of you knows exactly what the other is not saying.' },
    stop: { label: 'Stop the section here, at this wagon, and stand in front of it.',
      clean: 'You say it in the voice for the drill field, and it works: they halt. They turn round. They put their shields down in front of a wagon full of the enemy\'s wives, and stand there blinking like men who have been woken up. Others come past, with their swords red, and look, and go round. It is one wagon. All along the plain it goes on until dark. In the morning the slave-dealers\' men take the women away, alive. That is what you did. You turn it over, in later years, and it is never either as much or as little as you want.',
      price: 'You stop them. It takes longer than it should, and by the time they have turned round there are fewer people on the wagon. Some of another century want to know whose side you are on, and one of them has friends who write letters. But there is a line of shields, and behind it somebody is still breathing.',
      wrong: 'You shout at them to stop. They have never heard you say anything that they did not do, and they do not do this. Afterwards none of them can look at you, and that is not the same as being sorry. Somebody tells the tribune that you tried to protect the enemy, in the middle of a battle.' },
    plunder: { label: 'Leave the people be, and set the section to the baggage.',
      clean: 'There is everything on the wagons: Camulodunum is on them, and Londinium. Silver, bronze, a clerk\'s ink-stand, some child\'s wooden horse with a Latin name scratched on it. The section fills its cloaks. While you are busy others come up from behind and get in on the far side, and see to the people. You did not do it. You were counting spoons.',
      price: 'There is everything on the wagons: Camulodunum is on them, and Londinium. Silver, bronze, a clerk\'s ink-stand, some child\'s wooden horse with a Latin name scratched on it. The section fills its cloaks. While you are busy others come up from behind and get in on the far side, and see to the people. You did not do it. You were counting spoons.',
      wrong: 'There is everything on the wagons: Camulodunum is on them, and Londinium. Silver, bronze, a clerk\'s ink-stand, some child\'s wooden horse with a Latin name scratched on it. The section fills its cloaks. While you are busy others come up from behind and get in on the far side, and see to the people. You did not do it. You were counting spoons.' },
  } },
  hunted: { title: 'The byre', text: `All this year the army has gone from valley to valley with fire. Whoever rose is to be punished, and whoever did not rise is to be punished for not saying who did. It is hardly needed. They went to war in the spring and did not sow, because they were going to eat out of the army's granaries when they had won. Now there is nothing. You find them along the roads in the mornings.

The section is searching a farm with half its roof gone. In the byre, behind a heap of old straw, {man} puts his spear-butt against something that breathes.

He was a big man once. The arms are blue to the elbow, and there is nothing on them. The moustache is quite grey. It is Camulorix, the hide trader.

{back}

There is a price on any Trinovantian who carried a spear last year. He does not say that he did not. He looks at you, and says in his bad market Latin, "You want to buy a hide?"

The centurion is in the yard. The slave-dealer who follows the column is in the yard with him, looking at teeth.`, answers: {
    hand: { label: 'Call the centurion.',
      clean: 'He does not make it hard for you. He gets up by himself, holding on to the wall, and brushes the straw off, and walks out into the light. The centurion is pleased: this was a man people listened to. They do it at the gate of the farm that same afternoon. {man} says, that night, that he once sold you a very good pair of boots.',
      price: 'He does not make it hard for you. He gets up by himself, holding on to the wall, and brushes the straw off, and walks out into the light. The centurion is pleased: this was a man people listened to. They do it at the gate of the farm that same afternoon. {man} says, that night, that he once sold you a very good pair of boots.',
      wrong: 'He does not make it hard for you. He gets up by himself, holding on to the wall, and brushes the straw off, and walks out into the light. The centurion is pleased: this was a man people listened to. They do it at the gate of the farm that same afternoon. {man} says, that night, that he once sold you a very good pair of boots.' },
    hide: { label: 'Put the straw back. Say the byre is empty.',
      clean: '"Rats," you tell the centurion. {man} says that he saw them too, big ones. In the night you go back with a bag of the army\'s barley, and show him on the ground with a stick where the pickets are, and where they are not. He goes before it is light. In the spring there is a hide hanging on the gate of the fort, cured, the best you have ever seen, and no one saw who left it.',
      price: '"Empty," you say, a little too quickly, and the centurion looks at the byre, and at you, and decides that he is tired. In the morning the straw is flat and there is nobody in it. It will get about, one day, that somebody saw something. But he got away.',
      wrong: '"Empty," you say. Then he coughs. They take him out past you, and he does not look at you, which is the last kindness he can do you, and it does not work: the centurion is already asking {man} what you said, exactly, and when.' },
    buy: { label: 'Go out to the dealer, and buy him.',
      clean: 'You tell the dealer that you want an old man to mend harness. The dealer says that that one is dead already, and names a price for him all the same. You count it out on a tail-board, in the rain, in front of the whole century. So you own him. You write it out that evening, that he is free, and he has you read it to him twice, and folds it up small. "Too much," he says. "You always paid too much."',
      price: 'You tell the dealer that you want an old man to mend harness. The dealer says that that one is dead already, and names a price for him all the same. You count it out on a tail-board, in the rain, in front of the whole century. So you own him. You write it out that evening, that he is free, and he has you read it to him twice, and folds it up small. "Too much," he says. "You always paid too much."',
      wrong: 'You tell the dealer that you want an old man to mend harness. The dealer says that that one is dead already, and names a price for him all the same. You count it out on a tail-board, in the rain, in front of the whole century. So you own him. You write it out that evening, that he is free, and he has you read it to him twice, and folds it up small. "Too much," he says. "You always paid too much."' },
  } },
};

/** Velvinna, whose brother Camulorix is, was the one woman he could make a home with before 47. */
const kinToHim = (s: Run) => [...s.pastHouseholds, ...(s.household ? [s.household] : [])].find((h) => h.since <= 46);

export const CHAPTER6_BACK: Record<string, (s: Run) => string> = {
  warning: (s) => ((s.warmth.britain ?? 0) > 0
    ? 'Camulorix comes to the fort in the first week of spring, with no hides. He has walked. He stands by the gate until you come out, and tells you three or four things in his own language, quite fast, looking over your shoulder, and then says aloud in Latin that the price is too high, and goes away. After that you begin to listen, and then you hear it everywhere.'
    : 'You hear it at the market first, and then at the ford, and then from a woman selling eggs, who thinks that you cannot follow what she is saying to her sister.'),
  londinium: (s) => (s.said.rode === 'go'
    ? 'You have been up and down the roads out of Londinium for days, looking into faces. Now the column has come in from the west, and you are back in your place in it.'
    : 'The column comes in from the west by forced marches, through a country with nobody in it. The colony is gone. The temple held out for two days. The Ninth went to help, and has no foot soldiers now. The queen of the Iceni did it, whom the procurator\'s men had flogged, and she is coming here next. The procurator himself has got on a ship for Gaul.'),
  hunted: (s) => {
    const h = kinToHim(s), friend = (s.warmth.britain ?? 0) > 0;
    const who = h ? (h.alive ? 'He is her brother. He was at your table before you went to the East.' : 'He is Velvinna\'s brother. You have not seen him since she was yours.')
      : friend ? 'He has been your friend, more or less, for fifteen years, though neither of you ever used the word.'
        : 'You have not spoken since that market outside the gate, fifteen years ago. He knows you at once.';
    const farm = s.said.farm === 'stop' ? ' There are others behind him in the straw: a woman, two children, half grown now, a very old one who may be dead. It takes you a moment. It is the family from the farm on the river road, the one you stood in front of.' : '';
    return `${who}${farm}`;
  },
};

/** The orders of 61 (beats.ts ordersFor): the year after the battle. */
export const ORDERS_61 = 'The army has been kept under canvas since the battle. It goes from tribe to tribe with fire and sword, and the famine goes with it.';
