// Chapter 2's words (FRAME-chapter2, approved 2026-12-19: "I agree with your recommendations"; the
// rules are data.ts CHAPTER2, MASTER_RISK and KEYFIGHTS.raiders, rules 16):
// - the raiders at dawn (G3), Lower Germany's first fight of 47, the chapter's key fight: the
//   opening, the exchanges, the turn into single combat, the afters;
// - the talks (G5), autumn 48: what you tell the section about Gannascus;
// - which master (R4), autumn 48 at Ostia: who hears of the wedding from you;
// - the tribune going home (D1), the line before the posting choice.
//
// History (docs/HISTORY.md, checked 2026-12-18/19 through search results, tertiary):
// - Gannascus, a Canninefas, once an auxiliary, a deserter, raiding the coast of Gaul with the
//   Chauci in light boats; Corbulo's agents among the Greater Chauci; his death by a ruse; the
//   Chauci unsettled; the halt across the Rhine (Annals 11.18-20). How the ruse was done is not
//   told: the words never say who struck, only that he came to talk and did not go home.
// - In the autumn of 48 Claudius was at Ostia to sacrifice while Messalina married Silius in
//   Rome; Narcissus led the reaction; the prefect Lusius Geta was set aside for the day as too
//   easily swayed (Annals 11.26-33). Claudius's harbour at Ostia was begun in 42; the ship that
//   brought Caligula's obelisk was sunk to found its lighthouse (Suetonius, Claudius 20; Pliny).
//   Legionaries on the works is plausible, not sourced (FRAME-chapter2 section 10).
// - Narcissus is the man on the tribunal at the refusal to sail in 43 (Dio 60.19; crossing.ts).

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';
import { TRIBUNE, shoulderOf, menOf, type Men } from './chapter1';

const FRIEND = 0;
const anyBut = (m: Men, not: (string | null)[]) => m.find((x) => x && !not.includes(x)) ?? null;
const friendOf = (m: Men) => m[FRIEND] ?? anyBut(m, [shoulderOf(m).name]);

// ---- the raiders at dawn (G3) -------------------------------------------------------------------

/** The opening, on the style screen: the creek at first light, as the briefing left him. */
export function raidersOpening(s: Run): string {
  const m = menOf(s), sh = shoulderOf(m);
  const brief = s.told.find((t) => t.e === 'plan' && t.q === 'brief' && t.id === 'gannascus');
  const how = brief?.e === 'plan' && brief.a === 'guide' && brief.grade === 'clean'
    ? 'The one-eared man said dawn, with the tide behind them, and he was right.'
    : brief?.e === 'plan' && brief.a === 'ground' && brief.grade === 'clean'
      ? 'It is one of the creeks you marked on the prefect\'s board: hard mud at low water, reeds to hide a boat in.'
      : brief?.e === 'plan' && brief.a === 'ready' && brief.grade !== 'wrong'
        ? 'The section has drilled for this on a sand bar until they hated you. Now they are about to find out why.'
        : 'Nobody told you it would be this creek. Nobody told you anything.';
  const shoulder = sh.name
    ? (sh.old ? `${sh.name} is beside you in the reeds, chewing a stalk of grass. "They'll come in fast and want it done fast," he says. "Don't give them fast."` : `${sh.name} is beside you in the reeds, very still.`)
    : 'You lie in the reeds alone at your end of the line.';
  return `Three nights the section has lain in the reeds by this creek, and three dawns nothing has come but herons. The fourth dawn is the colour of pewter, and the mist sits on the water so thick you can hear the tide turning before you can see it.

${how}

${shoulder}

Then oars. Not many: muffled, the blades going in clean. Three boats come out of the mist one behind another, long and low and sharp at both ends, a dozen men in each, and the first runs up on the mud not thirty paces from where you lie. They are over the side before it stops, into water to the knee, shields on their backs and axes in their hands.

One of them is shouting the step at the others. He is shouting it in Latin.

The optio whistles. You come up out of the reeds.`;
}

const RAID_EX = [
  'The first one sees you late and comes anyway, up the mud at you with his axe held short, the way a man holds it who has done this on a ship\'s deck. His feet are better on this ground than yours. He knows it.',
  'The mud has your left foot to the ankle and will not give it back. Beside you somebody has a man down and is kneeling on him in the water. The tide is coming in round your legs, cold, and pulling.',
  'A boy with a fish-spear tries for your legs from under the boat\'s side. Behind him men are trying to push the boat off again, and the boat will not go, because the tide has not come far enough yet.',
];
const RAID_LAST = 'The water is at your knees and still rising. Your breath is gone. Your shield arm is full of sand and the sword is a bar of lead, and the men in front of you know as well as you do that the tide will float their boat in a moment more.';

/** The raiders' words for exchange `i` of `n` (from 0); the last is always the last. */
export function raidersExchange(i: number, n: number): string {
  if (i >= n - 1) return RAID_LAST;
  return RAID_EX[i] ?? '';
}

/** The turn into single combat: the man who shouts the step in Latin. */
export function raidersTurn(s: Run): string {
  const f = friendOf(menOf(s));
  return `The line on the mud breaks into knots, and the knots into men. Out of the press comes the one who was shouting the step: a big man in a Roman mail shirt gone brown with salt, an auxiliary's shirt, with the rings at the shoulder mended in copper. He has a cavalry sword. He knows how you will hold your shield, because somebody taught him in the same drill as you.${f ? ` ${f} shouts something you do not hear.` : ''} It is you and him.`;
}

/** What came after the raiders, by its result (fight.ts tells it with the men as they stood). */
export function raidersAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  if (result === 'decisive') return `When it is over two of the boats are yours and the third is a long way out, its rowers pulling like men with the sea behind them. The prefect of the fleet comes along the bank at a jog with his cloak held up out of the mud, and looks at the man in the auxiliary's mail shirt lying on his face at the water's edge, and then at you. "Him," he says. "We've been looking for him since the spring." He asks your name. He writes it down himself.${f ? ` That night ${f} tells it in the barrack as though he was the one who did it, and you let him.` : ''}`;
  if (result === 'won') return `They get one boat off on the rising tide and leave the other two, and the dead. You stand in the creek to your knees with the water going pink round you and cannot remember putting your shield down.${sh.name ? ` ${sh.name} wades out and picks it up and hands it to you. "Hold on to that," he says. "The legate hangs men for less."` : ' Nobody brings it to you. You wade out and get it yourself.'} Corbulo does: everyone knows about the man by the rampart without his sword.`;
  if (result === 'lost') return 'The tide comes in faster than anyone thought, and floats two of their boats off the mud with the raiders hauling themselves in over the sides, and you are left standing in the water to your thighs with nothing in front of you but mist. One boat stays, and the dead in it. The prefect does not ask your name. He asks why there were three boats in the creek and only one left in it.';
  if (result === 'down') return rescued
    ? 'You go down in the shallows and the tide comes over your face, salt, and brown, and very quiet. Then hands in your armpits, and the sky, and someone swearing at you in a voice you know, hauling you backwards up the mud like a sack of meal with your heels drawing two lines in it. "Not here," the voice keeps saying. "Not in this. You are not drowning in a ditch in Germany."'
    : 'You go down in the shallows and the tide comes over your face, salt, and brown, and very quiet. When you come back you are on your side on the mud above the water line, and you do not know how you got there. The fight is over. The herons are back. Nobody is near you, and the tide has gone out again and left you there.';
  return '';
}

// ---- the moments: the talks (G5), which master (R4) ---------------------------------------------

export const CHAPTER2_WORDS: Record<string, CrossingWords> = {
  // G5, autumn 48: the night after the talks, whatever came of them
  talks: { title: 'What you tell them', text: `{back}

That night it rains, the thin cold rain of the estuaries that does not fall so much as hang, and the section sits under the eaves of a boat shed with a fire that will not draw. Nobody says much. Down at the quay they are loading the warships to go back up the Rhine, because a letter has come from Rome, and the legate is to bring the army back across the river and stay there.

{man} has been waiting all evening. You can see it in how he sits. When he speaks, it is to you, and loud enough for everyone.

"He came under a green branch," {man} says. "To talk. That's what they say in the town. He came to talk, and he didn't go home." He looks round the fire. "I'd like to know what we are, now. That's all. I'd like somebody to tell me."

Every man under the eaves is listening for what you say.`, answers: {
    truth: { label: 'Tell them the truth, all of it: what was asked, and why, and what you think of it.',
      clean: 'You tell it plainly, the order and the reasons for it, the deserter and the burned coast, and the green branch, which you do not pretend away. When you have finished nobody speaks for a while. Then {man} nods, once, as if you have paid a debt he did not expect to be paid. "All right," he says. "Now we know." It is the first time the section has heard you say that you do not like a thing and did it anyway. They think better of you for both halves.',
      price: 'You tell them what you know, which is less than you would like. They listen. Some of them would rather not have heard it; one or two go off into the rain to be on their own with it. But nobody can say afterwards that you lied to them.',
      wrong: 'You tell them the truth, and you tell it too well. By morning half the quay has it, and by the next day so has a centurion of Corbulo\'s staff, who comes to find you and stands very close, and tells you that what was done at the talks is the legate\'s business and the Emperor\'s, and that soldiers who talk about it do not get asked again.' },
    orders: { label: 'Tell them it was orders, and that is all a soldier needs to know.',
      clean: 'You say it the way the centurions say it, flat and final: orders, the legate\'s, and the Emperor\'s behind him, and nobody round this fire was asked for an opinion. It works. The section closes up round it, glad to have something to hold. Word goes up the line that you kept your men steady when the whole quay was talking. {man} looks at you across the fire for a long moment, and then looks away, and does not ask you anything again for a long time.',
      price: 'Orders, you say. It is true, as far as it goes. The section accepts it, because it is easier. {man} does not, and does not pretend to.',
      wrong: '"Orders," {man} says, after you. "Orders." He laughs, not kindly, and two or three of the others laugh with him, and you understand that you have said exactly what he hoped you would say, so that he could laugh at it in front of everyone.' },
    nothing: { label: 'Say nothing. Let it lie.',
      clean: 'You say nothing at all. After a while {man} gives up waiting and turns back to the fire, and someone starts a story about a girl in Ara Ubiorum, and the night goes on. But he has had his answer, and so have the others. Silence is an answer.',
      price: 'You say nothing at all. After a while {man} gives up waiting and turns back to the fire, and someone starts a story about a girl in Ara Ubiorum, and the night goes on. But he has had his answer, and so have the others. Silence is an answer.',
      wrong: 'You say nothing at all. After a while {man} gives up waiting and turns back to the fire, and someone starts a story about a girl in Ara Ubiorum, and the night goes on. But he has had his answer, and so have the others. Silence is an answer.' },
  } },
  // R4, autumn 48: the word from the city reaches Ostia, where the Emperor is sacrificing
  master: { title: 'Which master', text: `The rider comes down the river road from the city after dark, on a horse that is finished, and he is not looking for you. He is looking for anybody. He is one of the boys who run errands for the freedman who has charge of the works, and he is crying, and it takes you a long time to get sense out of him.

When you do, you understand why he is crying. In Rome, today, in the light, with witnesses and a dowry and the auspices taken, the Empress has married Gaius Silius, the consul-elect. The Emperor is here at Ostia, sacrificing, and does not know. Half the city knows. Her friends hold the city and the palace. By morning they may hold the Emperor too.

The Emperor's house is across the harbour from the works, past the hulk of the great ship they sank to found the lighthouse on. In it, tonight, are the Emperor, his freedman Narcissus, who has the letters and the Emperor's ear, and Lusius Geta, prefect of the guard, with the cohorts that came down with them.

{back}

Somebody will tell them by morning. The question is whether it is you, and which of them you tell.`, answers: {
    narcissus: { label: 'Go to Narcissus. It is his work you came here for, and he will act.',
      clean: 'It takes the whole night and every word you have, and in the grey before dawn you are standing in a room full of lamps in front of a small, very clean man who listens without moving. When you have done, he asks you two questions, both the right ones, and then he dismisses you and calls for his secretaries before you are through the door. Whatever happens now, it happens fast, and it starts with what you told him. He will not forget who told him first.',
      price: 'You get as far as a secretary of his, a Greek with ink on his fingers and no time, who writes down what you say and sends you away. It reaches Narcissus. You do not know how soon.',
      wrong: 'His door is shut to soldiers, and so is every door between you and it. By the time you have argued your way past the second, the morning has come, and someone else has already told him.' },
    geta: { label: 'Go to Geta, the prefect of the guard. It is the proper way, and a soldier can reach him.',
      clean: 'A soldier with news can reach a soldier, and the prefect\'s tribune takes you to him within the hour. Geta listens, and swears, and sends for Narcissus, and you are in the room when they speak, and they both know your face after that. It is done the proper way. You hope that is going to matter.',
      price: 'The prefect\'s tribune hears you out and takes it to him. It is passed on. It is done the proper way, and slowly.',
      wrong: 'The prefect will not be woken for a rumour brought by a legionary off the harbour works. By the time anyone listens, the morning has come and the news is everywhere, and your part in it is that you were seen at the guard\'s door, in the dark, on that night of all nights.' },
    out: { label: 'Keep the section out of it. Whoever wins will want to know who was where tonight.',
      clean: 'You send the boy on to the Emperor\'s house alone, and you keep the section at the works with the gates shut and nobody in or out. Whatever happens tonight, nobody will be able to say where you stood, because you stood nowhere.',
      price: 'You send the boy on to the Emperor\'s house alone, and you keep the section at the works with the gates shut and nobody in or out. Whatever happens tonight, nobody will be able to say where you stood, because you stood nowhere.',
      wrong: 'You send the boy on to the Emperor\'s house alone, and you keep the section at the works with the gates shut and nobody in or out. Whatever happens tonight, nobody will be able to say where you stood, because you stood nowhere.' },
  } },
};

/** The moments' read-backs (`{back}`). The talks: what was done there, by the posting's result.
 *  Which master: the refusal to sail, if he shouted Narcissus down on the tribunal in 43. */
export const CHAPTER2_BACK: Record<string, (s: Run) => string> = {
  talks: (s) => {
    const r = s.told.find((t) => t.e === 'mission' && t.id === 'gannascus');
    const result = r?.e === 'mission' ? r.result : 'failed';
    if (result === 'met') return 'It was done the way the legate wanted it done. Gannascus came to the talks with his chosen men, under a green branch, and he did not go home, and you were part of how that happened. The Chauci know by now. So do the Frisii, and every fisherman on the coast.';
    if (result === 'part') return 'It was done, though not cleanly, and not all of it the way the legate wanted. Gannascus came to the talks under a green branch and did not go home. Some of his men did, and they are telling it all along the coast.';
    return 'It was done anyway, without you: what you were sent for came apart, and Corbulo\'s own men finished it their way. Gannascus came to the talks under a green branch and did not go home. The section was near enough to know, and not near enough to have a say.';
  },
  master: (s) => (s.said.refusal === 'shout'
    ? 'You saw Narcissus once before, five years ago, on a general\'s tribunal at the edge of the Ocean, and you shouted him down with the rest: Io Saturnalia. He will not remember your face. You remember his.'
    : 'You saw Narcissus once before, five years ago, on a general\'s tribunal at the edge of the Ocean, when the army would not sail and a freedman had to shame it into the boats. He will not remember your face.'),
};

/** The key fights' titles (data.ts KEYFIGHTS). */
export const KEY_TITLES2: Record<string, string> = { raiders: 'The raiders at dawn' };

// ---- the tribune goes home (D1) -------------------------------------------------------------

/** After the tribune's own words (chapter1.ts tribuneAsks): his tribunate is over, and the choice. */
export const TRIBUNE_HOME = `His tribunate is over. In the spring ${TRIBUNE} goes home to Rome to stand for office, the first rung of the ladder his family has climbed for two hundred years, and he means to have men of his own when he gets there. He has two places for the section. The new legate in Lower Germany, Domitius Corbulo, has written asking for men who know rivers and mud, and a word from ${TRIBUNE.split(' ')[1]} will put the section in his hand. Or the section can come to Rome, where there is work at the Emperor's new harbour at Ostia for men who can be trusted, and where ${TRIBUNE.split(' ')[1]} can keep them in sight.`;
