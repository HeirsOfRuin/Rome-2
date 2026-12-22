// Chapter 3's words (FRAME-chapter3, approved 2026-12-22: "Go with recommendations and continue";
// the rules are data.ts CHAPTER3 and KEYFIGHTS.aorsi, rules 17):
// - with the Aorsi (B3), the Bosporus's first fight of 49 and the game's first mounted fight: the
//   opening, the exchanges, the turn, the afters;
// - the levies (B2), summer 49: how the section stiffens the king's Bosporans;
// - Uspe (B5), autumn 50: the order;
// - the men of Varus (C5), autumn 50: who comes out.
//
// History (docs/HISTORY.md, checked 2026-12-22 in the Perseus translation of the Annals, Church
// and Brodribb, through raw.githubusercontent.com):
// - 12.15: Mithridates, deposed, gathers the tribes; Cotys, young and without experience, is left
//   with a few cohorts under Julius Aquila, a Roman knight; Zorsines of the Siraci is against them;
//   Eunones of the Adorsi (the Aorsi) joins Rome: "Eunones should engage the enemy with his
//   cavalry, and the Romans undertake the siege of towns".
// - 12.16: the army marches "the Adorsi in the van and the rear, while the centre was strengthened
//   by the cohorts, and native troops of Bosporus with Roman arms" (the levies); Soza in Dandarica;
//   across the Panda to Uspe, on high ground, "walls and fosses; only the walls, not being of stone,
//   but of hurdles and wicker-work with earth between"; towers raised to throw brands and darts.
// - 12.17: "they sent an embassy asking mercy for the freeborn, and offering ten thousand slaves.
//   As it would have been inhuman to slay the prisoners, and very difficult to keep them under
//   guard, the conquerors rejected the offers preferring that they should perish by the just doom
//   of war. The signal for massacre was therefore given to the soldiers, who had mounted the walls
//   by scaling ladders." Zorsines gives hostages; on the way home ships are driven on the shore of
//   the Tauri, who kill the commander of a cohort and several auxiliaries.
// - 12.27: the left-hand column "cut off the plunderers, just on their return, after a riotous
//   enjoyment of their spoil, when they were heavy with sleep. It added to the men's joy that they
//   had rescued from slavery after forty years some survivors of the defeat of Varus."
// Invented: the sons born to the old men in slavery (FRAME-chapter3 question 5), every name.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { shoulderOf, menOf, type Men } from './chapter1';

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;

// ---- with the Aorsi (B3) ------------------------------------------------------------------------

/** The opening, on the style screen: the column on the march, as the briefing left him. */
export function aorsiOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m);
  const brief = s.told.find((t) => t.e === 'plan' && t.q === 'brief' && t.id === 'bosporus');
  const how = brief?.e === 'plan' && brief.a === 'guide' && brief.grade === 'clean'
    ? 'Eunones\'s nephew told you last night where they would come from, out of the gully with the dead tamarisk, and drew it in the dust with his whip. He was right.'
    : brief?.e === 'plan' && brief.a === 'ground' && brief.grade === 'clean'
      ? 'You rode this valley two days ago with the scouts. You know the gully on the left, and what could be in it.'
      : brief?.e === 'plan' && brief.a === 'ready' && brief.grade !== 'wrong'
        ? 'The section has been in the saddle every day since Byzantium, until the horses were sick of them. Now they will find out whether it was enough.'
        : 'Nobody told you anything about this valley except that it was empty.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} rides at your knee, sitting his horse like a sack of turnips and swearing at it in an undertone. "Don't get in front of the Aorsi," he says. "They won't stop for you."` : `${sh.name} rides at your knee, too stiff in the saddle, watching the hills.`)
    : 'You ride alone at your end of the line.';
  return `The column goes east across the grass in the order Aquila set it: the Aorsi in front and behind, a cloud of riders on small fast horses with their lances up; the cohorts in the middle, and the king's Bosporans with them in the Roman kit they were given in the spring. The section is on horseback, which none of you were born to, with the little ala that rides between the cohorts and the Aorsi at the rear to carry the orders back and forth.

${how}

${shoulder}

The grass is up to the horses' bellies and the sky is enormous. Then dust, on the left, where there should not be any. Riders come out of the gully at the gallop, low on their horses' necks, two or three hundred of them, Mithridates's men, the Dandaridae, aiming for the gap between the cohorts and the rearguard. Aiming for you.

The Aorsi at the rear give a howl like wolves and turn. The decurion of the ala shouts. You put your horse at them.`;
}

const AORSI_EX = [
  'The man coming at you rides as if he grew out of the horse. He does not come straight: he swings out wide, and comes in again from your shield side, and his lance point is a hand from your face before you have your horse turned.',
  'Dust everywhere, and the noise of it: horses screaming, the Aorsi howling, somebody\'s horse down and kicking. You cannot see the cohorts. You cannot see anything but the man in front of you and the grass under your horse\'s feet.',
  'Your horse is blown and frightened and wants to go back to the others, and you are fighting it as hard as you are fighting him. An arrow goes past your ear from somewhere; nobody on this steppe cares whose side it lands on.',
];
const AORSI_LAST = 'Your horse is finished, and so are you. Your sword arm will not come up as high as it did. The man in front of you is still sitting his horse as easily as a man sits a chair, and he knows exactly how tired you are.';

/** The Aorsi fight's words for exchange `i` of `n` (from 0); the last is always the last. */
export function aorsiExchange(i: number, n: number): string {
  if (i >= n - 1) return AORSI_LAST;
  return AORSI_EX[i] ?? '';
}

/** The turn into loose fighting on foot: the horses down or bolted. */
export function aorsiTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `Your horse goes down. You never see what does it: one moment it is under you and the next you are on the ground in the long grass with the breath knocked out of you and the horse thrashing beside you. All round you it is the same, men on foot in the grass, horses running loose, and the Dandaridae coming back for the men on the ground, which is what they are good at.${f ? ` Somewhere close ${f} is shouting your name.` : ''} You get your shield up. It is fighting on foot now, in grass to the waist, in a fight that was made for horses.`;
}

/** What came after the fight with the Aorsi, by its result. */
export function aorsiAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `It ends as fast as it began. The Aorsi come round behind the raiders and they break, back into the gully and out the far side, with the Aorsi after them howling. When the dust comes down the gap in the column is closed, and the section is standing in it. Eunones's nephew rides back with two heads on his saddle and looks at you a long time, and then says something to the men with him, and they laugh, and he leans down and gives you his hand. In the evening there is a sheep for the section, sent from the Aorsi's fires, with the word that the Romans who ride like farmers fight like Aorsi.${f ? ` ${f} eats most of it.` : ''}`;
  if (result === 'won') return `They do not get through. They wheel off, back into the gully, and the Aorsi let them go, because Aorsi do not chase into gullies. The column closes up and goes on east as if nothing has happened. You walk beside your horse for an hour because neither of you can face the other.${sh.name ? ` ${sh.name} walks with you. "Better on your feet," he says. "Always better on your feet."` : ''}`;
  if (result === 'lost') return 'They get into the gap and through it, and cut out a string of the baggage mules, and are gone with them into the grass before anyone can stop them. The Aorsi go after them and come back at dusk with nothing. Aquila asks the decurion of the ala what happened at the rear. The decurion looks at the section, and Aquila looks at the section, and nobody says anything at all.';
  if (result === 'down') return rescued
    ? 'You go down in the grass and the horses go over you. Then hands, and a shield over your head, and someone hauling you by the belt toward the cohorts with the Dandaridae circling, and the voice of a man you know telling you over and over that you are not dying on a field without a name.'
    : 'You go down in the grass and the horses go over you. When you come back the sky is turning and an Aorsi boy is kneeling beside you, going through your belt for anything worth having. He sees your eyes open and grins, and puts it all back, and goes to fetch someone.';
  return '';
}

export const KEY_TITLES3: Record<string, string> = { aorsi: 'With the Aorsi' };

// ---- the moments: the levies (B2), Uspe (B5), the men of Varus (C5) -----------------------------

export const CHAPTER3_WORDS: Record<string, CrossingWords> = {
  // B2, summer 49: the king's Bosporans, in Roman kit, before the column marches
  levies: { title: 'The king\'s Bosporans', text: `King Cotys has an army, Aquila says, the way a boy has a sword: he has been given it, and does not know which end to hold.

There are six hundred of them in a camp outside the city, Bosporans, Greeks and half-Greeks and men from the farms behind the coast, and Rome has given them its own kit for the war: mail, helmets, the big curved shields, javelins. They wear it like borrowed clothes. They are brave enough; they are not afraid of the Dandaridae. But they have never stood in a line in their lives, and in a month they will have to stand in one in the middle of Aquila's column, between the cohorts, with Mithridates's horse coming at them across the grass.

The section is to make them soldiers by then. "Not Romans," Aquila says. "I'm not asking for miracles. Soldiers."

They are waiting for you on the field in the morning, six hundred of them, talking.`, answers: {
    drill: { label: 'Drill them the Roman way, from the beginning: the step, the shield, the line, again and again.',
      clean: 'You start where every recruit starts, with the step, and you do not let them past it until they hate you. Then the shield, then the line, then the line again, in the heat, every day for a month. By the end they can close up and hold, and open and let the javelins through, and close again, and they are vain about it. When the column marches, they march in step. Aquila notices.',
      price: 'You drill them as hard as a month allows. Some of it takes. They can form a line, if they are given time to form it.',
      wrong: 'You drill them as if they were recruits at the depot, and they are not, and they will not be treated like it. By the third day half of them have gone home to the farms, and the rest are sullen and slow, and the king\'s officers are complaining to Aquila.' },
    ranks: { label: 'Go into their ranks: march with them, eat with them, and fight their way until they will fight yours.',
      clean: 'You split the section among them, a man to every company, and you live with them: their fires, their bread, their wine, which is terrible. You learn how they fight, and then you show them, a little at a time, what a Roman line does better. By the end of the month they would follow the section anywhere, and the king\'s steward, who has been watching all of it, comes to find you with a jar of the good wine.',
      price: 'You put a man of the section in each of their companies. It is slow, and they are slow to trust you, but some of them begin to.',
      wrong: 'You split the section among them, and a Bosporan sergeant who did not want a Roman in his company picks a fight with the man you put there, and the man you put there wins it, badly. After that nobody in that company will stand next to a Roman.' },
    front: { label: 'Lead from the front: show them, in a fight, what a Roman does, and let them see it.',
      clean: 'There is a village of the Dandaridae two days out that has been raiding the coast. You take a hundred of the Bosporans and the section and go in at first light, and you go in first, and they see you do it. The village is burned by noon. On the march back they sing, and the song has your name in it, in Greek, mispronounced.',
      price: 'You take some of them out on a raid, and go in first, and they follow you, mostly. It is a start.',
      wrong: 'You go in first, as you meant to, and the Bosporans do not follow, and for a long moment you are alone in a village street with the section strung out behind you and a man coming at you with a scythe. You get out of it. You get out of it with his mark on your arm.' },
  } },
  // B5, autumn 50: the morning after the first assault, at Uspe
  uspe: { title: 'Uspe', text: `{back}

In the morning, before the ladders go up again, the town sends out men under a branch. They ask mercy for the freeborn. For that they offer ten thousand slaves: everything the town owns, everything it is.

You are near enough to the generals' tent to hear it argued. It does not take long. Ten thousand prisoners is ten thousand mouths, and ten thousand men to guard, on the steppe, three days from the Tanais, with an army that is mostly cohorts and Aorsi. It would be inhuman, somebody says, to kill them once they had surrendered. And impossible to keep them. So the offer is refused, and the town is to have the fate of war.

The signal will be given when the walls are taken. Everyone knows what it means.

{man} is beside you at the foot of the ladders, checking the edge of his sword with his thumb, not looking at you. Your century goes over the wall on the left, by the gate.`, answers: {
    carry: { label: 'Carry out the order. It is war, and it is the order.',
      clean: 'You go over the wall with the section behind you, and you do what you were told to do, and you keep the section together while you do it, so that it is done the way soldiers do things and not the way a mob does them. It is quick. It is still what it is. At the end of the day the tribune of the cohort finds you at the gate and says you kept your men in hand when others did not. {man} does not speak to you that night, or the next.',
      price: 'You go over the wall and do as you were told. The section does it with you, most of them. It is the worst day any of you has had in the army, and nobody talks about it afterwards, which is not the same as forgetting.',
      wrong: 'You go over the wall and it gets away from you: the section breaks up into the streets and you lose them, and what is done in the streets is not done by order or by anyone\'s order. That evening you count them back in one at a time. {man} comes in last, with blood to the elbows, and looks at you as if you were the one who gave the signal.' },
    gate: { label: 'Take the gate, and hold it, and keep the section on it and out of the town.',
      clean: 'The gate is yours by the second hour, and you hold it: shields across the gateway, nobody in or out, the section facing outward while the town dies behind them. It is a real task and it needed doing. When it is over the section is the only one in the cohort that did not go into the streets. Nobody says why. {man} stands beside you on the gate all day and, at the end of it, puts his hand on your shoulder for a moment, and takes it away.',
      price: 'You take the gate and hold it, and keep the section on it most of the day. It is enough to keep them out of the worst of it.',
      wrong: 'You hold the gate, and the centurion comes along the wall and asks what a whole section is doing standing in a gateway when the town is being taken, and orders you in. You go in. At the end of the day the tribune knows your name, for the wrong reason.' },
    out: { label: 'Find a way out at the back of the town, and get some of them through it.',
      clean: 'There is a drain under the north wall, where the wicker meets the earth, and a boy of the town who knows it. You and two men of the section hold it while the town burns, and they come through in the dark, a few at a time: women, children, an old man carrying a smaller one. Sixty, perhaps. The Aorsi do not watch the north side; there is nothing on it but grass. Nobody else ever knows. {man} was one of the two, and does not ever speak of it either, but he looks at you differently after.',
      price: 'You find the drain, and get some of them through before the Aorsi come round that side. Not many. Some.',
      wrong: 'You find the drain, and the boy who knows it, and you are three faces into the dark when a tribune of the cohorts comes round the wall with a torch and a dozen men. He sees what you are doing. He sees your face. He does not say anything, then. He does not need to.' },
  } },
  // C5, autumn 50: the raiders' camp at dawn, after the left-hand column has fallen on it
  varus: { title: 'The men of Varus', text: `{back}

When the light comes up, the camp in the clearing is quiet. The raiders who were not killed asleep are gone into the trees, and their plunder is lying where they dropped it: cloth, pots, a bronze cauldron from somebody's kitchen on the Roman bank. And their slaves, sitting in a row under guard, where the Vangiones put them.

Most of them are from this summer's raid: farm people from the Roman bank, still in shock. But at the end of the row are four old men. They are thin and brown and grey-bearded, in Chatti clothes, and when you come along the row the oldest of them gets up, slowly, and draws himself up straight as a spear, and speaks to you in a Latin forty years old, a Latin you have only heard from grandfathers.

"Nineteenth legion," he says. "Third cohort. I was eighteen." And then he cannot say anything more.

There are young men with them, too, Chatti by their clothes and their hair: their sons, born in the forest, slaves like their fathers. They speak no Latin. They stand behind the old men and watch you, to see what Rome is.

{man} has the old soldier by the arms. He looks at you over the man's shoulder.`, answers: {
    order: { label: 'Bring them all out, every one, by order: they are Roman soldiers, and Rome takes back its own.',
      clean: 'You say it so the whole clearing hears: these men are soldiers of the Roman army, and the Roman army takes them home. You give the oldest your cloak. The column carries them out of the forest on the baggage mules, all of them, sons and all, and at the Taunus the legions come out of their camp to see them. Pomponius himself takes the old man\'s hand. The story is in every camp on the Rhine by the winter, and your name is in it.',
      price: 'You bring them out by order, all of them. It is done well enough. Two of the sons run in the night, back into the trees.',
      wrong: 'You give the order, and the oldest man looks at you, and sits down again in the row with the slaves. He has had forty years of being told where to go. He will not be ordered anywhere again, not even home. In the end you leave him there, because the column cannot wait.' },
    choose: { label: 'Ask them, in their own German as well as yours: who wants to come home?',
      clean: 'You ask it in Latin and then in German, so the sons hear it too. The old men talk among themselves for a long time. Two of them will come. One will not: he has a wife in a village two days east, and grandchildren, and he says Rome forgot him a long time ago and he has forgotten it. The oldest says he will come and see the river, and then decide. He talks to you all the way back, in his old Latin and his good German mixed, about men forty years dead, and he does not stop. When you reach the Taunus and the Roman camp, he looks at it for a long time, and decides to stay with Rome.',
      price: 'You ask them. Some will come; some will not. It is their choice, and you let it be.',
      wrong: 'You ask them in German, and your German is not good enough, and the sons hear something you did not mean, and the old men argue, and by the time it is sorted out the column is leaving. Two come. You never find out what the others would have said.' },
    families: { label: 'Bring them out, and their sons with them: nobody is leaving a man\'s son behind as a slave.',
      clean: 'You put the sons with their fathers and you bring them all out, through a forest full of angry Chatti, with old men on the mules and young men walking beside them. It is slow, and it is dangerous, and the section closes round them like a fist every time the trees thicken. Nobody is lost. At the Taunus the sons stand in the Roman camp looking at everything, and the old men stand with them, explaining it.',
      price: 'You bring the sons out with their fathers. The column is slow, and the section has to carry an old man most of the way, but you get through.',
      wrong: 'You bring the sons out with their fathers, and the column slows to their pace, and on the second day the Chatti who got away from the camp find it in the trees.' },
  } },
};

/** The moments' read-backs (`{back}`): Uspe by the posting's result; the men of Varus by the
 *  Upper German posting's. */
export const CHAPTER3_BACK: Record<string, (s: Run) => string> = {
  uspe: (s) => {
    const r = s.told.find((t) => t.e === 'mission' && t.id === 'bosporus');
    const result = r?.e === 'mission' ? r.result : 'failed';
    if (result === 'met') return 'The Aorsi held. Eunones\'s horse rode the whole march at the van and the rear and not one band of them went over to Mithridates, and the section had a hand in that. Uspe stands on its hill over the river Panda: walls and ditches, but the walls are wicker and earth, not stone. Yesterday the towers went up and the brands and darts went over, and if night had not come it would have been begun and ended in a day.';
    if (result === 'part') return 'The Aorsi held, most of them: a band rode off in the spring and was not seen again, but Eunones kept his word. Uspe stands on its hill over the river Panda, with walls of wicker and earth. Yesterday the towers went up, and only the night saved it.';
    return 'Whatever the section did, it was not what held the Aorsi; Eunones held them himself, for his own reasons. Uspe stands on its hill over the river Panda, with walls of wicker and earth. Yesterday the towers went up, and only the night saved it.';
  },
  varus: (s) => {
    const r = s.told.find((t) => t.e === 'mission' && t.id === 'chatti');
    const result = r?.e === 'mission' ? r.result : 'failed';
    if (result === 'met') return 'The left-hand column came on the raiders the way you said it would: in the clearing by the stream, on their way home, drunk on their spoil and asleep round their fires. The Vangiones went in at the first grey, and it was over before most of them were awake.';
    if (result === 'part') return 'The left-hand column came on the raiders on their way home, asleep in a clearing after a night of their spoil. Some of them got away into the trees. Enough did not.';
    return 'The left-hand column found the raiders without you: asleep in a clearing on their way home, after a night of their spoil. The section came up after it was done.';
  },
};
