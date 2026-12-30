// Chapter 7's words: the year of four emperors in the order it happened (FRAME-chapter7, approved
// 2026-12-29: "Yes to all seven, go ahead"). This file is the road everyone shares and Otho's:
// the Batavians (68), January's letters, Bedriacum, Brixellum, the seal, the last oath. Cremona and
// Rome are chapter7roads.ts; the duties, the nights and the winter of 68 chapter7nights.ts; the endings
// ending.ts. Words only: the rules are career/sixtynine.ts and data.ts CHAPTER7, SEAL, KEYFIGHTS.
//
// History (docs/HISTORY.md; Tacitus, Histories, checked December 2026 in the Perseus translation):
// - The eight Batavian cohorts parted from the Fourteenth "during the Neronian war", and boasted that
//   "they had mastered the men of the 14th" (2.27).
// - January 69: Galba killed in the Forum (1.41); "I choose my soldiers, I do not buy them" (1.5); the
//   legions nearest swear to Otho, and those of Judaea and Syria (1.76).
// - Bedriacum: two thousand men of each legion sent ahead (2.11); Paulinus for waiting, since "in a few
//   days the 14th legion ... will arrive" (2.32); steep ditches, baggage in the ranks (2.41); Otho's men
//   greet the enemy as friends on a false rumour, and it is answered with a murmur (2.42); on the raised
//   road they "stood foot to foot"; the Fourteenth surrounded, the Batavians on the flank (2.43). After
//   it, the two armies in tears, "in the same tents" (2.45).
// - Brixellum: the fugitives, the men clasping his knees (2.46); what Otho says is close to 2.47-48; the
//   cold water, the two daggers, dawn (2.49). Coenus's lie, that the Fourteenth had come (2.54).
// - Vitellius: the bravest centurions killed (2.60); the Fourteenth "had not been vanquished", Turin,
//   the march over the Alps to Britain (2.66); discharges "offered without distinction" (2.69).
// Judgement, not sourced: the section in the advance party; that it crossed the river to Otho; that it
// was let stay in Italy when the legion was sent home. Who comes to the table, and what they say, is fiction.

import type { Run, Told } from './career/state';
import type { Cand } from './career/data';
import type { CrossingWords } from './crossing';
import { bandWord } from './words';
import { ROAD_FATES } from './chapter7roads';
import { TRIBUNE, shoulderOf, menOf, type Men } from './chapter1';

export const KEY_TITLES7: Record<string, string> = { bedriacum: 'Bedriacum', cremona: 'Cremona, by night', guardcamp: "The Guard's camp" };

const friendOf = (m: Men) => m[0] ?? m.find((x) => x && x !== shoulderOf(m).name) ?? null;
const same = (t: string) => ({ clean: t, price: t, wrong: t });
/** How a moment went: its answer's grade, from the record. */
export const gradeOfMoment = (s: Run, id: string) => {
  const t = s.told.find((x) => x.e === 'duty' && x.q === 'moment' && x.id === id);
  return t?.e === 'duty' ? t.grade : null;
};
export const listOf = (men: string[]) => (men.length > 1 ? `${men.slice(0, -1).join(', ')} and ${men.at(-1)}` : men[0] ?? '');

// ---- 68: the Batavians go; and Brixellum -------------------------------------------------------------

export const CHAPTER7_WORDS: Record<string, CrossingWords> = {
  batavians: { title: 'The Batavians go', text: `You hear them before you see them, because they are singing.

Nero is losing. Everyone in the camp knows it, and nobody has been told. In Gaul a governor has risen against him, and been beaten, and the army that beat him has offered the empire to its own general, who said no. So nobody is giving orders that anybody believes. And this morning the eight cohorts of Batavians, who have marched on the Fourteenth's flank for twenty-five years, have struck their tents without asking and are going home.

{back}

They come down the middle of the camp in a column, with their baggage, and their horses, and some of yours. They are singing the one about the river. It has a new verse. It says that the Fourteenth won its great battle in Britain sitting on its backside, while somebody else did the swimming.

"Are we going to stand here and have that?" says {man}.`, answers: {
    gate: { label: 'Stand the section across the gate.',
      clean: 'A handful of men in a gateway, shields up, against four thousand. The song stops from the front backwards. A big man with a yellow beard looks you over, and looks at the officer who has come running out half dressed behind you, and shrugs. They leave the horses. Then they go round by the other gate. It is the only order that anyone has carried out all day, and nobody gave it.',
      price: 'They do not even draw. They walk into you, the way that you would walk into a river, shoulder first, and for a while you hold. Then you do not. They get out. But they get out with their helmets knocked sideways, and two of the horses stay behind.',
      wrong: 'They go through you as if you had been a curtain. One of them picks {man} up and puts him down again on the other side of the road. They sing that too, going away. They have a word for you that fits the tune.' },
    drink: { label: 'Take a wineskin over to the ones you know.',
      clean: 'You walk along beside them with the skin, as far as the third milestone. There is a decurion called Chariovalda who pulled you out of the water once, or says that he did. "It is not you," he says, in his own language. "It is being told." He drinks, and wipes the neck of it, and gives it back to you half full, which among them is manners. "I hope I do not meet you," he says. You say the same to him.',
      price: 'You walk with them a mile. They take the wine. They are friendly, in the way that men are who have already gone. {man} asks one of them where home is, and he points, and it is only a flat place in the rain, by the sound of it, with cows.',
      wrong: 'You have got as far as the first joke when somebody sings the verse again, and {man}, who has had some of the wine already, sings one back. It is quite a good one. It is about their mothers. You are all three days getting over it.' },
    let: { label: 'Let them go. Nobody has given an order.', ...same('You let them go by. It takes the whole morning. At the end of the column there is a boy leading a goat, and he waves, and {man}, before he can stop himself, waves back. "We\'ll be seeing them again," says {man}, when the dust has come down. "You know whose side they\'ll be on. Whichever one we\'re not."') },
  } },

  brixellum: { title: 'Brixellum, that night', text: `He was not at the battle. The generals had told him to keep himself safe, and he did as he was told, and it is the one thing the army holds against him.

You cross the river in the dark in a boat with no oars, using shields. {man} has a cloth round his head. There are fires all over the far bank, and the Guard are standing about them in their armour, and not one has sat down. They have heard that it is lost. They let you through because of the mud on you.

It is a small room, in somebody's farm. Otho is smaller than on his coins. His hair is false; it has slipped a little. The Guard's prefect is on his knees, holding on to him, and saying that a brave man does not leave an army that wants to go on. Men are reaching their arms in through the window. And Otho is looking from one to another of them quite kindly, as if they were children at a party, and it was late.

{back}

There is something that nobody in the room has told him. The Fourteenth was not beaten today. Two thousand of you were there. The rest of the legion is a day's march off, with its eagle, and has not drawn a sword.

"And who is this?" says the Emperor.`, answers: {
    soldier: { label: 'Tell him, as a soldier, that you have not been beaten.',
      clean: 'You tell him which legion. You say that two thousand of you stood on a road today against all of them, and that you were outnumbered, which is not the same as beaten. It is a different thing, you say. You tell him that the rest are a day away, and that they walked from Britain for whoever was going to be worth it. The room has gone quiet. "Say that again," says Otho. "The last part." There is one lamp, and he turns his head away from it, and does not speak for some time. The prefect has stopped crying.',
      price: 'You say it. It comes out as a report, so many men, so many miles, and he listens as one listens to a report. "The Fourteenth," he says. "Yes. I was told that you were the best." He thanks you. He means it. But something had come into his face for a moment, and you saw it, and so did the prefect.',
      wrong: 'You had it all ready in the boat. But the prefect is talking, and somebody at the window is shouting, and you hear your own voice say that it was not as bad as it looked. He smiles at you. It is a sweet smile. "Thank you," he says. "I expect that it was."' },
    plan: { label: 'Give him Paulinus\'s plan, day by day.',
      clean: 'You ask for the lamp, and for something to write on, and you get the back of a letter. This is the river. Here is the Fourteenth tomorrow; here is the army of Moesia in nine days; and here is Vitellius, with a hundred thousand mouths, and no corn north of the river. It is what Suetonius Paulinus told him a week ago. A week ago it had only been an old man being careful. Otho puts his finger on the river. "And they cannot cross that," he says. "Not if you hold the boats," you say. He moves the lamp closer.',
      price: 'You draw it for him. He follows it as far as the nine days. "That is a great many dinners," he says. He is so tired that he has to hold the edge of the table. But he folds up the letter with the river on it, and he keeps it in his hand.',
      wrong: 'You draw it for him, and you get the river the wrong way round, and have to begin again; and then it is only an old man\'s plan, that lost its vote a week ago, on the back of a letter from somebody\'s wife. "Paulinus was right, of course," says Otho. "It must be dreadful for him."' },
    men: { label: 'Bring him the section, and say nothing at all.',
      clean: 'You go to the door and call them in. They are in a line before anyone has thought about it, against that whitewashed wall, in everything that has been spilt on them since the morning. Nobody says a word. Otho gets up. He goes along the line, and asks each man what he is called, and how long he has served; and he has to put his head back to look at some of them. "Twenty-six years," he says, when he has got to the end. "And you would go out again tomorrow?" It is {man} who answers. He says that he would want his breakfast first. And the Emperor laughs, out loud, and then puts his hand across his eyes.',
      price: 'You call them in. They stand in a line and drip on the floor. He goes along it, and touches a shield that is split from the rim to the boss, and asks whose it is. "I am not worth that," he says, not to you. But he goes on standing there.',
      wrong: 'You call them in, and they stand in a line, and you see him count them. "Take them home," he says. "Oh, take them home." The section goes out much prouder than it came in. It had not understood him.' },
  } },
};

export const CHAPTER7_BACK: Record<string, (s: Run) => string> = {
  batavians: (s) => (s.said.evening === 'batavians'
    ? 'You drank with these men, the last night in Britain. You know some of them by name. You know at least three of the songs.'
    : 'They were your own auxiliaries. They swam the river for you in 43. Nobody can remember now when it was that the two of you stopped eating at the same fires.'),
  brixellum: (s) => ((s.warmth.paulinus ?? 0) >= 1
    ? 'Suetonius Paulinus is not here. The army has been looking for him all evening, to kill him, because he said that they would lose. He once rode back along what was left of a line, in Britain, to ask whose section you were. You know what he would be telling this man, if he could get to him.'
    : 'None of his generals is here. They have all gone off by different roads.'),
};

// ---- January 69: whose man --------------------------------------------------------------------------

const weight = (s: Run, c: Cand) => `**What the section could do for him:** ${bandWord(s, c)}.`;
export function januaryText(s: Run): string {
  const paulinus = (s.warmth.paulinus ?? 0) >= 1, judaea = (s.warmth.judaea ?? 0) >= 1, bosporus = (s.warmth.bosporus ?? 0) >= 1;
  const otho = paulinus
    ? 'The first letter is from Suetonius Paulinus\'s household. The old man is to be one of Otho\'s generals. He asks after the section that stood in front at the battle, the letter says, and he would think it a good omen to see it again. Otho himself is not much to look at. He was a friend of Nero\'s, and he wears a wig. But he has paid what he promised, and the Senate has sworn to him, and he is in Rome.'
    : 'Nobody has written to you for Otho. Nobody needed to. He was a friend of Nero\'s, he wears a wig, and he owes money to half of Rome. But he paid the Guard what he promised, and the Senate has sworn to him, and he is in the city; and the legion took the oath to him on the parade ground this morning, and cheered, on the whole, more than it had to.';
  const vesp = judaea || bosporus
    ? `The second has come a long way, and smells of ${judaea ? 'Judaea' : 'fish'}. It is from ${judaea ? 'your friend in Judaea' : 'your friend on the Bosporus'}, and it is mostly about the price of things. But there is a general out there called Vespasian. He was at your first river, with the Second. His grandfather collected debts. He pays his men on the day, and he makes jokes about it, and has two grown sons. He has sworn to Otho, says the letter, like everybody else. And he has looked a little thoughtful, ever since.`
    : 'You hear of the second from a mule-driver. There is a general in Judaea called Vespasian. The old men remember him: he had the Second, at your first river. His grandfather collected debts. He has three legions, and he pays them on the day, and has two grown sons. He has sworn to Otho like everybody else. "But he\'s stopped making jokes," says the mule-driver, "and that\'s not like him."';
  const sold = s.said.patronletter === 'give';
  const pat = sold ? `The last is from ${TRIBUNE}. You sold a letter of his, once, for a purse of silver, and you have never known whether he knew. He says that he hopes you are well. He says that Galba gave him a command on the Danube, and that nobody has yet thought to take it away. Wait, he says, and be ready. He does not say what for. At the bottom he has added, in his own hand, that he always valued your discretion.`
    : s.favour.patron >= 3 ? `The last is from ${TRIBUNE}. You knew the seal before you had it in your hand. He came down the lines at Camulodunum once, looking at faces, and stopped at yours. Galba gave him a command on the Danube before he died, and nobody has yet thought to take it away. "There have been two emperors since the summer who had less to offer than you or I," he writes. "Wait, and be ready, and keep your men together." He has not signed it.`
      : `The last is a surprise. It is from ${TRIBUNE}, who came down the lines at Camulodunum once, looking at faces, and has a command on the Danube now. He has written, you gather, to a good many men like you. Wait, he says, and be ready. He has got your name nearly right.`;
  return `Galba lasted seven months. They promised the Guard a bounty in his name, and the Guard came for it, and he told them that he chose his soldiers and did not buy them. It is a fine thing to have said. They cut his head off beside a pool in the Forum, and a soldier carried it about with his thumb in the mouth, because there was no hair to hold it by.

So Otho is emperor. And on the Rhine there is another one. The armies there swore to a man called Vitellius on the first of the month, because he was nice to them, and they are already marching.

It is snowing. The section has got the brazier. There is a small, famous thing in the world that has your name on it, and it seems that three men have remembered.

${otho} ${weight(s, 'otho')}

${vesp} ${weight(s, 'vespasian')}

${pat} ${weight(s, 'patron')}

They have all stopped talking, and are watching you read.`;
}

// ---- Bedriacum, April ---------------------------------------------------------------------------------

export function bedriacumOpening(s: Run): string {
  const sh = shoulderOf(menOf(s)), held = s.lads.filter((l) => l.alive && l.held).map((l) => l.name);
  const why = s.finale.cand === 'otho' ? 'You said that you were his man, in January, out loud. You are where you said you would be.'
    : s.finale.cand === 'patron' ? 'You have a letter inside your shirt that says to wait. There does not seem to be a way of explaining that to anybody.'
      : 'The man you mean to serve is on the other side of the sea, and has not said a word. In the meantime you belong to this one.';
  const flag = held.length ? `They have put the old soldiers under a flag of their own, the ones whose time was up two years ago, and sent them in front. ${listOf(held)} ${held.length > 1 ? 'are' : 'is'} under it. So the section is under it too. There was no discussion.`
    : 'They have put the old soldiers under a flag of their own, the ones whose time was up two years ago, and sent them in front, and sent the section with them, because it is steady.';
  const shoulder = sh.name ? (sh.old ? `"I've been in some stupid places," says ${sh.name}, looking at the ditch, and then at the other ditch.` : `${sh.name} asks which ones are ours.`) : 'The place at your shoulder is empty. You keep it so.';
  return `Two thousand men from each legion, sent on ahead to be in time. The rest of the Fourteenth is four days behind you, and Suetonius Paulinus has begged them to wait for it. He is an old man, and he won the only war that any of them can remember. He was outvoted by the Emperor's brother.

So it is today. It is a road on a bank, with a ditch on either side, and beyond the ditches vines, strung from tree to tree so that you cannot see for more than thirty paces. You have marched sixteen miles. The baggage carts have got in among the ranks. Half the men about you are looking for their standards, and the other half are calling out names.

${flag}

${why} ${shoulder}

Then somebody comes running down the bank, waving both arms, and he is laughing. They have gone over! Vitellius's men have thrown him out, there is not going to be a battle! All down the road the shields come down. There are men coming towards you between the trees, in good order, in the same armour, with the same eagles; and the front rank of your side takes off its helmets, and calls out to them, good morning.

There is a kind of growl. They have not slowed down.`;
}
const BEDRIACUM_EX = [
  'There is no room to throw. They come along the top of the bank ten abreast, and you meet them shield to shield, and it is like leaning on a door that somebody else is leaning on. You can smell what he had for breakfast. He is swearing, through his teeth, in good plain Latin, at his own feet.',
  '"Which are you?" the man in front of you says. He really wants to know. "Fourteenth," you say. "First," says he. "We heard you were good." He seems to have been hoping that you would be somebody else. Then someone behind him shoves, and he has to do something about it.',
  'They are using axes now. It is the only thing that will go through; it is good armour, and it was all made in the same shops. A man goes by you on his hands and knees looking for his brother. He is on the wrong side. Nobody has the heart to tell him so.',
];
const BEDRIACUM_LAST = 'The bank is clear behind you. You look round, and you see it: there ought to be a cohort there, and there is a road, with hats on it. The generals went by some time ago. In front of you there is one man left in the way, bleeding from the ear, who would also like to go home, and neither of you knows how to say so.';
export const bedriacumExchange = (i: number, n: number) => (i >= n - 1 ? BEDRIACUM_LAST : BEDRIACUM_EX[i] ?? '');
export function bedriacumTurn(s: Run): string {
  const a = s.said.batavians, g = gradeOfMoment(s, 'batavians');
  const know = a === 'drink' && g !== 'wrong' ? 'You see Chariovalda. He sees you. He turns his horse, quite deliberately, and goes at the next man along.'
    : a === 'gate' && g === 'clean' ? 'They have seen whose section it is. Somebody points. They had to walk round by the other gate, a year ago, and it seems that they have not forgotten.'
      : 'They have worked out which legion you are, and they are delighted.';
  return `You hear it from the left, through the vines, where there should be nobody. Singing. You know the tune. It is the one about the river.

The Batavians come out of the trees on to the flank of the Fourteenth, wet to the waist, eight cohorts of them, at a run. ${know} The line comes to pieces. It is every man for himself among the vine-poles, up and down the ditches, with your back to whatever you can find.`;
}
export function bedriacumAfter(result: string, rescued: boolean, m: Men): string {
  const sh = shoulderOf(m), f = friendOf(m);
  const tents = 'In the evening they open the gates of the camp, and the others come in. Nobody knows how to do it. Then a man from the Rapax sees his cousin. By dark there are two armies sitting in the same tents, tying up each other\'s arms and legs, and weeping like children, and wanting to know who it was that started it.';
  if (result === 'down') return `${rescued ? `You go down in the ditch, and the ditch has water in it. Somebody stands on your back; he does it so that nobody will look at you. It is one of yours. He stands there for most of the afternoon, saying "Dead, he's dead, that one," to anyone who comes by.` : 'You go down in the ditch, under a cart, and the battle goes away along the road. It gets dark. A man comes with a lantern, turning people over. He has the wrong badge on his shield. He puts his arm under your neck, all the same, and gives you his water.'}

${tents}`;
  if (result === 'lost') return `The section is put off the road, one step at a time, and then it is in the vines, and then it is running, with everybody else, and there is no shame in it that you can find at the time. It is fifteen miles back to the camp, and the road is full. You bring them all in that could walk.${sh.name ? ` ${sh.name} does not speak until you are through the gate. Then he says that he would like to know where they had put the rest of the legion.` : ''}

${tents}`;
  const stood = result === 'decisive' ? 'When it is over the section is standing on the road, in its ranks, in the middle of about an acre of men who had tried to do something about it. They had gone round, in the end. Someone on their side calls out to ask if you would not like to stop now; the battle was lost two hours ago.' : 'The section is not moved. It is gone round, on both sides, the way that a stream goes round a stone, and by the middle of the afternoon it is standing on a road by itself with its shields out, facing four ways, and nobody will come near it. After a time it occurs to you that you are the only part of the army that is still there.';
  return `${stood} You walk back fifteen miles with your swords in your hands, and nobody stops you.${f ? ` ${f} has carried somebody's helmet the whole way. He does not know whose.` : ''}

${tents}`;
}

// ---- what became of Otho; the list of centurions; the oaths ---------------------------------------------

const OTHO_HELD: Record<string, string> = {
  soldier: 'You are sent out for the night, and you sleep in a cart. At dawn the prefect comes himself, and shakes you by the foot. "He wants the one who said it was different," he says.',
  plan: 'You are sent out for the night, and you sleep in a cart. All night there is a light in that window. At dawn a boy comes out to ask whether you could spell the names of the fords.',
  men: 'You are sent out for the night, and the section sleeps in a heap, in a cart. At dawn somebody is standing over it. It is the Emperor, in a soldier\'s cloak, without his hair. He has brought the breakfast.',
};
/** The section had no man left to take over the river: nobody told Otho anything. */
const NOBODY = 'There was nobody left to go over the river with, and so you did not go. You hear it from the men who were there.';
export function fateTold(t: Extract<Told, { e: 'fate' }>): string {
  if (t.id === 'otho-holds') return `${t.a ? OTHO_HELD[t.a] : NOBODY}

There were two daggers. He had been trying the edges, and one was going to go under the pillow; he shows them to people. He says that he had it all worked out, that it was going to be such a good death, and men would have spoken of it for ever; and then he had kept thinking about the river. "It is extremely hard," says Otho, "to be told that one might win."

A freedman had been riding about that night, to save his own skin, telling everybody that the Fourteenth had come up and turned it. By the next evening it is true. The legion comes over the bridge of boats with its eagle in front. Three weeks later the Danube army is in the plain, and Vitellius's men have eaten everything between the river and the Alps, and they begin to go home. **Otho holds. History has changed**, and hardly anybody knows how near it was.`;
  if (t.id === 'otho-falls') return `${!t.a ? NOBODY : t.a === 'men' ? 'He has the whole section\'s names. He says them over to himself while his slave is seeing you out.' : 'He asks your name before you go, and says it over once, to have it right.'} He is sorry that everyone has been troubled, he says. He will not have any more of it. He did not start this, and somebody has to be the one to stop it, and he would rather be remembered for that than for anything else that he can think of. Everyone is to go across the river again before it gets light, and nobody is to be blamed.

They tell you about it afterwards. He burned his letters, so that no one should be hurt by them. He gave away some money, but not too much. He drank a cup of cold water. There were two daggers, and he tried the edges, and put one under his pillow; and they say that he slept. At first light the prefect heard one sound, and went in.

He had been emperor for three months, and he was not a good man. The Guard carried him to the fire on their shoulders, kissing his hands. Some of them would not come away from it, and lay down beside it, and did it too. **Otho is dead.** By noon there is no war, and you are on the wrong side of it.`;
  if (t.id === 'otho-far') return 'Two days later you hear that Otho is dead. He was at Brixellum, across the river, with an army still coming to him. He told them that he would not have any more people killed for him. He drank a cup of cold water, slept, and at dawn he fell on his dagger. He had worn a wig, and danced with Nero, and nobody had expected it of him. **Vitellius is emperor.** You are made to swear to him, in a field, in the rain. The Fourteenth says the words so quietly that he asks for it again.';
  if (ROAD_FATES[t.id]) return ROAD_FATES[t.id]!(t.a);
  if (t.id === 'spared') return 'Vitellius\'s officers come round with a list. They want the centurions, the good ones, whoever stood longest and was cheered the most; and they take them out behind the horse lines, nine from your legion, in one morning. Your name was on it. There is a line through it. The clerk tells you that he had it from Titus Cominius Secundus, who dines with the new Emperor every night, and has never in his life done a thing without a reason. "He says to tell you that you owe him one," says the clerk.';
  if (t.id === 'listed') return 'Vitellius\'s officers come round with a list. They want the centurions, the good ones, whoever stood longest and was cheered the most. They take nine from your legion out behind the horse lines, in one morning. They get to your name; and the officer looks up at you, and then at the sun, and says that it is nearly dinner time. It is no better reason than that.';
  if (t.id === 'on') return 'You leave it in the box. The clerk asks if you are sure. You have the impression that nobody else has given him that answer all day.';
  return '';
}

export function oathText(s: Run): string {
  const legion = gradeOfMoment(s, 'batavians') !== null;
  return `They do not know what to do with the Fourteenth. It goes about Italy saying, to anyone who will listen, that it was never beaten; only two thousand of it were there. Vitellius has tried quartering it with the Batavians, to keep it quiet.${legion ? ' You could have told him about that.' : ''} In Turin one of them said that a man who mended boots had cheated him, and one of yours was lodging with the man who mended boots, and by the evening there were four thousand men in the street with their swords out. It was the boots that did it. The legion is to go home to Britain, over the mountains, at once, by the road that does not go near any towns.

You have been told that you may march with it. But the section was in the hospital lists, or the prisoner lists, or on nobody's list at all; and a man has come to find you, in the dress of a mule-dealer, who stands like a centurion.

On the first of July, in Egypt, the legions swore to Vespasian. In Judaea they did it two days later, without waiting to be told. All the men who were beaten at Bedriacum are going over to him, the whole army of the Danube, before anyone has even asked them. "You took your oath to Otho," says the mule-dealer. "He's dead. Nobody could say you'd broken it."

Nobody would. But he will always know that he was not the first you came to.

${s.household?.alive ? 'You think about your own door, and who is behind it.' : 'You think about Britain. It is odd to find that when you think of home it is raining.'}`;
}

// ---- the seal, June -------------------------------------------------------------------------------------

export function sealText(s: Run, held: number[]): string {
  const men = held.map((i) => s.lads[i]!.name), many = men.length > 1, who = listOf(men);
  const promised = s.said.held === 'promise';
  const come = !men.length ? 'Nobody in the section is owed one. But they all look at the table, going past, and then they look at you.'
    : promised ? `${who} ${many ? 'have' : 'has'} not asked. ${many ? 'They have' : 'He has'} cleaned ${many ? 'their' : 'his'} kit, all of it, and laid it out, and ${many ? 'are' : 'is'} sitting beside it. You gave your word two winters ago, with your hand on it, that ${many ? 'they' : 'he'} would walk out of that gate, and you had no idea how you were going to do it. And here it is.`
      : `${who} ${many ? 'are' : 'is'} already in the queue, and ${many ? 'have' : 'has'} kept a place in it. ${many ? 'They have' : 'He has'} been waiting for that bit of wax for two years. ${many ? 'They look' : 'He looks'} round for you. It is not to ask you anything, exactly. But ${many ? 'they have' : 'he has'} not gone up to the table yet.`;
  return `Vitellius has won, and it turns out to be expensive. He has more legions than he can feed, and he has to feed them the way that he feeds himself. So it is given out, one morning in June, at the assembly: any man who wants his discharge may have it. No questions, no list. It does not matter which side you were on.

They have put a table out in the open air, and there are two clerks, and a boy to melt the wax. The queue goes back as far as the road. For two years you could not have got that seal in this army for a bag of gold, and now a man with a cold is stamping them like loaves.

${come}

This is not finished. Everybody can feel that it is not. There will be another one before the winter${men.length ? `, and you will want ${many ? 'men' : 'a man'} beside you who ${many ? 'know' : 'knows'} how` : ''}.

There is a box behind the clerks, with all the old tablets in it. Yours has been in there since the winter of 67. It is quite correct. It only wants the wax.`;
}
export const sealLabel = (s: Run, held: number[], a: 'let' | 'ask'): string => {
  const men = held.map((i) => s.lads[i]!.name), many = men.length > 1;
  return a === 'let' ? `Walk ${many ? 'them' : men[0] ?? 'him'} up to the table yourself. Let ${many ? 'them' : 'him'} go.` : `Ask ${many ? 'them' : men[0] ?? 'him'} to stay until it is finished.`;
};
const SEALED = [
  (n: string) => `The clerk stamps it without looking up. ${n} stands there with the thing in his hands. He had thought that there would be more to it. The section walks him to the gate, and at the gate he turns round and salutes you, and he makes a proper job of it; and then he goes through, and you hear him start to whistle.`,
  (n: string) => `${n} blows on the wax until it is hard, and reads it, and has somebody else read it to him as well. "Well," he says, "that's me." He has given away his cup and his cloak and his good knife by the time that he gets to the road. He keeps looking at his feet. They are going where he tells them.`,
  (n: string) => `It takes about as long as buying a cabbage. ${n} shakes hands with every man, and comes to you last, and finds that he has nothing to say. He says it for some time. Then he picks up his bundle, and goes off down the middle of the road in the sun, like somebody walking on ice.`,
];
const STAYED = [
  (n: string) => `${n} looks at the table. He looks at it for as long as it takes a man at the front of the queue to be stamped, and the next one, and the next. "You'd better be right," he says. He goes and picks up his shield.`,
  (n: string) => `"I was afraid you'd say that," says ${n}. He steps out of the queue. It closes up behind him directly.`,
];
export const sealTold = (name: string, stage: 'sealed' | 'stayed') => {
  const pick = <T,>(xs: T[]) => xs[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % xs.length]!;
  return stage === 'sealed' ? `${pick(SEALED)(name)} **${name} leaves the legion, alive.** Another man takes his place.`
    : `${pick(STAYED)(name)} **${name} stays.**`;
};


