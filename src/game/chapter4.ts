// Chapter 4's key fights and moments (FRAME-chapter4, approved 2026-12-22: "i agree"): the wall at
// Gorneae (A3) and the cloisters at the Passover (J3), written by exchange; the prefect's silver
// (A6) and the scroll (J5). Words only: the rules are data.ts KEYFIGHTS.wall/cloisters and CHAPTER4.
//
// History (docs/HISTORY.md, checked 2026-12-22 in the Perseus translations):
// - Gorneae (Annals 12.45-46): the Iberians tried the walls "in vain or with loss", then
//   blockaded; "there is nothing of which barbarians are so ignorant as military engines". The
//   camp-prefect Caelius Pollio "by secret corruption induced the soldiers to demand peace and to
//   threaten that they would abandon the garrison". The ladders, the oil and the gate are
//   judgement; Tacitus names no engine.
// - The Passover (Josephus, War 2.224-227, Antiquities 20.106-112): a cohort on the cloisters as at
//   every festival; on the fourth day a soldier exposed himself; stones; Cumanus called up the
//   whole force to the Antonia; the crowd fled and crushed itself in the narrow ways; ten
//   thousand dead (War) or twenty thousand (Antiquities). The numbers are told as what was said
//   (FRAME-chapter4 R6).
// - The scroll (War 2.228-231, Antiquities 20.113-117): the robbery of Stephen, a servant of Caesar,
//   on the road near Beth-horon; the villages plundered and their leading men brought in bound; a
//   soldier tore a scroll of the Law and threw it in the fire "with reproachful language"; Cumanus
//   had him beheaded at Caesarea. The village and the men in it are invented.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;
const briefOf = (s: Run, id: string) => {
  const b = s.told.find((t) => t.e === 'plan' && t.q === 'brief' && t.id === id);
  return b?.e === 'plan' ? b : null;
};

// ---- the wall at Gorneae (A3) -------------------------------------------------------------------

/** The opening, on the style screen: the first assault, as the briefing left him. */
export function wallOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m), b = briefOf(s, 'gorneae');
  const how = b?.a === 'ground' && b.grade === 'clean'
    ? 'You walked this wall the day you came in, every pace of it, and found the place where the rock is lowest and the ditch was never finished. That is where they are coming. You have the section there already.'
    : b?.a === 'guide' && b.grade === 'clean'
      ? 'The Armenian who came up with you from Antioch told you last night which side they would try: the east, he said, where the hill is gentle and the Iberians can bring their ladders up in a crowd. He was right.'
      : b?.a === 'ready' && b.grade !== 'wrong'
        ? 'The section has drilled on this wall every morning since it came in: where each man stands, where the stones are, who pushes the ladders off and who kills the man on them. Now it finds out.'
        : b && b.grade !== 'wrong' && b.a !== 'ready'
          ? 'You know a little of this wall, from what you learned in Antioch. Not where they will come.'
          : 'Nobody has told the section anything about where they will come, except that they will.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you at the parapet, chewing on nothing, looking down at them. "They've never done this before," he says. "Look at them. They've never once done this."` : `${sh.name} is beside you at the parapet with a stone in each hand, white to the lips.`)
    : 'You stand alone at your stretch of the parapet.';
  return `Gorneae stands on a rock above the valley, with a wall round the top of it that some Roman engineer built and some Armenian king forgot to keep up. Inside are a few hundred of the garrison, the king Mithridates and his household, and the section. Outside, since yesterday, are the Iberians: a whole army of them, horse and foot, round the hill like water round a stone, with Radamistus's standard in the middle on a hill of its own.

${how}

${shoulder}

They come up the slope at first light with ladders, a great many ladders, roped together out of poles from the orchards below, and a roar that you feel in the stones. Nobody up here is in any hurry. The centurion Casperius walks along behind the parapet saying the same thing to every man: let them come. Let them get their hands on the top.`;
}

const WALL_EX = [
  'The first ladder comes up against the parapet in front of you and the man on it comes up with it, sword in his teeth, as if nobody had told him there would be anyone at the top. You wait for his hands.',
  'They are up at three places along the wall now, and the noise is everything: the ladders scraping, the stones going down, men screaming on the slope. A ladder goes over backwards with five men on it. Another comes up in its place.',
  'Somebody has got the pots of oil going on the fire in the angle of the wall, and the smell of it comes along the parapet with the smoke. Below you the Iberians are packed at the foot of the ladders, waiting their turn, looking up.',
];
const WALL_LAST = 'Your arms are dead from pushing ladders and the parapet is slippery under your feet. There is still a man in front of you, the best of them, a big Iberian in a scale coat, who has got a knee on the top of the wall and will not go back down.';

/** The wall's words for exchange `i` of `n` (from 0); the last is always the last. */
export function wallExchange(i: number, n: number): string {
  if (i >= n - 1) return WALL_LAST;
  return WALL_EX[i] ?? '';
}

/** The turn into close fighting: they are over the parapet. */
export function wallTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `They are over. Three of them, then five, along the stretch beside yours, where the wall is low, and suddenly the fight is not at the parapet but on the walkway behind it, a pace wide, with a drop on one side and the Iberians coming along it at you.${f ? ` ${f} is shouting for the section to close up.` : ''} You get your shield across the walkway and your shoulder into it. It is close work now, on a ledge, with no room to fall.`;
}

/** What came after the wall, by its result. */
export function wallAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `By the middle of the morning it is over. The last ladders go down and the Iberians go down after them, back across the valley, leaving the slope covered with their dead and the wreck of their ladders. The garrison cheers them off the hill. The king Mithridates comes along the wall in his tall hat, and stops where the section is, and looks at the slope below, and says something in Armenian to the man beside him, who writes it down. The camp-prefect, Pollio, watches it from the tower.${f ? ` ${f} wants to know what was written.` : ''}`;
  if (result === 'won') return `They go back down. Not all at once and not far, but back down the slope to the foot of the hill, where they stand and shout at the wall for an hour and then begin to dig. The garrison knows what that means: they have stopped trying to climb it, and started trying to starve it.${sh.name ? ` ${sh.name} watches them dig. "Now it gets long," he says.` : ''}`;
  if (result === 'lost') return 'They get a footing on the wall beside you and it takes the reserve, the king\'s own guard and half the garrison, to throw them off it. When it is done, the centurion walks along the parapet and stops at your stretch of it, and looks at the section, and at the blood on the walkway, and walks on without a word.';
  if (result === 'down') return rescued
    ? 'You go down on the walkway with a spear through the meat of your shoulder, half over the drop. Then hands on your belt, and someone dragging you back from the edge and through the men behind, and the voice of a man you know, telling you over and over that he is not losing you over a wall in Armenia.'
    : 'You go down on the walkway and someone falls on top of you, and the fight goes on over both of you. When you come round it is quiet and an Armenian woman is washing the blood off your face with water from a helmet. She says something kind in a language you do not know.';
  return '';
}

// ---- the cloisters at the Passover (J3) ---------------------------------------------------------

/** The opening, on the style screen: the fourth day of the feast, as the briefing left him. */
export function cloistersOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m), b = briefOf(s, 'cumanus');
  const how = b?.a === 'ground' && b.grade === 'clean'
    ? 'You walked every gate and stair of the Temple courts in the week before the feast, and you know where the ways out are narrow: the stairs down from the cloisters, the gates to the lower city. If it goes wrong, that is where it will kill people.'
    : b?.a === 'guide' && b.grade === 'clean'
      ? 'The merchant\'s cousin, who comes up for every Passover, told you how the crowd moves in the courts: like the sea, he said, and like the sea it can drown a man without meaning to.'
      : b?.a === 'ready' && b.grade !== 'wrong'
        ? 'The section has drilled for this every day for a month: shields in, no blades, move a crowd with the shoulder and never stop it dead.'
        : b && b.grade !== 'wrong' && b.a !== 'ready'
          ? 'You know something of the courts and the gates, from what you learned in the spring. Not enough to know where it will go wrong.'
          : 'Nobody has told the section anything about crowds, except to keep them quiet.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you on the roof, his helmet off for the heat, looking down. "Don't ever look at them like you're counting them," he says. "They can tell."` : `${sh.name} is beside you on the roof, looking down at more people than he has seen in his life.`)
    : 'You stand alone at your end of the roof.';
  return `It is the fourth day of the feast, and the Temple courts below the colonnade are one crowd from wall to wall, more people than live in any city the section has ever seen, come up from every village in Judaea and Galilee and from over the sea. The cohort stands along the roof of the cloisters above them, as the cohorts do at every festival, armed, so that the crowd can see them and remember.

${how}

${shoulder}

Then, along the roof, a man of the cohort turns his back on the crowd, and pulls up his tunic, and bends over, and says what you would expect a man to say in that posture. For a moment there is no sound at all. Then the whole court roars, and the first stones come up onto the roof, and an order comes down from the Antonia for the cohort to go down the stairs into the court and clear it.`;
}

const CLOISTERS_EX = [
  'You go down the stairs into the court with your shield up and the stones coming down on it, and the crowd at the bottom does not move back, because it cannot: there are ten thousand people behind it pushing forward to see.',
  'Somewhere behind you a trumpet: more soldiers coming down from the Antonia. The crowd in front of you hears it and turns all at once, the way a flock turns, and begins to run for the gates, and there is a man in front of you who will not run.',
  'The court is emptying toward the gates and the gates are too small. You can hear it from here, the sound a crowd makes when it is crushing itself, and there is nothing you can do about it from here but get out of its way.',
];
const CLOISTERS_LAST = 'You are at the foot of the stair to the lower city, and the stair is full of people, and the man in front of you has a knife and a dead boy at his feet and nothing at all left to lose.';

/** The cloisters' words for exchange `i` of `n` (from 0); the last is always the last. */
export function cloistersExchange(i: number, n: number): string {
  if (i >= n - 1) return CLOISTERS_LAST;
  return CLOISTERS_EX[i] ?? '';
}

/** The turn: one man out of the crowd, face to face. */
export function cloistersTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The crowd opens round you like water round a rock and goes past on both sides, and you are alone in a space a few paces wide on the pavement of the court, with sandals and a torn cloak and a broken water jar on the stones, and one man who has stopped running and turned to face you.${f ? ` You hear ${f} shouting somewhere behind, a long way off.` : ''} It is the two of you now, with the whole court going past.`;
}

/** What came after the cloisters, by its result. */
export function cloistersAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `You get the section across the foot of the stair, shields locked, and hold it as a wall the crowd can lean on instead of crushing itself on the steps, and you let them through it a few at a time, and keep letting them through, for an hour, until the court is empty. Nobody dies on your stair. On the others they are bringing the dead out until dark. In the evening an old man in a striped cloak comes to the gate of the Antonia and asks for the soldiers who held the stair, and when they bring him to you he puts his hand on your arm, and says nothing, and goes.${f ? ` ${f} does not speak for the rest of the night.` : ''}`;
  if (result === 'won') return `You get the man down and the stair cleared, and the crowd goes through the gate below it in a rush and out into the lower city. When it is over there are people lying on the stair who did not get up, not many, fewer than on the others.${sh.name ? ` ${sh.name} sits down on the bottom step and puts his face in his hands.` : ''} They say afterwards, in the city, that ten thousand died that day. Nobody knows. Nobody in the cohort is going to count.`;
  if (result === 'lost') return 'The stair goes. You see it go from where you are, the crowd behind pushing and the crowd in front falling, and the section cannot get there through the people in between. When it is over the dead are lying on the steps in heaps, women, old men, children. The centurion comes to look, and looks at the section, and goes away. They say in the city that ten thousand died. They say twenty thousand. Nobody in the cohort is going to count.';
  if (result === 'down') return rescued
    ? 'You go down on the pavement and the crowd goes over you. Then a shield over your head and someone hauling you by the belt into the angle of the wall, and the voice of a man you know telling you over and over that you are not dying on a feast day in somebody else\'s Temple.'
    : 'You go down on the pavement and the crowd goes over you. When you come round the court is empty and quiet, and a priest of the Temple is kneeling beside you, looking at you with no expression at all, and then he gets up and goes to the next.';
  return '';
}

export const KEY_TITLES4: Record<string, string> = { wall: 'The wall at Gorneae', cloisters: 'The cloisters' };

// ---- the moments: the prefect's silver (A6), the scroll (J5) ------------------------------------

export const CHAPTER4_WORDS: Record<string, CrossingWords> = {
  // A6, autumn 52: after Casperius has gone, Pollio's men go round the garrison with silver
  silver: { title: 'The prefect\'s silver', text: `{back}

That night the prefect's men go round the garrison with bags. They do not hide it; there is nobody left to hide it from. A man of the section's own century comes along the wall to your stretch, a decent soldier who has served twenty years, and squats down beside you, and opens his hand. There are more coins in it than a legionary sees in a year.

"All you have to do," he says, "is shout with the rest of us in the morning. Peace, and the gates open, or we walk out and leave him to it. That's all. Pollio says the Iberians want peace. Pollio says it's the old man's own son-in-law out there, and family is family." He does not look at you. "Everybody's taking it," he says.

{man} is beside you. He has heard all of it.`, answers: {
    refuse: { label: 'Refuse it, where the wall can see you do it.',
      clean: 'You close the man\'s hand over his coins and push it back at him, and say, loud enough for the stretch of wall on either side, that you are a soldier of the Roman people and not of Caelius Pollio. Nobody says anything. But in the morning, when the garrison shouts for peace, there is a stretch of the wall where nobody shouts, and it is yours, and the men on either side of it shout less loudly than they meant to.',
      price: 'You push the man\'s hand away and tell him no. He shrugs, and goes on along the wall. In the morning you do not shout. It does not seem to make any difference.',
      wrong: 'You tell him no, and tell him what you think of the prefect, and the man takes it to the prefect word for word, as a man does who has just been paid. In the morning the prefect knows your name.' },
    proof: { label: 'Take it, and send it after Casperius as proof of what Pollio is doing.',
      clean: 'You take the silver and thank him. Before dawn you have it in a bag sealed with your own ring, and a letter with it in your best hand, and a rider of the king\'s who knows the hill paths. Casperius is on his way to the governor of Syria. Now the governor will know what was paid, and to whom, and by whose order. You keep a coin of it for yourself, to remember the weight.',
      price: 'You take the silver, and get it out of the fortress with a letter, by a man you think you can trust. You will not know for months whether it got there.',
      wrong: 'You take the silver and get it out of the fortress with a letter, and the man who carries it is the prefect\'s, and by morning the prefect has your letter on his table, and your name, and a report going south that says the opposite of what you wrote.' },
    keep: { label: 'Take it, and keep quiet. Nothing you do will change what happens now.',
      clean: 'You take it. He is right: everybody is taking it. In the morning you stand on the wall with the rest of them and you do not shout, but you do not need to; enough of them are shouting. The silver is heavy in your belt for a long time afterwards. {man} does not mention it, ever, which is how you know he has not forgotten.',
      price: 'You take it. Everybody is taking it. In the morning you stand on the wall and listen to the others shout. {man} does not mention it, ever.',
      wrong: 'You take it. Everybody is taking it. In the morning you stand on the wall and listen to the others shout. {man} does not mention it, ever.' },
  } },
  // J5, autumn 51: a village near Beth-horon, during the punishment for the robbery on the road
  scroll: { title: 'The scroll', text: `A week after the feast, robbers stop a servant of Caesar on the road below Beth-horon, a freedman called Stephen with a mule train of the procurator's furniture, and strip him to his tunic. Cumanus sends the cohort to the villages along the road to bring in their headmen in chains, for not catching the robbers, and to take what it likes. The section is in the third village, among the vines.

It is not a fight. Nobody in the village lifts a hand. The cohort goes through the houses one at a time and brings out what it wants, and the women stand in the lane with their children and watch, and the old men stand in front of the little house of prayer at the end of the lane and say nothing.

A man of the cohort, not of your section, goes into the house of prayer and comes out with a scroll in a cloth, and unrolls it in the lane, and laughs, and says something about the God of the Jews. Then he takes it in both hands to tear it. The old men make a sound you have not heard a man make before.

{man} is next to you. He has stopped, with a jar in his arms, and is looking at you.`, answers: {
    stop: { label: 'Stop him. Now, in front of all of them.',
      clean: 'You are across the lane before he has the first tear in it, and you take the scroll out of his hands, and when he swings at you, you put him on the ground. You give the scroll to the oldest of the old men, cloth and all. He takes it from you as if it were a child. The cohort\'s centurion asks what happened, and you tell him, and he looks at the man on the ground for a long time and says nothing. In Caesarea, a week later, a merchant you have never met sends the section a jar of wine and a message: he heard.',
      price: 'You stop him, but not before the first tear. He comes at you, and his friends come with him, and you give the scroll to the old men with blood on your hands that is yours. It is torn. It is not burned.',
      wrong: 'You go for him, and he has friends in the cohort, and they are quicker than the section. When it is over you are on the ground and the scroll is in the fire, and the centurion has your name for brawling with your own side in front of the natives.' },
    report: { label: 'Take his name to the centurion. Let Rome deal with its own.',
      clean: 'You do not move in the lane, because one man moving in the lane will start something the cohort cannot stop. You take the man\'s name and the names of everyone who saw it, and you give them to the centurion that night, and the centurion takes them to Caesarea. When the crowds come down to Caesarea to Cumanus a week later, the procurator already has the man. They behead him in front of them. The section knows who brought it.',
      price: 'You give the centurion the man\'s name. When the crowds come to Caesarea, the procurator gives them the man\'s head. The section knows who brought it, and not all of them think it was right.',
      wrong: 'You give the centurion the man\'s name, and the centurion tells you to mind your own section, and the man hears who gave his name. In Caesarea the procurator has him beheaded anyway, when the crowds come. But in the cohort, now, they say you are a man who talks.' },
    away: { label: 'Look away. It is not your section, and not your God.',
      clean: 'You turn back to the house in front of you. Behind you there is the sound of it tearing, and then the sound of the fire, and the old men. When you come out of the house {man} is still standing in the lane with the jar in his arms. He does not look at you on the march back.',
      price: 'You turn back to the house in front of you. Behind you there is the sound of it tearing, and the fire. {man} does not look at you on the march back.',
      wrong: 'You turn back to the house in front of you. Behind you there is the sound of it tearing, and the fire. {man} does not look at you on the march back.' },
  } },
};

/** The silver's opening, by the posting's result (A6): who knew, before the night of the silver. */
export const CHAPTER4_BACK: Record<string, (s: Run) => string> = {
  silver: (s) => {
    const r = s.told.find((t) => t.e === 'mission' && t.id === 'gorneae');
    const result = r?.e === 'mission' ? r.result : 'failed';
    if (result === 'met') return 'Casperius went out under the truce three days ago, riding for Iberia and then for the governor of Syria, with the section\'s letters in his saddlebag: every word Pollio has said to the Iberians, and every coin, as far as the section could find them. Whatever happens at Gorneae now, Rome will know.';
    if (result === 'part') return 'Casperius went out under the truce three days ago, riding for Iberia and then for the governor of Syria. He has some of what the section found in his saddlebag. Not all of it. Enough, maybe.';
    return 'Casperius went out under the truce three days ago, riding for Iberia and then for the governor of Syria, and whatever he carries, it is not anything the section found. The prefect is alone with the garrison now.';
  },
};
