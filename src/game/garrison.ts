// The garrison years, 53-56 (FRAME-garrison, approved 2026-12-23: "1. 4 played seasons 2. Yes
// 3. Yes it should 4. Sure"): the homecoming and each year's orders, the queen's war (G5) written
// by exchange, the oath (G4) and the farm at Camulodunum (G6). Words only: the rules are data.ts
// KEYFIGHTS.queen and GARRISON.
//
// History (docs/HISTORY.md, checked 2026-12-23 in the Perseus translations):
// - Annals 12.40: Didius Gallus, "burdened with years", acting through his officers; Venutius of
//   the Brigantes and the queen Cartimandua at war; she took his brothers and kin; his picked young
//   men invaded her kingdom; "some cohorts were sent to her aid and a sharp contest followed, which
//   was at first doubtful but had a satisfactory termination". No year is given: 55 is judgement.
// - Histories 1.55: "the oath of fidelity annually administered on the first of January".
//   Annals 12.69: at the palace, "some, it is said, hesitated, and looked round and asked where
//   Britannicus was".
// - Annals 12.32, 14.31: the colony at Camulodunum; the veterans "drove people out of their
//   houses, ejected them from their farms, called them captives and slaves, and the lawlessness of
//   the veterans was encouraged by the soldiers, who lived a similar life and hoped for similar
//   licence"; the temple of the Divine Claudius. The farm, the family and the veterans are invented.
// - Where the Fourteenth was in these years is not known from a checked source: no fortress is named.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;

/** Each garrison year's orders, on its duty screens (beats.ts ordersFor). */
export const GARRISON_ORDERS: Record<number, string> = {
  53: 'Home from the East, the section is back with its own legion, on the frontier forts of the Welsh march. The new governor is an old man who fights through his officers, and the Silures are in the hills.',
  54: 'A quiet year on the Welsh march, as frontier years go. Patrols, convoys, a fort rebuilt in stone, and the tribes in the hills watching.',
  55: 'War in the north: the queen of the Brigantes has taken her husband\'s brothers prisoner, and his young men have come into her kingdom to get them back. Rome has sent cohorts to hold her throne.',
  56: 'The frontier holds. The legion sends men east to Camulodunum, to the colony, on escorts and on leave; the temple to the god Claudius is going up there in stone.',
};

/** The homecoming, in 53: the household question, worded for a man coming home, not posted. */
export const homecoming = (from: string, to: string) =>
  `The section comes home from the East in the spring of 53, back across the sea to Britain and its own legion, and finds it changed: new men, a new governor, forts in stone where there were ditches. She is in ${from}. The legion's families live where they can; the nearest place fit for a woman and a household is the colony at ${to}, the veterans' town, a few days east of the forts.`;

// ---- the queen's war (G5) -----------------------------------------------------------------------

/** The opening, on the style screen. */
export function queenOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m);
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you in the line, looking at them under his helmet rim. "Like the river," he says. "Twelve years. They haven't learned a thing, and neither have we."` : `${sh.name} is beside you in the line, very quiet.`)
    : 'You stand alone at your end of the line.';
  return `The queen's country is moor and long valleys, wet and green, and the cohorts sent to her have marched north for a week through it, with the section lent to them for its name. Cartimandua has her husband's brothers in chains in her hall, taken by a trick nobody will explain to you, and his young men have come over the hills to take them back: the best of the Brigantes who follow Venutius, picked, painted, with the long swords and the big shields the section first met in 43.

They are drawn up across the valley floor in the rain, shouting, and their chariots are running up and down in front of them throwing spears, the way they did at the river. The queen's own warriors are on the cohorts' flank, and nobody is sure which way they will run.

${shoulder}

The trumpet. The cohorts close up and go forward at the walk.`;
}

const QUEEN_EX = [
  'The chariots come at the line, wheel along it close enough to see the drivers\' faces, and throw. A spear comes over your shield rim and takes the man behind you in the shoulder. Then they are gone, and the warriors are running at you behind them.',
  'They hit the line like a wave hitting a wall, and the wall gives a step, and holds. The man in front of you is young and fast and very brave, and he has never in his life stood against a Roman shield.',
  'On the flank the queen\'s warriors have stopped. They are not running, and not fighting: they are watching, to see who will win. The whole valley is watching.',
];
const QUEEN_LAST = 'Your arm is heavy and the rain has got into everything. The man in front of you now is older than the others, with grey in his moustache and a gold torc, and he knows exactly what a Roman line does when it is tired. He is waiting for it.';

/** The queen's war's words for exchange `i` of `n` (from 0); the last is always the last. */
export function queenExchange(i: number, n: number): string {
  if (i >= n - 1) return QUEEN_LAST;
  return QUEEN_EX[i] ?? '';
}

/** The turn into close fighting: the line broken into knots. */
export function queenTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The line breaks up, the way lines do on wet ground: a knot of men here, another there, the Brigantes in among the cohorts and the cohorts in among them, and no front any more, only the men nearest you.${f ? ` ${f} is at your back.` : ''} It is close work now, in the mud, with the queen's warriors still watching from the hill.`;
}

/** What came after the queen's war, by its result. */
export function queenAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `They break, and go back over the hills faster than they came, and the queen's warriors come down off the slope at last and chase them, now it is safe to. In the evening the queen sends for the officers of the cohorts to her hall, and the section's name is said there, by the prefect, twice. She is a tall woman with a hard face, and she looks at the section the way a farmer looks at a good dog.${f ? ` ${f} says he has been looked at worse.` : ''}`;
  if (result === 'won') return `They go back. Not broken, but back over the hills with their wounded, and the queen keeps her throne and her prisoners for another year. A doubtful fight, the prefect writes, satisfactorily ended.${sh.name ? ` ${sh.name} reads it over his shoulder and laughs for a long time.` : ''}`;
  if (result === 'lost') return 'The line holds in the end, but not where the section stood. The Brigantes go through the gap beside you and it takes the cohort\'s reserve to close it. When the prefect writes it up, he writes that the fight was at first doubtful. Everyone in the cohort knows whose stretch of the line he means.';
  if (result === 'down') return rescued
    ? 'You go down in the mud with a long sword\'s cut across your helmet and the world ringing. Then hands on your belt, someone dragging you back through the line, and the voice of a man you know, telling you over and over that you are not dying for a queen who would not lift a finger for you.'
    : 'You go down in the mud. When you come round it is dark and quiet and raining, and one of the queen\'s warriors is standing over you with a torch, deciding something. He decides it in your favour, and goes to fetch someone.';
  return '';
}

export const KEY_TITLES_GARRISON: Record<string, string> = { queen: 'The queen\'s war' };

// ---- the moments: the oath (G4), the farm (G6) --------------------------------------------------

export const GARRISON_WORDS: Record<string, CrossingWords> = {
  // G4, 1 January 55: the yearly oath, the first to Nero
  oath: { title: 'The oath', text: `On the first day of every year the legion swears its oath again, the whole legion on the parade ground in the frost, with the eagle and the standards and the images of the Emperor. This year the image is new: a boy of seventeen with a soft face and his hair combed forward, whom none of you has ever heard of except as the stepson.

The legate reads the words and the legion says them after him. In the middle of it, beside you, {man} says, in an ordinary voice, as if he were asking the time: "Where's Britannicus, then?"

Nobody answers. The words go on. The centurion, two files down, has not heard, or has; he is looking straight ahead. Some of the men round you heard, and are looking at you.`, answers: {
    hush: { label: 'Hush him, now, before the centurion turns round.',
      clean: 'You put your elbow in his ribs, hard, and say the next words of the oath loud enough for both of you. He shuts his mouth and says them too. Afterwards, at the fires, he comes and sits by you and says nothing for a while, and then thanks you, which he has never done before.',
      price: 'You hush him, and he says the rest of it. The men round you heard it, all the same, and some of them will remember.',
      wrong: 'You hush him, and he shuts his mouth, and the centurion turns round in time to see you doing it, and asks you afterwards, very quietly, what the man said. You tell him nothing. He writes your name down.' },
    name: { label: 'Take his name to the centurion afterwards. A man who says that is a danger to the section.',
      clean: 'You go to the centurion after the parade and tell him, quietly, and the centurion nods as if he had expected it, and has the man up before him and talks to him alone for an hour. Nothing else happens to him. But the centurion knows now which of his men can be trusted to tell him things, and the section knows too.',
      price: 'You tell the centurion. The man is given a month of latrines, and the section gives you the long look that men give one of their own who talks.',
      wrong: 'You tell the centurion, and the centurion tells you he heard it himself and did not need telling, and the section finds out you told him anyway.' },
    lie: { label: 'Let it lie. Nobody answered him; nobody will remember.',
      clean: 'You say the next words with the rest. In the afternoon the man is called before the tribune, because somebody else remembered, and is flogged in front of the cohort for words against the Emperor. He looks for you in the crowd while they do it. You do not look away.',
      price: 'You say the next words with the rest. In the afternoon the man is flogged in front of the cohort for words against the Emperor, because somebody else remembered.',
      wrong: 'You say the next words with the rest. In the afternoon the man is flogged in front of the cohort for words against the Emperor, because somebody else remembered.' },
  } },
  // G6, 56: a farm outside Camulodunum
  farm: { title: 'The farm', text: `{back}

The farm is a mile out of the colony on the road to the river, a round house with a smoke hole and a cattle pen, and a Trinovantian family in front of it: a man, his wife, an old woman, children. In front of them, three veterans of the colony with a paper and a mule cart, men who served their twenty-five years and were given land here when they were done. The land they were given is this.

The man of the house is saying, in British, that his father's father farmed this field. The veterans do not speak British and do not need to. One of them sees the section on the road, the crests and the shields, and waves you over, grinning, an old soldier to young ones. "Give us a hand, lads," he says. "They won't shift for an old man. They'll shift for you."

{man} is looking at the children.`, answers: {
    help: { label: 'Give them a hand. It is their land now, by the governor\'s paper, and they earned it.',
      clean: 'You put the family on the road. It takes very little: the shields are enough. The man of the house goes without a word, carrying the old woman, and does not look back. The veterans stand the section a jar of wine in the colony that night, and slip you some silver for your trouble, and tell you that in twenty years it will be your turn. {man} drinks the wine and says nothing.',
      price: 'You put the family on the road, and the veterans pay you for your trouble. {man} says nothing all evening.',
      wrong: 'You put the family on the road, and the veterans pay you for your trouble. {man} says nothing all evening.' },
    stop: { label: 'Stop it. Make the old men go back to the colony and find another field.',
      clean: 'You stand the section across the yard between them and the house, and tell the veterans, politely, that the governor\'s paper says the colony\'s land and does not say this farm, which is true as far as anyone can read it, and that they will have to take it up with the magistrates. They curse you for a long time. They go. A week later a man you have not seen since the market outside the gate, years ago, comes to find you in the colony: Camulorix, greyer, with a hide over his shoulder for sale. "I heard," he says, and that is all he says about it.',
      price: 'You stand between them, and one of the veterans, an old man with a bad temper and a good arm, takes a stick to you for it, and lands it before the others pull him off. They go back to the colony, swearing. The family stays, for now. Camulorix hears of it, somewhere.',
      wrong: 'You stand between them, and the veterans go to the colony magistrates, who are veterans, and the magistrates write to the legion, and the legate hears that a famous section of his is turning the province\'s natives against its own colony. You are hit, too, before it is over, by a veteran with a stick.' },
    walk: { label: 'Walk on. It is not the section\'s business.',
      clean: 'You walk on down the road. Behind you there is shouting, and then a child crying, and then nothing. When you look back from the hill the family is on the road with what they can carry, and the veterans are in the house. {man} does not speak to you for the rest of the day.',
      price: 'You walk on. Behind you there is shouting, and a child crying. {man} does not speak to you for the rest of the day.',
      wrong: 'You walk on. Behind you there is shouting, and a child crying. {man} does not speak to you for the rest of the day.' },
  } },
};

/** The farm's opening: why the section is at Camulodunum, and whether she is there. */
export const GARRISON_BACK: Record<string, (s: Run) => string> = {
  farm: (s) => (s.household?.alive && s.household.post === 'britain'
    ? 'In the autumn of 56 the section is given leave, and you go east to Camulodunum, where she has made her home among the veterans\' wives in a house by the new temple. The colony is a busy place now, with a theatre and a senate-house and the temple of the god Claudius going up in stone over everything. On the third day you are walking out along the river road with the section, who have come to drink your wine.'
    : 'In the autumn of 56 the section is sent east to Camulodunum with the pay chest, and stays a week in the colony while the legate\'s men count it. The colony is a busy place now, with a theatre and a senate-house and the temple of the god Claudius going up in stone over everything. On the last day you are walking out along the river road with the section, for something to do.'),
};
