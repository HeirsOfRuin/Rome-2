// Chapter 2's nights in camp (FRAME-chapter2 section 5: "a night in camp in each place: six
// each, as Britain's are"): the night of autumn 48 told where the section spent the year, in
// Lower Germany (the posting `gannascus`) or at Ostia (`messalina`). The same nights, answers and
// effects as data.ts NIGHTS; only the words are the place's. Each outcome agrees with its
// effects; the effect sentence after it is the rules' own (beats.ts seasonFxWords). Words only.
//
// Any man of the section may be the night's, so none is named but {man}. The posting's end may
// have gone either way, so no night says how the talks or the morning at Ostia went.
//
// History (docs/HISTORY.md, checked 2026-12-22 through search results, tertiary unless marked):
// - Germany: after Gannascus's death Claudius ordered Corbulo back to the Roman bank of the Rhine,
//   and Corbulo kept the soldiers at work on a canal of about 23 miles between the Rhine and the
//   Meuse (Annals 11.20, row of 2026-12-18). Tacitus dates it 47; the game's chapter puts it in
//   the autumn of 48 (FRAME-chapter2). The huts, peat and rain are judgement.
// - Ostia: Claudius stationed a cohort at Ostia against fires (Suetonius, Claudius 25). Dicing
//   for money was against the law except at the Saturnalia, and the law was little enforced; the
//   Emperor himself played, wrote a book on it, and had a board fitted to his carriage (Suetonius,
//   Claudius 33). Messalina's death in the autumn of 48 is the posting's own row. Lodging the
//   section in a warehouse at Ostia is judgement, as legionaries on the works are (FRAME section 10).

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const GERMANY_NIGHTS: Record<string, Words> = {
  dice: { text: `The order came up the river a month ago, from the Emperor himself: the army is to come back across the Rhine and stay there. So the section is on the Roman bank again, in a hut of turf and wattle on the line of the legate's new canal, and every day it digs. Rhine to Meuse, twenty-odd miles of it, through peat that fills with water as fast as you take it out.

At night there is nothing to do but dice. Tonight it is on an upturned basket by the fire, with the rain coming through the roof in two places. {man} has lost a month of his peat-cutting money and his good boots, and now he says the other man is playing with a pair he bought off a Frisian, and that everyone knows Frisian dice are cut to roll sixes.

The other man stands up. In a hut this size, when one man stands up, everyone has to.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You take both dice and both men outside into the rain, and roll the Frisian pair twenty times on a board by the door, in front of anyone who cares to watch. Sixes, more than there should be. The winner gives back the boots and half the money and says he never knew, and maybe he didn\'t. {man} pulls the boots on there and then in the mud, and grins at you over them.',
      price: 'You make them both sit down and put the dice in the fire. Nobody gets anything back. The quarrel goes out with the lamp, and {man} lies awake a long time.',
      wrong: 'You roll the dice a few times and say they look honest to you. {man} says nothing at all. In the morning he has moved his bedding to the far end of the hut, by the leak.' },
    laugh: { label: 'Make a joke of it, and get the hut laughing.',
      clean: 'You say the only thing in this country that rolls a six is the Rhine, and it rolls it every day at high water into your boots. Then you say the Emperor will want to hear of these dice: he writes books on dice, they say, and he has never had a Frisian pair. The hut laughs. {man} laughs. The man who won says he will send the dice to Rome, and the quarrel turns into a letter to the Emperor that nobody will ever write.',
      price: 'You say something about the rain, and the canal, and how a man who digs all day has earned a quarrel. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the hut laughs, and the laugh is at {man}, with his bare feet and his lost boots. He goes out into the rain and digs a drain round the hut in the dark for an hour, by himself, rather than come back in.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count the silver out onto the basket. The winner takes it and gives back the boots without being asked. {man} says nothing then. But in the morning, when the section goes down into the cut and the water is cold enough to stop the heart, he takes the deep end without a word, and he takes it every morning for a week.') },
  } },
  letter: { text: `There is a man going south. A trader with a boat of hides who is going up the Rhine to the Colony of the Ubii and then over the mountains, and who will take letters for a coin each as far as the coast of Gaul, and swears they will get further.

{man} has never sent a letter in his life. Now he wants to. He has a girl, it turns out, or had one, on the river at home, and he has not seen her for six years, and he has been thinking about her all summer on the mud flats.

"She'll be married," he says. "I know she'll be married. I just want her to know where I've been."

He has a scrap of wax tablet he won at dice and the end of a stylus. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the fire. He tells you about the sea at the end of the world, and the people who live on hills of earth in the middle of the mud, and the tide that comes in faster than a horse, and you write it all, and it is better than anything you could have written yourself. At the end he says, "Tell her I\'m well." You write that. You both know it is the whole letter.',
      price: 'You write what he says, more or less. Wax is small and he has a great deal to say, and in the end it is the mud and the rain and that he is well. He gives the trader his coin anyway.',
      wrong: 'You write it, and halfway through the wax runs out, and the end of it, the part he cared about, will not go on. He looks at it a long time. Then he gives it to the trader as it is.' },
    listen: { label: 'Find the century\'s clerk, and talk him into writing it properly.',
      clean: 'The clerk is digging like everyone else, and sore about it, and glad of something to do with his hands that is not a spade. He writes it on a proper leaf, in a proper hand, with the greeting the right way round. {man} tells it to him slowly while you hold the lamp. When it is done the clerk reads it back, and {man} turns away for a moment to look at the rain.',
      price: 'The clerk writes it for him, quickly, in the words clerks use. It is a letter. It will do.',
      wrong: 'The clerk says he is not the section\'s scribe and he has blisters on both hands, and goes back to sleep. The trader leaves in the morning. {man} keeps the tablet.' },
  } },
  fear: { text: `The Chauci have not let it go. Since the talks there have been fires along the coast to the east, and a patrol of the auxiliaries did not come back from the dunes, and the word in the camp is that in the spring, with the army on this side of the river, they will come across the water and do what Gannascus used to do, only angrier.

{man} was on the far bank all summer. He knows the creeks. He knows how fast the boats come.

He has started sleeping in his belt. Twice this week the sentries have found him on the rampart at night, not on watch, just standing there looking east at the dark. Tonight it is raining too hard for that, and he is sitting by the door of the hut with his sword across his knees, sharpening it for the third time.`, answers: {
    drill: { label: 'Take him out to the drill ground, rain or not, and work him till he stops.',
      clean: 'You hand him a practice shield and tell him the Chauci will not wait for a dry night. An hour in the rain on the trampled ground behind the huts, till you are both plastered in mud to the eyes and his arm is working instead of shaking. "Tomorrow," he says on the way back, and it is not a question. By the spring he is the best man in the section with a shield in close.',
      price: 'You work him for half an hour in the rain. His hands are steadier at the end of it. The rest of him is still looking east.',
      wrong: 'He goes out with you, and does it, and then stops in the middle of it and asks whether you think he is afraid. You did not think so before. He sees you think it now.' },
    talk: { label: 'Sit down by the door with him, and let him talk.',
      clean: 'You sit down in the wet by the door and say nothing until he does. Then he tells you about the creek at dawn, and the boat coming out of the reeds, and how he still hears the oars. You tell him you hear them too. He puts the whetstone down. That night, for the first time in weeks, he takes his belt off to sleep.',
      price: 'You sit with him a while. He says he does not like the dark on this coast. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up, and goes to his bedding without a word. The whetstone goes on in the dark for a long time.' },
    leave: { label: 'Leave him be. Every man on this river is looking east.',
      ...same('You leave him by the door and go to bed. Every man in this camp looks east at night, and most of them are better at not being seen doing it. He will find his own way through it, or he won\'t. You hear the whetstone as you fall asleep.') },
  } },
  fire: { text: `A dry night, the first in a month. The section has dragged a log out of the canal and got a fire going on the bank with peat, which burns low and red and smells like a smithy, and they sit round it with their feet out and the steam coming off their legs.

Somebody has the legate's words. Everyone in the camp has them by now. When the order came to bring the army back across the river, they say Corbulo read it, and was quiet, and then said: "Happy the Roman generals of old." Nobody knows if it is true. Everybody says it.

From there it goes where it always goes: home, and what every man left there, and whether any of them will ever see it again.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the summer on the coast as if it happened to somebody else: the salt and the fish and the people who live on hills of mud, the eels that got into the bread, the night the tide came into the tent. By the end the whole fire is laughing at itself, and men from the next fire have come over to hear it. In a week the whole cohort is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and somebody tells a better one, about a goose.',
      wrong: 'You start one about the summer, and it is not funny yet, not to men who were there. Somebody says "the creek" and the fire goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm, and who has a debt, and who left home because there was nothing there for him, and who has a son he has never seen. By the time the peat is ash you know the section better than a summer in the mud had taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake they have gone in and the fire is out and the rain has started again.' },
    sleep: { label: 'Leave them to it, and sleep while it is dry.',
      ...same('You leave them to it and sleep in a dry blanket for the first time in a month. The voices go on outside till the rain puts them out. In the morning they are hoarse and grey, and you are the only man in the section who can face the spade.') },
  } },
  sick: { text: `It comes up out of the cut. Everybody knows it does: the water that stands in the canal all night has something in it, and the men who dig the deep end get it first. A shaking fever that comes and goes, and comes back worse.

{man} has had it for four days. This morning he went down into the cut with the others and came up again on his hands and knees. The camp hospital is a long hut at the far end of the works, full, with men lying in the doorway. The surgeon has been once. He said to keep him warm, which is a thing to say in a hut with the rain coming through the roof.

Now it is night, and {man} is shaking so hard his teeth knock, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You put every cloak the section owns over him and a hot stone from the fire at his feet, and you keep the water going into him a sip at a time whenever he will take it, and you keep the rain off him with your own back when the roof gives. Near dawn the shaking stops, and he sleeps. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but the fever comes back twice before the winter, and each time it leaves him a little slower on the bank.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But there is something the fever takes out of him that the spring does not bring back.' },
    surgeon: { label: 'Go down the works to the hospital, and bring the surgeon back.',
      clean: 'You walk the length of the works in the dark and find the surgeon asleep on a bench, and you wake him, and tell it the way a surgeon wants to hear it: how many days, how hot, the teeth, the not knowing. He comes. He gives {man} something bitter in wine and has him moved to the dry end of the hut. {man} lives.',
      price: 'You find the surgeon, and he comes, but by then it is near dawn and he is dead on his feet himself. {man} lives, weaker.',
      wrong: 'You cannot find the surgeon in the dark. In the morning he makes his round as he always would. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's pay came up the river last week, what there was of it after the stoppages. Every man put his share for the burial club in the common bag, and the bag was kept in the strongbox under the hut's one dry corner.

This morning the lock was off and the bag was light.

By noon, on the bank with the spades, the section has worked out who did it. {man} was on the last watch. {man} has been seen talking with the Frisian traders who come to the camp with beer and eels. {man} has new boots. He says he won them at dice.

The section has stopped digging. They are standing round him at the edge of the cut, and the centurion is at the other end of the works, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You make them put the spades down and you go through it a man at a time: who slept where, who had the key, who went out in the night and why. It takes until the light goes. At the end of it the story fits a man from the next hut, who owes the eel-sellers more than his pay, and the bag comes back most of the way to full. The section takes your word after that, about everything.',
      price: 'You hear it all out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and you get it wrong, and in a hut of eight men in the rain everyone knows which way by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the rampart for the whole of the last watch, and you would have seen him go near the hut. It ends there, on the bank. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You walk down the works to the centurion. He comes up the bank with his vine stick and does it his own way, which is short and ugly and finds the money in an hour. The tribune\'s office hears that the section keeps its own order. {man} hears who went down the bank, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him up the bank.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the whole cut. {man} knows who brought him. So does everyone else.' },
  } },
};

export const ROME_NIGHTS: Record<string, Words> = {
  dice: { text: `The section is quartered at Ostia, in a storeroom at the back of a grain warehouse by the river, among the dust and the rats and the smell of wet wheat. After dark the town is wine shops, and the section has found one it likes, behind the timber yard, where the owner keeps a board under the counter and a boy at the door.

Dicing for money is against the law, except at the Saturnalia, which is two months off. Everyone in Ostia knows that. Everyone in Ostia is in a back room somewhere with the dice out. The Emperor himself, they say, plays in his carriage with the board fixed so it will not shake, and has written a book on it.

Tonight {man} has lost his pay to a lighterman from the river, and then a little more that he did not have, and now he says the lighterman has been palming. The lighterman has three friends. The section has you.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You ask for the dice, and the lighterman gives them, because the whole room is watching. You roll them ten times on the counter: honest. Then you watch the lighterman roll, and on the third throw you take his wrist and turn it over, and there is the other pair. The owner throws him out himself. {man} gets his pay back and buys the room a jug with it.',
      price: 'You stand between them till the owner\'s boy comes in with a cudgel and the whole thing stops for fear of the watch. Nobody gets anything back. {man} walks home beside you without a word.',
      wrong: 'You look at the dice and call them honest. They are not, and {man} saw it, and you didn\'t. On the walk back he goes ahead of you, by himself.' },
    laugh: { label: 'Make a joke of it, and get the room laughing.',
      clean: 'You tell the room that if the lighterman plays like that he ought to go and play the Emperor, who will at least put it in his book. The room roars. Even the lighterman laughs. He gives back the money {man} did not have, and keeps the pay, and buys a jug, and by the end of the night he and {man} are arguing about horses like old friends.',
      price: 'You say something about the Saturnalia coming early. A few men laugh, and it is enough to sit everyone down again.',
      wrong: 'You make the joke, and the room laughs, and it is {man} they are laughing at: the soldier who cannot win at dice against a boatman. He goes out into the street and does not come back that night.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count it out on the counter, all of it, with the room watching. The lighterman takes it and goes, a little ashamed of himself. {man} says nothing on the walk home. But in the morning, at the works, when the crane rope parts and a block comes down, it is {man} who pulls you out of the way, and he does it like a man who has been waiting for the chance.') },
  } },
  letter: { text: `In the forum at Ostia there are men with a stool and a box of tablets who will write you a letter for a copper, and read you the one you got, and draw up a contract for a sack of beans. {man} has walked past them every market day all summer.

Tonight he stops you on the stairs of the warehouse.

"I want to tell my mother," he says. "About Rome. She will never see it. I want her to know I saw it: the games, the Emperor going by, the ships, all of it." He has a speech ready. He has been working on it for a month. You can hear it in how he says it.

He cannot write, and he is not going to say it to a stranger with a stool in the forum, in front of the whole market.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You buy a leaf off the scribe in the morning and write it on the warehouse stairs at night by a lamp, with {man} walking up and down saying it. The games, and the boy on the horse that the crowd cheered, and the Emperor going by so close he could have touched the litter, and the two stone arms going out into the sea. "Tell her it is bigger than our whole town," he says. You write it. He reads it back with his finger, not reading, just following.',
      price: 'You write it. It comes out stiffer than he says it, and shorter, and he knows it. It is still a letter from Rome.',
      wrong: 'You write it, and in the morning you see you have got the name of his town wrong, the way a stranger would. He sees it too. He says it doesn\'t matter.' },
    listen: { label: 'Take him to a scribe, and stand by while he says it.',
      clean: 'You find the quietest of the scribes, an old Greek who has written for sailors for thirty years and has heard everything, and you talk him into doing it in the back of a wine shop instead of in the forum. {man} says the whole speech. The scribe writes it well and says nothing, and charges a copper, and at the end he says, "Your mother will keep this." {man} walks back to the warehouse a foot taller.',
      price: 'The scribe writes it in the forum, quick and bored, with the market going past. It is a letter. {man} is glad of it.',
      wrong: 'The scribes are all busy, and then the market is over, and {man} says it can wait. You both know he will not ask again.' },
  } },
  fear: { text: `Since the morning the Empress died the city has been killing people. Not soldiers: senators, knights, the young men who were at the wedding, the friends of the friends. A name is read out in the morning and in the afternoon the man is dead, in his own house, by his own hand if he is lucky. Even at Ostia you hear the names, at the baths, on the quay.

Nobody has come for the section. Nobody has any reason to. That is what {man} keeps saying, to anybody, all day: there is no reason. Nobody has asked him.

At night he does not sleep. He sits on the warehouse stairs with his back to the wall, where he can see the door to the street, and every time feet go by he stops breathing until they have gone.`, answers: {
    drill: { label: 'Take him out to the yard, and work him till he stops listening for feet.',
      clean: 'You take two practice swords and him out into the timber yard by the river, and you work him in the dark among the stacks until he has nothing left to be afraid with. Then you do it again the next night, and the next. "At least this I understand," he says, in the end. By the spring he is quicker with a blade than he has ever been.',
      price: 'You work him for half an hour among the stacks. His hands are steadier. He still sits on the stairs.',
      wrong: 'He does it, and then he throws the sword down in the sawdust and asks you why you think he is afraid. You don\'t answer quickly enough.' },
    talk: { label: 'Sit down on the stairs with him, and let him talk.',
      clean: 'You sit on the stairs beside him and say nothing for a long time. Then he tells you: it is not the names. It is that nobody can tell from the outside whose name is next, and he has never been anywhere before where you could not tell. You tell him that is what the section is for. He sleeps that night with his back to the wall, but he sleeps.',
      price: 'You sit with him. He says a little: that he does not like this city. You say nobody with any sense does.',
      wrong: 'You sit down, and he gets up. "I\'m fine," he says. He sits on the stairs again the next night, alone.' },
    leave: { label: 'Leave him be. Every man in Rome is listening for feet this autumn.',
      ...same('You leave him on the stairs and go up to bed. Every man in this city is listening for feet this autumn, and most of them have more reason than a soldier at the harbour works. He will find his own way through it, or he won\'t.') },
  } },
  fire: { text: `There was a fire in the night three streets over, a bakery and the tenement above it, and the cohort the Emperor keeps here against fires had it out by dawn with buckets and hooks and a line of men to the river. The section went to help, because everyone does. Now it is the next evening and they are sitting on the warehouse roof with a jug, still smelling of smoke, with their feet hanging over the street.

From up here you can see the lamps of the works out on the water, and the dark where the sea is, and the glow in the sky to the north-east that is Rome.

Somebody says this is the furthest any of them has been from home and the nearest any of them will ever be to the middle of the world. Then everybody is talking about home.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them the one about the section\'s first day at the works, when the crane swung the wrong way and put a block of stone through the freedman\'s litter, with the freedman a step out of it, and every time you tell it the block gets bigger and the freedman fatter. By the end the street below is laughing too. The next day the whole of the works has it.',
      price: 'You tell them one about home. It goes down well enough. Then somebody tells a better one, about a mule and a priest.',
      wrong: 'You start one about the city, and it turns, halfway through, into the names that have been read out this month, and nobody wants that. It peters out. Somebody passes you the jug.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly say a word. You hear about every man\'s father and every man\'s girl, who means to go home and who never will, who has a brother in the fleet at Misenum, who came to the legion because a magistrate told him to. By the time the jug is empty you know the section better than a year of marching had taught you, and they know you were listening.',
      price: 'You listen, with the warm roof under you. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake they have gone down and left you on the roof with the gulls.' },
    sleep: { label: 'Leave them to it, and go down to bed.',
      ...same('You leave them on the roof and go down to sleep on the grain sacks. Their voices come down through the tiles half the night. In the morning they are red-eyed and croaking, and you are the only man in the section who can face the crane.') },
  } },
  sick: { text: `Every autumn, the people of Ostia say, the fever comes up from the marshes south of the river, and every autumn it takes the people who were not born here first. This year it has taken half the works.

{man} has had it three days: the cold that shakes him so hard the bench rattles, and then the heat, and then the cold again. Tonight it is the heat, and he is talking to someone who is not in the room.

There are doctors in Ostia, Greeks, with signs over their doors and prices to match. There is a surgeon at the works, who belongs to the freedman in charge of it, and who has more sick men than he can count.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You do what you know: wet cloths when he burns, every blanket when he shakes, water a sip at a time, and the shutters open to let the river air in and closed again when it gets cold. When the heat breaks, near dawn, he sleeps like a child, and when he wakes he looks at you and knows exactly who sat with him.',
      price: 'You sit up with him. He comes through, but the fever comes back every third day for a month, and each time it leaves him slower.',
      wrong: 'You do everything you can think of. He lives. But he comes out of it thinner, and something in him does not come back.' },
    surgeon: { label: 'Go to the works, and get the surgeon to come.',
      clean: 'You find the surgeon at his supper and put it to him in the way a surgeon will listen: the days, the cold and the heat, the third day, the talking. He knows the fever; he has seen a hundred cases this autumn. He comes with a draught and a blanket of his own. {man} lives.',
      price: 'The surgeon says he will come, and comes at midnight, grey with tiredness, and does what he can. {man} lives, weaker.',
      wrong: 'The surgeon is at the freedman\'s house, and the freedman\'s house will not let a soldier in. He comes in the morning on his round. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's money is kept in a box in the storeroom, under the sacks: the burial club, the shares for the jug at the festivals, and the extra the works pay on top of a soldier's pay for hauling stone. More than any of them has ever had in one place.

This morning the box was there and the money was not.

By the time the section is due at the works, they have worked out who it was. {man} came in last. {man} knows a woman in the town who has expensive tastes. {man} paid a wine shop's bill on the quay yesterday, the whole thing, and said he had won at dice.

They are standing round him among the sacks, in the grey light from the door, and nobody is shouting, which is worse.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You send word to the works that the section will be late, and you go through it a man at a time: who came in when, who knew where the box was, who else has a key to the warehouse. The warehouse slave has one. By evening the money is under his floor, most of it. The section takes your word after that, about everything.',
      price: 'You hear it all out. You cannot prove it was him and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and you get it wrong, and the section knows which way you got it wrong by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you, in the wine shop behind the timber yard, until you both came in together. It ends there, among the sacks. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You go to the centurion. He comes down to the warehouse and does it his way, quickly and without kindness, and the money turns up before noon. Word goes up that the section keeps its own order, even here. {man} knows who brought the centurion in, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him in.',
      wrong: 'The centurion deals with it his way, and finds nothing, and has a man flogged in the warehouse yard anyway, with the slaves watching. {man} knows who brought him in. So does everyone else.' },
  } },
};

/** The night's words for chapter 2's posting, if the night falls in one. */
export const CHAPTER2_NIGHTS: Record<string, Record<string, Words>> = { gannascus: GERMANY_NIGHTS, messalina: ROME_NIGHTS };
