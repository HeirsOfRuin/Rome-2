// Chapter 6's nights in camp and winters (FRAME-chapter6, approved 2026-12-23: "1. yes 2. yes 3. yes
// 4. yes"): six nights under canvas in the autumn of 60, after the battle; the winters of 60 and 61;
// and the revolt's duties as they open in 61, the hungry year after it. The same nights, answers and
// effects as data.ts NIGHTS; only the words are the place's. Each outcome agrees with its effects.
// Any man of the section may be the night's, so none is named but {man}. Words only.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations):
// - Annals 14.37-39: Boudica dead by poison; Poenius Postumus, camp prefect of the Second, who had
//   not marched, dead on his own sword; the army kept under canvas; two thousand legionaries sent
//   from Germany and the Ninth made up; fire and sword; famine; Classicanus the new procurator at
//   odds with Suetonius; Polyclitus, a freedman, sent from Rome, "an object of ridicule" to the
//   Britons; Suetonius told to hand over the army, after losing a few ships, to Petronius Turpilianus.
// - Histories 2.11: the Fourteenth famed for putting down the revolt. The name Martia Victrix is
//   unchecked as to its date, so it is told as what men begin to call the legion.
// - "Boudica" is Tacitus's name for her; the bronze workshop, the clerk and the wine are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const REVOLT_NIGHTS: Record<string, Words> = {
  dice: { text: `Everybody has money. That is the trouble with this autumn: the whole army came off that plain with something in its cloak, and there is nowhere to spend it, so it goes round and round the tents on dice.

{man} started the evening with a silver cup and a pair of ear-rings. He has now lost both, and a month's pay he has not been given yet, to a man of the Twentieth, an old soldier called back for the war, with no teeth. {man} says that nobody throws sixes four times. The old man says that he has been throwing them since before {man} was born.

{man} has him by the front of his tunic.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You make them put it all on the blanket, the cup and the ear-rings and the coins, and you ask the old man, quite politely, to throw once more, with somebody else\'s dice. He looks at you. He looks at the tent, which is full of the section. Then he pushes the cup back across the blanket, and says that he was tired of carrying it anyway.',
      price: 'You get {man}\'s hand off the tunic, and you get the old man out of the tent, in that order. The cup goes with him. It was not {man}\'s cup in the first place, if it comes to that.',
      wrong: 'You say that a man who plays with the Twentieth ought to know what he is doing. That is true, and it is not what {man} wanted from you.' },
    laugh: { label: 'Make a joke of it, and get the tent laughing.',
      clean: 'You ask the old man whether he had teeth when he sat down, or whether {man} won those. There is a silence, and then the old man starts to wheeze, and it is a moment before anyone sees that he is laughing. It is the first time the tent has laughed since the wagons. It goes on much longer than the joke deserves.',
      price: 'You say something about teeth. A few of them grin. It is enough to make {man} let go.',
      wrong: 'You make the joke, and the wrong man is laughed at. {man} goes out and sits in the rain with the mules.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count it out. The old man bites every coin, with his gums, as far as one can tell. {man} does not thank you. But the next time the century is told off for burial duty, he goes to the centurion on his own, and takes your turn.') },
  } },
  letter: { text: `There is a post again. It is the first since the spring: a ship is waiting on the south coast, and the bags close tonight. All over the camp men are bent over scraps of anything they can write on. Every family in the Empire that has a son in Britain has been told by now that the army there was wiped out.

{man} has got hold of the back of a quartermaster's list. He wants to tell his people that he is alive. He has got as far as that by himself, he says, in his head, and then it stops. He does not know what comes after it.

He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'He is alive. He was in the battle. He starts to tell it, and stops, and you wait, with the pen up. Then he asks about the roof, and whether the old dog is dead, and says there is a cup he will bring them. "Don\'t put in the rest," he says. You had not. You find that you want to write one of your own, afterwards, and that it stops in the same place.',
      price: 'You write that he is alive, and well, and was in the battle. He looks at the marks for some time. "That\'s short," he says. You say that they will not mind.',
      wrong: 'You write it, and he makes you read it back, and it sounds like a report. He takes it. He says that they will know somebody else wrote it.' },
    listen: { label: 'Find him a clerk at headquarters who will do it properly.',
      clean: 'There is a clerk who lost his own people at Londinium, and is writing letters for anyone who asks, all night, for nothing, because he does not want to stop. He does it beautifully. {man} tells him things you never knew about him. On the way back he says that he ought to have given the man something. In the morning he does.',
      price: 'The clerk has forty before him and a form of words that he uses for all of them. It says that {man} is alive. That is most of what it was for.',
      wrong: 'By the time the clerk gets to {man} the bags are closed. There will be another ship, the clerk says. He does not say when.' },
  } },
  fear: { text: `It is over, and nobody can sleep.

You would have thought it would be the other way about. All that summer, with the whole island after them, they slept like the dead wherever they were let fall. Now there is a ditch, and a bank, and more men come over from Germany, and nothing out there but hungry people, and every night somebody in the lines wakes up shouting.

Tonight it is {man}. He says it was nothing. He says that he was dreaming about wagons. He is sitting on the edge of his blanket with his hands hanging down between his knees, and he is looking at them.`, answers: {
    drill: { label: 'Get him up and out to the posts, and work him till he is tired.',
      clean: 'You take two practice swords out into the frost and make him come at you, again and again, and say nothing except where his feet are wrong. After an hour he is wet through and swearing at you. After two he gets through your guard and lays one across your ribs, and says sorry, and sounds like himself. He sleeps.',
      price: 'You work him until his arms shake. He gets better at it. You do not think that is what is the matter.',
      wrong: 'He takes the sword from you, and stands there holding it, and then gives it back. "I know how to do it," he says. "That\'s not it, is it? We all know how to do it."' },
    talk: { label: 'Sit down next to him, and let him talk, or not.',
      clean: 'You sit down next to him. It is a long while before he says anything. Then he tells you about one particular face. You do not tell him that it was war, or that they would have done the same, which they did. You tell him about one of yours. Neither of you feels any better, exactly. But the two of you are carrying it now, and he lies down.',
      price: 'You sit with him. "It\'s the noise," he says, after a time, and does not say what noise. You say that you know.',
      wrong: 'You sit down, and he moves over to make room, and says that he is all right, and that you should get some sleep. He says it very kindly. It is like being shown out of a house.' },
    leave: { label: 'Leave him be. They are all like it.',
      ...same('You turn over. After a while you hear him lie down. Neither of you is asleep, and each of you knows the other is not, and that is how the night goes.') },
  } },
  fire: { text: `The governor has let the wine out. There is a great deal of it. It is Londinium wine, somebody says: it was on their wagons, so it has been stolen twice, and now it is spoils of war.

The fires go on for a mile. From some of them there is singing, and it is all the same song, a new one, about the Fourteenth: how it stood, and how it went in. The section has been listening to it for an hour. It has eleven verses already. Nobody at your fire has joined in.

Someone says that it does not go like that. Someone else asks, well, how does it go?`, answers: {
    story: { label: 'Tell them how it went.',
      clean: 'You do not tell them the battle. You tell them about the beach at Mona, and the whole legion standing there with its mouth open, being shouted at by old men, and every one of you thinking that he was the only one afraid. It gets a laugh, and then a bigger one, because each of them has been thinking it ever since. Men drift over from the other fires. They would sooner have that than the song.',
      price: 'You tell a bit of it, the javelins, the waiting. They nod. "That\'s right," somebody says. "That\'s how it was." It is not very much like the song.',
      wrong: 'You start to tell it, and find yourself, sooner than you meant, at the wagons. You stop. So does everybody. Next door they have reached the twelfth verse.' },
    listen: { label: 'Pass the jar round, and let them tell it.',
      clean: 'You keep the jar going and your mouth shut. It comes out bit by bit, and not in order. Each of them saw about two yards of it. They put the pieces down in front of one another like men sorting out whose kit is whose, and by the time the jar is empty they have got the whole of it, and it belongs to all of them.',
      price: 'They tell it in bits. One of them tells a bit that did not happen. Nobody puts him right.',
      wrong: 'You pass the jar, and they pass it on. In the end the only one saying anything is the fire.' },
    sleep: { label: 'Leave them to it, and go to bed.',
      ...same('You go to bed. They sing the thing through twice more. In the morning you find that you know all the words.') },
  } },
  sick: { text: `It is the ground. The army has been told to stay under canvas, to keep the province quiet, on the edge of a plain with eighty thousand people lying in it, and the wells have gone bad. They burned what they could. There was not enough wood in the hills.

It takes a man in the belly first. Half the century has it. {man} has had it for four days, and tonight he has stopped asking for water, and you do not like that at all. The hospital tent is full, and they are laying them down outside it.`, answers: {
    nurse: { label: 'Keep him here, and sit up with him.',
      clean: 'You send for water from upstream, a long way up, and boil it, because a Greek once told you to. You get it into him with a bit of rag, all night, a little at a time, with salt and honey in it out of somebody\'s plunder. Around dawn he opens his eyes and asks what in the name of all the gods he is drinking. You could kiss him.',
      price: 'You sit up with him. He turns the corner on the second night. He is a bag of bones when he gets up, and it will be spring before he can carry his own pack without stopping.',
      wrong: 'You do what you can think of, and some of it is wrong. He lives. It has taken something out of him, though, that he does not get back.' },
    surgeon: { label: 'Go to the hospital tent, and get his name on the surgeon\'s list.',
      clean: 'The surgeon has been on his feet for three days, and he goes by his list. You find the orderly who writes it, and help him with it, since he can hardly see any more; and when it is read out, {man} is on it, near the top, in your hand. They get him on to dry boards, and dose him. He comes back to the tent in a week, thin, and complaining about the food.',
      price: 'He gets on the list. It is a long list. He comes back to you at the end of a fortnight, and has to be taught to march again.',
      wrong: 'He lies outside the hospital tent for a night and a day, on the ground, waiting for his name. When you find out where he is, you carry him home yourself. It has cost him.' },
  } },
  theft: { text: `The spoils were to be put together, and valued, and shared; that was the order, and the section, which is not made of fools, put in most of what it had. It went into one sack. The sack hung on the tent-pole. This morning it is a good deal lighter.

What is gone is a gold torc, as thick as a finger, and it was going to be a farm for somebody.

{man} was the last one in the tent. {man} has also, and everyone knows it by breakfast, been talking to one of the traders who came up with the wine. They are all in the tent now. Someone has tied the flap shut.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You make them sit down, and you go round, one at a time: when, and where, and who else. It turns out that {man} was asking the trader for news of a girl in Londinium. It turns out, too, that the mule-boy has new boots. The torc is in the oats. You make the section say that they are sorry, out loud, each of them, and they do it, because it was you who asked.',
      price: 'You hear it out, and it does not come to anything, one way or the other. You say so. {man} would have liked it better if you had said that you believed him.',
      wrong: 'You hear it out, and you come down on {man}, in front of all of them. Two days later the torc is found in the oats. You tell him you are sorry. He says that it does not matter, in the voice people use.' },
    alibi: { label: 'Say he was with you.',
      ...same('You say that he was with you the whole time, down at the horse-lines, and you look round at them until somebody unties the flap. {man} was not with you. He knows it, and so, you think, does the centurion, who has it from someone by noon, and gives you a long look, and does not write anything down.') },
    report: { label: 'Take it to the centurion. Spoils are the army\'s business.',
      clean: 'The centurion turns out the whole tent, down to the seams, and then turns out the mule-lines, and finds it in the oats. He tells the tribune that there is one section, at least, that can keep an order. {man} was stripped to the skin with the rest of you looking on. He has not said a word about it.',
      price: 'The centurion turns out the tent and does not find it. He turns out {man} twice.',
      wrong: 'The centurion does not find it. So he takes the rest of the sack, as he is entitled to, since nobody can be trusted with it. The section works out whose idea it was to go to him. {man} does not have to work it out.' },
  } },
};

export const CHAPTER6_WINTERS: Record<number, string> = {
  60: `The army is not let into winter quarters. It stays in its tents, on the plain and round it, with snow on the leather, to finish the war. Two thousand men have come over from Germany, to make up the Ninth again, and they walk about looking at everything, and ask what it was like.

The queen is dead. Boudica, the clerks are writing it. She took poison, people say, or she fell ill; nobody ever found where they laid her. There were not many to ask.

The camp prefect of the Second is dead too. Poenius Postumus. He was sent for, before the battle, and stayed where he was, behind his wall, and when he heard what the Fourteenth had done without him he put his sword through himself. The Second does not get to sing about it. You hear that they will not meet your eye.

And the Fourteenth has got a name. You do not know who began it. Martia, they say, Mars's own; the ones who won it; Martia Victrix. You hear it from sailors, and from a cook. You have been in this legion longer than most of it has, and people have started getting out of the way of your belt at the wine-shop door.`,
  61: `Winter quarters, with a roof, at last. There is still nothing to eat in the country, except in the forts. In the mornings there are people at the gates.

It has been a year of important visitors. There is a new procurator, Classicanus, a Gaul, who cannot stand the governor, and has been telling anyone who would write it down for him that there will be no end to this war while there is a governor who takes every rebel as a personal insult. So the Emperor sent somebody to see. He sent Polyclitus, who used to be a slave, with a train of attendants so long that it was a burden to Italy and Gaul, just to feed it. The legions turned out for him. A general who had beaten eighty thousand stood in the wind, very straight, being polite. You could see the Britons at the roadside trying to understand it. They had heard that Romans were free.

In the end it was some ships. The governor lost a few, with their crews, on a beach somewhere, and that was found to be enough. He is to hand over the army. The new man, Petronius Turpilianus, has just been consul, and he does not provoke the enemy, and is not provoked, and he has already begun to call this peace.

Suetonius Paulinus goes home without a word to anybody. The Fourteenth lines the road for him, without being ordered to. He looks at the men as he goes by them, one after another.`,
};

/** The revolt's duties as they open in 61 (britain.ts REVOLT_DUTIES holds 60's openings and both years'
 *  answers): the war is won, and the army is hunting what is left of it through a famine. */
export const RECKONING_DUTIES: Record<string, string> = {
  forage: 'There is nothing to eat in the country, and the army has to eat. The section is sent out with the mules. The farms along the road are black posts, and nobody has ploughed. A mile off the road there is a farm that is not burned, which in this country now means something. Smoke from the roof. A dog, thin as a hurdle. Somebody is home.',
  watch: 'Night watch, on the rampart of one more camp. The war is won, and there are still fires on the hills: the ones who will not come in, because they know what happens to the ones who do. They are starving, and there is a granary behind you. Below you in the dark a ditch, a bank of thorn, and the field beyond.',
  fort: 'Another valley, and another camp to dig for the night. The army has done this so often now that nobody has to be told his place. But they still come in the night, the hungry ones, for the mules if they cannot get anything else, and there are no stragglers. The ground is dry, cracked from the summer, hard as a floor. Each century has its stretch, and the section has twenty feet of it, and the light is going.',
  village: 'A village by a stream, in the country of a tribe that did not rise, or says that it did not, or did not say so soon enough; and the tribune wants to know which. Half the houses are standing. A few people are still here, women and old men, and they stand in a knot in the mud between the houses and watch the section come in. One of the houses has new thatch, and a lot of feet have been through the gate.',
  prisoner: 'A prisoner to bring in: a big man, gone thin, taken in the woods yesterday, with a Roman soldier\'s belt on his waist that was not issued to him. There is still a band of them out there, and he is to go back to the camp to be asked about it, half a day through country where any hedge might have a spear in it. He looks at the belt when he sees you looking at it, and smiles.',
  march: 'Somewhere up ahead a tribe has been given until tonight to come in, and the army means to be there tomorrow. So it is another forced march, along a road that was a good Roman road two years ago. There are carts still lying beside it, grown through with grass. People sit at the edge of it who have stopped walking, and look at the column, and say nothing. The pace is cruel. There are still men in the woods, and nobody wants to be strung out.',
};
