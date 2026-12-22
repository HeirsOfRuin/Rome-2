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

// ---- Lower Germany: the footing of 47, the ways of 48, the talks, the halt (G2, G4, G6) --------
//
// The plan's screens told in Lower Germany: the same answers and effects as data.ts INTO and
// STEPS, words only. History (docs/HISTORY.md): the Frisii settled on land Corbulo marked out,
// with a senate, magistrates and laws, and a fort among them (Annals 11.19); a fortified post in
// the Chauci's country, agents among the Greater Chauci (11.18-19); the Chauci living on mounds
// raised above the highest tides (Pliny, Natural History 16.2, through secondary sources; Pliny's
// own unit served in this campaign). Invented: the salt boiler Wigbold, the headman Aldgisl's
// people, the hall on the mound where the talks are held. How the ruse was done is not told by
// Tacitus, so it is told here only from where the section stood.

type PlanLines = { text: string; answers: Record<string, { label: string; clean: string; price: string; wrong: string }> };

/** Summer 47: a footing on the coast, while Corbulo settles the Frisii. */
export const INTO_GERMANY: PlanLines = { text: `The raiders' boats have stopped coming into the creeks. The word on the quay is that they have gone back east along the coast to the Chauci, past the river mouths, to wait for the legate to go away the way legates do.

This one does not go away. All summer the army is on the coast, and the Frisii come in: first the headmen in ones and twos with their hands empty, then whole villages with their cattle. Corbulo has surveyors out with the groma, marking land for them on the dry ground behind the dunes, and an officer reading out to the headmen, through an interpreter, the laws they are to keep and the council they are to have. The engineers are already digging the ditch of a fort among them, so that nobody forgets who gave them the land.

The section is to be part of that, the prefect says: on the coast, among the villages, through the summer, until the boats are ready to go east. "Find out who talks to the Chauci," he says. "Somebody always does."

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the coast know the section: go in hard on the villages that still trade with the raiders.',
    clean: 'There is a village on the last dry ground before the marsh that sells the raiders fish and keeps their nets for the winter. You go in at dawn, by the drill, and you take the nets and burn them on the beach in front of everyone, and nobody is hurt, because nobody tries. After that the coast knows the section. Men step out of your road to say good morning.',
    price: 'You go in hard on a village that sells fish to the raiders, and get what you came for: the nets, and a boy who will talk. A man of the section takes a fish-spear through the calf from a woman who did not care for any of it. The coast steps aside for you after that. It does not like you.',
    wrong: 'You go in hard on the wrong village. They were Corbulo\'s new friends, with their land marked out and their laws read to them, and by evening a headman is in the legate\'s tent with his whole family behind him. The coast closes up like a fist.' },
  skill: { label: 'Learn the coast: the tides, the creeks, the mud, and who lives on what.',
    clean: 'You spend the summer learning the coast like a farmer learns a field. When the tide comes, how fast, which creeks fill first, where the mud will take a man and where it will hold a cart. You learn that the Frisii eat what the Chauci catch and the Chauci burn what the Frisii cut, and that the two of them talk every week, whatever the legate thinks. By autumn you could find your way along this coast in the dark, and some nights you do.',
    price: 'You learn some of the coast: the near creeks, the tides on the near beaches, who sells what. It is not much, but it is more than the prefect knows.',
    wrong: 'You go out on the flats with a boy who says he knows them, and the tide comes in behind you faster than a man can walk. You get back, wet to the neck. The whole coast hears about the soldiers who were nearly drowned on dry land, and laughs, and stops answering your questions.' },
  people: { label: 'Make friends: the headmen\'s sons, the salt boilers, the women at the market.',
    clean: 'There is a salt boiler called Wigbold who has a fire going on the shore day and night, and a tongue that goes faster than the fire. You sit by it most evenings, and bring wine, and listen. By the end of the summer half the coast has sat by that fire with you, and you know which headman\'s cousin married into the Chauci, and which one is sorry he did.',
    price: 'You make a friend or two: a salt boiler, a boy who mends nets. They talk to you. Not about everything.',
    wrong: 'You bring wine to the wrong fire. The man you drink with is the brother of a man the legate had flogged, and he takes your wine and your questions to everyone who will listen. By autumn you are the soldier who asks things.' },
} };

/** 48: the ways, two steps each, in the Chauci's country. */
export const STEPS_GERMANY: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `In the spring Corbulo takes the army east along the coast into the country of the Chauci, and builds a fortified post on the dry ground above an estuary, and dares them to do something about it.

They do. The raiders' boats come out of the estuary at night and burn the supply barges at the post's quay, two nights running. They come from a cluster of farmsteads on a mound out in the marsh, a mile off, where the tide makes an island of it twice a day and the paths across the mud are known only to them. Gannascus's men winter there. Take the mound, and he will have to come out, or come to talk.`, answers: {
      strike: { label: 'Lead the assault on the mound yourself, at low water.',
        clean: 'You go across the mud at the bottom of the ebb with the water sucking at your knees and the section behind you, and up the side of the mound before the dogs have finished barking. You are first over the fence. By the time the tide turns the mound is yours, and the boats are burning on their own beach.',
        price: 'You get up the mound first, and it is yours by the turn of the tide. But a man of the section went into the mud to the waist on the way across, and was still there when the spears came.',
        wrong: 'Half-way across the mud the ebb stops, and turns. They throw from the top of the mound, and the water comes up round you, and you go back the way you came with the section strung out behind you and the Chauci jeering from the fence.' },
      section: { label: 'Go in as a section, shields together, on the hard path the prisoners showed you.',
        clean: 'The path is where the prisoners said, a spine of harder ground under the mud, and the section goes along it in a file with shields locked on the left, and nothing they throw gets through. On top it is over in moments. They had not believed anyone could find the path.',
        price: 'The path holds, mostly. The section goes along it in a file with shields up and takes the mound, with men hurt where the path gave way and they had to drop their shields to get out.',
        wrong: 'The prisoners lied about the path, or did not know it. It goes nowhere. The section is broken up on the mud in the dark, each man for himself, and comes back by ones and twos.' },
      lead: { label: 'Plan it: boats round the back at high water, the section across the mud at the ebb.',
        clean: 'You put six men in two borrowed boats on the flood to lie off the back of the mound, and take the rest across the mud on the ebb. When they look one way, the boats come in the other. It is over before the tide is out.',
        price: 'The boats are late, and the plan goes ragged, but the mud party gets up and the boats get in, and between them the mound is taken.',
        wrong: 'The boats go aground on a bank nobody knew about, and sit there in plain sight while the mud party waits for a signal that never comes. In the morning you bring them off, and the Chauci watch you do it.' },
    } },
    { text: `The Chauci on the mounds round the estuary have seen what happened to the first one. Their headmen and Gannascus's men have drawn back to the biggest mound of all, out where the estuary widens: a whole village on a hill of turf and dung raised a man's height above the highest tide, with a fence round it, and a hall in the middle with a roof like an upturned boat.

They are not going to give it up. But they are thinking about talking. One more push decides whether they talk because they want to, or because they have to.`, answers: {
      ground: { label: 'Choose the ground: hold the paths across the mud, and let the tide do the rest.',
        clean: 'You put the section on the three paths across the mud, the only ways off the mound at low water, and sit there. Two tides, three. Nobody comes out, nothing goes in. On the fourth day a man in a white cloak comes down to the edge of the mud with a green branch.',
        price: 'You hold two of the three paths. It is enough to make them think. They think slowly.',
        wrong: 'You hold the paths, and they leave by a fourth that nobody knew about, at night, and are gone into the marsh. You have a mound full of dogs and old women.' },
      drive: { label: 'Drive them before they can dig in: across the mud at the next ebb.',
        clean: 'You go at the next ebb, with the section and two more behind it, before the fence can be doubled. They meet you at the top of the mound and break, and that evening they send down a man with a green branch.',
        price: 'You drive them, and they give the outer fence and hold the hall, and it costs you men hurt on the slope. But they send a man down with a green branch, in the end.',
        wrong: 'They have doubled the fence already. You get as far as the slope and no further, and lie in the mud below it under their spears until the tide comes and makes you go.' },
      show: { label: 'Show them the whole army: bring the warships up the estuary on the flood.',
        clean: 'You put it to the prefect of the fleet, and he likes it. On the next flood tide the warships come up the estuary under oars, one after another, with the sun on the bronze of the rams and the drums going, and anchor in a ring round the mound. Nobody fights. By evening a man comes down with a green branch.',
        price: 'The prefect sends three ships, not ten. They row up and down, and the Chauci watch. Some of them waver. It takes a while.',
        wrong: 'The ships come up on the flood, and the tide goes out under them faster than the pilots thought, and two of them sit on the mud with their oars waving like beetles\' legs for the whole of an afternoon. The Chauci come down to the edge of the mound to laugh.' },
    } },
  ],
  craft: [
    { text: `Corbulo has men among the Greater Chauci already, east beyond the estuaries: traders, interpreters, a freed slave who was born there. They are to bring the headmen round, and find out where Gannascus sleeps. The section is to go among them and be useful, and not be seen to be soldiers.

You go east in a salt boat with a Frisian at the steering oar who asks no questions if he is paid, and with the section in old tunics with their mail in the bilge under the salt, which is the most uncomfortable thing any of you has ever sat on.`, answers: {
      pass: { label: 'Pass as salt traders, and talk in their own tongue.',
        clean: 'You do the talking at every landing, in their own tongue, and you haggle like a man whose living depends on it. Nobody looks at you twice. By the fourth landing a headman\'s steward is buying salt from you and telling you which mound the deserter wintered on, because everybody knows, and it is nothing to him.',
        price: 'Your Germanic is good enough to buy and sell in, if not good enough to gossip in. They take you for traders from somewhere south. Nobody asks where.',
        wrong: 'At the second landing an old man listens to you haggle for a while and then says something to the boy beside him, and the boy laughs, and runs. You are back in the boat and pulling before he is out of sight.' },
      watch: { label: 'Lie up in the reeds, and watch the boats come and go until you know the pattern.',
        clean: 'Six days in the reeds on the edge of an estuary, cold, wet, eating salt fish. By the sixth you know which boats belong to whom, which mounds they come and go from, and which one has a man on it that the others come to, every evening, and go away from looking pleased.',
        price: 'You watch for four days and learn some of it: which boats are fishing and which are not. Not where they go home to.',
        wrong: 'On the third day a boy comes into the reeds after a duck and finds you lying there. He does not run. He looks at you for a long time, and then he goes home quite slowly. You leave that night.' },
      coin: { label: 'Pay your way in: a headman\'s steward will sell you anything.',
        clean: 'Silver opens the door, as it always does. The steward takes it and tells you what you want to know, and you have no idea if he has told anyone else for silver as well.',
        price: 'Silver opens the door, as it always does. The steward takes it and tells you what you want to know, and you have no idea if he has told anyone else for silver as well.',
        wrong: 'Silver opens the door, as it always does. The steward takes it and tells you what you want to know, and you have no idea if he has told anyone else for silver as well.' },
    } },
    { text: `You know roughly where he is: a mound in the outer marsh, among the Greater Chauci, where a headman called Aldgisl keeps a hall. What you need is the rest. Who is with him, who he trusts, what would bring him out to talk, and where he will agree to do it.`, answers: {
      read: { label: 'Work it out from everything you have seen and heard.',
        clean: 'You sit up one night with the section and lay it all out on the floor of the boat in shells and bits of rope, every mound, every boat, every headman, and in the morning you know. He trusts Aldgisl because Aldgisl owes him. He will come to talk if Aldgisl asks him, in Aldgisl\'s hall, under Aldgisl\'s roof, because he thinks no one will break that. You write it down for the agents. You do not like writing it.',
        price: 'You work out most of it: the mound, the headman, why he trusts him. Not what would bring him out.',
        wrong: 'You work it all out, carefully, and you are wrong. The man you thought he trusted is the one he trusts least. The agents waste a month on him.' },
      follow: { label: 'Follow his men when they go home, and see where it leads.',
        clean: 'Two of his men come to a landing to buy beer, and you follow their boat home across the flats at a distance in the dusk, and it leads you to Aldgisl\'s mound, and to a lamp lit late in the hall, and to a big man in a Roman mail shirt walking on the fence in the evening, the way an officer walks the rampart.',
        price: 'You follow his men part of the way home before you lose them among the creeks. It is enough to know which part of the marsh.',
        wrong: 'You follow his men across the flats, and at the edge of the reeds they stop and turn their boat round and wait for you. They know exactly who you are. You pull away, and they let you, and laugh.' },
      man: { label: 'Send a man of the section who can pass: he has the tongue, and the face.',
        clean: 'He goes in alone, in an old tunic with a sack of salt, and comes back four days later thinner, with it all: the mound, the hall, the headman, the man in the mail shirt. He does not say what it cost him to sit in that hall for four days and laugh at their jokes. He knows you know he did you a favour.',
        price: 'He goes in alone and comes back with some of it. He did you a favour going, and he knows it.',
        wrong: 'He goes in alone and is found out on the second day. He gets out over the fence at night and swims for it, and comes back with nothing but the cold.' },
    } },
  ],
  people: [
    { text: `Everything here goes through Corbulo's household, one way or another: his officers, his freedmen, the agents he keeps among the Greater Chauci and pays out of his own purse. If the section is to have a part in what comes next, someone in that household has to want it to.`, answers: {
      friend: { label: 'Call on your friend in the legate\'s household.',
        clean: 'He sees you in the evening, in a room off the legate\'s quarters that smells of lamp oil and wax, and he listens, and then he tells you what nobody else will: that the agents have a headman who will bring Gannascus to talk, and that they need men who can be in the hall and not look like soldiers. He puts your name forward that night.',
        price: 'He sees you, briefly, and tells you a little: there will be talks, and the agents will need men. He will see.',
        wrong: 'He will not see you. He is busy, says his slave at the door, and the next day, and the day after that.' },
      patron: { label: 'Use Volusenus\'s name. The legate knows the family.',
        clean: 'Volusenus\'s letter is enough. Corbulo\'s staff remember the name, and remember that the legate asked for these men particularly, and suddenly the section is wanted for everything.',
        price: 'The name opens a door. Behind it is a tribune of Corbulo\'s who does not care for being told whose friend you are, but has a place for you all the same.',
        wrong: 'The name means less here than you thought. A young man in Rome with a name is not Corbulo. The tribune you show the letter to hands it back without reading to the end.' },
      talk: { label: 'Win them over yourself: the agents, the interpreters, the freedman born among the Chauci.',
        clean: 'You find the freedman who was born among the Chauci drinking alone in the canteen, and drink with him, and listen to his life, which takes all night. In the morning he takes you to the agents himself and says you are the man they need.',
        price: 'The agents listen to you, politely. They will think about it. One of them seems to like you.',
        wrong: 'You talk too much to the wrong agent, who thinks soldiers are for carrying things, and says so to his colleagues, and they agree with him.' },
    } },
    { text: `The headman Aldgisl will do it, the agents say: ask Gannascus to his hall to talk with Corbulo's men, under his roof. But Aldgisl wants something for it, and he wants to hear it from a man he can look in the eye.`, answers: {
      tongue: { label: 'Persuade him yourself, in his own tongue.',
        clean: 'You sit across the hearth from him in his own hall and talk to him in his own tongue about his cattle, his sons, the land Corbulo marked out for the Frisii, and what land might be marked out for a headman who helped. He does not answer for a long time. Then he puts his hand flat on the bench between you. That is how they do it here.',
        price: 'He listens to you, and agrees. He agrees too quickly, and does not put his hand on the bench.',
        wrong: 'You use a word for "help" that means something else among the Chauci, something to do with debts and blood, and the whole hall goes quiet, and he sends you away.' },
      bribe: { label: 'Pay him.',
        clean: 'He takes the silver, and counts it, and agrees. A man who can be paid once can be paid twice, but for now he is yours.',
        price: 'He takes the silver, and counts it, and agrees. A man who can be paid once can be paid twice, but for now he is yours.',
        wrong: 'He takes the silver, and counts it, and agrees. A man who can be paid once can be paid twice, but for now he is yours.' },
      man: { label: 'Let a man of the section who has friends among the Chauci do the talking.',
        clean: 'He has drunk at this hearth before, and Aldgisl knows his face, and they talk for an hour about people you have never heard of, and laugh. In the end Aldgisl agrees for his sake. It has used up something your man had been keeping for himself.',
        price: 'His friends here help him, a little. Aldgisl will think about it.',
        wrong: 'His friends here will not help. They have heard what Corbulo did to the last men who trusted Rome.' },
    } },
  ],
};

/** The talks, on the climax screen (autumn 48). */
export const CLIMAX_GERMANY = `The talks are set for the day after the full moon, in Aldgisl's hall on the mound, at the turn of the tide when nobody can come or go across the mud for half a day. Gannascus is coming with twenty men. Corbulo's agents are going with as many, under a green branch.

The section is to be there. You know what for. Nobody has said it aloud, and nobody is going to.`;

/** The credit, after the talks (a met objective). */
export const AFTER_GERMANY = 'It is done. Gannascus came to Aldgisl\'s hall under a green branch, and did not go home. The report goes up the river to the legate with somebody\'s name on it. Whose?';

/** The posting's end, by result: the talks, up to the letter; the halt itself opens the winter
 *  (CHAPTER2_WINTERS, Annals 11.19-20). */
export const TOLD_GERMANY: Record<'met' | 'part' | 'failed', string> = {
  met: 'Gannascus is dead, as he was meant to be, and the section did it the way it was meant to be done. Within the month the Chauci are up along the whole coast, as angry as men can be who were promised talk, and Corbulo is ready for them. The patron thinks better of you. Then a letter comes up the river from Rome.',
  part: 'Gannascus is dead, but not cleanly: some of his men got away, and are telling it up and down the coast. The Chauci rise, and Corbulo makes ready. The patron thinks a little better of you. Then a letter comes up the river from Rome.',
  failed: 'Gannascus is dead, but not by your hand or your plan: Corbulo\'s own men finished it their way, and the section stood by. The Chauci rise, and Corbulo makes ready. The patron thinks less of you. Then a letter comes up the river from Rome.',
};

// ---- Rome: the footing of 47, the ways of 48, Ostia, the gardens (R2, R3, R5) ------------------
//
// History (docs/HISTORY.md): the games for the city's eight-hundredth year, and the crowd's
// louder cheer for the boy Domitius than for Britannicus (Annals 11.11; 47 or 48 disputed, so no
// year is said); the wedding while Claudius sacrificed at Ostia; Narcissus; Geta set aside;
// Messalina's death in the gardens of Lucullus by a tribune's blow after her own failed; Claudius,
// told at dinner, called for a cup (Annals 11.26-38). Not used, unchecked: the concubines'
// names, Euodus, Asiaticus and how the gardens came to her. Invented: the clerk Philetus, the
// waystation at the eleventh milestone, the warehouse by the Emporium.

/** 47: a footing in Rome and at Ostia, in the city's eight-hundredth year. */
export const INTO_ROME: PlanLines = { text: `Rome in its eight-hundredth year is the loudest place you have ever been. There are games for the anniversary, and the whole city goes, and the section goes with it on its day off and stands at the back. The boys of the great families ride in the Troy Game, and when the Emperor's son comes by the crowd cheers, and when the other boy comes by, Domitius, Germanicus's grandson, it cheers louder. Everyone round you notices. Nobody says anything. That is how Rome is.

The works at Ostia are a day's march down the river: two great arms of stone going out into the sea, cranes, barges of stone, a thousand men digging, and the hulk of the obelisk ship lying sunk where the lighthouse will stand. The freedman who has charge of the works answers to the palace, and the palace is a hundred freedmen with Greek names and a thousand clerks, and the section answers to all of them.

To get anything done here, you need a footing.`, answers: {
  force: { label: 'Make the works know the section: go in hard on the gangs that steal from the barges.',
    clean: 'Every night stone and timber and lead go off the barges into the dark, and everyone knows which gang takes it. You wait for them on the third night and take them in the act, all of them, and march them up to the freedman in the morning still holding what they took. After that nothing goes off the barges, and the works know your name.',
    price: 'You break the gang that steals from the barges, and a man of the section takes a crowbar across the shoulder doing it. The works step aside for you after that.',
    wrong: 'The gang you go in on is not a gang. It is the freedman\'s own men, moving the freedman\'s own lead to the freedman\'s own buyer, and by morning the whole of Ostia knows the soldiers have no idea how anything works.' },
  skill: { label: 'Learn how the place works: who answers to whom, in the palace and at the port.',
    clean: 'You learn it the way you learned a new drill: slowly, then all at once. Which freedman has the letters and which the accounts, which clerk to ask and which to avoid, which of the great houses on the Palatine is a friend of which. By the end of the year you could draw the palace on a wax tablet, and once, late at night, you do, and then you scrape it flat again.',
    price: 'You learn some of how it works: the names at the top, and the clerks who matter at the port. Not what lies between.',
    wrong: 'You ask the wrong questions in the wrong offices, a soldier asking who answers to whom, and somebody writes your name down. You do not know who.' },
  people: { label: 'Make friends: the clerks, the foremen, the freedmen\'s freedmen.',
    clean: 'There is a clerk at the works called Philetus, a Greek from the palace with ink to the wrist and a cough, who has been sent down to Ostia for something he will not talk about. He likes wine and does not like his masters. By winter he tells you everything he hears, and he hears a great deal.',
    price: 'You make a friend or two at the works, clerks and foremen. They tell you things. Not the things that matter.',
    wrong: 'You stand a round for the wrong clerks, who take your wine and your questions back to the palace and laugh about the legionary who wants to be a courtier.' },
} };

/** 48: the ways, two steps each, in Rome and on the road to Ostia. */
export const STEPS_ROME: Record<'force' | 'craft' | 'people', [PlanLines, PlanLines]> = {
  force: [
    { text: `When word goes from the city to the Emperor at Ostia, it will go down the Via Ostiensis, and the road is watched. There is a waystation at the eleventh milestone where the riders change horses, and since the spring it has been held by a crowd of hard men who say they are carters, and who are paid, Philetus says, by friends of the Empress. Whoever holds that station decides which riders get fresh horses, and which get there at all.`, answers: {
      strike: { label: 'Lead the section in yourself and take the station.',
        clean: 'You go in at the change of the watch, through the stable yard, and you are in the room with the strongbox before the carters have stood up from their dice. Nobody is killed. Nobody needs to be. By morning the station is yours, and the riders know it.',
        price: 'You take the station, first through the door. A man of the section takes a cudgel on the head in the stable and is a week remembering his name.',
        wrong: 'They were waiting for you. You get as far as the yard and no further, and go back up the road with the carters throwing stones after you and laughing.' },
      section: { label: 'Go in as a section, shields together, in daylight on the open road.',
        clean: 'You march up to the station in full kit at noon with the shields locked and the sun on the bosses, and halt in front of it, and wait. Nobody in Italy has seen a line of legionaries on the Via Ostiensis in their lives. The carters leave by the back.',
        price: 'The carters fight, a little, and run. Men are hurt on both sides, and a cart is overturned across the road, and the riders have to go round it for a week.',
        wrong: 'You march up in full kit and halt in front of the station, and a magistrate\'s man rides out from the city and asks by whose order soldiers under arms are stopping traffic on a public road. You do not have an answer he likes.' },
      lead: { label: 'Plan it: two men inside as carters first, the section on the road at dusk.',
        clean: 'Two of the section take work as carters for a week and learn the place, and on the night it is a matter of a door left open and a lamp moved to a window. It is over before the dice game has finished.',
        price: 'The men inside are late with the door, and it is untidy, but the station is yours by midnight.',
        wrong: 'One of the men inside drinks too much the night before and talks. The carters are ready. Nothing is gained but bruises.' },
    } },
    { text: `The carters have gone back to the city and dug in at a warehouse on the river by the Emporium, among the granaries, where the Empress's friends have more men, and where a fight is a riot, and a riot in Rome is a thing that gets men crucified. Whatever you do next has to be over before anyone important hears of it.`, answers: {
      ground: { label: 'Choose the ground: the river stairs at night, where they load the boats.',
        clean: 'They move their men by boat, at night, by the river stairs below the warehouse, where there is room for six men to stand and no more. You wait for them there. They come down to the boats and find you on the stairs, and turn round, and go back up, and do not come down again.',
        price: 'You hold the stairs, and they cannot use the river. It is enough to make them careful.',
        wrong: 'They do not come by the stairs at all. They had a door you did not know about, into the next warehouse along. You spend the night guarding nothing.' },
      drive: { label: 'Drive them out of the warehouse before they can bring more men.',
        clean: 'You go in at first light, before the granary crews arrive, hard and fast and in silence, and by the time the street wakes up the warehouse is empty and its doors are open and there is nothing to see.',
        price: 'You drive them out, and it is loud, and men are hurt, and half the street sees it. But they are gone.',
        wrong: 'They have more men than Philetus said. You are back in the street with the doors shut in your face and a crowd gathering to see what the soldiers will do next.' },
      show: { label: 'Show them who stands behind you: walk in with the palace\'s seal and nothing else.',
        clean: 'You walk in alone with the freedman\'s seal on a cord round your neck and stand in the middle of the floor and say who sent you. You do not say who sent him. You do not have to. By noon the carters have found other work.',
        price: 'Some of them look at the seal and leave. Some of them look at it for a long time and stay.',
        wrong: 'They look at the seal and laugh. "Which freedman?" one of them says. "There are a hundred of you." It is a fair question.' },
    } },
  ],
  craft: [
    { text: `Everything that will happen this autumn is being planned in the house of Gaius Silius, the consul-elect, who is the handsomest man in Rome and the Empress's lover, and who has lately put away his own wife. Somebody needs to be inside that house, or near enough to it to see who comes and goes.`, answers: {
      pass: { label: 'Pass as a Greek clerk, in Greek, with a satchel and an errand.',
        clean: 'A clerk with a satchel goes anywhere in Rome. You learn to walk like one, which is to say like a man who is late, and to talk like one, and for a month you carry tablets in and out of the house of Silius for a contractor who never asks who you are. You see everyone who comes.',
        price: 'Your Greek passes in the street and the hall. It does not pass further in. You see who comes to the door.',
        wrong: 'The steward of the house of Silius asks you a question in Greek that a clerk would know the answer to, and you do not, and he looks at you very carefully, and lets you go.' },
      watch: { label: 'Watch the house from across the street until you know its days.',
        clean: 'There is a cookshop across the street with a window and a bench, and you spend a month of evenings on the bench. By the end of it you know every litter that stops at that door, and whose it is, and how long it stays.',
        price: 'You watch for a week and learn the obvious: who comes, roughly when.',
        wrong: 'The cookshop belongs to a freedman of Silius. On the fourth night the owner brings you a cup of wine you did not order, on the house, and asks how long you are staying in Rome.' },
      coin: { label: 'Pay your way in: a slave of the house will sell you anything.',
        clean: 'Silver opens the door, as it always does in Rome. The slave takes it and tells you what you want to know, and you will never know who else he sells it to.',
        price: 'Silver opens the door, as it always does in Rome. The slave takes it and tells you what you want to know, and you will never know who else he sells it to.',
        wrong: 'Silver opens the door, as it always does in Rome. The slave takes it and tells you what you want to know, and you will never know who else he sells it to.' },
    } },
    { text: `You know what is coming, more or less. Everyone who matters does, and is pretending not to. What you need is when: the day, so that the word reaches Ostia before her friends can reach the Emperor.`, answers: {
      read: { label: 'Work it out from what you have seen: the dowry, the auspices, the guests.',
        clean: 'A marriage needs a dowry counted, witnesses named, auspices taken, and all of it leaves a trace. You put the traces together on a wax tablet one night, and scrape it flat, and you know the day. It is the day the Emperor goes down to Ostia to sacrifice.',
        price: 'You work out the month, and the reason. Not the day.',
        wrong: 'You work it out wrong. You fix on a day, and tell the clerk at the works, and the day comes and goes with nothing.' },
      follow: { label: 'Follow the money: the dowry has to be counted somewhere.',
        clean: 'A dowry has to be counted out at a banker\'s, and you follow a strongbox from a house on the Esquiline to a banker\'s table by the Forum and hear the banker\'s boy say, to another boy, what it is for and when it is wanted. Boys say things.',
        price: 'You follow the money some of the way. It is going to Silius. You knew that.',
        wrong: 'You follow a strongbox across the city all afternoon, and it goes into a temple treasury and does not come out, and it was never anything to do with anything.' },
      man: { label: 'Send a man of the section who can pass: he has the Greek, and the face.',
        clean: 'He takes work as a porter in the house for ten days, and comes back with the day, and the guest list, and a look on his face that says he would rather not talk about what he saw. He did you a favour going, and he knows it.',
        price: 'He goes in as a porter and comes back with part of it. He did you a favour going, and he knows it.',
        wrong: 'He is found out on the third day, and thrown into the street, and the house of Silius knows there is a soldier who wants to know its business.' },
    } },
  ],
  people: [
    { text: `Nothing in Rome is done by the man whose name is on it. Everything goes through somebody's freedman. If the word is to reach Narcissus in time, there has to be someone in the palace who wants it to, and wants it to come from you.`, answers: {
      friend: { label: 'Call on your friend in the palace.',
        clean: 'He meets you in a wine shop below the Palatine where the freedmen go, and listens, and then he tells you what you need: that Narcissus is watching too, and waiting for someone to bring him something he can carry to the Emperor without its being his own word against the Empress\'s. He will see that the someone is you.',
        price: 'He meets you, nervously, and tells you a little: Narcissus is watching. He will see what he can do.',
        wrong: 'He is afraid. He sends word that he is ill, and then that he is out of the city.' },
      patron: { label: 'Use Volusenus\'s name: he is in Rome, standing for office, and needs friends in the palace.',
        clean: 'Volusenus is in Rome, canvassing in a new toga, and knows exactly what you are asking him for. He takes you himself to a dinner where one of Narcissus\'s freedmen is a guest, and introduces you as his man. That is enough.',
        price: 'Volusenus writes a letter for you to a man who knows a man. It opens a door, slowly.',
        wrong: 'Volusenus will not do it. A young man standing for office does not put his name anywhere near the Empress\'s business this year. He tells you so, quite kindly.' },
      talk: { label: 'Win them over yourself: the clerks, the freedmen\'s freedmen, the secretaries.',
        clean: 'Philetus at the works takes you up to the palace with him one day on his own business, and you sit in an anteroom for six hours and talk to everyone who passes through it, and by the end of the day a secretary of Narcissus\'s knows your name and your face and that you are to be trusted.',
        price: 'You talk your way into a few anterooms. A few people know your face.',
        wrong: 'You talk to the wrong secretary, who belongs to the Empress, and goes straight to her people with your name.' },
    } },
    { text: `There is a freedman in the palace who can put a thing in front of Narcissus in an hour, on any day, by any door. He will do it for you, when the day comes. But he wants something first, and he wants to hear you ask for it properly.`, answers: {
      tongue: { label: 'Persuade him in Greek, the palace\'s own tongue.',
        clean: 'You talk to him in Greek, properly, the way the clerks talk: courteous, roundabout, nothing said straight. He answers the same way. At the end of it neither of you has said anything, and both of you know exactly what has been agreed.',
        price: 'Your Greek is good enough. He agrees, a little too easily.',
        wrong: 'Your Greek is a soldier\'s Greek, and he answers in Latin, slowly, as if to a child.' },
      bribe: { label: 'Pay him.',
        clean: 'He takes the silver without looking at it, as palace men do, and agrees. He will be paid by others too. For now he is yours.',
        price: 'He takes the silver without looking at it, as palace men do, and agrees. He will be paid by others too. For now he is yours.',
        wrong: 'He takes the silver without looking at it, as palace men do, and agrees. He will be paid by others too. For now he is yours.' },
      man: { label: 'Let a man of the section who has friends among the Greeks do the talking.',
        clean: 'He knows the man\'s brother, it turns out, from the docks at Ostia, and they talk for an hour about the brother. In the end the freedman agrees for his sake. It has used up something your man had been keeping for himself.',
        price: 'His friends help, a little. The freedman will think about it.',
        wrong: 'His friends will not help. Nobody wants to be near this, this year.' },
    } },
  ],
};

/** Ostia, on the climax screen (autumn 48, after which master). */
export const CLIMAX_ROME = `Dawn at Ostia. Somewhere on the river road the Empress's friends are coming, or the Empress herself, to reach the Emperor first and tell him a story he will believe. In the Emperor's house across the harbour the lamps have been burning all night. Whatever is going to be done has to be done before the sun is a hand above the sea.`;

/** Kept out of it (which master, `out`): the most he can do now is help it along from the side; the
 *  rules let it be met at most in part (postings.ts resolveMission). */
export const CLIMAX_ROME_OUT = 'You kept the section out of it. Whatever comes of this morning will come by other hands; the most you can do now is see that nothing at the works gets in its way.';
/** The credit, after Ostia (a met objective). */
export const AFTER_ROME = 'It is done. The word reached the Emperor in time, by the right mouth, and the Empress\'s friends did not. In Rome they are already being arrested. The report goes up with somebody\'s name on it. Whose?';

/** The posting's end, by result: the gardens of Lucullus (Annals 11.37-38). */
export const TOLD_ROME: Record<'met' | 'part' | 'failed', string> = {
  met: 'By night it is over. Silius and her friends are dead or waiting to be. The Empress is found in the gardens of Lucullus, and given a blade, and cannot use it, and a tribune does it for her. Her body is given to her mother. They tell the Emperor at dinner. He does not ask how she died. He asks for more wine, and goes on with his dinner. In the palace, men remember who brought the word. The patron thinks better of you.',
  part: 'By night it is over, with or without you: the word reached the Emperor, though not all of it by your hand. The Empress dies in the gardens of Lucullus by a tribune\'s blow, after her own hand fails her. The Emperor, told at dinner, asks for more wine. Your part in it is remembered, a little. The patron thinks a little better of you.',
  failed: 'It is over by night, and not by you: the word reached the Emperor by other mouths, and they will be the ones remembered. The Empress dies in the gardens of Lucullus by a tribune\'s blow, after her own hand fails her. The Emperor, told at dinner, asks for more wine. In the palace men are counting who stood where. The patron thinks less of you.',
};

// ---- the winters of 47 and 48 (the winter screen's opening), and the halt (G6) ----------------
//
// The halt is a scene of its own (FRAME-chapter2 section 14, left of chapter 2): the winter of 48
// in Lower Germany opens with it, and the posting's end (TOLD_GERMANY) stops at the letter. In Rome
// the winter of 48 is the city after the gardens. History as above; nothing of Tacitus 11.38 or
// 12.1 that is not already checked (the senate's decrees and the contest for a new wife are not
// used until read).

/** The winter screen's opening in chapter 2, by posting and year. */
export const CHAPTER2_WINTERS: Record<string, Record<number, string>> = {
  gannascus: {
    47: `Winter on the coast of the Frisii. The engineers' fort among the villages is finished before the frosts: a ditch, a turf wall, timber towers looking out over a country so flat that a man standing on a cow can see the sea. The section has a barrack in it that smells of new-cut wood and wet wool.

Down at the river mouth the shipwrights are building through the winter, under hide awnings, by the light of fires. Light boats, shallow enough for the creeks, fast enough to catch a raider. Nobody says where they are going. Everybody knows. In the spring they go east, along the coast, to the Chauci.

The Frisian headmen come to the fort to be judged by their new laws, and stand in the yard in the sleet in their best cloaks, and argue about cattle through an interpreter. The section stands guard over it, and learns more of the language than anyone meant it to.`,
    48: `The letter comes up the river at the start of the winter, in a fast boat, from the Emperor himself.

The army is drawn up to hear it. Not all of it reaches the ranks; the wind off the sea takes half the words. But you hear enough. There is to be no war beyond the Rhine. The legate is to bring the army back to the Roman bank and keep it there. The forts among the Chauci are to be given up. The Emperor thanks the legate for his services.

Corbulo reads it to the end. He is a head taller than anyone on the tribunal and he stands for a long moment with the letter in his hand, looking out over the army, over the mud, east, toward the mounds he will not see again. Then he says, not loudly, so that only the front ranks hear it and the rest of the army has it by nightfall, "Happy the Roman generals of old." And he gives the signal to retire.

That is all. No speech. The army goes back the way it came, through a country that watches it go: past the Frisian villages with their land marked out and their laws read to them, past the creeks the section learned by heart, across the river, onto the Roman bank. The boats that were built to go east are drawn up on the shore and left.

On the Roman bank there is no rest. Corbulo will not have an army sitting in its winter quarters brooding about what it was not allowed to finish. There is to be a canal, from the Rhine to the Meuse, twenty-three miles of it, so that boats need never go out on the open sea again. The section is given spades the next morning.`,
  },
  messalina: {
    47: `Winter at Ostia. The sea goes grey and the ships stop coming, all but the grain ships that come in any weather because Rome must eat, and the works go on regardless: the stone barges, the cranes, the thousand men, and the great hulk of the obelisk ship lying sunk where the lighthouse will stand, filled now to the deck with stone and mortar.

The section is quartered in a storeroom at the back of a grain warehouse by the river, among the rats and the wheat dust. It is dry, which is more than can be said for a tent. In the evenings there is the whole of Ostia: baths, wine shops, sailors from every sea in the world, and a temple on every corner.

At the Saturnalia the town goes mad for five days, and so, for five days, does the section. On the last morning you find the section's oldest hand asleep on the warehouse roof in a borrowed toga and somebody's wig, with a goose.`,
    48: `Rome is very quiet this winter.

The Empress is dead, and Silius, and the young men who were at the wedding, and a great many others whose names you never heard until they were read out. The Emperor has been seen at the games and in the courts, as if nothing had happened. They say he asked at dinner a few days after why the Empress had not come down. Nobody knows if that is true either.

At Ostia the works go on. The freedmen go on. The section goes on hauling stone, and keeps its head down, and listens. Everyone in the city is listening this winter: to who is seen with whom, to which of the palace freedmen is rising and which is falling, to whom the Emperor will marry next, because a man like that does not stay unmarried, and whoever she is, the whole world will turn round her.

In the warehouse at night the section talks about the Rhine, and Britain, and anywhere that is not here.`,
  },
};
