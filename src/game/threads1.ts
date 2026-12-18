// The slice's last threads, 45-46 (FRAME-britain-threads, approved 2026-12-18: "I agree,
// continue"; the rules are data.ts BRITAIN_MOMENTS, rules 14), and the winters of 43-46.
//
// - Velvinna, the first woman, met in the winter of 45 at the bread oven by the fort's gate
//   (`VELVINNA_MET`, the woman question); her want in the autumn of 46, her brother's cattle
//   (`cattle`); the home, or not, that winter (`VELVINNA_HOME`). Only a woman met in Britain by 46
//   is Velvinna: a later woman met in Britain keeps the general words.
// - The tribune's errand, autumn 45 (`errand`): Publius Volusenus's letters to the governor. A
//   man the tribune does not know is sent by the centurion (`{back}`), and no favour comes of it.
// - Camulorix, autumn 46 (`market`): a hide trader at the market outside the gate, Velvinna's
//   brother whether or not you met her. Britain's contact.
// - The winters of 43-46 (`BRITAIN_WINTERS`): the winter screen's opening, by year.
//
// Names: Velvinna and Camulorix are attested in Roman Britain, on curse tablets, as a woman's and
// a man's name (docs/HISTORY.md; later than the 40s). The governor of 43-47 is Aulus Plautius;
// where his headquarters stood in 45 is not known, so the words say "the governor's headquarters"
// and "back toward the Thames". Levies of grain and beasts taken from the tribes are general.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { TRIBUNE } from './chapter1';

/** The first woman met by 46 in Britain is Velvinna. */
export const isVelvinna = (s: Run) => !!s.woman && s.woman.post === 'britain' && s.woman.met <= 46;

export const THREADS1_WORDS: Record<string, CrossingWords> = {
  // autumn 45: the tribune's letters to the governor, by a man he remembers (or the centurion's)
  errand: { title: 'The tribune\'s letters', text: `{back}

The letters are in a leather case sealed with the tribune's ring: three tablets bound with cord, for the governor's headquarters, three days back along the road toward the Thames. Answers are to come back the same way, and quickly. The tribune does not say what is in them. He does not have to. All autumn the riders have come and gone from headquarters faster than the weather, and the veterans say the governor is going home, and that nobody yet knows who comes after him.

They give you a horse from the auxiliaries' lines, an ugly brown thing with a mouth like iron that has been everywhere and is impressed by nothing.

The road is a road for the first day. After that it is a road with a ditch on either side and the trees cut back a spear's throw, and beyond the trees the country of the tribes that have come in, or say they have. Two couriers have been found on that road since the summer. One of them was alive.`, answers: {
    ride: { label: 'Ride hard and alone, and leave the road where it is watched.',
      clean: 'You go through the woods where the road bends, and across the fields where it runs straight, and you sleep in the open without a fire. On the second evening you see men waiting at a ford, and go round them by a mile. You are at headquarters a day early and back with the answers before anyone expected you. The man who sent you looks at the dates on the tablets, then at you.',
      price: 'You ride hard and alone, and get there, and get back. It takes a day longer than it should: the woods are not your woods, and twice you lose the road and have to find it again. The answers arrive. Nobody remarks on it.',
      wrong: 'At a ford on the second day the horse stops dead, and the men in the alders are already moving. You get through them with the case under your arm and a spear-cut across the thigh that is still stiff when the legion marches in the spring. The letters arrive. So does the story of how you lost your way.' },
    escort: { label: 'Take two men of the section, keep to the road, and go at the pace of the slowest.',
      clean: 'You ask for two men and get them, and you go by the road in daylight with shields on your backs, and nobody on that road wants to try three. It is slow. It is also the first time you have had men under you that were yours to bring back, and you bring them back, and the section hears how you ran it.',
      price: 'You go by the road with two of the section, slow and safe. The answers come back late but whole. The man who sent you says it was sensible, in the voice men use for that word.',
      wrong: 'You take two men and the road, and the road takes five days instead of three: a bridge down, a column of carts across it, a whole afternoon arguing with a centurion of another legion about who goes first. The answers come back after they were wanted.' },
    read: { label: 'Read the governor\'s answers on the way back, if the seal can be lifted and set back.',
      clean: 'The cord on one tablet has slipped in the rain, and you do not break anything to read it: a list of names, and who is to go where in the spring. When the tribune frowns over it two days later, you are standing by the door, and you say the one thing about the roads north that the list does not, and that he needs. He looks at you sharply. Then he asks you to say it again, slower, and writes it down.',
      price: 'You lift the cord on one tablet and read as much as you dare by firelight, which is not much. Old news, and a word you cannot make out. You set it back. Nobody knows. You learned more about reading by bad light than about the governor.',
      wrong: 'The seal will not go back as it was. You do your best, and the tribune\'s clerk sees it before the tribune does, and the tribune sees it after. He says nothing at all to you. He does not need to. You will not carry his letters again.' },
  } },
  // autumn 46: Camulorix, the hide trader at the market outside the gate
  market: { title: 'The market at the gate', text: `Outside the fort's gate the Britons have made a market, because where there are five thousand men with pay there is always a market. Hides, salt, pots, beer, a woman who sells eels out of a basket, boys who will run any errand for a coin. The army buys what it cannot take. Sometimes it takes it anyway.

The hide trader is a big man with a moustache that hangs past his chin and arms tattooed with blue to the elbow, and Latin enough to cheat you in, and no more. His name is Camulorix. He has the best hides in the market and the worst temper, and the quartermaster's men would rather pay him than argue with him, which tells you something about him and something about them.

{back}

He is watching you look at his hides. He says something in his own tongue to the boy beside him, and the boy laughs.`, answers: {
    talk: { label: 'Answer him in his own tongue, and see what he makes of it.',
      clean: 'You tell him in Celtic that the boy\'s laugh is worth more than the hides. There is a moment when it could go either way. Then he roars, and slaps the boy, and pulls out a stool. You stay an hour. You come away with a hide you did not need and a great deal you did: who is buying iron in the hills, which headman is a friend of Rome this month, which is not. He tells you to come back. He means it.',
      price: 'You answer him in Celtic, slowly. He listens with his head on one side, corrects two words, and sells you a hide at a price that is almost fair. That is something, from him.',
      wrong: 'You answer him in Celtic, and get a word badly wrong, and the whole market laughs. He laughs loudest. He does not sell you anything. You will be the soldier who said that, at this gate, for the rest of the winter.' },
    buy: { label: 'Buy a hide at his price, and pay without haggling.',
      clean: 'You pay what he asks. He looks at the coins, and at you, the way a man looks at a horse that has done something unexpected. "You are a stupid soldier," he says in Latin, "or a polite one." He throws in a strap for nothing. Next time you pass, he nods.',
      price: 'You pay what he asks. He looks at the coins, and at you, the way a man looks at a horse that has done something unexpected. "You are a stupid soldier," he says in Latin, "or a polite one." He throws in a strap for nothing. Next time you pass, he nods.',
      wrong: 'You pay what he asks. He looks at the coins, and at you, the way a man looks at a horse that has done something unexpected. "You are a stupid soldier," he says in Latin, "or a polite one." He throws in a strap for nothing. Next time you pass, he nods.' },
    pass: { label: 'Walk on. You have no need of a hide.',
      clean: 'You walk on. Behind you the boy says something else, and the trader does not laugh this time. There are a hundred Britons at this gate, and you cannot know them all.',
      price: 'You walk on. Behind you the boy says something else, and the trader does not laugh this time. There are a hundred Britons at this gate, and you cannot know them all.',
      wrong: 'You walk on. Behind you the boy says something else, and the trader does not laugh this time. There are a hundred Britons at this gate, and you cannot know them all.' },
  } },
  // autumn 46: Velvinna's want, her brother's cattle taken for the levy
  cattle: { title: 'Velvinna\'s brother', text: `Velvinna does not come to the gate with the bread that morning. Her mother does, and will not look at you.

You find her behind the oven with her arms folded and her face like a shut door. The levy came through her brother's steading two days ago: a decurion of the auxiliaries and a clerk with a tablet, counting. They took eleven head of cattle, the whole herd but a cow in calf, for the army's beef and the tribe's tax in one. They are in the pens behind the fort's granary now, marked for the butchers.

"He will go to the hills," she says. "He says so. He says there are men in the hills who know what to do about Romans who take cattle. He is a fool, and he will go." She looks at you at last. "You are a Roman. You tell me what to do."

It is the first thing she has asked of you. It is not a small one.`, answers: {
    speak: { label: 'Go to the officer of the stores, and argue the herd back out of the pens.',
      clean: 'It takes an afternoon. You find the clerk who counted, and the decurion who signed, and the officer who has to sign again to undo it, and you talk to each of them as if it were his own idea that the levy had taken twice what that steading owed. You come out with seven head released and a receipt for the rest. Velvinna says nothing when you tell her. That evening her brother sends you, by a boy, a knife with a bone handle.',
      price: 'The officer of the stores hears you out and says the levy is the levy. He lets one cow and the bull go, which he says is a kindness. It is something to take back to her. She takes it, and does not say whether it is enough.',
      wrong: 'The officer of the stores asks what a soldier of the Fourteenth wants with a British farmer\'s herd, and asks it in front of three other men, and then asks it of your centurion. You get nothing back, and a reputation.' },
    pay: { label: 'Buy the herd back out of the pens yourself.',
      clean: 'It costs you a good part of what you have put by since the river. The clerk is delighted: a sale is a sale. You drive the beasts out through the gate yourself with half the market watching, and hand the rope to Camulorix, who takes it without a word, and looks at you for a long moment. Velvinna watches from the oven. She does not have to say anything.',
      price: 'It costs you a good part of what you have put by since the river. The clerk is delighted: a sale is a sale. You drive the beasts out through the gate yourself with half the market watching, and hand the rope to Camulorix, who takes it without a word, and looks at you for a long moment. Velvinna watches from the oven. She does not have to say anything.',
      wrong: 'It costs you a good part of what you have put by since the river. The clerk is delighted: a sale is a sale. You drive the beasts out through the gate yourself with half the market watching, and hand the rope to Camulorix, who takes it without a word, and looks at you for a long moment. Velvinna watches from the oven. She does not have to say anything.' },
    refuse: { label: 'Tell her it is the army\'s business, and you cannot touch it.',
      clean: 'You tell her the truth: a soldier cannot undo a levy, and a soldier who tries makes it worse. She hears you out. Then she says, very quietly, that she had thought you were different, and that she sees now there is no such thing. She goes back to the oven. In the morning someone else is selling the bread.',
      price: 'You tell her the truth: a soldier cannot undo a levy, and a soldier who tries makes it worse. She hears you out. Then she says, very quietly, that she had thought you were different, and that she sees now there is no such thing. She goes back to the oven. In the morning someone else is selling the bread.',
      wrong: 'You tell her the truth: a soldier cannot undo a levy, and a soldier who tries makes it worse. She hears you out. Then she says, very quietly, that she had thought you were different, and that she sees now there is no such thing. She goes back to the oven. In the morning someone else is selling the bread.' },
  } },
};

/** A scene's `{back}`: who sends him on the errand; whether he knows whose brother Camulorix is. */
export const THREADS1_BACK: Record<string, (s: Run) => string> = {
  errand: (s) => (s.said['errand:known'] === 'yes'
    ? `The tribune ${TRIBUNE} sends for you himself. He is in his house inside the fort, with a brazier and a clerk and a map on the table weighed down with a cup, and he looks up when you come in as if he has been trying to remember your face and has just managed it. "The beach," he says. "And the river. Yes." Then he tells you what he wants.`
    : `The centurion sends for you. The tribune ${TRIBUNE} wants a man to carry his letters, and the centurion has one he can spare. "Don't lose them," he says. "And don't come back without the answers. And don't," he adds, as you go, "make me remember your name."`),
  market: (s) => (isVelvinna(s)
    ? 'He is Velvinna\'s brother. You know it the moment you see him: the same eyes, set the same way. He knows exactly who you are, too, and he has decided not to like you yet.'
    : 'He has a sister, the boys say, who keeps the bread oven by the gate, and a herd of cattle in the valley that the army has had its eye on.'),
};

/** The woman question in the winter of 45, in Britain: Velvinna at the bread oven by the gate. */
export const VELVINNA_MET = `In the settlement outside the gate there is a bread oven, a beehive of clay with a fire in its belly, and the woman who keeps it.

You have bought bread there all autumn, like everyone. It is better than the army's, which is not hard, and she sells it hot, which is. She is perhaps twenty, with dark hair under a cloth and burns on her forearms from the oven door, and she speaks to soldiers in a Latin made of perhaps forty words, all of them about money.

Her name is Velvinna. You know because her mother shouts it across the yard twenty times a morning.

You tried your Celtic on her once, in the first frost. She laughed so hard she had to put the loaves down. Then she corrected you, word by word, slowly, as if you were a child or a fool, until you said it right. You said it right. She looked at you a moment longer than she needed to, and said something to her mother that you did not quite catch, and her mother looked at you too.

Since then you find reasons to buy bread. More bread than one man eats. The section has noticed. The section notices everything, and says so.

This morning there is nobody else at the oven. She hands you the loaf and does not let go of it at once.`;

/** The home question in the winter of 46, if it is Velvinna. */
export const VELVINNA_HOME = 'Velvinna would make a home with you: a room in the settlement by the fort, and after that wherever the army lets soldiers\' women live, which in Britain means Camulodunum, sooner or later. Her mother is against it. Her brother has said nothing, which from Camulorix is a great deal.';

/** The winter screen's opening, 43-46 (the first action of each winter in Britain). */
export const BRITAIN_WINTERS: Record<number, string> = {
  43: `The first winter in Britain. The army that took Camulodunum does not go home: it goes into camps across the country it has taken, a legion here, a legion there, with the tribes that have come in on one side and the tribes that have not on the other. The emperor has gone back to Rome to his triumph. The rest of you stay.

The section's camp is a ditch, a turf wall and rows of leather tents that leak, while the men who can cut timber cut it for the barracks that will come in the spring. The rain does not stop. Nobody has been warm since the Thames.`,
  44: `The second winter in Britain, in the fort the legion built this year: timber barracks, a granary, a headquarters with a real roof, a wall with a walk along the top. It is half built and full of mud, and it is the best thing you have seen since the Rhine.

North and west of it the hills, and in the hills the tribes that have not come in. Most nights there are fires up there. Most mornings the patrols find nothing.`,
  45: `The third winter in Britain. The fort is finished, or as finished as forts get. There is a bathhouse now, outside the wall, with a warm room that the officers do not go into, and a settlement round the gate that grows every month: traders, tavern keepers, women, the people who follow an army because an army has pay.

The Britons from the farms round about come in to the market and go home again before dark. Some of them speak to soldiers. Some of them do not.`,
  46: `The fourth winter in Britain, and the last for the section in this fort, though nobody knows it yet. The governor who brought the army over is going home in the spring, the veterans say, to an ovation in Rome, and a new one is coming, and new governors want new wars.

Men from the tribune's staff have been along the barracks asking questions: which sections are whole, which men have languages, who can be trusted on his own. The centurion answers them, and does not tell you what he said.`,
};
