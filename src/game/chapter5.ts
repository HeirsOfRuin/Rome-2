// Chapter 5's key fights and moments (FRAME-chapter5, approved 2026-12-23: "1. yes 2. yes 3. escort
// as a moment 4. yes"): the Mount of Olives (J3) and Volandum (A5), written by exchange; the escort
// to Caesarea (J5), Caesarea's market (J7), the deserter (A3) and the caves (A7). Words only: the
// rules are data.ts KEYFIGHTS.olives/volandum and CHAPTER5.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations and the King James Acts):
// - The Egyptian (Josephus, War 2.261-263, Antiquities 20.169-172; Acts 21:38): led a crowd from the
//   wilderness to the Mount of Olives, promising the walls would fall at his command; Felix went out
//   with horse and foot from Jerusalem, "while all the people assisted him"; the Egyptian escaped and
//   "did not appear any more". Thirty thousand (War), four hundred dead and two hundred taken (Ant),
//   four thousand (Acts): told as what was said (FRAME-chapter5 R6). In 57: judgement.
// - Volandum (Annals 13.39): the strongest fort in the province; four divisions, the testudo to the
//   rampart, ladders, brands and javelins from engines, slingers; "within a third part of one day";
//   "all the adult inhabitants massacred, without the loss of a soldier"; the rest sold by auction.
// - The escort (Acts 21:27-23:35): the tribune Claudius Lysias's soldiers carried the prisoner up the
//   stairs to the fortress; more than forty men swore not to eat until they had killed him; "two
//   hundred soldiers ... and horsemen threescore and ten, and spearmen two hundred, at the third hour
//   of the night", by Antipatris to Felix at Caesarea; "a Jew of Tarsus ... a citizen". In 58:
//   judgement. Nothing is said of what he taught (FRAME-chapter5 Q3).
// - Caesarea (War 2.266-270, Antiquities 20.173-178): the Jews and the Syrians of Caesarea fought over
//   whose city it was; the garrison, raised from Caesarea and Sebaste, sided with the Syrians; Felix
//   sent the soldiers in on the market-place and "permitted his soldiers to plunder some of the houses
//   of the citizens, which were full of riches"; the leading Jews asked him to sound the retreat, and
//   he did. In 59: judgement.
// - The winter under canvas (Annals 13.35): ice dug up to pitch a tent; frostbite; a soldier's hands
//   "dropped off from his arms" with the wood; deserters killed on the first offence.
// - The caves (Annals 14.23): Corbulo "pitiless towards those who had crept into hiding-places,
//   burning them out after filling up the entrances and exits with brushwood and bushes".
// Every man of the section, the prisoner's road, the houses and the valley are invented.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;
const briefOf = (s: Run, id: string) => {
  const b = s.told.find((t) => t.e === 'plan' && t.q === 'brief' && t.id === id);
  return b?.e === 'plan' ? b : null;
};

// ---- the Mount of Olives (J3) --------------------------------------------------------------------

/** The opening, on the style screen: the Egyptian's crowd on the hill, as the briefing left him. */
export function olivesOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m), b = briefOf(s, 'felix');
  const how = b?.a === 'ground' && b.grade === 'clean'
    ? 'You walked the Mount of Olives in the spring, every path and terrace of it, and you know where a crowd coming down it has to bunch: the road between the garden walls, below the tombs. That is where the procurator\'s horse will meet them, and where the section can stand across it.'
    : b?.a === 'guide' && b.grade === 'clean'
      ? 'The man you brought up from Caesarea knows who these people are: not robbers, he said last night, most of them, but farmers and their sons, from the villages, who have been told the walls of Jerusalem will fall down when the prophet tells them to. "Take them alive," he said. "If you can."'
      : b?.a === 'ready' && b.grade !== 'wrong'
        ? 'The section has drilled for crowds since Caesarea: shields in, edge out of sight, take a man down with the boss and the shoulder and hand him back to be bound. They are about to find out what a crowd on a hillside does.'
        : b && b.grade !== 'wrong' && b.a !== 'ready'
          ? 'You know a little of the hill and the city, from what you learned in the spring. Not who these people are.'
          : 'Nobody has told the section anything about who these people are, except that there are a great many of them.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you, looking up the hill. "Half of them haven't got a knife," he says. "Remember that, when it starts."` : `${sh.name} is beside you, looking up the hill at more people than live in his whole country.`)
    : 'You stand alone at your place in the line.';
  return `They came round from the wilderness in the night, and at dawn they were on the Mount of Olives, the hill across the valley from the city, with the whole of Jerusalem laid out in front of them: thousands upon thousands, men and boys, sitting on the terraces among the olive trees as if they had come for a feast. In the middle of them is a man in white they call the Egyptian, who has promised that when he speaks the walls of Jerusalem will fall down, and they will walk in.

The procurator has come up from Caesarea himself. His horse is in the valley below the hill and his foot behind it, and the section with them, and, which nobody expected, half the city too: men out of Jerusalem with clubs and stones, who want this prophet off their hill more than the Romans do.

${how}

${shoulder}

Up on the hill the Egyptian lifts his arms. Everybody, on both sides, turns to look at the walls. Nothing happens to them. Then the trumpet, and the horse goes up the hill.`;
}

const OLIVES_EX = [
  'The horse goes in among them on the lower terraces and the crowd breaks back up the hill, and the foot goes up behind the horse, and the section with it, through the olive trees, with stones coming down out of the branches.',
  'There are men here who have knives, after all, and they have got round the others, at the wall of a garden, and they are not running. The rest go past them up the hill, shouting for the prophet. The knives are waiting for you.',
  'Somewhere above, a great shout: the Egyptian has gone, nobody knows where, over the top of the hill with a few others, and the crowd under the trees has found out. Some of them sit down where they are. Some of them come at you.',
];
const OLIVES_LAST = 'You are at the garden wall at the top of the terraces, among broken olive branches and dropped cloaks, and there is one man left in front of you who has not run and will not sit down, with a curved knife in his hand and the city behind you that never fell.';

/** The olives' words for exchange `i` of `n` (from 0); the last is always the last. */
export function olivesExchange(i: number, n: number): string {
  if (i >= n - 1) return OLIVES_LAST;
  return OLIVES_EX[i] ?? '';
}

/** The turn into close fighting: among the trees. */
export function olivesTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The line is gone. There is no line on a hillside of olive trees and garden walls; there are men in twos and threes going up between the trunks, and the crowd all round them, and a boy in front of you with a stone in each hand and a man behind him with a knife.${f ? ` ${f} shouts your name from the next terrace up.` : ''} It is close work now, tree to tree.`;
}

/** What came after the Mount of Olives, by its result. */
export function olivesAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `By noon it is over. The Egyptian is gone, over the hill and into the wilderness, and nobody will see him again. The rest of them sit on the terraces under the olive trees with their hands on their heads, and the section goes along the rows binding wrists. The men from the city want to kill them where they sit. The section stands between, and the procurator's officer, who has a count to make, lets it. They say in Jerusalem afterwards that the prophet had thirty thousand. The section took more alive on its terrace than any other century on the hill.${f ? ` ${f} gives his water to a boy whose wrists he has just tied.` : ''}`;
  if (result === 'won') return `They break, and go over the hill and down the other side, and the horse goes after them. The Egyptian is gone with them, and nobody will see him again. On the terraces there are dead men under the trees, and men sitting with their hands on their heads, waiting to be bound.${sh.name ? ` ${sh.name} sits down on a garden wall and looks at the walls of Jerusalem for a long time, as if he were waiting for something to happen to them.` : ''} They say afterwards that four hundred died. Nobody in the section is going to count.`;
  if (result === 'lost') return 'The crowd breaks round the section and goes past it down the hill, straight into the men from the city, who have clubs and are waiting for them. By the time the section gets down there it is finished. The procurator\'s officer counts the dead in the valley and writes a number down, and the Egyptian is nowhere among them. They say in the city that he walked away over the hill. They say a great many things.';
  if (result === 'down') return rescued
    ? 'You go down among the olive trees with a stone to the side of the head and a knife somewhere you cannot find. Then an arm under yours, and someone hauling you down the terraces backwards, and the voice of a man you know telling you that it was a prophet you were fighting, and prophets do not kill Roman soldiers, so get up.'
    : 'You go down among the olive trees. When you come round it is evening, and you are lying on a cloak in the valley with a row of others, and an old woman from the city is going along the row with a jar of water, giving it to the soldiers and the prisoners alike, without looking at which.';
  return '';
}

// ---- Volandum (A5) --------------------------------------------------------------------------------

/** The opening, on the style screen: the assault, as the briefing left him. */
export function volandumOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m), b = briefOf(s, 'artaxata');
  const how = b?.a === 'ground' && b.grade === 'clean'
    ? 'You have the fort by heart from the reports you copied in Cappadocia: the rampart, the ditch, the gate with its bar of timber, the stretch on the south where the wall is mud brick over stone and will not stand a ram. You told the centurion. The section is in the division going to the south.'
    : b?.a === 'guide' && b.grade === 'clean'
      ? 'The Armenian who came out with you from Cappadocia was inside Volandum once, before the war, selling salt. He told you where the gate is weak and where the wall is new. The section is in the division going to that wall.'
      : b?.a === 'ready' && b.grade !== 'wrong'
        ? 'The section has drilled the tortoise and the ladder all winter, in the snow, in front of the soft legions from Syria who had never seen it done. Now they see it done.'
        : b && b.grade !== 'wrong' && b.a !== 'ready'
          ? 'You know something of the fort from Cappadocia. Not enough to know where it is weakest.'
          : 'Nobody has told the section anything about Volandum, except that it is the strongest fort in the province.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you under the shields, settling his helmet. "One day," he says. "He says one day. He's never been wrong yet."` : `${sh.name} is beside you under the shields, white to the lips.`)
    : 'You stand alone at your place in the division.';
  return `Volandum is the strongest fort in this part of Armenia: a rampart of earth and stone on a hill above a river, a ditch, a gate, towers, and behind them every man and family in the valley who would not go over to Rome. Corbulo walked round it yesterday with his engineers and said, in front of anybody who cared to hear, that he would have it in a day.

He has made the army into four. One goes up to the rampart under its shields, locked into a tortoise, to dig at the foot of the wall. One goes up with ladders. One stands back with the engines, throwing fire and bolts over the parapet. The slingers stand further back still, and throw at anyone who shows his head. Everything at once, everywhere, so that nobody on the wall can go to help anybody else.

${how}

${shoulder}

The engines open. The first fire goes over the wall in long arcs, and the smoke comes up behind it, and the trumpet goes, and the division goes forward at the walk with its shields over its head.`;
}

const VOLANDUM_EX = [
  'You are at the foot of the rampart under the shields, in the dark of the tortoise, and the stones are coming down on the roof of it like hail on a barn. Somebody beside you is digging at the wall with an entrenching tool. The noise is everything.',
  'The ladders go up all along the wall, and the men on them go up, and the defenders lean out over the parapet to push them off and the slingers take them as they lean. A ladder goes over. Another comes up in its place. Yours is up.',
  'There is fire inside the fort now, a lot of it, from the engines, and the defenders on the wall keep looking back over their shoulders at it. That is what Corbulo meant. They cannot be everywhere. You are on the parapet.',
];
const VOLANDUM_LAST = 'You are on the wall, with the smoke behind it and the ditch below, and the gate going down under the axes on your left, and there is one man left in front of you, an Armenian in a mail shirt with his family somewhere in the smoke behind him, who has nowhere at all to go.';

/** Volandum's words for exchange `i` of `n` (from 0); the last is always the last. */
export function volandumExchange(i: number, n: number): string {
  if (i >= n - 1) return VOLANDUM_LAST;
  return VOLANDUM_EX[i] ?? '';
}

/** The turn into close fighting: over the wall and into the lanes. */
export function volandumTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `You are over. The parapet is behind you and the fort is in front of you, lanes and houses and smoke, and the defenders who were on the wall are in the lanes now, fighting at the doors of their own houses.${f ? ` ${f} is shouting for the section to stay together.` : ''} It is close work now, in the streets, with the smoke coming down.`;
}

/** What came after Volandum, by its result. The army's work inside is told whatever the result. */
export function volandumAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  const inside = 'By the middle of the afternoon the gate is down and the army is in, and it does what Corbulo told it to do: every grown man in Volandum is killed, and everyone else is driven out onto the slope below the gate to be sold. The auctioneers came up with the baggage. It does not take long. That night they say round the fires that the army did not lose a man, and Corbulo has it written so in his despatch. It is very nearly true.';
  if (result === 'decisive') return `The section is the first over its stretch of wall and the first to the inner gate, and holds it while the division comes through behind. ${inside}${f ? ` ${f} sits by the fire with his helmet in his lap and does not eat.` : ''} In the morning a centurion of the general's own staff comes round the fires asking which section was first over the south wall.`;
  if (result === 'won') return `You get over, and through, and the fort falls round you. ${inside}${sh.name ? ` ${sh.name} goes down to the slope in the evening and stands looking at the people waiting to be sold, and comes back, and says nothing.` : ''}`;
  if (result === 'lost') return `They throw your ladder down, and the next, and the section ends up back in the ditch with its wounded while the division on the other side of the gate goes over instead. The fort falls anyway, a little later. ${inside}`;
  if (result === 'down') return rescued
    ? `You go down on the parapet with a spear through your thigh. Then hands under your arms, and someone dragging you back over the wall and down the ladder, and the voice of a man you know telling you that the general promised one day and not one more, and you are not dying on the second. ${inside}`
    : `You go down on the parapet, and the fight goes on over you. When you come round you are in the ditch with the wounded and it is evening and quiet. ${inside}`;
  return '';
}

export const KEY_TITLES5: Record<string, string> = { olives: 'The Mount of Olives', volandum: 'Volandum' };

// ---- the moments: the escort (J5), the market (J7), the deserter (A3), the caves (A7) -------------

export const CHAPTER5_WORDS: Record<string, CrossingWords> = {
  // J5, 58: after the fights; the prisoner the forty swore to kill, taken to Caesarea by night
  prisoner: { title: 'The escort', text: `At the feast in early summer there is a riot in the Temple courts. A crowd drags a man out of the inner court, saying he brought Greeks in past the stone where the warning is, and is beating him to death on the pavement when the tribune of the cohort comes down from the fortress with his soldiers and takes him off them. They carry him up the stairs to the fortress over their heads, because the crowd will not let go of him. Halfway up he asks the tribune, in good Greek, if he may speak. The tribune thought he was the Egyptian.

He is not the Egyptian. He is a Jew of Tarsus, a little bald man with bad eyes, and a citizen of Rome, which is the end of the matter as far as the tribune is concerned. The next day more than forty men swear an oath in the city not to eat or drink until they have killed him. His sister's son hears of it and comes to the fortress.

At the third hour of the night the section is in the courtyard of the fortress with four hundred and seventy others, two hundred foot, two hundred spearmen and seventy horse, and the prisoner on a mule in the middle, to take him to the procurator at Caesarea. Forty men are somewhere out there in the dark.

{man} is beside you, looking at the prisoner. "All this," he says, "for one man."`, answers: {
    scout: { label: 'Go ahead of the column off the road, and find where they are waiting.',
      clean: 'You take three of the section off the road and up into the hills above it, and go ahead of the column on foot in the dark. In the rocks above the road, where it climbs out of the hills, there are men lying in the rocks, a dozen of them, with knives, who see four hundred and seventy men go by under them and do not move. You get close enough to see faces. You will know some of them again.',
      price: 'You go ahead in the dark and find nothing but goats and a burnt-out fire. Whoever was waiting has gone home. The column goes through.',
      wrong: 'You go ahead in the dark, off the road, and walk into them. There are more of them than you are.' },
    close: { label: 'Keep the column tight, and the prisoner in the middle of it.',
      clean: 'You put the section round the prisoner\'s mule, shields on the outside, and keep it there the whole night, and nobody gets within a spear\'s length of him. At Antipatris in the morning the foot turns back for Jerusalem and the horse takes him on. He thanks the section, each man, by name, which none of them expected. {man} talks about it for a week.',
      price: 'You keep them close. The night passes. At Antipatris the foot turns back, tired, and nobody has seen anything.',
      wrong: 'You keep them close, too close, and on the climb in the dark a mule goes over the edge of the road and takes a man of the section with it. He lives.' },
    talk: { label: 'Walk beside his mule, and listen to what he says about who wants him dead.',
      clean: 'He talks the whole night, in Greek, to anyone who will listen, and you listen. Not about his God; about Jerusalem. Who the forty are, and who sent them, and who pays the men who carry knives at the feasts, and what the high priests\' men say about the procurator in the outer court when they think nobody is listening. He knows a great deal. By Antipatris you know more about the city than a year has taught you.',
      price: 'He talks, and you listen, and some of it is about the city and some of it is about other things. You keep what you can.',
      wrong: 'He talks, and you listen, and none of it is anything you understand. At Antipatris the tribune\'s officer asks what you were doing walking beside the prisoner all night, and does not like the answer.' },
  } },
  // J7, 59: before the climax; the garrison sent in on the market-place and let loose
  caesarea: { title: 'The market', text: `In Caesarea the Jews and the Syrians have been fighting all year over whose city it is. The Jews say a Jewish king built it. The Syrians say it was a Greek town with temples and statues before there was a Jew in it. It has come to stones, and then to more than stones, and today the Jews have beaten the Syrians off the market-place and are standing in it.

The procurator comes down to the market himself and orders them to go home. They do not go. He turns to the officers of the garrison, who are Syrians of Caesarea and Sebaste nearly to a man, and says something short. Then the garrison goes in.

By the afternoon the market is empty and the soldiers are in the houses round it, the big houses with the courtyards, and they are bringing things out. Nobody is stopping them. The procurator has gone back to his palace.

{man} is beside you in the street, with a silver cup someone has given him in his hand. One of the houses on this street belongs to the family of a merchant of Caesarea, a man who sells to the garrison and has always been civil to the section, and better than civil to some of it.`, answers: {
    take: { label: 'Take what the others are taking. Everybody is.',
      clean: 'You go into the house the others went into and come out with what you can carry: a lamp, a cloak, a bag of coin from a chest in the back room. Nobody stops you. In the evening the merchant of Caesarea sends nobody to the section, and after that he never does.',
      price: 'You go in and come out with what you can carry. In the evening the merchant of Caesarea sends nobody to the section, and after that he never does.',
      wrong: 'You go in and come out with what you can carry. In the evening the merchant of Caesarea sends nobody to the section, and after that he never does.' },
    door: { label: 'Stand in the gate of the merchant\'s family\'s house, and keep the garrison out of it.',
      clean: 'You stand in the gate of the courtyard with the section behind you and tell the Syrians who come down the street that this house is taken, by the Fourteenth, and they can find their own. They look at you, and at the section, and go on to the next. The family hides in the back room until dark. In the morning the merchant himself comes to the barracks, and takes both your hands, and says nothing for a long time.',
      price: 'You hold the gate. Not everyone goes on to the next house; there is a fight in the gateway, and you take a cut on the arm from a Syrian\'s knife. But the house is not touched. The merchant hears of it.',
      wrong: 'You stand in the gate, and the Syrians do not go on to the next house. There are a great many of them and they are the garrison of this city, and the section is not. You end up in the street with your head bleeding, and an officer of the garrison asking your centurion what your men think they are doing.' },
    word: { label: 'Find the leading Jews of the city, and tell them to ask the procurator to stop it.',
      clean: 'You find them in the synagogue by the harbour, old men in fine cloaks, sitting in the dark with the doors barred, and you tell them in Aramaic that the procurator will stop it if they go and ask him, today, on their knees if they have to. They go. Before dark the trumpets are sounding the retreat all over the city. The merchant of Caesarea hears who told them.',
      price: 'You find some of them and tell them. They go to the procurator, in the end. The retreat sounds, but not until the houses on this street are empty.',
      wrong: 'You find them, and they do not believe a Roman soldier who comes to them in the middle of this to tell them anything, and they will not open the door.' },
  } },
  // A3, spring 58: before the fights; the winter under canvas, and a man who means to go
  deserter: { title: 'The snow', text: `The army has been under canvas all winter on the high ground in Cappadocia, because Corbulo will not let it into a town. The ground was so hard that the tents could not be pitched until the ice was dug out with picks. Men have lost toes, and fingers, and some have died on guard. A man of the Syrian legions, carrying firewood, put it down and his hands came off with it. Everyone saw.

Corbulo goes round the lines bareheaded in a thin cloak, every day, and nobody has ever seen him cold.

The men of the Syrian legions have been going over the snow at night all winter, to the villages, to the towns, home. In other armies a man who runs is flogged the first time. Here he is killed the first time, in front of the army, and there have been a great many first times.

Tonight {man} is sitting up in the tent with his boots on and his pack beside him. He has not said anything. He does not need to.`, answers: {
    hold: { label: 'Sit down beside him, and keep him here.',
      clean: 'You sit down beside him and talk to him the way you have talked to him for years, about nothing, about home, about the spring that is coming. Near dawn he takes his boots off. "Tomorrow, then," he says. "Or the day after." You both know he is not going.',
      price: 'You sit with him till dawn, and he does not go. He does not take his boots off either. He goes about the camp the next week like a man still deciding.',
      wrong: 'You sit with him till he lies down, and you sleep. Two nights later he goes anyway, and the cavalry bring him back in the morning across a horse. Corbulo has him put to death in front of the army, as he does all of them.' },
    report: { label: 'Take him to the centurion. Better the centurion now than the general later.',
      clean: 'You take him to the centurion yourself, with his pack. The centurion hears it, and looks at you, and takes him to the general\'s tent, because that is the order. Corbulo does not make exceptions. They put him to death in front of the army in the morning, with the others. The general asks the centurion whose man brought him in, and is told, and the patron hears it from Corbulo\'s own household within the month: a soldier who keeps the rule when it costs him. The section knows your name after that too, in a different way.',
      price: 'You take him to the centurion. The centurion takes him to the general. In the morning they put him to death in front of the army. The general\'s household notes the name of the man who brought him, and the patron hears of it. The section does not speak to you for a long time.',
      wrong: 'You take him to the centurion. The centurion takes him to the general. In the morning they put him to death in front of the army. The general\'s household notes your name all the same, and the patron hears it. The section does not speak to you for a long time, and some of them never do.' },
    let: { label: 'Show him the way past the pickets, and let him go.',
      clean: 'You know where the pickets stand and which of them sleeps. You walk him out past them yourself, in the dark, to the edge of the snow, and give him your own bread. He goes down the valley toward the villages and you never see him again. Nobody ever finds out how he got through.',
      price: 'You show him the way, and he gets through. In the morning the centurion asks the section who saw him go, and looks at you for a long time, and lets it be.',
      wrong: 'You show him the way, and the picket is not the one you thought, and the cavalry bring him back in the morning with the story of who walked him out. Corbulo has him put to death in front of the army. Your name is in the report.' },
  } },
  // A7, 59: before the climax; the march to Tigranocerta, and the caves
  caves: { title: 'The caves', text: `On the march south toward Tigranocerta the villages empty in front of the army. Some of the people come out to Corbulo with their hands open and are spared. Some go off into the desert and are hunted down by the horse. And some go into the caves in the hills above their villages, with their animals and their grain and everything they own, and wait.

The general's order for the caves is short. Fill the mouths with brushwood, and the other ways out, if there are other ways out. Then fire it.

The section has a valley to itself. There are three caves in the rock above the stream, and there are people in all three: you can hear a child in one of them, and a goat. The brush is cut and stacked. The centurion is at the next valley.

{man} has a torch in his hand. He is looking at you.`, answers: {
    obey: { label: 'Do as you are ordered. It is the general\'s war.',
      clean: 'You light it. The brushwood goes up all at once, as dry brush does in summer, and the smoke goes into the caves and up the face of the rock. After a while there is no more noise from any of them. {man} does not look at you on the march back.',
      price: 'You light it. After a while there is no more noise. {man} does not look at you on the march back.',
      wrong: 'You light it. After a while there is no more noise. {man} does not look at you on the march back.' },
    open: { label: 'Stack the brush, and leave the back way out of one cave open in the dark.',
      clean: 'The middle cave goes back into the hill and comes out again in a cleft above it, where a goat track runs; you found it in the afternoon. You stack the brush at the front of all three and fire it, and leave the cleft alone. In the night you hear them going up the goat track, very quietly, a long line of them, children and animals and all. Months later an Armenian lord who has come over to Rome asks to see the soldier who left the cleft open. He knows. Everyone in the valleys knows.',
      price: 'You leave the back way open, and some of them get out by it in the night. Not all. The centurion, coming over from the next valley, asks why the smoke in the middle cave is so thin.',
      wrong: 'You leave the back way open, and the centurion, coming over from the next valley, walks straight up the goat track to the cleft and finds the people on it, and your section\'s brush not stacked there.' },
    refuse: { label: 'Refuse it. Tell the centurion the section is not burning children.',
      clean: 'You go over to the next valley and tell the centurion, in front of his own men, that the section will fight anyone the general likes but will not burn children in a hole. He looks at you for a long time. Then he sends another section to your valley, and you never hear what happened there. The section heard what you said. It was enough.',
      price: 'You tell the centurion. He sends another section to your valley, and puts your name on a list. You never hear what happened in the caves.',
      wrong: 'You tell the centurion, and he tells the general\'s staff, and the general\'s staff has a word for a soldier who chooses his orders.' },
  } },
};

/** No moment of chapter 5 opens with a back-story: each sets its own scene. */
export const CHAPTER5_BACK: Record<string, (s: Run) => string> = {};
