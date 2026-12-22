// Chapter 3's nights in camp and its winters (FRAME-chapter3, approved 2026-12-22): the nights of
// autumn 49 and 50 told where the section spent the year, on the Bosporus (the posting
// `bosporus`) or in Upper Germany (`chatti`), and the winters of 49 and 50 in each. The same
// nights, answers and effects as data.ts NIGHTS; only the words are the place's. Each outcome
// agrees with its effects. Words only.
//
// Any man of the section may be the night's, so none is named but {man}. A night may fall in 49,
// before the posting's climax, or in 50, after it, so no night says how the posting went.
//
// History (docs/HISTORY.md, checked 2026-12-22 against the Perseus translation of the Annals
// unless marked):
// - Claudius married his niece Agrippina in 49, after the senate made such marriages lawful;
//   Seneca was recalled from exile to teach her son (Annals 12.5-8). In 50 Claudius adopted the
//   boy as Nero, Agrippina was named Augusta, and Britannicus was left with few friends (12.25-26).
//   In 50 she had a colony of veterans sent to the chief town of the Ubii, and named for her (12.27).
// - The Bosporus: Mithridates gave himself up to Eunones and was taken to Rome by Junius Cilo
//   (12.18-21). Tacitus tells the whole war under 49; the game spreads it over 49-50 (SPEC row of
//   2026-12-22), so his surrender is news in the winter of 50.
// - The strait at Panticapaeum freezing hard enough to cross in winter is from memory (Herodotus
//   4.28, Strabo 7.3.18), unchecked. Salt fish and the grain trade are the kingdom's, from memory.
// - Upper Germany: Pomponius's triumph and his poems (12.28). The fort, the ferry, the Vangio
//   headman Liudger and every man are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const BOSPORUS_NIGHTS: Record<string, Words> = {
  dice: { text: `The section is quartered in a fish-salting yard below the walls of Panticapaeum, among the vats, and everything it owns smells of brine and will for the rest of its life. The Greeks of the town gamble on anything: knucklebones, cocks, which of two flies leaves the wall first.

Tonight it is knucklebones, on a salting board, with a lamp and a jar of the bad local wine. {man} has lost his pay, and then a month of it in advance, to a Greek boatman who drifted in from the quay, and now he says the bones are weighted. The boatman smiles and says something in Greek. Half the section knows enough Greek by now to know what it was.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You pick up the boatman\'s bones and drop them in a bucket of brine. Two of them float lower than the others. Lead, in the hollow. The boatman stops smiling, gives back every coin he took and some he took from the next yard, and leaves by the quay at a fast walk. {man} counts his money twice and then pours you the last of the wine.',
      price: 'You send the boatman away with his winnings and his bones, and tell the section the next man who plays with a stranger pays his own way out. {man} has lost a month\'s pay. Nobody gets cut.',
      wrong: 'You look at the bones and they look like bones to you. The boatman goes off up the quay with {man}\'s money. {man} does not say anything to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the yard laughing.',
      clean: 'You say the only honest thing in this town is the fish, and only because it is dead. Then you tell the boatman, in your worst Greek, that the section will take his bones to the king, who is a boy and loves a game. The yard laughs. The boatman laughs, because he has to, and gives back half to be let go. {man} laughs hardest.',
      price: 'You say something about the smell, and the wine, and the Greeks. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the yard laughs, and the laugh is at {man}, who has lost his pay to a fisherman. He goes out onto the quay and sits there in the wind till dawn.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count the silver out onto the salting board. The boatman takes it and goes. {man} says nothing then. But for the rest of the year, whenever there is a filthy job in the yard, a vat to scour or a load to carry up the hill, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `A grain ship is going south at the end of the sailing season, the last before the sea closes: down the straits, through the Black Sea and past Byzantium to the world. The master will carry letters for a coin each.

{man} has never written to anyone in his life. Now he wants to. His mother is still alive, he thinks, and he has not sent word since the day he joined, and he has realised, this summer, on the steppe, how far away he is. Further than anyone from his village has ever been. Further, maybe, than anyone they have heard of.

He has a strip of birch bark he bought from a Greek and a reed pen. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the lamp in the salt yard. He tells you about the sea that freezes, and the grass that goes on for a month\'s ride, and the horsemen who drink mare\'s milk and never get off their horses, and the Greek cities at the end of the world where they still speak like books. At the end he says, "Tell her I eat well." You write it. It is true, for once.',
      price: 'You write what he says. The bark is small, and in the end it is the cold and the fish and that he is well. He gives the master his coin anyway.',
      wrong: 'You write it, and the ink runs on the bark in the damp, and by the morning the half of it he cared about is a smear. He sends it anyway. You both know she will not be able to read it.' },
    listen: { label: 'Find a Greek letter-writer in the market, and talk him down to a price.',
      clean: 'There is a scribe in the agora who writes for sailors, and you talk him down to a price {man} can pay, and stand over him while he does it. {man} tells it slowly and the scribe puts it into Latin, more or less, and reads it back, and {man} turns away and looks at the harbour for a while.',
      price: 'The scribe writes it, quickly, in the words scribes use for sailors\' mothers. It is a letter. It will do.',
      wrong: 'The scribe wants twice what {man} has, and will not come down for a soldier. The ship sails. {man} keeps the bark.' },
  } },
  fear: { text: `It is the horses. Nobody in the section had ever seen so many until this year: the Aorsi come into the camp in thousands, and the ground shakes before you can see them, and there are as many of the enemy's as of theirs.

{man} saw what a charge of them did to a line of the king's Bosporans, out on the grass. He saw it from close, and he has not been right since. He sleeps in his armour. At night, when the Aorsi horses are moving in their lines on the edge of camp, the sound of it brings him up off his blanket with his hand on his sword.

Tonight the wind is off the steppe and the horses are restless, and he is sitting up with his back to the wall of the yard, white, listening.`, answers: {
    drill: { label: 'Take him out to the open ground, and drill him against horse until he stops.',
      clean: 'You take him and four others out behind the yard in the dark and drill the thing that stops horses: shields locked, spears out, kneel and brace. Then you get an Aorsi boy to ride at you, again and again, until the horse refuses every time. "They won\'t go into it," {man} says, and you say no, they won\'t. He sleeps out of his armour that night.',
      price: 'You drill him for half an hour. His hands are steadier. The rest of him is still out on the grass.',
      wrong: 'You drill him, and the Aorsi boy\'s horse does not refuse, and goes through, and knocks {man} flat. It was not meant to. It does not help.' },
    talk: { label: 'Sit down by the wall with him, and let him talk.',
      clean: 'You sit with him and wait. Then he tells you: the sound, and the way the grass went flat in front of them, and the king\'s men just gone, like wheat. You tell him you saw it too. He asks if you were afraid. You say yes. He thinks about that for a long time, and then he takes his armour off.',
      price: 'You sit with him a while. He says he does not like the sound. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up and goes inside, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man here has seen the horses.',
      ...same('You leave him by the wall and go to bed. Every man in the camp has seen the horses, and most of them are better at not being seen thinking about it. He will find his own way through it, or he won\'t. The horses move all night on the edge of camp.') },
  } },
  fire: { text: `A still night, cold, with the stars hard over the straits. The section has a fire going in a brazier in the yard, burning driftwood and fish-oil, which smells exactly as you would expect, and they sit round it with their cloaks pulled up and their feet in the ashes.

Somebody has heard, from a Greek, that in a hard winter the straits freeze from shore to shore and the people drive carts across the sea to Asia. Nobody believes it. Somebody else says he has heard the Greeks say this is where the world ends, and that past the Tanais there are men with one eye and men who turn into wolves.

From there it goes where it always goes: home, and how far it is.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about a soldier who walked so far east he came to the end of the world, and found a Greek there selling fish, who asked him for a coin. It is not much of a story, but you tell it well, and the end of it lands, and the yard laughs so hard the watch comes to see. In a month the whole cohort is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and somebody tells a better one, about a goat.',
      wrong: 'You start one about the steppe, and it is not funny, not yet, to men who were out there. Somebody says "the grass" and the fire goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a girl and who has a debt and who has a brother in another legion, and who is afraid of the steppe and who loves it. By the time the brazier is ash you know the section better than a year has taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the brazier is out and they have all gone in, and the cold has got into your bones.' },
    sleep: { label: 'Leave them to it, and sleep while it is still.',
      ...same('You leave them to it and sleep. The voices go on in the yard till the cold drives them in. In the morning they are grey and stiff and you are the only man in the section who can face the drill ground.') },
  } },
  sick: { text: `It came off the marshes along the river, or out of the bad water in the vats, or in the fish: nobody knows. A flux that empties a man and keeps on emptying him until there is nothing left, and then goes on.

{man} has had it for three days. The cohort's surgeon is a Greek who has seen it before and says it kills the weak and the unlucky, and he has a great many to see. He has been once.

Tonight {man} cannot keep water down, and his eyes have gone back into his head, and he lies on his blanket in the salt yard and does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You boil water and let it cool and put salt in it, as the Greek women in the yard do for their children, and get it into him a sip at a time, all night, whenever he will take it. You keep him warm and clean. Near dawn he keeps it down. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but it comes back twice before the spring, and each time he is a little slower to get up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But something goes out of him that the spring does not bring back.' },
    surgeon: { label: 'Go up into the town, and bring the surgeon back.',
      clean: 'You find the Greek surgeon in a wine shop by the harbour, and you tell it to him the way a surgeon wants to hear it: how many days, the water, the eyes. He comes. He gives {man} something with poppy in it, and salt and honey in water, and has him moved out of the yard. {man} lives.',
      price: 'You find the surgeon, and he comes, but by then it is near dawn and he is drunk. {man} lives, weaker.',
      wrong: 'You cannot find the surgeon in the dark streets. In the morning he makes his round as he always would. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's pay comes in Bosporan coin here, the king's, with Cotys on one side and the Emperor on the other, because the king pays them. Every man put his share for the burial club in the common bag, and the bag was kept in a jar sealed with wax, buried under the floor of the salting shed.

This morning the jar was dug up and the bag was light.

By noon the section has worked out who did it. {man} had the last watch. {man} has been seen with a Greek girl from the quay, and she has new earrings.

They have stopped work. They are standing round him by the vats, and the centurion is up at the palace, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You make them sit on the vat edges and you go through it a man at a time: who slept where, who knew where the jar was, who went out and why. It takes until dark. At the end it fits a man of the next section, who has been losing at knucklebones to the boatmen, and the bag comes back most of the way to full. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a yard this size everyone knows which way within the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the walls for the whole of the last watch. It ends there, by the vats. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You go up to the palace and bring the centurion down. He does it his way, which is short and ugly and finds the money in an hour, sewn into a cloak in the next yard. The tribune hears that the section keeps its own order. {man} hears who went up the hill, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him down.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the whole yard. {man} knows who brought him. So does everyone else.' },
  } },
};

export const CHATTI_NIGHTS: Record<string, Words> = {
  dice: { text: `The section is at a fort on the Rhine south of Mogontiacum: a ditch, a turf wall, a signal tower, and a ferry across to the forest. The Vangiones' farms come right up to the ditch, and their beer comes over it in the evenings, and so do their sons.

Tonight there are dice on an upturned shield in the barrack, and a Vangio lad with a pair of his own. {man} has lost his pay, and his cloak, and now he says the lad is cheating. The lad says something in German that makes the two Vangiones by the door laugh.

{man} stands up. In a barrack this size, when one man stands up, everyone has to.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You take the lad\'s dice and roll them twenty times on the shield in front of everyone. Sixes, more than there should be. The lad gives back the cloak and the money and says his uncle made them, and maybe he did. You send him home over the ditch with a message for his uncle. {man} puts his cloak on, and grins at you over it.',
      price: 'You make them both sit down and put the dice in the fire. Nobody gets anything back. The quarrel goes out with the lamp, and {man} lies awake a long time.',
      wrong: 'You roll the dice a few times and say they look honest to you. {man} says nothing at all. In the morning he has moved his bedding to the far end of the barrack.' },
    laugh: { label: 'Make a joke of it, and get the barrack laughing.',
      clean: 'You say the legate writes tragedies, and here is a new one for him: the Roman soldier who crossed the Rhine to conquer Germany and lost his cloak to a boy of fifteen. The barrack laughs. The Vangiones laugh. The lad gives back the cloak, to be in the play. {man} laughs hardest.',
      price: 'You say something about the beer and the rain and the Germans. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the barrack laughs, and the laugh is at {man}, with no cloak and no money. He goes out and stands on the wall in the rain till his watch.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count the silver out onto the shield. The lad takes it and gives back the cloak. {man} says nothing then. But for the rest of the year, when there is a night watch on the tower in the rain or a ditch to clear, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `A boat is going down the Rhine to the Colony of the Ubii, and from there letters go on, by the army's post and by traders, over the mountains and down to the sea. A merchant\'s clerk will carry them for a coin each.

{man} has never sent a letter in his life. Now he wants to. His father is old, he says, and he has had a dream about him three nights running, and he wants to tell him, while there is time, that he is still alive and has not disgraced the family.

He has a wooden tablet with the wax worn thin and a stylus he borrowed. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the lamp. He tells you about the river, the forest on the far bank, the Germans who are Roman and the Germans who are not, and the eagle standards in the great camp at Mogontiacum. At the end he says, "Tell him I am a good soldier." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The wax is thin, and in the end it is the river and the rain and that he is well. He gives the clerk his coin anyway.',
      wrong: 'You write it, and the wax is too thin, and the stylus goes through it in the middle of the part he cared about. He sends it as it is.' },
    listen: { label: 'Find the fort\'s clerk, and talk him into writing it properly.',
      clean: 'The fort\'s clerk is bored to death on this river, and glad of it. He writes it on a proper leaf, in a proper hand. {man} tells it to him slowly while you hold the lamp. When it is done the clerk reads it back, and {man} goes out for a moment to look at the river.',
      price: 'The clerk writes it for him, quickly, in the words clerks use. It is a letter. It will do.',
      wrong: 'The clerk says he is not the section\'s scribe, and goes back to his dice. The boat leaves in the morning. {man} keeps the tablet.' },
  } },
  fear: { text: `It is the forest. Every man on this river feels it: the dark line of the trees on the far bank, and what everyone knows happened in a forest like it forty years ago, to three legions. The old soldiers in Mogontiacum tell the recruits about it, to frighten them. It works.

{man} has been across. He has been in among the trees, where you cannot see twenty paces and every sound could be a man. He has not been right since. He sleeps with his sword. Twice this month the watch has found him on the wall at night, not on duty, staring across the water at the trees.

Tonight there is a mist on the river, and he is standing at the barrack door, listening.`, answers: {
    drill: { label: 'Take him out to the trees behind the fort, and drill him in them until he stops.',
      clean: 'You take him and four others into the wood behind the fort, in the dark, and drill the thing the section learned: a ring, shields out, backs to the trees, and back together at the whistle. Again. Again. Until the dark is just a place where you know what to do. "It\'s only trees," {man} says on the way back, and it is not a question.',
      price: 'You drill him for half an hour among the trees. His hands are steadier. The rest of him is still across the river.',
      wrong: 'You drill him in the dark, and a branch breaks somewhere, and he drops his shield and runs. He comes back. Neither of you mentions it.' },
    talk: { label: 'Stand at the door with him, and let him talk.',
      clean: 'You stand with him and wait. Then he tells you: the trees, and not seeing, and the old men\'s stories, and the bones they say are still out there under the leaves with the rings on their fingers. You tell him you think about them too. He goes in after a while, and sleeps.',
      price: 'You stand with him a while. He says he does not like the forest. You say nobody does. It is something.',
      wrong: 'You stand with him, and he goes in without a word, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man on this river looks at the trees.',
      ...same('You leave him at the door and go to bed. Every man on the Rhine looks across at the trees at night, and most of them are better at not being seen doing it. He will find his own way through it, or he won\'t.') },
  } },
  fire: { text: `A dry night, the first in a fortnight. The section has a fire going outside the barrack, and the Vangio headman\'s sons have come over the ditch with a skin of beer, and everyone sits round it with their feet out.

Somebody has the news from Mogontiacum: the legate has written another tragedy, and read it to his officers, and one of the tribunes fell asleep, and the legate did not notice because he was crying at his own lines. Nobody knows if it is true. Everybody says it.

From there it goes where it always goes: home, and what every man left there.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the legate\'s tragedy as if you had been there: the hero, the gods, the tribune snoring, the legate weeping, the slave holding the lamp who joined in. You do all the voices. By the end the Vangiones are laughing as hard as the section, and men from the tower have come down to hear it. In a month the whole river is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and one of the Vangiones tells a better one, about a bear.',
      wrong: 'You start one about the forest, and it is not funny, not here. Somebody says "Varus" and the fire goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm, and who has a girl among the Vangiones, and who has a son in another legion, and who is afraid of the forest. By the time the fire is ash you know the section better than a year had taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the fire is out and they have all gone in, and the mist has come up off the river.' },
    sleep: { label: 'Leave them to it, and sleep while it is dry.',
      ...same('You leave them to it and sleep. The voices go on outside till the beer runs out. In the morning they are grey and hoarse, and you are the only man in the section who can face the drill ground.') },
  } },
  sick: { text: `It comes up off the river in the autumn. Everybody on the Rhine knows it: a fever that shakes a man like a dog shakes a rat, and goes, and comes back worse.

{man} has had it for four days. The fort has no surgeon; the nearest is at Mogontiacum, half a day downriver. A Vangio woman came over the ditch with herbs, and the centurion sent her away.

Tonight {man} is shaking so hard the bed-frame knocks against the wall, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You put every cloak the section owns over him and a hot stone at his feet, and get water into him a sip at a time whenever he will take it, all night. Near dawn the shaking stops, and he sleeps. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but the fever comes back twice before the spring, and each time he is a little slower getting up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But the fever takes something out of him that the spring does not bring back.' },
    surgeon: { label: 'Go over the ditch for the Vangio woman, and bring her back.',
      clean: 'You go over the ditch in the dark and find the woman\'s farm by its dogs, and she comes back with you with her herbs, and the centurion is asleep. She gives {man} something bitter, and sits with him till dawn, and sings to him in German. {man} lives. The section does not tell the centurion.',
      price: 'She comes, but late, and her herbs are not much. {man} lives, weaker.',
      wrong: 'You cannot find the farm in the dark. In the morning the boat takes {man} down to the hospital at Mogontiacum. He lives, but the night has cost him.' },
  } },
  theft: { text: `The section's pay came up the river last week. Every man put his share for the burial club in the common bag, and the bag was kept in the strongbox in the barrack.

This morning the lock was off and the bag was light.

By noon the section has worked out who did it. {man} had the last watch. {man} has been seen across the ditch at a Vangio farm, with a girl, and her father has a new cow.

They have stopped work. They are standing round him on the wall, and the centurion is down at the ferry, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who had the key, who went out and why. It takes until dark. At the end it fits a man from the tower, who owes the beer-sellers more than his pay, and the bag comes back most of the way to full. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a fort this size everyone knows which way within the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the tower for the whole of the last watch. It ends there, on the wall. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You go down to the ferry and bring the centurion up. He does it his way, which is short and ugly and finds the money in an hour, under the floor of the tower. The tribune hears that the section keeps its own order. {man} hears who went down to the ferry, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him up.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the whole fort. {man} knows who brought him. So does everyone else.' },
  } },
};

export const CHAPTER3_NIGHTS: Record<string, Record<string, Words>> = { bosporus: BOSPORUS_NIGHTS, chatti: CHATTI_NIGHTS };

/** The winters of 49 and 50 in chapter 3's postings: the news from Rome comes late and second-hand. */
export const CHAPTER3_WINTERS: Record<string, Record<number, string>> = {
  bosporus: {
    49: `Winter at Panticapaeum. The last ship goes south before the sea closes, and after that the kingdom is cut off from the world until spring, with the steppe at its back and the war waiting on the grass.

The straits freeze, as the Greeks said they would. Not all the way, not this year, but enough that the fishermen walk out on the ice to cut holes and drop their lines, and the section goes out to watch and comes back with frozen feet and a story.

The news that came on the last ship is a season old: the Emperor has married again. His niece, they say, Agrippina, his brother's daughter, and the senate passed a law to let him. The Greeks of the town think it is the most natural thing in the world. The section is less sure. Nobody here has an opinion that matters.

Up at the palace, the boy king Cotys gives a feast at the turn of the year, and the Aorsi come in to be paid, and get drunk, and ride their horses up the palace steps. Aquila says nothing about it. The section stands guard at the gate in the cold, and watches the war wait.`,
    50: `Winter at Panticapaeum, the war over. The section is back in the fish-salting yard, and it seems smaller than it did a year ago.

After Uspe it was over in a week. Zorsines of the Siraci sent hostages, and lay down on his face before the Emperor's image, three days' march from the Tanais, and the column turned for home. Some of it went by sea, and a storm drove ships onto the shore of the Tauri, who came down to the beach and killed a prefect of the cohorts and the men with him. The section was on a ship that did not founder. It watched the smoke on the beach until the headland hid it.

The rest of the news comes from the Aorsi: Mithridates, the old king, rode alone into Eunones's hall and threw himself on his knees, and Eunones has sent him to Rome. They say he will be led through the city. They say he told the Emperor he had not been brought back but had come back, and if the Emperor did not believe it, he could let him go and try to catch him.

Other news: the Emperor has adopted his wife's son, a boy of twelve, and called him Nero, and given him a place ahead of his own son. The Greeks have an opinion about that too.

Aquila, they say, is to be given a praetor's honours for it. In the spring the cohorts are going home, and nobody knows where the section will be sent. The boy king gives another feast. This time the Aorsi stay off the steps.`,
  },
  chatti: {
    49: `Winter on the Rhine. The fort is shut up against the cold, and the river runs black between banks of ice, and the forest on the far side is grey and silent and full of snow.

There are no raids in winter. The Chatti are at home by their fires, like everyone else, and the Vangiones bring their cattle into their houses, and the section sits in the barrack and plays dice and listens to the ice crack on the river at night.

The news comes up from Mogontiacum, a month stale: the Emperor has married his niece, Agrippina, the daughter of Germanicus. Germanicus. The old soldiers in the camp remember him. He came into these forests and found the bones of Varus's legions and buried them. Now his daughter is the Emperor's wife.

The legate, they say, has written a tragedy about it. Nobody has heard it yet. The section hopes nobody ever does.`,
    50: `Winter on the Rhine, after the raids. The right-hand column met a band that chose to fight, and beat it, and both columns came back to the Taunus, where Pomponius was waiting with the legions in case the Chatti wanted a battle. They did not. With Rome on one side and the Cherusci on the other, they sent envoys to Rome, and hostages. The legate has been voted the honours of a triumph for it. People say he will be remembered longer for his poems. The legions are back in Mogontiacum, and the fort is quiet.

The old men from the forest are at Mogontiacum, too, those who lived, in the hospital and then in a house the legate found for them. They sit in the sun when there is sun, and the soldiers come to look at them, and to ask them things. Some of them talk. Some of them do not, and the soldiers learn not to ask.

Other news: the Emperor's wife has had a colony of veterans planted at the town of the Ubii, downriver, where she was born, and named for herself. And the Emperor has adopted her son and called him Nero, ahead of his own boy. The old soldiers at Mogontiacum shake their heads, and say the boy is Germanicus's grandson, and that is something.

In the spring the section is to march, and nobody knows where.`,
  },
};
