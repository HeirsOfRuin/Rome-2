// Chapter 4's Armenia (FRAME-chapter4 A2, A4, A5, A7; approved 2026-12-22): the briefing at
// Antioch and its edges, the footing of 51 inside Gorneae, the three ways of 52, the night
// Casperius leaves, the credit and the posting's end. The same answers and effects as data.ts
// BRIEF, EDGE, INTO and STEPS; only the words are the place's. Words only.
//
// History (docs/HISTORY.md, Annals 12.44-48, checked 2026-12-22): Mithridates of Armenia, brother
// of Pharasmanes of Iberia, held Armenia "with our powerful support"; Radamistus, Pharasmanes's
// son, lived at his uncle's court and turned the nobles, then invaded; the king shut himself in
// Gorneae with a garrison under the camp-prefect Caelius Pollio and the centurion Casperius; the
// walls held and the Iberians blockaded; Radamistus tried to bribe the prefect; Casperius protested,
// got a truce and left to stop Pharasmanes or tell Ummidius Quadratus, governor of Syria; the
// prefect "had seduced one of the king's concubines". Tacitus tells it all in 51; the game spreads
// the blockade over the winter of 51-52 (judgement, as chapter 3 spread the Bosporan war). The
// briefing officer, the Armenian lord Vahan, the cistern and every path are invented.

type Lines = { label: string; clean: string; price: string; wrong: string };
type PlanLines = { text: string; answers: Record<string, Lines> };
type EdgeLines = Lines & { opened: string };

/** The briefing, spring 51, at Antioch. */
export const BRIEF_ARMENIA: PlanLines = { text: `Antioch is the biggest city the section has ever seen, bigger than any of them believed a city could be: a street of columns four miles long, lit at night, and more languages in it than there are in the army. The governor of Syria keeps his court here, and four legions within call.

The man who briefs you is a tribune of the governor's staff, an Italian with soft hands and very good Greek, who does not ask you to sit down. "Armenia," he says, "is a kingdom Rome gave to a king called Mithridates, and his brother's son has come over the mountains from Iberia to take it off him. The king has shut himself up in a fortress called Gorneae with a garrison of ours, under a camp-prefect called Caelius Pollio."

He pauses on the name. "The king has asked for more men. You are more men. You will go up through Cappadocia and into the fortress before the Iberians close the road, and you will reinforce the garrison." He looks at you for a while, as if deciding something. "And you will keep your eyes open, inside the walls. The governor has heard things about the prefect. The governor would like to know whether they are true, and he would like to know before anything is done that cannot be undone."

Your orders: {official} How do you make ready?`, answers: {
  ground: { label: 'Learn the fortress and the road: every report there is of Gorneae and the passes to it.',
    clean: 'There is a plan of Gorneae in the governor\'s archive, drawn by the engineer who rebuilt its walls twenty years ago, and you find it, and copy it, and learn it: the gate, the cistern, the tower at the north angle, the place on the east where the ditch was never finished. And the road up through Cappadocia, pass by pass. The tribune looks at your copy and has it copied again.',
    price: 'You find an old account of the road, and a little about the fortress. The walls, at least. What is inside them you will see when you get there.',
    wrong: 'The plan you find is of a different fortress with a similar name, and you learn it very thoroughly, and it is of no use to anyone.' },
  guide: { label: 'Find an Armenian in Antioch who knows the king\'s court, and will go up with you.',
    clean: 'There is an Armenian lord in exile in Antioch called Vahan, who left the court three years ago after a quarrel with the king and would like very much to be back in it. He knows everyone at Mithridates\'s court, and which of them have been talking to Radamistus, and he will come with you for the chance of being useful.',
    price: 'You find an Armenian trader who has sold horses at the king\'s court. He knows faces, if not hearts.',
    wrong: 'The Armenian you find knows everybody at the king\'s court, and talks about it in every wine shop on the colonnade, including the ones where the Iberian king\'s agents drink.' },
  ready: { label: 'Drill the section on walls: the ladder, the parapet, the gate.',
    clean: 'There is an old fort in the hills behind the city with a wall still standing, and you take the section up there every day for a month and drill them on it: who stands where on a parapet, how to push a ladder off, how to hold a walkway a pace wide with a drop on one side. By the end they could hold a wall in their sleep.',
    price: 'You drill them on a wall, for a while. They learn where to stand.',
    wrong: 'A man of the section falls off the old wall on the second day and breaks his leg, and after that the rest go up the ladders as if they expected the wall to fall down.' },
} };

/** The briefing's edges, opened by a clean answer, offered at the steps. */
export const EDGE_ARMENIA: Record<string, EdgeLines> = {
  scouted: { label: 'Use the engineer\'s plan: the unfinished ditch, the cistern, the north tower.', clean: 'You know the fortress better than the men who have lived in it for a year, and it shows.', price: 'The plan is twenty years old; most of it holds.', wrong: 'Somebody has rebuilt that corner since. Nothing lost but time.', opened: 'What you learned of Gorneae\'s walls will be useful later.' },
  guided: { label: 'Ask Vahan: he knows whose ear to have at the king\'s court.', clean: 'Vahan knows exactly whose ear, and how to get to it, and what to say when you are there.', price: 'Vahan knows some of it. It is a start.', wrong: 'Vahan\'s old quarrel with the king gets in the way. Nothing lost but time.', opened: 'Vahan will be useful later.' },
  drilled: { label: 'Hold it the way you drilled it on the old wall behind Antioch.', clean: 'They do it as drilled, every man in his place, without a word.', price: 'Most of them remember. It is enough.', wrong: 'This wall is nothing like the old one. Nothing lost but time.', opened: 'The wall drill will be useful later.' },
};

/** 51: a footing inside Gorneae, after the wall. */
export const INTO_ARMENIA: PlanLines = { text: `After the wall the Iberians do not come again. They dig. By midsummer there is a ditch and a bank all round the foot of the hill, and their camp behind it, and nothing goes in or out of Gorneae that they do not see.

Inside the walls there are three kinds of men. There is the garrison, a few hundred Roman soldiers who have been here longer than they meant to and are beginning to count the stores. There is the king, Mithridates, an old man in a tall hat with his wife and his young sons and his court, who trusts Rome because he has nothing else to trust. And there is the camp-prefect, Caelius Pollio, who commands the garrison and has his own quarters in the north tower, where men from the Iberian camp have been seen going in under a flag of truce, and not coming out for a long time.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the garrison know the section: sally out at night and hit their diggers.',
    clean: 'You go out by the postern on a moonless night with the section and twenty of the garrison, down the goat path on the north side, and into the Iberian lines where they are digging, and burn their tools and a stretch of their bank, and come back up the path before they know which way you went. In the morning the whole garrison has heard. Men you do not know stop you on the wall to ask how it was done.',
    price: 'You go out at night and do some damage to their bank, and get back up the path with a man of the section carried between two others, a spear through his calf.',
    wrong: 'You go out at night and walk into an Iberian patrol at the foot of the path, and get back up it by the skin of your teeth. The prefect asks who gave you leave to go out. Nobody did.' },
  skill: { label: 'Learn the fortress: the stores, the cistern, who goes into the north tower and when.',
    clean: 'You learn the fortress the way a quartermaster does: how much grain, how much oil, how deep the water in the cistern, how long it will all last. And you learn who goes into the north tower under the white flag, and how often, and how long they stay. You write it all down, in a hand only you can read.',
    price: 'You learn the stores and the cistern. The tower is harder: you know men go in, not who.',
    wrong: 'You count the stores too openly, and the prefect\'s clerk asks you whose orders you are working under, and you have no good answer.' },
  people: { label: 'Make friends: the king\'s household, the centurion Casperius, the men who have been here longest.',
    clean: 'Casperius is a centurion of the old kind, square and grey and plain-spoken, and he does not like the prefect any more than the governor\'s tribune does. You eat with him and his optio on the wall at night, and by the autumn he talks to you as to a man he can trust. He tells you what he thinks the prefect is doing. He has no proof. He would like some.',
    price: 'You make friends in the garrison. They talk to you about the stores, and the cold, and home.',
    wrong: 'You make friends with the wrong men, the prefect\'s, and they ask you a great many questions about what the governor\'s tribune said to you in Antioch.' },
} };

/** 52: the ways, two steps each, inside the blockade. */
export const STEPS_ARMENIA: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `The blockade holds through the winter. By spring the garrison is on half bread and the king's household is eating its horses. Radamistus sends envoys up the hill every week, and every week they go into the north tower.

If the garrison is to hold out until word comes from Syria, Radamistus has to be made to pay for every day he sits at the bottom of the hill.`, answers: {
      strike: { label: 'Lead a sally on the Iberian camp yourself, and burn what you can.',
        clean: 'You go down the goat path at the bottom of the night with the section at your back and fire in pots, and you are into the Iberian camp before the dogs bark, and their forage stacks go up like torches. You are back up the path before they know what hit them. In the morning the whole garrison is on the wall to watch the smoke.',
        price: 'You get into their camp and burn a stack or two, and get back up the path with a man of the section across your shoulders.',
        wrong: 'The Iberians have moved their pickets since the last sally, and you go into the middle of one. You fight your way back up the path with nothing to show for it but the wounded.' },
      section: { label: 'Go down as a section, shields together, and take their nearest work.',
        clean: 'Their nearest work is a timber tower they have built at the foot of the hill to watch the gate, and the section goes down to it at dawn in a block, shields locked, and the men in it come out and run rather than stand. You burn it. They do not build another.',
        price: 'You take the tower and burn it, and lose men getting back to the gate with the Iberian horse coming round behind you.',
        wrong: 'The tower is stronger than it looked, and the men in it stand. You come back up the hill with the section bloodied and the tower still standing.' },
      lead: { label: 'Plan it: a feint at the gate, and the real blow from the north path.',
        clean: 'You put twenty of the garrison at the gate to make a noise and look like a sally, and take the section down the north path while the Iberians run to watch the gate. Their horse lines are on the north side. By the time they come back half their horses are loose in the valley.',
        price: 'The feint works, mostly. You get to the horse lines late and cut out a few, and the garrison has meat for a week.',
        wrong: 'The men at the gate make their noise too early, and the Iberians do not go to watch it. They come up the north path instead.' },
    } },
    { text: `Radamistus's envoys are in the north tower every day now. The prefect has stopped pretending otherwise. The garrison is hungry and the prefect's men are telling it that peace is a word away.

Somebody has to show the garrison that the Iberians are not winning, and show the Iberians the same, before the garrison decides for itself.`, answers: {
      ground: { label: 'Find their water and their road, and cut one of them.',
        clean: 'There is a spring in the gully on the far side of the valley that their whole camp drinks from; you find it in two nights on your belly in the scrub. On the third night you foul it with the carcass of a horse the garrison was going to eat. By the end of the week there is flux in the Iberian camp, and the envoys stop coming up the hill quite so often.',
        price: 'You find their spring, and spoil it for a few days. It is something.',
        wrong: 'You go out to look for their water and get lost in the gullies, and come back at dawn having found nothing but a shepherd who will tell the Iberians all about you.' },
      drive: { label: 'Take the section out every night, to every picket, until they dread the dark.',
        clean: 'You go out every night for a fortnight, a different picket each night, a few men killed, a fire lit, a horse taken. By the end of it the Iberians sleep in their armour and the garrison takes bets each evening on which picket it will be. Nobody in Gorneae is talking about peace this week.',
        price: 'You go out often enough to make them nervous. A man of the section does not come back from one of the nights.',
        wrong: 'You go out every night until they are waiting for you, and on the sixth night they are.' },
      show: { label: 'Stand on the wall in daylight and call them out, man to man, in front of both armies.',
        clean: 'You stand on the parapet over the gate at noon and call down in bad Armenian for the best man in Radamistus\'s army. He comes: a big Iberian in a scale coat, on foot, to the foot of the slope. You go down to meet him with the whole garrison on the wall and the whole Iberian army watching. It does not take long. When you walk back up to the gate, the garrison is roaring, and the envoys do not come up the hill that day.',
        price: 'You call them out, and a man comes, and you beat him, slowly, and walk back up the slope with his blood and some of your own on you.',
        wrong: 'You call them out, and nobody comes. The Iberians laugh at you from the bottom of the hill. So, after a while, does the garrison.' },
    } },
  ],
  craft: [
    { text: `What the governor wants is proof. Anyone in the garrison will tell you that the prefect is selling the fortress. Nobody can tell you for how much, or to whom, or what he has promised.

The envoys come up the hill and go into the north tower, and what is said in there stays in there.`, answers: {
      pass: { label: 'Go down the hill as a deserter, with the envoys, and listen in their camp.',
        clean: 'You go down the hill one night with a story about a flogging and a grudge, and the Iberians take you in and feed you and ask you questions, and you answer them, and listen. In three days you know what the prefect has been promised: a sum in silver, and safe conduct for the garrison, if the king is given up. You come back up the goat path on the fourth night.',
        price: 'You go down as a deserter and hear some of it before they start to wonder about you. You know there is a price. Not what it is.',
        wrong: 'They do not believe a word of your story, and you come back up the path with Iberian arrows coming after you, and now the prefect wants to know why you went down.' },
      watch: { label: 'Watch the north tower: who goes in, who comes out, and what they carry.',
        clean: 'There is a place in the roof of the granary where you can lie and see the door of the north tower. You lie there for nine days. On the ninth, an envoy goes in with two men carrying a chest between them, and comes out without it.',
        price: 'You watch the tower and see the envoys come and go. They carry nothing you can see.',
        wrong: 'The prefect\'s clerk finds you on the granary roof on the third day, and you have to say you were looking for a lost bird.' },
      coin: { label: 'Pay the prefect\'s clerk to tell you what passes in the tower.',
        clean: 'The prefect\'s clerk is a freedman who has been promised a share and does not believe he will get it. A purse of your own silver buys you every word he has written down for the prefect, and he has written down a great deal.',
        price: 'The clerk takes your silver and tells you some of it, carefully.',
        wrong: 'The clerk takes your silver and tells the prefect.' },
    } },
    { text: `You know what the prefect is doing now. The trouble is getting anyone to believe it who matters: the governor of Syria is three hundred miles away on the other side of the Iberian army, and the only men in Gorneae he trusts are the centurion Casperius and you.`, answers: {
      read: { label: 'Read the prefect\'s own letters: find the one that proves it.',
        clean: 'The prefect keeps his letters in a box in the north tower, and the box has a lock that a man of the section can open with a bent nail. You read them by a covered lamp while the prefect is at dinner with the king. The one you want is at the bottom: Radamistus\'s own seal, and the sum, and the day. You copy it, word for word, and put it back.',
        price: 'You get to the letters and read some of them before you have to go. Enough to be sure. Not enough to prove.',
        wrong: 'You get to the box, and the lock is not the kind you can open with a nail, and the prefect\'s dog is not the kind that stays asleep.' },
      follow: { label: 'Follow the silver: from the north tower to the men the prefect is buying.',
        clean: 'Silver has to go somewhere in a fortress this size, and you follow it: from the north tower to the prefect\'s centurions, and from the centurions to the men in their centuries who talk loudest about peace. In a week you have the names of everyone the prefect has paid, and how much.',
        price: 'You follow some of it. You have names, a few, and a guess at the rest.',
        wrong: 'You follow the silver to a centurion who notices you following it.' },
      man: { label: 'Put the best man of the section into the prefect\'s own guard.',
        clean: 'The prefect is hiring men for his own guard from the garrison, men he thinks will be loyal for silver. You send him the best man in the section, who takes the prefect\'s silver with a straight face and stands at the door of the north tower every night and hears everything that is said behind it.',
        price: 'The prefect takes him on, and does not trust him, but he hears enough.',
        wrong: 'The prefect takes him on, and a week later finds him at the box of letters, and has him flogged on the wall in front of the garrison for theft.' },
    } },
  ],
  people: [
    { text: `The king does not trust the prefect. Everyone in Gorneae knows it; the prefect has been with one of the king's women. But the king has nothing else to trust, and the prefect is Rome, and Rome is the only reason he is still a king.

What the king needs is a Roman he can believe.`, answers: {
      friend: { label: 'Go to Vahan, or whoever at court still speaks for Rome, and get the king\'s ear.',
        clean: 'The Armenian lord you came up with knows the king\'s chamberlain from their boyhood, and the chamberlain takes you in to the king at night, by a back stair, with no one from the north tower to hear. You tell him what the governor\'s tribune told you. The old man listens with his hands folded, and when you have finished he says, in good Greek, that he knew, and thanks you for being the first Roman to say it.',
        price: 'You get a word to the king, through his chamberlain. He sends back thanks, and nothing more.',
        wrong: 'You get a word to the king, through a chamberlain who carries words to the north tower too.' },
      patron: { label: 'Write to your patron, for a letter from the palace that will reach the governor.',
        clean: 'There is a way out of Gorneae for letters, if you know the shepherds, and your letter goes out by it and down to the coast, and from the coast to Rome. In the spring a letter comes back to the governor of Syria from the palace, asking about Gorneae, and the governor knows that someone in Rome is watching.',
        price: 'Your patron writes to a friend of the governor\'s. It helps a little.',
        wrong: 'The letter never leaves the mountains. You never hear what became of it.' },
      talk: { label: 'Sit with Casperius and the old hands of the garrison, and talk them round.',
        clean: 'You sit with the old soldiers of the garrison every night on the wall, with Casperius, and talk: about what happens to soldiers who sell a king, and what the governor does to them afterwards, and what their mothers will say. By the spring there are a hundred men in Gorneae who will not shout for peace whatever the prefect pays.',
        price: 'You talk to them, and some of them listen. Some of them have already been paid.',
        wrong: 'You talk too much, to the wrong men, and the prefect hears that the governor\'s man is turning his garrison against him.' },
    } },
    { text: `Casperius has decided. He will go down the hill under a truce and ride for Iberia, to tell Pharasmanes to call off his son, and if that fails, on to the governor of Syria. The prefect is glad to see him go. The question is what Casperius carries with him, and whether anyone in Gorneae will speak for him while he is gone.`, answers: {
      tongue: { label: 'Speak for him to the king, in the king\'s own tongue.',
        clean: 'You go to the king with Casperius the night before he leaves, and you speak for him in Armenian, slowly and badly, and the old king hears a Roman soldier speaking his own tongue and puts his hand on your shoulder. He gives Casperius a letter in his own hand for the governor, and his own ring to seal it.',
        price: 'You speak for him, in a mixture of Armenian and Greek. The king hears you. He is still afraid.',
        wrong: 'Your Armenian is not up to it, and the king hears something else, and sends you away.' },
      bribe: { label: 'Give the prefect\'s own guard what it takes to let Casperius take the letters out.',
        clean: 'The guard at the postern is the prefect\'s man, and he takes your silver as he takes the prefect\'s, and Casperius goes down the hill with everything the section has found in his saddlebag, and nobody looks in it.',
        price: 'He takes the silver, and lets most of it through.',
        wrong: 'He takes the silver, and tells the prefect, and the saddlebag is searched at the gate.' },
      man: { label: 'Send the best man of the section with Casperius, to carry it himself.',
        clean: 'The best man in the section goes down the hill with Casperius, as his servant, with the letters sewn into his cloak. If anyone stops them, he is a servant. Nobody stops them.',
        price: 'He goes with Casperius, and gets through, though not all the letters do.',
        wrong: 'He goes with Casperius, and at the foot of the hill the Iberians separate them, and he comes back up alone, without the letters.' },
    } },
  ],
};

/** The night Casperius leaves, on the climax screen (autumn 52). */
export const CLIMAX_ARMENIA = `It is the last night before Casperius goes down the hill under the truce. Tomorrow he rides for Iberia, and then for Syria; the prefect has agreed to it, smiling. Whatever the section has found out about the north tower, the silver and the letters with Radamistus's seal, it goes with him tonight, or it does not go at all.

The prefect's men are on the gate. The prefect's men are on the wall. In the north tower the lamps are lit late, as they are every night now.

The section is to see that Casperius carries the truth with him.`;

/** The credit, after the climax (a met objective). */
export const AFTER_ARMENIA = 'It is done. Casperius rides down the hill at dawn under the white flag with everything the section found in his saddlebag, and the Iberians let him through. The report will reach the governor of Syria with somebody\'s name on it. Whose?';

/** The posting's end, by result: Casperius gone, told up to the night of the silver. The moment
 *  (CHAPTER4.silver) follows, and the winter of 52 tells the grove and the governor's council. */
export const TOLD_ARMENIA: Record<'met' | 'part' | 'failed', string> = {
  met: 'Casperius is gone, with all of it. Whatever happens at Gorneae now, the governor of Syria will know who did it, and for how much. The patron thinks better of you.',
  part: 'Casperius is gone, with some of it. The governor will know enough to wonder. The patron thinks a little better of you.',
  failed: 'Casperius is gone, and nothing the section found goes with him. The patron thinks less of you.',
};
