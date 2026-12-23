// The garrison years' nights in camp and winters (FRAME-garrison G3, G7, G8; approved
// 2026-12-23): six nights on the Welsh march, in the frontier forts, and the winters of 53-56. The
// same nights, answers and effects as data.ts NIGHTS; only the words are the place's. Each
// outcome agrees with its effects. Any man of the section may be the night's, so none is named but
// {man}. Words only.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations):
// - Annals 12.40: Didius Gallus; the legion under Manlius Valens beaten by the Silures before he
//   came; Didius "burdened with years and covered with honours" acting through his officers.
// - Annals 12.66-69: Claudius dead on 13 October 54, poisoned, "writers of the time" said, in
//   mushrooms; Nero hailed by the guard and promised a donative; Claudius made a god.
// - Annals 13.6-8: at the end of 54 the Parthians in Armenia; Corbulo given the war.
// - Annals 13.15-17: Britannicus poisoned at dinner in 55, buried the same night in a storm.
// - Annals 14.31: the temple to the Divine Claudius at Camulodunum, "a citadel, as it seemed, of
//   perpetual tyranny"; priests who "had to squander their whole fortunes". When it was begun is
//   not told: showing it rising in 55-56 is judgement.

type Lines = { label: string; clean: string; price: string; wrong: string };
type Words = { text: string; answers: Record<string, Lines> };
const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const GARRISON_NIGHTS: Record<string, Words> = {
  dice: { text: `Rain on the roof of the barrack block, the third night running, and nothing to do on the Welsh march in the rain but dice. The game is in the end room, where the roof leaks least, and half the century is in it.

{man} has lost a month's pay to a man of the second century, a big Thracian with a soft voice who has been winning all winter, and now {man} says the dice are shaved. The Thracian says the section has been abroad so long it has forgotten how a legion plays.

{man} stands up. So does everyone else.`, answers: {
    settle: { label: 'Settle it, as the man the section listens to.',
      clean: 'You take the dice and put them on the edge of the table and spin them, one after the other, in front of the whole room. One of them always falls the same way. The Thracian gives back the month\'s pay, and another man\'s, and goes back to his own century to explain himself. {man} buys the room a jar.',
      price: 'You make them both sit down and you put the dice in the brazier. Nobody gets anything back. {man} goes to bed with nothing.',
      wrong: 'You look at the dice and they look like dice to you. The Thracian goes off with {man}\'s pay. {man} says nothing to you about it, then or ever.' },
    laugh: { label: 'Make a joke of it, and get the room laughing.',
      clean: 'You say the section has been abroad so long it learned to lose in five languages, and the Thracian is welcome to try his dice in any of them. The room laughs, the Thracian too. He gives back half to be done with it. {man} laughs hardest.',
      price: 'You say something about the rain and the dice and the Thracian\'s mother. A few men laugh. It is enough to get them sitting down.',
      wrong: 'You make the joke, and the room laughs, and the laugh is at {man}, who has been abroad and come home and lost his pay to a Thracian. He goes out in the rain and stays out.' },
    pay: { label: 'Pay his losses yourself, and end it.',
      ...same('You count the money out on the table. The Thracian takes it and goes. {man} says nothing then. But for the rest of the winter, whenever there is a wet watch or a dirty job, he is the first man to it, and he does not say why.') },
  } },
  letter: { text: `The despatch rider goes east to Camulodunum every month, and from there letters go to the coast and over the sea, and the clerk will put a man's letter in the bag for a coin.

{man} wants to send one. He has had a letter himself, the first in years, from a sister in Italy who has found out where he is. She has married, and has two boys, and one of them is called after him. He wants to write back.

He has a tablet and a stylus he borrowed. He cannot write.`, answers: {
    write: { label: 'Write it for him, as he says it.',
      clean: 'You write it in the end room by the lamp. He tells you about the forts and the rain and the hills, and the East, which he has never told anyone at home, and the men he has lost. At the end he says, "Tell the boy his uncle is a soldier." You write it. You both know it is the whole letter.',
      price: 'You write what he says. The tablet is small, and in the end it is the rain and the forts and that he is well. He gives the clerk his coin anyway.',
      wrong: 'You write it, and the wax is soft in the warm room and the half that mattered smears in the bag. He never knows. You do.' },
    listen: { label: 'Talk the legion\'s clerk into writing it properly.',
      clean: 'The legion\'s clerk is a bored freedman who likes the section\'s stories, and he writes it on proper tablets in a proper hand for the price of one of them. {man} tells it slowly. When it is done the clerk reads it back, and {man} goes out in the rain for a while.',
      price: 'The clerk writes it, quickly, in the words clerks use for sisters. It is a letter. It will do.',
      wrong: 'The clerk takes the money and loses the tablets. {man} finds out in the spring, when no answer comes.' },
  } },
  fear: { text: `It is the quiet. {man} came through six years abroad without a mark you could see, and now, on the frontier, where nothing happens, he cannot sleep. He sits up at night by the embers with his cloak round him, and when you ask him he says it is the hills: the Silures are in the hills, and you never see them until they are in the camp.

But it is not the hills. It is everything that happened in the East, coming back now there is time for it.

Tonight he is sitting by the embers again.`, answers: {
    drill: { label: 'Take him out on the rampart, and work him till he stops thinking.',
      clean: 'You take him up on the rampart in the dark and run the drill you have run since the Rhine, step and shield and step, until he is sweating in the cold and his mind is in his feet. "Nothing ever happens here," he says at the end. You tell him that is the point of here. He sleeps.',
      price: 'You work him on the rampart for half an hour. His hands are warmer. The rest of him is still in the East.',
      wrong: 'You take him up on the rampart and he stops in the middle of the drill and looks out at the dark hills and asks you whether you ever dream about it. You do not answer, and that is an answer.' },
    talk: { label: 'Sit by the embers with him, and let him talk.',
      clean: 'You sit down and wait. Then he tells you: a man he saw die, years ago, abroad, and what he did and did not do about it. You tell him one of your own. He listens. "So it\'s not just me," he says. You say no. He thinks about that for a long time. Then he lies down.',
      price: 'You sit with him a while. He says he does not like the quiet. You say nobody does. It is something.',
      wrong: 'You sit down, and he gets up and goes to his blanket, and you hear him all night, turning over.' },
    leave: { label: 'Leave him be. Every man here brought something home.',
      ...same('You leave him by the embers and go to sleep. Every man in the section brought something home from the East, and most of them are better at not being seen carrying it. He will find his own way through, or he won\'t.') },
  } },
  fire: { text: `A clear night at last, and cold, and the section has a fire going outside the barrack block and a skin of the British beer, which is thin and sour and the best thing on the march. The men who have never been abroad have come over to listen to the men who have.

Somebody wants to know if it is true that the Armenians drink blood when they swear, and that the Jews' God lives in an empty room. Somebody who was there says it is all true, and worse. Somebody else says the Silures eat their prisoners, which is a lie, and everyone knows it, and enjoys it.

From there it goes where it always goes: home, and whether any of them will ever see it.`, answers: {
    story: { label: 'Tell them one of yours.',
      clean: 'You tell them about the soldier who walked from one end of the world to the other and back, and came home to find his legion had forgotten his name and his dog had not. It is not much of a story, but you tell it well, and the end lands, and the fire laughs so hard the watch comes over. In a month the whole legion is telling it, wrong.',
      price: 'You tell them one about the East. It goes down well enough, and somebody tells a better one, about a camel.',
      wrong: 'You start one about the East, and it is not funny, not to the men who were there. Somebody says a name and the fire goes quiet. You let it go.' },
    listen: { label: 'Keep quiet, and listen to theirs.',
      clean: 'You hardly speak all night. You hear what the new men think of the section, and what they have heard, and what the old men tell them, which is not always what happened. By the time the beer is gone you know the section and the men round it better than six years taught you, and they know you were listening.',
      price: 'You listen, warm for once, half asleep. You hear a few things you did not know.',
      wrong: 'You listen and doze, and when you wake the fire is out and the frost is on your cloak.' },
    sleep: { label: 'Leave them to it, and sleep while you are warm.',
      ...same('You leave them to it and sleep, warm for once. The voices go on till the beer runs out. In the morning they are grey and stiff, and you are the only man in the section who can face the patrol.') },
  } },
  sick: { text: `It comes up off the river every autumn, the old men of the fort say: a fever that shakes a man and burns him and leaves him, and comes back.

{man} has had it for three days. The surgeon is at the next fort up the valley with the cohort that is building it. Tonight {man} is burning, and talking to people who are not there, some of them in languages he picked up abroad, and he does not know where he is.`, answers: {
    nurse: { label: 'Sit up with him through the night, and nurse him yourself.',
      clean: 'You keep him cool with water from the well and get it into him a sip at a time all night, and keep him covered when the shaking comes. Near dawn the fever breaks, and he sleeps. When he wakes he knows your name, and he does not forget who was there.',
      price: 'You sit up with him. He comes through, but the fever comes back twice before the spring, and each time he is a little slower to get up.',
      wrong: 'You do everything you know how to do, and it is not enough, or nothing would have been. He lives. But something goes out of him that the spring does not bring back.' },
    surgeon: { label: 'Ride up the valley in the dark, and bring the surgeon.',
      clean: 'You take a horse from the lines and ride up the valley road in the dark, which is a thing nobody does on the Welsh march, and bring the surgeon back behind you on the same horse, cursing. He has the bark that brings a fever down. {man} lives.',
      price: 'You bring the surgeon, but by then it is near dawn. {man} lives, weaker.',
      wrong: 'The gate guard will not let a man ride out at night on this frontier, and he is right. In the morning the surgeon comes down as he would have anyway. {man} lives, but the night has cost him.' },
  } },
  theft: { text: `The section's money for the burial club is kept in a box under the floor of the end room, and only the section knows where. This morning the floor board was up and the box was light.

By noon the section has worked out who did it. {man} had the last watch. {man} has been seen in the village outside the fort with a British girl, and the girl has a new bronze brooch.

The section has stopped work. They are standing round him in the end room, and the centurion is at the other fort, and nobody is saying anything at all.`, answers: {
    judge: { label: 'Hear it out properly, and judge it yourself.',
      clean: 'You go through it a man at a time: who slept where, who knew about the board, who went out and why. It takes until dark. At the end it fits one of the new men, who has been losing at dice to the Thracian, and the money comes back, most of it. The section takes your word after that, about everything.',
      price: 'You hear it out. You cannot prove it was him, and you cannot prove it was not, and you say so. {man} is cleared. He knows you did not take his word for it.',
      wrong: 'You hear it out and get it wrong, and in a fort this size everyone knows which way within the week.' },
    alibi: { label: 'Say he was with you that night.',
      ...same('You say he was with you on the rampart for the whole of the last watch. It ends there. {man} looks at you as if he cannot work out what you are. The centurion, who hears everything sooner or later, looks at you too, in a different way.') },
    report: { label: 'Wait for the centurion, and let him deal with it.',
      clean: 'The centurion comes back and does it his way, which is short and ugly and finds the money in an hour, in one of the new men\'s boots. The legion hears that the section keeps its own order. {man} hears who waited for the centurion, and does not forget it.',
      price: 'The centurion deals with it his way. Whatever the truth was, {man} knows who waited for him.',
      wrong: 'The centurion deals with it his way, finds nothing, and has a man beaten anyway, in front of the cohort. {man} knows who waited for him. So does everyone else.' },
  } },
};

/** The winters of 53-56, on the Welsh march. */
export const GARRISON_WINTERS: Record<number, string> = {
  53: `Winter on the Welsh march. The snow comes down off the hills and shuts the passes, and the Silures go home to their valleys, and the legion goes into its forts and stays there.

The men who were here before the section came back tell you what you missed. The legion that was beaten by the Silures while the province had no governor, under a legate called Manlius Valens: how many it lost, which depends on who is telling it. The new governor, Didius Gallus, who came out in a hurry and drove them off, and has not been seen on the frontier since. He is old, they say, and has had every honour Rome can give, and does not need another. He sends his officers.

There is talk of trouble in the north, among the Brigantes, between the queen and her husband. Nobody on the Welsh march thinks it will come to anything.`,
  54: `Winter on the Welsh march, and the news comes up the road from Camulodunum in the middle of it, a month old: the Emperor is dead.

He died in October, at the palace, of a fever, the despatch says. The men who come up with the despatch say something else: that his wife gave him mushrooms, and when the mushrooms did not finish him, a feather down his throat, and that his own son was kept in his rooms while the guard hailed the stepson. The stepson is Emperor now. He is seventeen. The guard has been promised a gift of money, and the legions have been promised nothing, and the old Emperor has been made a god.

He was the Emperor who came to Britain in 43, to see Camulodunum taken. Some of the section saw him. They do not know what to feel about it, and so they feel nothing, and get drunk.

Later news, from the East: the Parthians are in Armenia again, and Domitius Corbulo has been sent to take it back.`,
  55: `Winter on the Welsh march, after the queen's war. The cohorts that went north came back in the autumn with their wounded, and the queen still has her throne, and her husband still wants it, and nobody thinks it is over.

The news from Rome comes up the road in the snow: the old Emperor's son, Britannicus, is dead. He fell down at dinner, the despatch says, of the falling sickness he had had from a child. He was buried the same night, in a storm. The men who come up with the despatch say nothing about it at all, which says more than talking would.

He was not yet fourteen. The section swore to his father in 43. On the first of January they swore to the boy who, men say, poisoned him a few weeks later. Nobody on the Welsh march knows, and nobody asks.`,
  56: `Winter on the Welsh march, the fourth. The section has been home long enough now to be part of the furniture of the legion: known, a little envied, given the hard jobs and the good ones.

In Camulodunum the temple of the god Claudius is going up, and the Britons of the colony's country are paying for it. Every year a few of their chief men are made its priests, which is an honour, and must pay for its sacrifices and its games out of their own fortunes, which ruins them. The veterans in the colony think this is very funny.

The governor is old and is going home. In the spring, they say, a new one will come, a man with a name for war. And in the spring, too, there is a letter for the section from the patron, with an offer in it, from the other end of the world.`,
};
