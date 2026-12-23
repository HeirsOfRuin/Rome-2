// Chapter 5's nights in camp and its winters (FRAME-chapter5, approved 2026-12-23): the night of
// autumn 58 told where the section spent the year, in Judaea under Felix (the posting `felix`) or
// with Corbulo in Armenia (`artaxata`), and the winters of 57, 58 and 59 in each. The same nights,
// answers and effects as data.ts NIGHTS; only the words are the place's. Each outcome agrees with its
// effects. Words only.
//
// Any man of the section may be the night's, so none is named but {man}. The night of 58 comes
// before the posting's climax, so no night says how the posting went.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations and the King James Acts):
// - Judaea: the Egyptian "did not appear any more" (Antiquities 20.172); Felix kept the prisoner from
//   Tarsus two years in Herod's palace at Caesarea, "hoped also that money should have been given
//   him", and heard him with his wife Drusilla (Acts 23:35, 24:24-27); Festus succeeded Felix, the Jews
//   of Caesarea went to Rome to accuse him, and Pallas saved him (Antiquities 20.182); two Syrians of
//   Caesarea bribed Burrus to have the Jews' equal rights in the city annulled (20.183-184).
// - Armenia: the winter under canvas (Annals 13.35); Paccius Orfitus (13.36); the parley and the three
//   thousand men of the Third under one eagle (13.38); Artaxata opened, burned and levelled, the black
//   cloud, Nero hailed imperator (13.41); Tigranocerta's citadel "closed by an intrepid band of
//   youths" taken by siege-works (14.25); Tigranes, long a hostage at Rome, given the kingdom and a
//   thousand legionaries (14.26).
// - Rome: in 57 the wooden amphitheatre in the Field of Mars (Annals 13.31); in 59 Nero had his
//   mother killed (14.1-13).

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const FELIX_NIGHTS: Record<string, Words> = {
  dice: { text: `The fortress at the corner of the Temple has a guardroom over the gate where the cohort gambles when it is off duty, under a lamp, with the noise of the city coming up through the windows. Tonight it is knucklebones, and the stake is pay.

{man} has lost a month's pay to a man of the cohort, a Syrian from Sebaste with a gold tooth and very quick hands, and now he says the bones are loaded. The Syrian says something about soldiers from the west who cannot count that makes his friends laugh.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You pick up the Syrian\'s bones and drop them into the water jar by the door. Two float wrong. Lead. The Syrian gives back the pay, all of it, and some he won from other men, and goes back to his own century. {man} buys the section wine with it, and grins at you over the cup.',
      price: 'You make them both sit down and throw the bones out of the window into the street. Nobody gets anything back. {man} goes to bed poorer.',
      wrong: 'You look at the bones and they look like bones to you. The Syrian goes off with {man}\'s pay. {man} says nothing to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the guardroom laughing.',
      clean: 'You say a man from Sebaste would load his bones to play his own mother, and his mother would load hers back. The guardroom laughs, even the Syrian\'s friends. The Syrian gives back half the pay to be done with it. {man} laughs hardest.',
      price: 'You say something about Sebaste, and pay, and dice. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the guardroom laughs, and the laugh is at {man}, who has lost a month\'s pay to a Syrian. He goes out on the wall and stays there all night.' },
    pay: { label: 'Pay his losses yourself, out of your own purse.',
      ...same('You count out a month\'s pay from your own purse onto the board. The Syrian takes it and goes. {man} says nothing then. But for the rest of the year, whenever there is a cold watch or a dirty job, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `There is a ship at Caesarea going west before the sea closes, and the procurator's secretary will put a soldier's letter in the bag for a small coin, and swears it will get to Italy.

{man} wants to send one. His mother is old, if she is alive, in a village in the north of Italy, and he has not written to her in nine years, and he wants to tell her, in case, where he is and how it is.

He has a tablet and a stylus. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the lamp. He tells her about the city, and the Temple shining on its hill, and the sea at Caesarea, and the heat, and the figs. At the end he says, "Tell her I\'m well." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The tablet is small, and in the end it is the heat and the figs and that he is well. The secretary takes it anyway.',
      wrong: 'You write it, and the wax is soft in the heat, and by the morning the half of it that mattered has run. He sends it anyway.' },
    listen: { label: 'Find a scribe in the city, and talk him into writing it properly.',
      clean: 'There is a Greek scribe at the market by the fortress gate who writes letters for soldiers, and for less than the secretary charges. He writes it on good papyrus in a good hand. {man} tells it slowly while you watch the street. When it is done the scribe reads it back, and {man} goes off by himself for a while.',
      price: 'The scribe writes it, quickly, in the words scribes use. It is a letter. It will do.',
      wrong: 'The scribe takes the coin and writes something, and {man} cannot read it, and neither can you, and you never know what went to his mother.' },
  } },
  fear: { text: `It is the knives. Nobody in the cohort says it, but every man who goes down into the courts at a feast now goes down counting the people round him, watching their hands, and feeling his back. A man of the cohort was found in an alley in the lower city last month with a little curved hole under his ribs, and nobody saw anything.

{man} has stopped sleeping. He sits up at night by the window with his cloak round him, and when you ask, he says it is the heat. It is not. He is thinking about the crowd.

Tonight he is sitting by the window again.`, answers: {
    drill: { label: 'Take him down into the yard, and work him till he stops thinking.',
      clean: 'You take him down into the yard and set him to the drill, the knife drill, wooden blades, again and again, until he is sweating in the night and his mind is in his hands. "You see it coming," he says at the end. "If you watch the hands, you see it coming." And he sleeps.',
      price: 'You work him in the yard for half an hour. His hands are steadier. The rest of him is still counting.',
      wrong: 'You take him down into the yard and he stops in the middle of the drill and asks you, quietly, how you are supposed to watch ten thousand pairs of hands. You do not have an answer he wants.' },
    talk: { label: 'Sit by the window with him, and let him talk.',
      clean: 'You sit down and wait. He tells you: the crowd, the hands, the man in the alley. You tell him what the section has found out, some of it: that the knives are not for soldiers, mostly; that they are for their own people, and paid for. He listens. "So it\'s not us they want," he says. You say not mostly. He thinks about that for a long time. Then he lies down.',
      price: 'You sit with him a while. He says he does not like the crowd. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up and goes to his blanket, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man in the cohort is counting hands.',
      ...same('You leave him by the window and go to sleep. Every man in the fortress is watching hands, and most of them are better at not being seen doing it. He will find his own way through, or he won\'t.') },
  } },
  fire: { text: `There is no fire; it is too hot. There is a jar of wine from the market, which is better, and the section sits up on the roof of the barracks in the dark with it, where there is a little air, and looks at the Temple shining white across the courts in the moon.

Somebody has heard that the Jews have a holy room in the Temple that is empty, and that only one man in the world may go into it, once a year, and if he does it wrong he dies. Nobody believes it. Somebody else says that the procurator's wife is the granddaughter of Antony and Cleopatra, which is true, and nobody believes that either.

From there it goes where it always goes: home, and whether any of them will see it.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the soldier who was sent to guard a god nobody could see, and stood outside the empty room for twenty years, and never found out whether he was guarding the god from the world or the world from the god. It is not much of a story, but you tell it well, and the end lands, and the roof laughs so hard the watch shouts up from the street. In a month the whole cohort is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and somebody tells a better one, about a camel.',
      wrong: 'You start one about the knives, and it is not funny, not yet, not here. Somebody says "the alley" and the roof goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm and who has a debt and who has a woman in Caesarea, and who is afraid of the knives and who is afraid of the procurator and who is afraid of nothing but the dark. By the time the wine is gone you know the section better than a year has taught you, and they know you were listening.',
      price: 'You listen, cool for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the jar is empty and they have all gone down, and the sun is coming up and you are on the roof in it.' },
    sleep: { label: 'Leave them to it, and sleep while it is cool.',
      ...same('You leave them to it and sleep on the roof, cool for the first time in a month. The voices go on till the wine runs out. In the morning they are grey and slow, and you are the only man in the section who can face the courts.') },
  } },
  sick: { text: `It came with the summer, as it always does here: a fever that comes and goes, and comes again worse. Half the cohort has had it. The surgeon says it is the water, or the air, or the heat; he does not know, and says so.

{man} has had it for three days. Tonight he is burning and shaking at once, under every cloak the section owns, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You get water from the Temple cistern, the cleanest in the city, and cool him with it, and get it into him a sip at a time all night. Near dawn the fever breaks and he sweats it out. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but it comes back twice before the winter, and each time he is a little slower to get up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But something goes out of him that the winter does not bring back.' },
    surgeon: { label: 'Go across the city, and bring a Jewish physician.',
      clean: 'You go across the city in the dark to a physician the merchant once named to you, a Jew who has treated half the priests, and tell it to him the way a physician wants to hear it. He comes, with a bag of herbs and a look at the fortress gate that says what he thinks of it. {man} lives.',
      price: 'You bring the physician, but by then it is near dawn and the fever has done what it will. {man} lives, weaker.',
      wrong: 'The physician will not come into the fortress at night. In the morning the cohort\'s surgeon makes his round as he always would. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's pay for the quarter was kept in a chest under the centurion's bed, and the centurion was at the feast. This morning the chest was light.

By noon the section has worked out who did it. {man} had the watch on the centurion's door. {man} has been seen at the market by the gate buying a woman a bracelet.

The section has stopped work. They are standing round him in the yard, and the centurion is in the Temple court, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who knew where the chest was, who went out and why. It takes until dark. At the end it fits a clerk of the cohort, who has a key, and a debt in the lower city, and the money comes back, most of it. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a fortress this size everyone knows which way by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the wall for the whole of the watch. It ends there. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You bring the centurion up from the court. He does it his way, which is short and ugly and finds the money in an hour, behind a loose stone in the clerk\'s room. The cohort hears that the section keeps its own order. {man} hears who brought the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him up.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the cohort. {man} knows who brought him. So does everyone else.' },
  } },
};

export const ARTAXATA_NIGHTS: Record<string, Words> = {
  dice: { text: `The army is in a camp of tents on a high valley in Armenia, and there is nothing to buy for a hundred miles, so the legions gamble for what they took at Volandum. Tonight it is knucklebones in the section's tent, by a lamp, and the stake is a silver cup.

{man} has lost the cup, and two more things, to a man of the Syrian legions, a fat man from Antioch with very quick hands, and now he says the bones are loaded. The Syrian says something about soldiers who have to be sent from the end of the world to teach real soldiers their trade, that makes his friends laugh.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You pick up the Syrian\'s bones and drop them into the water skin. Two float wrong. Lead. The Syrian gives back the cup, and the rest, and some things he won from other men, and goes back to his own legion. {man} drinks out of the cup all night, grinning at you over it.',
      price: 'You make them both sit down and throw the bones out into the dark. Nobody gets anything back. {man} goes to bed with nothing.',
      wrong: 'You look at the bones and they look like bones to you. The Syrian goes off with the cup. {man} says nothing to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the tent laughing.',
      clean: 'You say a man from Antioch would load his bones to play the general, and the general would have him killed for it, on the first offence. The tent laughs, even the Syrian\'s friends. The Syrian gives back the cup to be done with it. {man} laughs hardest.',
      price: 'You say something about the general, and Antioch, and dice. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the tent laughs, and the laugh is at {man}, who has lost a cup to a Syrian. He goes out to the horse lines and stays there all night.' },
    pay: { label: 'Pay his losses yourself, out of your own share.',
      ...same('You put down enough from your own share of Volandum to buy the cup back. The Syrian takes it and goes. {man} says nothing then. But for the rest of the war, whenever there is a cold picket or a dirty job, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `The supply mules go back over the mountains to Trapezus every week, and from Trapezus the ships go west, and the general's household will put a soldier's letter in the bag, because the general says a soldier who writes home deserts less.

{man} wants to send one. He has a woman in Britain, or had one, and a child he has seen twice, and he wants to tell her, in case, where he is and how it is.

He has a tablet and a stylus. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the lamp. He tells her about the mountains, and the snow on them in summer, and the general who goes bareheaded, and the city they took in a day. At the end he says, "Tell the boy I\'ll be home." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The tablet is small, and in the end it is the mountains and the cold and that he is well. The mules take it anyway.',
      wrong: 'You write it, and the stylus slips, and by the morning half of what mattered is a scratch you cannot read. He sends it anyway.' },
    listen: { label: 'Find one of the general\'s clerks, and talk him into writing it properly.',
      clean: 'One of the general\'s clerks is a freedman from Britain, of all places, who knows the town where the woman lives, and is glad of the work. He writes it in a good hand. {man} tells it slowly while you hold the lamp. When it is done the clerk reads it back, and {man} goes out to the horse lines for a while.',
      price: 'The clerk writes it, quickly, in the words clerks use. It is a letter. It will do.',
      wrong: 'The clerk takes the coin and says he will write it in the morning, and in the morning the army marches, and the letter never goes.' },
  } },
  fear: { text: `It is the general. Not the enemy; nobody in this army is afraid of Tiridates, who will not stand. It is the general, who kills a man the first time he runs, and who put Paccius Orfitus and his men outside the lines like dogs for fighting when he had been told not to, and who notices everything.

{man} has stopped sleeping. He sits up at night in the mouth of the tent with his cloak round him, and when you ask, he says it is the cold. It is not. He is thinking about what happens to a man who gets it wrong in front of the general.

Tonight he is sitting in the mouth of the tent again.`, answers: {
    drill: { label: 'Take him out on the parade ground, and work him till he stops thinking.',
      clean: 'You take him out on the frozen parade ground and set him to the drill, the general\'s drill, the tortoise and the ladder, again and again, until he is sweating in the frost and his mind is on his feet. "He can\'t fault that," he says at the end. "Nobody could fault that." And he sleeps.',
      price: 'You work him on the parade ground for half an hour. His hands are warmer. The rest of him is still watching the general\'s tent.',
      wrong: 'You take him out on the parade ground, and the general walks past, bareheaded, and looks at the two of you drilling in the dark, and says nothing, and {man} does not sleep at all.' },
    talk: { label: 'Sit in the mouth of the tent with him, and let him talk.',
      clean: 'You sit down and wait. He tells you: the general, the deserters, Paccius\'s men outside the lines. You tell him what the general\'s household says, some of it: that the general kills men who run because he has seen what an army that runs looks like, in Germany, and will not see it again. He listens. "So it\'s not us he hates," he says. You say it is not anyone. He thinks about that for a long time. Then he lies down.',
      price: 'You sit with him a while. He says he does not like the general. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up and goes to his blanket, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man in the army is afraid of the general.',
      ...same('You leave him in the mouth of the tent and go to sleep. Every man in the army is watching the general, and most of them are better at not being seen doing it. He will find his own way through, or he won\'t.') },
  } },
  fire: { text: `The army has taken a valley's worth of firewood and a valley's worth of sheep, and the section has a fire outside the tent and a sheep on it, and a skin of the Armenian wine, which is thick and sweet and goes to the head. The men of the Syrian legions have come over to sit at it, because the section's fire is the best in the line.

Somebody has heard that the Parthian king's brother rides a horse that has never been beaten in a race, and that he sleeps on it. Nobody believes it. Somebody else says the general is the tallest man in the empire, which is very nearly true, and everyone believes it.

From there it goes where it always goes: home, and how far it is.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the soldier who was sent from the end of the world to teach soldiers from the middle of it their trade, and taught them so well they sent him to the other end. It is not much of a story, but you tell it well, and the end lands, and the fire laughs so hard the general\'s guard comes over to see. In a month the whole army is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and a Syrian tells a better one, about a camel.',
      wrong: 'You start one about the general, and it is not funny, not here, not with his guard in earshot. The fire goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm and who has a debt and who has a son in Antioch, and who is afraid of the general and who is afraid of the Parthians and who is afraid of nothing but the cold. By the time the wine is gone you know the section, and the Syrians, better than a year has taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the fire is out and they have all gone, and the cold has got into your bones.' },
    sleep: { label: 'Leave them to it, and sleep while you are warm.',
      ...same('You leave them to it and sleep, warm for the first time in a month. The voices go on till the wine runs out. In the morning they are grey and stiff, and you are the only man in the section who can face the march.') },
  } },
  sick: { text: `It came with the cold, as it always does: a cough that goes down into the chest and stays there. Half the army has had it, under canvas in a winter like this. The surgeon says it is the cold; he says that about everything.

{man} has had it for three days. Tonight he cannot get his breath, and he is shaking under every cloak the section owns, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You get stones hot in the fire and wrap them and pack them round him, and get hot water and honey into him a sip at a time all night. Near dawn his breath comes easier. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but the cough stays all winter, and he is a little slower on the march.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But something goes out of him that the spring does not bring back.' },
    surgeon: { label: 'Go to the general\'s household, and bring the general\'s own physician.',
      clean: 'You go to the general\'s lines in the dark and wake his physician, a Greek, and tell it to him the way a physician wants to hear it. He comes, grumbling, with a jar of something that smells of pine. {man} lives. In the morning the physician tells the general where he was, and the general asks whose man it was.',
      price: 'You bring the physician, but by then it is near dawn and he is sick himself. {man} lives, weaker.',
      wrong: 'The general\'s guard will not let a soldier into the general\'s lines at night. In the morning the surgeon makes his round as he always would. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's share of the Volandum sale was kept in a bag in the centurion's tent, and the centurion was with the general. This morning the bag was light.

By noon the section has worked out who did it. {man} had the watch on the centurion's tent. {man} has been seen at the sutlers' carts buying wine he could not afford.

The section has stopped work. They are standing round him in the lines, and the centurion is with the general, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who knew where the bag was, who went out and why. It takes until dark. At the end it fits a sutler\'s boy, who was seen coming out of the centurion\'s tent with a wine jar that he had not taken in with him, and the money comes back, most of it. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a camp this size everyone knows which way by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on picket for the whole of the watch. It ends there. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You bring the centurion back from the general\'s lines. He does it his way, which is short and ugly and finds the money in an hour, under a sutler\'s cart. The army hears that the section keeps its own order. {man} hears who brought the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the legion. {man} knows who brought him. So does everyone else.' },
  } },
};

export const CHAPTER5_NIGHTS: Record<string, Record<string, Words>> = { felix: FELIX_NIGHTS, artaxata: ARTAXATA_NIGHTS };

/** The winters of 57, 58 and 59 in chapter 5's postings. */
export const CHAPTER5_WINTERS: Record<string, Record<number, string>> = {
  felix: {
    57: `Winter at Caesarea. The sea closes, and the harbour empties, and the procurator stays in his palace on the rocks with his wife, who is a king's daughter and very beautiful, and whom he took from her husband, a king, with the help of a magician from Cyprus. The barracks talk about her more than about anything else in Judaea.

Nobody has seen the Egyptian. He went over the Mount of Olives with a few men, and then he went nowhere at all. In the villages they say he will come back. In the fortress they say he is in Egypt, or dead, or never was.

News comes in on the last ship from Italy: that the Emperor has built an amphitheatre of wood in the Field of Mars in Rome, bigger than any ever built, out of the biggest trees in the world. The procurator's secretary describes it to anyone who will listen. Nobody in the cohorts will ever see it.`,
    58: `Winter at Caesarea. The prisoner the section took down the road from Jerusalem in the summer is in the old palace of Herod by the harbour, under guard, with his friends let in to see him. The procurator sends for him often. He has heard him talk, with his wife beside him, about justice and continence and a judgement to come, and the soldiers on the door say the procurator went white and sent him away.

The procurator sends for him again, all the same, every few weeks. Everyone in Caesarea knows why. The prisoner is a citizen, with friends, and the procurator is waiting to be paid to let him go. The prisoner does not pay.

In the city the Jews and the Syrians are throwing stones at each other in the streets again, over whose city it is.`,
    59: `Winter, and the last of it in Judaea. In the autumn a new procurator came, Porcius Festus, and Felix went back to Rome. The leading Jews of Caesarea went after him on the next ship to accuse him before the Emperor of everything he had done in seven years. Everyone in Caesarea says he will die for it. He will not, the procurator's secretary says, packing; his brother Pallas is the richest man in Rome and has the Emperor's ear, and the Emperor owes Pallas more than a few Jews of Caesarea. And two Syrians of the city, the secretary adds, have paid Burrus, the prefect of the guard, a great deal to have the Jews' rights in Caesarea taken away. It will end badly, he says. Everything here does.

The prisoner from Tarsus is still in Herod's palace. Felix left him bound.

The news from Rome is so strange that the barracks do not believe it for a month: the Emperor has had his mother killed. They tried to drown her first, in a boat that fell apart, and she swam ashore. Then they sent men with swords.

The section sails for the west in the spring, as soon as the sea opens. Back to Britain, and its own legion.`,
  },
  artaxata: {
    57: `Winter on the high plain, under canvas. The general will not let the army into a town. The ground is so hard that the tents cannot be pitched until the ice has been dug out with picks, and when it snows it snows for three days.

Men lose toes, and fingers. Some freeze to death on guard. A soldier of the Syrian legions is carrying an armful of firewood across the lines, and when he puts it down his hands come away with it, black, and everybody sees. The general goes round the lines every day bareheaded in a thin cloak, and nobody has ever seen him cold, and nobody understands it.

The men of the Syrian legions go over the snow at night, to the villages, to the towns, home. In other armies a man who runs is flogged the first time. Here they are brought back across a horse and killed in front of the army, the first time, every time. There are fewer of them by the spring.

News comes in by the mules from Trapezus, months late: that in Rome the Emperor has built an amphitheatre of wood bigger than any ever built. The section cannot imagine anything made of wood that is bigger than this winter.`,
    58: `Winter in Armenia, after Artaxata. Tiridates would not stand and fight for his capital; he went off on a long march to somewhere, and the people of Artaxata opened their gates of their own accord and gave themselves up. The general could not hold the city and fight the war at the same time, so he burned it. The army stood and watched it burn, and while it burned a black cloud came down over the walls and nowhere else, with lightning in it, and the sun shining on the army all round. The priests said the gods had given the city up. The army believed them.

In Rome, they say, the Emperor has been hailed imperator for it, and given statues and arches, and the senate has voted so many holidays that one senator asked when anyone would do any work.

Before Artaxata there was the business of Paccius Orfitus, who had been a first-rank centurion and should have known better, and who was told not to fight and fought anyway, and ran. The general camped him and his men outside the lines for a month, like dogs, until the whole army asked for them back. And there was the parley that never was, when Tiridates asked the general to come without helmets and armour, and the general came with the army instead, and three thousand men of the Third marching in the night to stand under one eagle and look like one legion. Tiridates looked at them from a long way off and went home.`,
    59: `Winter, and the last of it in Armenia. Tigranocerta's citadel would not open with the city: a band of young men shut themselves in it and came out to fight under its walls, and were driven back, and held out until the siege works and the swords of the army finished them. The general spared the rest of the city, as he had promised.

In the autumn a king arrived for Armenia, chosen by the Emperor: Tigranes, a Cappadocian noble, the grandson of a king, who has lived in Rome as a hostage since he was a boy, and talks like a Roman, and bows like a slave. The army does not think much of him. The general has given him a thousand legionaries to hold the kingdom with.

The news from Rome is so strange that the army does not believe it for a month: the Emperor has had his mother killed. They tried to drown her first, in a boat that fell apart, and she swam ashore. Then they sent men with swords.

The section marches for the sea in the spring, as soon as the passes open. Back to Britain, and its own legion. The general's household says the general asked whose section it was, and was told, and said he would remember. He remembers everything.`,
  },
};
