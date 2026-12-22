// Chapter 4's nights in camp and its winters (FRAME-chapter4, approved 2026-12-22): the night of
// autumn 52 told where the section spent the year, inside Gorneae under blockade (the posting
// `gorneae`) or in Judaea (`cumanus`), and the winters of 51 and 52 in each. The same nights,
// answers and effects as data.ts NIGHTS; only the words are the place's. Each outcome agrees with
// its effects. Words only.
//
// Any man of the section may be the night's, so none is named but {man}. The night of 52 comes
// before the posting's climax, so no night says how the posting went.
//
// History (docs/HISTORY.md, checked 2026-12-22 in the Perseus translations):
// - Gorneae (Annals 12.46-50): the king went out to treat; the oath sealed in blood from bound
//   thumbs; the knot "fell off"; the king, his wife and their children smothered under heavy
//   clothes; "even the sons of Mithridates were butchered for having shed tears"; Quadratus's
//   council, "any crime in a foreign country was to be welcomed with joy"; Julius Pelignus,
//   procurator of Cappadocia, bribed into crowning Radamistus; Helvidius Priscus sent with a
//   legion, and recalled. What became of the garrison Tacitus does not say: its march out to
//   Cappadocia is judgement.
// - Judaea (Josephus, War 2.239-247; Annals 12.54): Quadratus heard both sides at Tyre; crucified
//   the prisoners at Caesarea; beheaded eighteen at Lydda; sent the high priests and the Samaritan
//   leaders to Rome, and Cumanus and a tribune; Claudius banished Cumanus and sent the tribune back
//   to be dragged round Jerusalem and beheaded (unnamed here: FRAME-chapter4 R5); Felix came.
// - Rome (Annals 12.41-42, 12.56): in 51 Nero took the dress of manhood early and Burrus was made
//   sole prefect of the praetorians; in 52 the tunnel from the Fucine Lake and the sea-fight on it.

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const GORNEAE_NIGHTS: Record<string, Words> = {
  dice: { text: `There is nothing in Gorneae to buy and nothing to spend money on, so the garrison gambles for food. Tonight it is knucklebones in the gatehouse by the light of a lamp burning the last of the oil, and the stake is a day's bread.

{man} has lost three days' bread to a man of the prefect's century, a long-faced Syrian with very quick hands, and now he says the bones are loaded. The Syrian says something about the section that makes his friends laugh.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You pick up the Syrian\'s bones and drop them into the water butt by the door. Two float wrong. Lead. The Syrian gives back the bread, all of it, and some he won from other men, and goes back to his own century. {man} eats a whole day\'s ration on the spot, and grins at you through it.',
      price: 'You make them both sit down and throw the bones over the wall. Nobody gets anything back. {man} goes to bed hungry.',
      wrong: 'You look at the bones and they look like bones to you. The Syrian goes off with {man}\'s bread. {man} says nothing to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the gatehouse laughing.',
      clean: 'You say the only thing in Gorneae worth gambling for is a ride out, and the prefect has already won that. The gatehouse laughs, even the Syrian\'s friends. The Syrian gives back half the bread to be done with it. {man} laughs hardest.',
      price: 'You say something about the bread, and the siege, and the Iberians. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the gatehouse laughs, and the laugh is at {man}, who has lost three days\' bread to a Syrian. He goes out on the wall and stays there all night.' },
    pay: { label: 'Pay his losses yourself, from your own ration.',
      ...same('You count out three days\' bread from your own store onto the board. The Syrian takes it and goes. {man} says nothing then. But for the rest of the siege, whenever there is a cold watch or a dirty job, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `A shepherd has been getting in and out of Gorneae all winter by a goat path the Iberians do not know, and he will take letters down to the plain for a coin each, and swears they will get to Cappadocia, and from there to the sea.

{man} wants to send one. He has a brother in the Third legion in Syria, who he has not seen in twelve years, and he wants to tell him, in case, that he is here, and how it is.

He has a scrap of leather and a burnt stick. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it by the lamp. He tells you about the fortress, and the king in his tall hat, and the Iberians in their thousands at the foot of the hill, and the cold, and the bread. At the end he says, "Tell him I\'m holding the wall." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The leather is small, and in the end it is the cold and the bread and that he is well. The shepherd takes it anyway.',
      wrong: 'You write it, and the burnt stick smears, and by the morning the half of it that mattered is a grey blur. He sends it anyway.' },
    listen: { label: 'Find the garrison\'s clerk, and talk him into writing it properly.',
      clean: 'The garrison\'s clerk has nothing to do but count the dwindling stores, and he is glad of the work. He writes it on a proper tablet in a proper hand. {man} tells it slowly while you hold the lamp. When it is done the clerk reads it back, and {man} goes out on the wall for a while.',
      price: 'The clerk writes it, quickly, in the words clerks use. It is a letter. It will do.',
      wrong: 'The clerk is the prefect\'s, and says he will not write letters that go out of the fortress by goat paths, and goes to tell the prefect about the goat path.' },
  } },
  fear: { text: `It is the hunger. Every man in Gorneae is hungry, and every man can count, and the stores will not last the winter, and everyone knows what the prefect is saying in the north tower about how it could all be over tomorrow.

{man} has stopped sleeping. He sits up at night by the embers with his cloak round him, and when you ask, he says he is listening for the Iberians on the wall. But he is not. He is thinking about what happens to a garrison that holds out too long, when the gate opens at last.

Tonight he is sitting by the embers again.`, answers: {
    drill: { label: 'Take him up on the wall, and work him till he stops thinking.',
      clean: 'You take him up on the wall in the cold and set him to the drill you did before the Iberians came: the ladder, the push, the walkway, again and again, until he is sweating in the frost and his mind is on his feet. "They tried it once," he says at the end. "They\'ll not try it again." And he sleeps.',
      price: 'You work him on the wall for half an hour. His hands are warmer. The rest of him is still counting.',
      wrong: 'You take him up on the wall and he stops in the middle of the drill and looks down at the Iberian fires and asks you, quietly, whether the prefect is going to sell them. You do not have an answer he wants.' },
    talk: { label: 'Sit by the embers with him, and let him talk.',
      clean: 'You sit down and wait. He tells you: the hunger, the counting, what happens to garrisons. You tell him what you know about the north tower, some of it. He listens. "So it\'s not us that\'s being sold," he says. "It\'s the old man." You say yes. He thinks about that for a long time. Then he lies down.',
      price: 'You sit with him a while. He says he does not like the counting. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up and goes to his blanket, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man in Gorneae is counting.',
      ...same('You leave him by the embers and go to sleep. Every man in the fortress is counting the bread, and most of them are better at not being seen doing it. He will find his own way through, or he won\'t.') },
  } },
  fire: { text: `The king has sent down a jar of wine to the garrison, the last but one in his cellar, and the section has its share in a pot by the brazier in the gatehouse. It is not good wine. It is the best thing any of you has tasted since the autumn.

Somebody has heard, from a man in the king's household, that the Iberians have a custom when they make a treaty: they bind their thumbs together until the blood comes, and prick them, and drink each other's blood. Nobody believes it. Somebody else says the Armenians eat their horses with the hair on.

From there it goes where it always goes: home, and how far it is.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the soldier who was sent to the end of the world to hold a wall for a king, and held it so well that the king forgot he had ever been anywhere else. It is not much of a story, but you tell it well, and the end lands, and the gatehouse laughs so hard the watch comes in to see. In a month the whole garrison is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and somebody tells a better one, about a pig.',
      wrong: 'You start one about the siege, and it is not funny, not yet, not here. Somebody says "the north tower" and the gatehouse goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm and who has a debt and who has a son, and who is afraid of the prefect and who is afraid of the Iberians and who is afraid of nothing but the dark. By the time the wine is gone you know the section better than a year has taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the brazier is out and they have all gone, and the cold has got into your bones.' },
    sleep: { label: 'Leave them to it, and sleep while you are warm.',
      ...same('You leave them to it and sleep, warm for the first time in a month. The voices go on till the wine runs out. In the morning they are grey and stiff, and you are the only man in the section who can face the wall.') },
  } },
  sick: { text: `It came with the hunger, as it always does: a flux that empties a man and goes on emptying him. Half the garrison has had it. The king's physician, a Greek, says it is the cistern, which is low and green, and there is no other water.

{man} has had it for three days. Tonight he cannot keep water down, and he is shaking under every cloak the section owns, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You boil the cistern water and let it cool, and put salt in it from the king\'s own store, which you beg off the chamberlain, and you get it into him a sip at a time all night. Near dawn he keeps it down. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but it comes back twice before the spring, and each time he is a little slower to get up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But something goes out of him that the spring does not bring back.' },
    surgeon: { label: 'Go up to the king\'s house, and bring the Greek physician.',
      clean: 'You go up to the king\'s house in the dark and wake the Greek physician, and tell it to him the way a physician wants to hear it. He comes, grumbling, with a bag of dried herbs and a little honey from the king\'s table. {man} lives.',
      price: 'You bring the physician, but by then it is near dawn and he is sick himself. {man} lives, weaker.',
      wrong: 'The king\'s guards will not let a soldier into the king\'s house at night. In the morning the physician makes his round as he always would. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's stores for the week, what there is of them, were kept in a sack in the corner of the gatehouse. This morning the sack was light: two days' bread gone.

By noon the section has worked out who did it. {man} had the last watch. {man} has been seen talking to a woman of the king's household, who has been seen with new bread.

The section has stopped work. They are standing round him on the wall, and the centurion is in the king's house, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who knew where the sack was, who went out and why. It takes until dark. At the end it fits a man of the prefect\'s century, who has been selling bread to the king\'s women for silver, and the bread comes back, most of it. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a fortress this size everyone knows which way by the end of the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the wall for the whole of the last watch. It ends there. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You bring Casperius down from the king\'s house. He does it his way, which is short and ugly and finds the bread in an hour, under a loose stone in the next stretch of wall. The garrison hears that the section keeps its own order. {man} hears who brought the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him down.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the garrison. {man} knows who brought him. So does everyone else.' },
  } },
};

export const JUDAEA_NIGHTS: Record<string, Words> = {
  dice: { text: `The section is quartered in the Antonia, the fortress on the corner of the Temple courts, in a long room that smells of every garrison that has ever slept in it. The cohorts of Caesarea have the rooms on either side, and they gamble all night, and tonight they have come in to gamble with the Romans.

{man} has lost his pay, and a month of it in advance, to a Sebastene with a gold tooth, and now he says the dice are weighted. The Sebastene says something about Romans in Greek that makes his friends laugh.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You take the dice and roll them twenty times on the floor, in front of everyone. Sixes, more than there should be. The Sebastene gives back the money and says his cousin made them, and maybe he did. He goes back to his own room. {man} counts his money twice, and grins at you.',
      price: 'You make them both sit down and throw the dice out of the window into the court. Nobody gets anything back. {man} lies awake a long time.',
      wrong: 'You roll the dice a few times and say they look honest to you. The Sebastene goes off with {man}\'s money. {man} says nothing to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the room laughing.',
      clean: 'You say the only honest thing in Judaea is the dust, and that only because nobody can sell it. The room laughs, both sides of it. The Sebastene gives back half to be done with it. {man} laughs hardest.',
      price: 'You say something about the heat and the dice and the cohorts. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the room laughs, and the laugh is at {man}. He goes out onto the wall and stays there all night, looking down at the Temple courts.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count the silver out onto the floor. The Sebastene takes it and goes. {man} says nothing then. But for the rest of the year, whenever there is a hot watch or a dirty job, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `A ship is going from Caesarea to Italy at the end of the sailing season, and the master will take letters for a coin each.

{man} wants to send one. His father has a farm, or had, and {man} has not written since he joined, and this year, in Jerusalem, at the Passover, he has decided that he wants his father to know he is alive.

He has a strip of papyrus he bought in the market at Caesarea, and a reed. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it in the long room. He tells you about the city of gold on its hill, and the Temple that is bigger than anything in Rome, and the crowds at the feast, and the heat. He does not tell you about the stair. At the end he says, "Tell him I\'m well." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The papyrus is small, and in the end it is the heat and the city and that he is well. He gives the master his coin anyway.',
      wrong: 'You write it, and spill the ink over the end of it, the part he cared about. He sends it as it is.' },
    listen: { label: 'Find a scribe in the market, and talk him down to a price.',
      clean: 'There is a scribe in the lower city who writes Latin for soldiers, and you talk him down to a price {man} can pay, and stand over him while he does it. {man} tells it slowly and the scribe reads it back, and {man} goes out for a while to look at the walls.',
      price: 'The scribe writes it, quickly, in the words scribes use for soldiers\' fathers. It is a letter. It will do.',
      wrong: 'No scribe in the lower city will write for a soldier of the Antonia, this year. The ship sails. {man} keeps the papyrus.' },
  } },
  fear: { text: `It is the stair. {man} was on the stair at the Passover, and saw what happened on it, and has not been right since. He does not sleep. When the section goes down through the Temple courts on patrol, he walks with his shield up and his eyes on the crowd, and twice now he has nearly drawn on a man who came too close.

Tonight there is a crowd in the court below the Antonia, singing, for some feast or other, and he is standing at the window, white, listening.`, answers: {
    drill: { label: 'Take him down to the court, and drill him in it till he stops.',
      clean: 'You take him and four others down into the empty court after the crowd has gone, and drill the thing you drilled at Caesarea: shields in, no blades, move people without stopping them. Again and again, in the dark, on the stones where it happened. "It\'s only a court," he says at the end. And he sleeps.',
      price: 'You drill him for half an hour in the court. His hands are steadier. The rest of him is still on the stair.',
      wrong: 'You take him down into the court, and he stops at the foot of the stair and will not go further, and you have to bring him back up.' },
    talk: { label: 'Stand at the window with him, and let him talk.',
      clean: 'You stand with him and wait. Then he tells you: the stair, the noise, a child he could not get to. You tell him you saw it too. He asks if you dream about it. You say yes. He thinks about that for a long time. Then he goes to his blanket.',
      price: 'You stand with him a while. He says he does not like the crowds. You say nobody does. It is something.',
      wrong: 'You stand with him, and he goes to his blanket without a word, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man in the Antonia saw it.',
      ...same('You leave him at the window and go to bed. Every man in the Antonia saw what happened at the Passover, and most of them are better at not being seen thinking about it. He will find his own way through it, or he won\'t.') },
  } },
  fire: { text: `A cool night at last, on the roof of the Antonia, with the whole city below in the starlight and the Temple shining on its platform like a thing made of ice. The section has a brazier going and a skin of the local wine, which is strong and sweet, and they sit round it with their feet out.

Somebody has heard, from a man of the cohorts, that the Jews' God lives in a room in the middle of the Temple that is empty, with nothing in it at all, and that only one man goes in, once a year. Nobody believes it. Somebody else says the Samaritans have their own temple on a mountain, and their own God, who is the same God, and that this is why they hate each other.

From there it goes where it always goes: home, and the gods there.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the soldier who went into every temple from Britain to Judaea looking for a god who would listen to a soldier, and found the empty room at last, and sat down in it, and was the first man in a thousand years to be told to get out in Aramaic. It is not much of a story, but it lands, and the roof laughs. In a month the whole cohort is telling it, wrong.',
      price: 'You tell them one about home. It goes down well enough, and somebody tells a better one, about a goat.',
      wrong: 'You start one about the Passover, and it is not funny, not here, not yet. Somebody says "the stair" and the roof goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear who has a farm and who has a debt and who has a girl in Caesarea, and who believes in the Jews\' empty room and who does not. By the time the wine is gone you know the section better than a year has taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the brazier is out and they have all gone in.' },
    sleep: { label: 'Leave them to it, and sleep while it is cool.',
      ...same('You leave them to it and sleep, cool for the first time in a month. The voices go on till the wine runs out. In the morning they are grey and hoarse, and you are the only man in the section who can face the patrol.') },
  } },
  sick: { text: `It comes up out of the lower city in the summer, the old soldiers say, every summer: a fever that burns a man and leaves him, and comes back.

{man} has had it for four days. The surgeon of the cohorts is at Caesarea with the procurator. Tonight {man} is burning, and talking to people who are not there, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You keep him cool with wet cloths from the cistern, and get water into him a sip at a time all night, and keep the flies off him. Near dawn the fever breaks, and he sleeps. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but the fever comes back twice before the winter, and each time he is a little slower to get up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But the fever takes something out of him that does not come back.' },
    surgeon: { label: 'Go down into the city, and bring back a physician.',
      clean: 'There is a Jewish physician in the upper city who treats anyone, and you go down in the dark and knock on his door, and he comes, because he is that kind of man. He gives {man} something bitter and sits with him till dawn, and will not take your money. {man} lives.',
      price: 'You find a physician, but he will only come at dawn. {man} lives, weaker.',
      wrong: 'No physician in the city will open his door to a soldier of the Antonia, this year. In the morning {man} is still alive. But the night has cost him.' },
  } },
  theft: { text: `The section's pay came up from Caesarea last week. Every man put his share for the burial club in the common bag, and the bag was kept in a chest in the long room.

This morning the lock was off and the bag was light.

By noon the section has worked out who did it. {man} had the last watch. {man} has been seen in the lower city with a girl who sells figs, and she has new earrings.

The section has stopped work. They are standing round him in the long room, and the centurion is with the tribune, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who had the key, who went out and why. It takes until dark. At the end it fits a man of the cohorts from the next room, who has been losing at dice to the Sebastenes, and the bag comes back most of the way to full. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a room this size everyone knows which way within the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the wall for the whole of the last watch. It ends there. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Take it to the centurion, and let him deal with it.',
      clean: 'You bring the centurion down. He does it his way, which is short and ugly and finds the money in an hour, in the next room, in a Sebastene\'s boot. The tribune hears that the section keeps its own order. {man} hears who brought the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who brought him.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the whole Antonia. {man} knows who brought him. So does everyone else.' },
  } },
};

export const CHAPTER4_NIGHTS: Record<string, Record<string, Words>> = { gorneae: GORNEAE_NIGHTS, cumanus: JUDAEA_NIGHTS };

/** The winters of 51 and 52 in chapter 4's postings. */
export const CHAPTER4_WINTERS: Record<string, Record<number, string>> = {
  gorneae: {
    51: `Winter in Gorneae. The snow comes down off the mountains in a week and shuts the valley, and the Iberian camp at the foot of the hill becomes a town of smoke and huts, and nobody goes anywhere.

Inside the walls the garrison counts the bread. The king's household eats its horses, one a week, and sends some down to the garrison, which is the king's way of saying he knows who is holding his wall. The prefect does not eat horse. The prefect has stores of his own in the north tower.

News comes in by the shepherd's goat path, months late: that in Rome the Emperor's wife's son has put on the dress of a man two years early, and been named prince of the youth, and that the guard has a new prefect, one man instead of two, called Burrus. The garrison does not know what any of it means. Nobody in Gorneae has an opinion about Rome that matters this winter.`,
    52: `Winter in Cappadocia. The garrison marched out of Gorneae in the autumn, with its arms and its baggage, under the Iberians' safe conduct, past the grove.

You know what happened in the grove. Everyone in the garrison knows; the Armenians made sure of that. The king went out to make peace with his son-in-law, and swore the oath of their people with him, their thumbs bound together until the blood came. Then the knot slipped, or was made to slip, and the king was thrown down and chained, and dragged. Radamistus had sworn not to use sword or poison on him, and kept his oath: the king and his wife and their little children were smothered under heavy clothes. When the king's sons wept for him, they were killed too.

Later the news comes down from Antioch. The governor of Syria knew, and called his council, and his council said that any crime among foreigners was welcome, and that Radamistus hated was better for Rome than Radamistus glorious, and the governor agreed. The procurator of Cappadocia went up to Armenia with an army and came back having crowned Radamistus himself, for a price. A legate called Helvidius Priscus was sent with a legion to put things right, and was called back before he could.

The prefect, Caelius Pollio, is in Antioch. Nobody has asked him anything.`,
  },
  cumanus: {
    51: `Winter at Caesarea. The sea closes, and the harbour empties, and the procurator stays in his palace on the rocks and gives dinners.

Nobody in the cohorts talks about the Passover. In the city they talk about nothing else. The Jews of Caesarea do not look at the soldiers in the street now; they look past them, at the wall behind, as if the soldiers were not there. The Greeks of Caesarea think this is very funny.

News comes in on the last ship from Italy: that the Emperor's wife's son has put on the dress of a man two years early, and been named prince of the youth, and that the guard has a new prefect, one man instead of two, called Burrus. The procurator's secretary explains it to anyone who will listen. It means, he says, that the boy will be Emperor. Nobody in the cohorts cares who will be Emperor. Nobody in Judaea thinks it will make any difference.`,
    52: `Winter at Caesarea, after it all. The governor of Syria came down in the autumn and heard both sides, and then crucified every man Cumanus had taken alive, on the road outside the city, where the section marched past them every morning for a month.

At Lydda he beheaded eighteen more. He sent the high priests to Rome, and the Samaritan elders, and the procurator himself, and a tribune of the cohorts with him. Before the winter is out the news comes back: the Emperor heard it all, with a Jewish king at his elbow speaking for the Jews, and found for them. The Samaritan leaders are to die. Cumanus is banished. The tribune is to be sent back to Jerusalem in chains and dragged round the city, and beheaded in front of the people he wronged.

In Rome, they say, the Emperor has drained a lake, or tried to, and held a sea-fight on it with nineteen thousand men. In Caesarea there is a new procurator, a freedman's brother, called Felix.`,
  },
};
