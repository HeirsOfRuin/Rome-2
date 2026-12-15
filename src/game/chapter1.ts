// Chapter 1's words (FRAME-chapter1, approved 2026-12-15; the rules are data.ts RIVER and KEYFIGHTS,
// rules 12): the night before the river (C2), the river itself, the first key fight (C3), the marsh
// after the Thames (C4), Camulodunum (C5), and the tribune who asks for the section in 47 (C7).
// Each moment's outcomes agree with its effects; the effect sentence after them is the rules' own
// (beats.ts seasonFxWords).
//
// The river's words were drafted by the Claude Duet session (docs/calibration/medway-crossing.yaml,
// revised 2026-12-14) and moved here: the opening, the exchanges, the turn into the reeds and the
// afters (won, decisive, lost, and down in two tellings: a man of the section came for him, or none).
//
// The men are named as they stand when the words are read (`Men`: the section by place, a name or
// null for the dead): {shoulder} Celer, else the old hand, else any man left; {friend} Kaeso, else
// another; the joker's line falls to any living man. A dead man is never at your shoulder.
//
// History (docs/HISTORY.md, checked 2026-12-15): the auxiliaries swimming in armour for the chariot
// horses, the second day, the fall back to the Thames and the marshes where the Romans lost men are
// Dio 60.20; the emperor at the Thames and Camulodunum taken, Dio 60.21. Dio names no river: the men
// say "the river". The elephants are disputed: talked of, never seen. The kings who came in are not
// counted (the arch's "eleven" is a restoration). The Fourteenth's part at the river is not recorded:
// the section's crossing on the second morning is fiction inside history. Publius Volusenus, the
// tribune, is fictional (the author's choice, 2026-12-15).

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';

export const TRIBUNE = 'Publius Volusenus';

/** The section by place: a man's name, or null once he is dead. */
export type Men = (string | null)[];
export const menOf = (s: Run): Men => s.lads.map((l) => (l.alive ? l.name : null));

const FRIEND = 0, CELER = 2, OLD = 3;
const anyBut = (m: Men, not: (string | null)[]) => m.find((x) => x && !not.includes(x)) ?? null;
/** The man at your shoulder: Celer, else the old hand, else any man left; and whether he is a veteran. */
export function shoulderOf(m: Men): { name: string | null; old: boolean } {
  if (m[CELER]) return { name: m[CELER]!, old: true };
  if (m[OLD]) return { name: m[OLD]!, old: true };
  return { name: anyBut(m, []), old: false };
}
const friendOf = (m: Men) => m[FRIEND] ?? anyBut(m, [shoulderOf(m).name]);
const living = (m: Men) => m.filter(Boolean).length;

export const MOMENT1_WORDS: Record<string, CrossingWords> = {
  // C2: the near bank, the night before the auxiliaries swim
  night: { title: 'The night before the river', text: `The army comes down to the river in the afternoon and stops, because there is nothing else to do. It is wide and brown and fast, and the tide is running in it. On the far side the Britons are camped along the bank in their thousands, and they are not worried. You can hear them from here. Someone over there is singing, and the others are joining in on the chorus.

They think nobody crosses without a bridge. There is no bridge.

The word comes along the lines after dark, passed from fire to fire. The auxiliaries go over at first light: the Batavians, who swim their rivers at home in full mail with a hand in their horse's mane. They are to go for the chariot ponies. The legions cross after, when the bank is broken.

Later another word comes, quieter, from the optio. The prefect of the Batavians wants a few men from the legions who can swim, to carry lines over ahead of his own in the dark, and make them fast on the far side for the men who cannot. He does not say how many will come back. He does not have to.

Celer is mending a strap by the fire and does not look up. "Nobody ever got a decoration for being asleep," he says. "Nobody ever got drowned for it either."`, answers: {
    swim: { label: 'Go to the optio and give him your name for the lines.',
      clean: 'The water is colder than anything you have known. You swim with the rope round your chest and the current pulling it into a bow behind you, and you come up under the far bank in the black with the Britons\' fires right above you. You make it fast to a willow root with fingers that will not close, and swim back on the rope. At first light the Batavians go over on it. The prefect asks your name, and someone writes it down.',
      price: 'You get the line over, and you get back, and that is all you can say about it. Half-way the rope fouled and dragged you under, and you came up coughing so loud that a dog barked on the far bank. Nobody came. In the morning the Batavians cross on your rope, and the optio tells the section what you did, and adds that you were lucky.',
      wrong: 'The current takes you in the middle and turns you round. You lose the rope, and then you lose the way, and you come ashore on your own side two hundred paces down, on a bank of stones that opens your leg from knee to ankle. Another man carries the line. You lie by the fire and shake until the sun comes up.' },
    ready: { label: 'Stay with the section and get them ready for the second day.',
      clean: 'You walk the bank at dusk and watch where the water breaks: there is a bar of gravel a little upstream, under the brown, where it runs shallow. You go round the fire and make every man tighten his straps and tie his sandals on, and you show them the bar. When it is the section\'s turn to go in, they go in where you showed them.',
      price: 'You check every man\'s straps by the light of the fire and tell them where you think the bottom is firm. Nobody argues. You are not sure you are right, but you go in with a plan, which is more than the next section has.',
      wrong: 'You go round the fire telling men to tighten things, and they tell you where you can put your straps. Varro laughs. Celer says nothing at all, which is worse. In the end you lie down and do not sleep anyway.' },
    sleep: { label: 'Roll up in your cloak and sleep while you can.',
      clean: 'You sleep. It is a skill, Celer says, and the best one a soldier has. In the morning the river is still there.',
      price: 'You sleep. It is a skill, Celer says, and the best one a soldier has. In the morning the river is still there.',
      wrong: 'You sleep. It is a skill, Celer says, and the best one a soldier has. In the morning the river is still there.' },
  } },
  // C4: after the Thames, the Britons gone into the marshes, and the army following carelessly
  marsh: { title: 'The marsh', text: `They do not stand at the river after the second day. They go back, all of them, a whole people walking away, to the Thames where it spreads out near the sea and becomes something that is neither land nor water. The Batavians swim it again. Some of the legions cross by a bridge upstream. And then the army goes after them, too fast, into the marsh.

The marsh is reeds over your head and channels that look like solid ground until you are in them to the waist. Paths that go nowhere. Birds getting up in front of you with a noise like a shout. Somewhere ahead and to the left men are fighting, a section or two cut off, and the noise of it comes from every side at once.

The centurion is two hundred paces back with the standard. The section is yours, for the moment, by accident: up to the thighs in a channel, every man of it waiting for somebody to say something.

Ahead of you a track of trampled reeds goes on into the marsh. Fresh. The Britons who made it knew where they were going.`, answers: {
    follow: { label: 'Follow the track in, the way they went.',
      clean: 'You go in on the track, slow, reading it: where the reeds are bent, where a foot has gone through to the black, where it doesn\'t. Twice it forks and twice you take the right one. You come out behind the Britons who are fighting the cut-off section, and they break and run when they see you. The centurion hears about it by nightfall.',
      price: 'The track is good until it isn\'t. You bring the section out where you meant to, behind the Britons, and they go, but on the way one of your men went through the crust to the chest and twisted something getting out. He limps for a month.',
      wrong: 'The track was made to be followed. It ends in a wide channel with reeds on three sides, and the reeds stand up and throw spears.' },
    hold: { label: 'Hold the dry ground and keep the section together until the centurion comes up.',
      clean: 'You put the section on the one hump of firm ground and shields up all round, and you hold there. Men go past you into the reeds and do not all come back. When the centurion comes up, every man you started with is still there, and every one of them knows who kept him there.',
      price: 'You hold the hump. Nothing comes at you, and you do nothing, and the centurion, when he arrives, looks at you as if he cannot decide which of those it was.',
      wrong: 'You hold, and the marsh comes to you: slingers you never see, in the reeds, a stone at a time. You lose nobody, but one of the section takes a stone in the face and is not the same soldier for a while.' },
    report: { label: 'Go back to the centurion and tell him what the track means.',
      clean: 'You find the centurion and tell him: a made track, fresh, going round, and where you think it comes out. He looks at you, then sends a runner to the tribune, and the tribune turns two centuries round in time. That evening the tribune asks the centurion who saw it. The centurion, to his credit, tells him.',
      price: 'The centurion hears you out and nods, and does something about it, and does not mention your name to anyone. It was the right thing to do. It does not feel like much.',
      wrong: 'By the time you have found the centurion and told him, a runner from the left has told him the same thing, and the section is the one section that was not where it should have been. He does not shout. He writes your name down instead.' },
  } },
  // C5: Camulodunum, autumn 43: the emperor's day
  emperor: { title: 'Camulodunum', text: `The emperor comes.

He comes up from the coast with his guard and his household, and with them every rumour in the world. That he has elephants. That he hasn't. That Varro has seen one, which nobody believes. Whatever he has brought, he takes the army over the Thames, and the Britons stand once more and break once more, and Camulodunum is his: the town of Cunobelinus, the king whose sons you have been chasing since the spring. One of those sons is dead now. The other has gone west.

The kings come in after that. You see them ride into the camp, one and then another, older men with gold at their throats and their sons beside them, and go into the emperor's tent to give themselves up to him.

Then there is to be a day: the army drawn up, the emperor on a tribunal, the kings, the gifts, the names read out. The legions are to send men for the front rank, the ones the emperor will walk past.

The tribune ${TRIBUNE} comes down the lines with the centurion that morning, picking. He is young, younger than the centurion by twenty years, with a soft voice and hard eyes. He looks at faces as if he is trying to remember them.`, answers: {
    forward: { label: 'Step out where the tribune can see you, and let him remember the beach.',
      clean: 'He stops in front of you, and you see him place you: the beach, the ships, the man who shouted. "Him," he says. On the day you stand in the front rank close enough to see the emperor\'s face, which is not like the coins, and the emperor\'s eyes go over you and on. Afterwards the tribune says your name to the centurion as though he means to keep it.',
      price: 'He stops in front of you, and there is a moment when he cannot think where he has seen you. Then he can. "Him," he says, without much interest, and moves on. You stand in the third rank on the day and see the back of a praetorian\'s helmet. But he knows your face now.',
      wrong: 'He stops, and looks, and you see him not know you. The centurion sees it too. "Back in your place," he says, and down the file somebody laughs, and that night the story is all round the cohort: the recruit who thought a tribune would remember him.' },
    friend: { label: 'Push Kaeso forward instead.',
      clean: 'You put your hand between his shoulders and shove, and he stumbles out of the file in front of the tribune, and the tribune takes him. On the day you can see him from where you stand, at the end of the front rank, as straight as a spear. That night he cannot stop talking about it, and you let him.',
      price: 'You put your hand between his shoulders and shove, and he stumbles out of the file in front of the tribune, and the tribune takes him. On the day you can see him from where you stand, at the end of the front rank, as straight as a spear. That night he cannot stop talking about it, and you let him.',
      wrong: 'You put your hand between his shoulders and shove, and he stumbles out of the file in front of the tribune, and the tribune takes him. On the day you can see him from where you stand, at the end of the front rank, as straight as a spear. That night he cannot stop talking about it, and you let him.' },
    ranks: { label: 'Keep your eyes front and stay in the ranks.',
      clean: 'The tribune passes you without stopping. On the day you stand where you are put and see what you can between the helmets: purple, gold, a great deal of shouting. Then it is over, and there is meat, and wine that somebody else paid for.',
      price: 'The tribune passes you without stopping. On the day you stand where you are put and see what you can between the helmets: purple, gold, a great deal of shouting. Then it is over, and there is meat, and wine that somebody else paid for.',
      wrong: 'The tribune passes you without stopping. On the day you stand where you are put and see what you can between the helmets: purple, gold, a great deal of shouting. Then it is over, and there is meat, and wine that somebody else paid for.' },
  } },
};

// ---- the river, the first key fight (C3) ------------------------------------------------------

/** The river's opening, on the screen that asks how he fights it. */
export function riverOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m);
  const joker = s.lads.find((l) => l.alive && l.voice === 'the joker' && l.name !== sh.name)?.name ?? anyBut(m, [sh.name]);
  const shoulder = !sh.name ? 'There is nobody at your shoulder that you know. You do not look for anyone.'
    : sh.old ? `${sh.name} is at your shoulder. He has done this before, on the Rhine. He spits into the water and does not look at you.

"When it's up to your chest, keep the shield up," he says. "They'll throw. Everybody wants to look over the rim to see it coming. Don't."`
      : `${sh.name} is at your shoulder, as white as you feel. Neither of you says anything.`;
  const joke = joker ? `\n\n${joker} says, "If I drown, tell my mother a Briton did it. She'll want it to be somebody."

Nobody laughs, but a few men breathe out.` : '';
  const fewer = living(m) < 7 ? '\n\nThere were eight of you on the beach. You do not look along the file to count.' : '';
  return `The tide went out in the night and left the mud shining. The river smells of salt and rot and the mint that grows at its edge, crushed now under a thousand boots. On the far bank the smoke of their fires goes straight up into a white sky.

Yesterday the Batavians swam it in their mail, holding on to their horses' manes, and went in among the chariot ponies with knives. You heard the ponies all afternoon. A few are still out there in the reeds on the far side, and every so often one of them kicks.

The Britons did not run. So this morning it is your turn.

You stand to the knee in black mud with a pilum in your right hand and the shield grip cutting into your left. ${shoulder}${joke}${fewer}

The cornu sounds, and you go in.

The cold takes your breath. It is at your knees, your thighs, your belly, then your chest. The mail hangs off your shoulders like a wet sack of grain. The bottom is soft, then stones, then soft again. Somebody behind you goes under and comes up choking. Spears come off the bank, black against the sky, and hit the water round you with a flat slap, like a hand on a table.

The shield is up. You do not look over it.

Then the bottom rises under your feet, and they come down the bank to meet you.`;
}

const EX = [
  'A big man comes down the bank at you in a slide of mud, a long sword up over his head in both hands. There is a twist of gold on his arm. His mouth is open. You cannot hear him over everything else.',
  'Gravel under your feet now. The man on your right is shouting the step, the way the drill ground taught you, and you find you are moving to it. Something warm runs down your shin under the water. You do not know if it is yours.',
  'A boy comes out of the reeds, younger than you, all ribs, with a hunting spear. His eyes are wide. He is as frightened as you are, and he comes on anyway.',
];
const LAST = 'Mud to the shins. No breath left. The sword is so heavy that you lift it from the shoulder, and your shield arm has stopped telling you anything at all.';

/** The river's words for exchange `i` of `n` (from 0); the last is always the last. */
export function riverExchange(i: number, n: number): string {
  if (i >= n - 1) return LAST;
  return EX[i] ?? '';
}

/** The turn into the reeds, on the screen that asks whether to change style. */
export function riverTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The line reaches the reeds and comes apart in them. They stand higher than a man, and every gap in them is a different fight. You lose the man on your left.${f ? ` Somewhere close ${f} is swearing, and you cannot see him.` : ''} In here it is the short blade and elbows and whoever sees the other first.`;
}

/** What came after the river, by its result (fight.ts tells it with the men as they stood). */
export function riverAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `When it is over, the centurion walks along the bank with the optio behind him and stops in front of you. He looks at the mud on you, and at the man in the reeds behind you, and says your name as though he is trying it for size. The optio writes it on a wax tablet with the end of his stylus. You watch the letters go in.${f ? ` "That's the one," somebody says in the file. ${f}, you think. Your ears are ringing too much to tell.` : ''} That night the section makes you tell it four times.`;
  if (result === 'won') return `You come out of the reeds onto firm grass, and nobody is in front of you. Down the bank a trumpet you do not know is sounding. There are dead ponies everywhere, already swelling, already black with flies.${sh.name ? ` ${sh.name} is sitting on one of them, pouring water out of his boots. "Still here," he says. Your hands shake so much you cannot work the chin strap. He gets up and does it for you, quick and rough, as if you were a mule.` : ' Your hands shake so much you cannot work the chin strap, and there is nobody to do it for you.'}`;
  if (result === 'lost') return 'You are back in the water before you know you have given ground: one step, then another, then the mud is gone from under you and the river has you by the belt. Somebody hauls you out by the shield rim. Other men take the bank. You watch them do it from the shallows, coughing up river, with the shield lying on the mud beside you. The centurion does not speak when he passes. He looks at you once, taps his vine stick on his leg, and goes on.';
  if (result === 'down') return rescued
    ? 'You do not remember falling. You remember the water: brown, then green, then a roaring in your ears. Then a hand in your belt, and a voice close to your ear, swearing at you in a way you have heard every night since the Rhine. You are on your back in the reeds. The sky is white and a long way off. Someone is pressing a pad of wool into your side, and it hurts more than whatever put the hole there. "Breathe," says the voice. "Go on. Breathe, you bastard."'
    : 'You do not remember falling. You remember the water: brown, then green, then a roaring in your ears. Then mud under your back. The river has put you down in the reeds like driftwood, and nobody is near. The fighting has gone up the bank without you. You lie and listen to it go, and press your own hand into your side, hard, because there is no one else to do it. The sky is white and a long way off. You breathe. You go on breathing.';
  return '';
}

/** The key fights' titles, by name (data.ts KEYFIGHTS). */
export const KEY_TITLES: Record<string, string> = { river: 'The river' };

// ---- the tribune asks (C7) ----------------------------------------------------------------------

/** The first posting, 47: it is the tribune who asks, and what he says reads his favour. */
export function tribuneAsks(s: Run): string {
  const f = s.favour.patron;
  if (f >= 0.8) return `The tribune ${TRIBUNE} sends for you himself, which tribunes do not do. "The beach," he says, "and Camulodunum. I remember. I have asked for the section, and I have been given it." He lets you see that he would like you to choose well.`;
  if (f >= 0.3) return `The tribune ${TRIBUNE} has asked for the section by name. When the centurion brings you to him he looks at you for a moment, and then he places you: "You," he says. "Good."`;
  return `The tribune ${TRIBUNE} needs men, and the section is men. He reads your names off a tablet without looking up.`;
}
