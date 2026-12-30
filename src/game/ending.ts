// How a career ends, in words (FRAME-chapter7 R10: "Endings written, not listed"): one page for each
// way through 69, then a line for every named man, living, retired or dead, then the household, then the
// record as it was (module.ts record_line, grade_line). Words only: what happened is career/sixtynine.ts,
// fight.ts and state.ts end(); this reads the run and decides nothing.
//
// History (docs/HISTORY.md): Vespasian reached Rome in the late summer or autumn of 70, and reigned ten
// years; the two men who cut the engine's ropes (Histories 3.23); Mucianus in Rome (4.11). That one of
// them lived, that Otho held, and all that Volusenus did, are the game's.

import type { Run } from './career/state';
import { NAMED } from './career/names';
import { listOf } from './chapter7';

type Fate = 'living' | 'retired' | 'dead';

// ---- the pages -------------------------------------------------------------------------------------------

const OTHO_HOLDS = (s: Run) => `Vitellius went home in July. He did not decide to. His army had eaten what there was, and it was pointed the right way, and one morning it began to walk. They say that he was relieved. He is living near Trier, and gives good dinners.

So Otho is emperor, and nobody can quite believe it, and he least of all. He has turned out to be rather careful. He keeps two daggers in a drawer, and has been known to show them to ambassadors. In the East there is a general who had been thinking about something, and has thought better of it; he has sent a present of balsam, and a joke.

${s.said.brixellum === 'plan' ? 'There is a letter in a glass case, in the room where he works. It has a river on the back of it, the wrong way up. Visitors take it for a poem.' : s.said.brixellum === 'men' ? 'Once a year he has a section of the Fourteenth to breakfast. They come in their boots. He gets up, and goes along the line, and has all the names right.' : 'He never tells the story as it was. He says that he prayed. But when you are on duty, and he goes by, he puts his hand up to his hair; and it is as near as an emperor can come to it.'}

The historians have got hold of it already. They have a great battle in it, and a dream. ${s.said.brixellum ? 'It was a wet night, in a farm, with one lamp; and you had mud on you up to the eyes. You happened to be the one who knew that it was not finished.' : 'It was a wet night, in a farm, with one lamp. You were not there. You had it from the man who was holding the door.'}`;

const VESP_PART = (s: Run) => `There is a story about that night at Cremona, and the army tells it to its recruits. There was an engine on the causeway that was going to lose the battle. Two soldiers took shields off the dead, so as to look like the other side, and walked up to it, through the whole of Vitellius's army, giving the watchword; and they cut the ropes. They were killed on the spot. It is a great pity, people say, that nobody ever learned what they were called.

One of them was called Sextus, and he was with the Seventh, and he had a stammer. You had met him about as long before as it takes to pick up a shield. He did not get back.

You did. You lay under the thing until the moon came up, with a rope in your hand. Then there was a good deal to do. And after that it was already a story, and both of them were dead in it, and it was better like that. You have heard it told by men who were there. You have heard it told by a man who said that he knew one of them.

Vespasian comes home the next year, in the autumn, in no hurry. He goes along the ranks at the gate. He is a square old man, with a face like somebody trying to lift something. ${s.finale.switched || s.finale.oath ? 'He has a list, and he knows who came late. He stops at you all the same.' : 'He stops at you.'} "They tell me you were at Cremona," he says. You say that you were. "See anything of those two fellows with the engine?" You say no, sir; it was dark. He looks at you for a moment or two, with his head down. "No," says the Emperor. "Well. It would have been."`;

const VESP_NONE = (s: Run) => `Vespasian was going to win. You can see it now. He had the corn, and he had the East, and two sons, and he could wait; and all along the Danube and the Po there were tired men who had been beaten for somebody else and wanted it to stop. It would have gone the same way without you. It is not a bad thing to have been on the side of.

He comes home the next year, in the autumn, in no hurry, and he goes along the ranks at the gate. He is a square old man, with a face like somebody trying to lift something. ${s.finale.switched || s.finale.oath ? 'There is a list of who came when. He is quite pleasant about it. But he does not stop.' : 'He does not stop. There are a great many of you.'}

He puts up the taxes. He puts one on the public urinals, and when his son complains about it he holds a coin under the boy's nose, and asks him if it smells. The money is sound. The roads are mended. Nobody has to choose anyone, that year, or the year after; and there are children beginning to run about who suppose that it is always like that.

It was four emperors, in a year and a half, and you swore to nearly all of them. You meant it, too, every time, for as long as it took to say.`;

const afterOtho = 'You think of Otho sometimes. He need not have done it. There was an army coming. But all the men who would have died in May, for him, are walking about somewhere, being rude to their wives; and it may be that one of them is you.';

const PATRON_HOLDS = (s: Run) => `He had been so careful. He walked into the Senate on the shortest day of the year with blood on his boots, and stood there in the middle of the floor, blinking, because he could not see who anybody was. They made him emperor before dinner.

There is a large army in the East that had been going to have a different one. It was the first thing that he thought of. He has no son. So he wrote to Vespasian that same night, in his own hand; you held the lamp. He said that the world had been given to the wrong man by about three weeks, and that he hoped they might come to an arrangement; and that he would like to adopt Titus. The old man took a month to answer. "He is eating me out of house and home," he wrote. "You had better have him."

And so it is Volusenus who has his face on the money. It is not a good likeness. **There was never such an emperor, in any book that you will ever see; and he is the only one there is.**

${s.favour.patron >= 8 ? 'He sends for you, some evenings. He gets rid of everybody. "Is it stupid?" he says, and he tells you what he is thinking of doing; and once or twice, that first year, it was.' : 'He sends for you, once. He has something to say, and does not know how it goes. "I went down that line at Camulodunum," says the Emperor, "looking at faces. It was only that I had been told to pick somebody."'}`;

const PATRON_FALLS = () => `It lasted for nine days.

He had the city, and he had the Senate, for as long as the Senate could hear your boots. Then there was a man called Mucianus at the gates, with all the armies of the East, and gold plate, and beautiful manners. The Danube legions had begun to remember that it was Vespasian whom they had been shouting for. It was nobody's fault. They had shouted for both.

Nobody was so vulgar as to arrest him. He was asked to go for a drive. You heard about it from the groom. They stopped at the fortieth milestone, on the Appian road, and he got down, and asked whether they would mind if he took his boots off, because he had never been comfortable in them; and he opened his own veins, and sat with his back against the stone. He had a book with him. But he could not see to read.

In the histories there is a line about him, among some others. It says that he was a man of whom nothing was expected, and that he disappointed no one. It is the kind of line that people write who were indoors at the time.

You were in Rome, in his army, with his money in your purse, when Mucianus came. ${'A clerk ran his finger down a list. "It says here that you were holding a bridge," he said, and he looked up, and there was something about him; you thought that he might once have had a purple-edged letter too. "I should go on saying that," said the clerk.'}`;

const HOME = (s: Run) => `The Fourteenth went home over the Graian Alps, with orders to keep out of Vienne. The night that they left Turin they went off without putting out their fires, and a part of the town was burned. Nobody could say who had begun it. There were some, on the mountain, who were for turning back, and doing the rest of it. The section was for going on.

You come down to the sea in the rain. There is a ship; and there is the same grey line, on the other side, that you first saw when you were a boy, being sick, with somebody else's elbow in your ear. It has got a town on it now, and a man who wants to see inside your bag.

${(s.warmth.britain ?? 0) >= 1 ? 'Camulorix is on the quay. He has been there for three days, he says, on business. He has not got any business. "I heard that you had killed all the emperors," he says, "and I came to see if there was anything going cheap."' : 'There is a boy on the quay selling oysters. He asks you, in good soldiers\' Latin, whether it is true that there is a war. You tell him that it was a long way off.'}

You hear the rest as it comes, a month late, off ships. Cremona. Rome. The Capitol burned. Another one, called Vespasian; the old men say that they remember him, and that he was all right. You swear to him on the parade ground, in a high wind, and go in to dinner.

${s.said.brixellum ? 'You had a chance to be in it. You had stood in front of an emperor, in a farmhouse, at night, and it might have been enough. You do not tell people. But you catch yourself sometimes, in the middle of doing something else, going through it again, a little better.' : 'You had a chance to be in it. You are asked about that sometimes, and you say that you had already been.'}`;

const GATE = (s: Run) => `You put it on the table with the others. The man with the cold gives it a look, and then gives you a look, and brings the seal down.

Nobody has ever told you what to do on the other side of a gate. It had been twenty-seven years. You stand there in the road with your tablet, and the sun on you, and it is about the middle of the morning; and a trumpet goes, in the camp, and every bit of you turns round. Then you remember that it is not for you.

${s.lads.some((l) => l.alive) ? 'They had come as far as the gate. Nobody said a great deal. Somebody had put a loaf in your pack, and somebody had put in a stone, for a joke, a big one, and you did not find it for eleven miles.' : 'There was nobody left to come as far as the gate. The sentry was a boy whom you did not know. He saluted you. You had to look round to see who it was for.'}

It went on without you. You read about it, or you had it from carters: the great fight in the dark, and the city burned, and the shops open while they killed each other in the streets. It was Vespasian in the end. You were under a vine at the time, or up a ladder. You find that you cannot be sorry. You had a good look at four emperors, and you would not have changed places with any of them; and that summer you learned how to keep bees.`;


/** Killed: in 69 for the man he backed; or in a fight, any year. */
function killed(s: Run, cause: string): string {
  if (cause.includes("otho's losing side")) return s.rank >= 4 ? `They came round with a list. They wanted the centurions, the good ones, whoever had stood longest and been cheered the most. The clerk was sorry about it. He had known one or two of you.

It was behind the horse-lines, in the morning, and there was a mist. There were nine of you from the Fourteenth. Somebody asked if you wished to have your eyes covered, and you all of you laughed. You could hear the section, on the other side of the wall. They were not making any noise. That was how you knew that they were there.

You had been for the man who lost. You had been right about him, too, a little; more than anyone had expected. It is only that he had been so tired.` : `It was after the battle was over; it was nearly a week after. There were ten or a dozen of Vitellius's men in the lane, with wine in them, and one of them wanted to know which you had been for.

You could have said anything. You were tired of it. You had stood on a road for the man, and it seemed a pity to go back on it for the sake of a drunk boy with a sword.

"Otho," you said.`;
  if (cause.includes("patron's losing side")) return `He had Rome for nine days. Then Mucianus came, with the armies of the East behind him, and there was a list; and yours was the first name on it that was not a senator's.

They let you have the evening. Volusenus had gone already. He had asked them to stop, at the fortieth milestone, and had taken his boots off. He sent you a message. The boy had been made to learn it by heart, because he would not write it down. It was that he had been told to pick somebody, at Camulodunum; and that he had never once been sorry whom he picked.

You had a cup of cold water. It is a thing that you had heard of somebody's doing. In the morning you walked out to it by yourself, and the men who were to do it were all from the Danube, and could not look at you.`;
  const by = cause.includes('no man of the section trusted') ? 'You called out. You had time for that. They heard you: you saw two or three of them look round. Then they looked at one another, and went on with what they were doing. It was fair, you thought. You had time for that as well.'
    : cause.includes('the one man') ? 'There was one man who was trying to get to you. You could see him, over their heads, shouting, and hitting people. He was too far off. You would have liked to tell him not to be stupid.'
      : 'They were trying to get to you. You could hear them, all of them together, calling out your name, the way that they do on the rope when a cart is stuck. They were not far away. It was about as far as from the door to the hearth.';
  const last = s.year >= 69 ? 'It had been twenty-six years, and it was very nearly over.' : s.year <= 46 ? 'You had not been a soldier for long.' : 'You had always supposed that you would know it, when it came; and you did.';
  return `You went down, and could not get up again.

${by}

${last} It did not hurt as much as you had expected. There was a great deal of sky.`;
}
const BROKEN = (s: Run) => `The surgeon is a good one. He tells you while he is washing his hands. You will walk, he says; and you will know when it is going to rain. You will not carry a shield again.

They do it properly. There is a parade, a small one, and the legate has been told what to say about you, and most of it is true. You are given your tablet with the seal on it, and the word on it is causaria. It means that you were used until you broke. They are quite proud of that, in a way, and they mean you to be.

${s.lads.some((l) => l.alive) ? 'The section carries you as far as the road in a blanket, arguing all the way about who is out of step. They set you down on the milestone. Then they have to go back, because it is nearly time for the watch; and you listen to them going, until you cannot tell their boots from anybody else\'s.' : 'There is no one left from the section to carry you as far as the road. You go on two sticks, by yourself, and it takes you the whole of the morning. You did not want it to be any quicker.'}

${s.year < 69 ? 'Things go on happening, after that. There are wars, and there are emperors, a great many of them, all at once. People tell you about it. You find that you listen as you would to someone telling you about his dream.' : 'It is finished without you. You hear who won from a man selling melons.'}`;
const CAUSE_DISGRACE: [string, string][] = [
  ['groves:spare', 'You stood in front of the governor\'s own order, on that island, among the trees; and it was seen, and it was written down.'],
  ['corbulo', 'You had said that you were Corbulo\'s man, out loud, in front of a clerk. It was enough, that year.'],
  ['groves', 'There was silver in that wood, tied up in the trees, and it was the governor\'s to count, and some of it had been found in your pack.'],
  ['hunted', 'You had let some people go by whom you had been sent to stop. You would do it again. That was in the report as well.'],
  ['caves', 'It was to do with the caves; what you had been ordered to do there, and what you did instead.'],
  ['uspe', 'You had let some of the people of that town out by the back, before it was put to the sword; and somebody had counted them.'],
  ['silver', 'There was the matter of the silver at Gorneae. You had tried to hand it in. The man that you handed it to had been given more of it than you had.'],
  ['patronletter', 'They had found the letter. It was three lines about a horse. They had it read out, in court, by a man with a fine voice.'],
  ['turncoat', 'You had changed sides. So had everyone. But you had been seen to do it, by the wrong people, on somebody\'s spare horse, at night.'],
  ['ruined with otho', 'You had been Otho\'s man; and there was a new emperor who wanted some of those, to show that he had won.'],
  ['ruined with patron', 'You had been Volusenus\'s man. He had gone for his drive. There was still his name to be got out of everything, and you were a part of that.'],
  ['jealous officer', 'There was an officer who had never been able to stand the sight of you. He had been patient about it. He had kept notes.'],
];
const DISGRACED = (s: Run, cause: string) => `${CAUSE_DISGRACE.find(([k]) => (cause.includes('groves') && s.said.groves === 'spare' ? 'groves:spare' : cause.toLowerCase()).includes(k))?.[1] ?? 'You had been on the wrong side of something, and it had fallen, and you were standing underneath.'}

They do it on the parade ground, in front of the whole legion. It is short. A man you have known for years takes your belt off you, and cannot undo the buckle, and you have to help him. Then you are standing there in your tunic, with everybody looking to the front.

You are to be out of the camp by noon. Nobody is allowed to speak to you. ${s.lads.some((l) => l.alive) ? 'The section is drawn up beside the gate, on somebody\'s orders, with its back to you. That is part of it. As you go by, one of them, without turning round, puts his hand out behind him, open, low down. You take hold of it for as long as it takes to walk past.' : 'There is nobody at the gate.'}

No land, and no silver, and no seal. Your name is scratched off the roll of the Fourteenth. It is a good roll, though, on good bronze, and they did it in a hurry. You can still read it if the sun is low.`;

function mainPage(s: Run, cause: string): string {
  const f = s.finale;
  if (s.ending === 'killed') return killed(s, cause);
  if (s.ending === 'broken') return BROKEN(s);
  if (s.ending === 'disgraced') return DISGRACED(s, cause);
  if (f.walked) return GATE(s);
  if (f.oath === 'home') return HOME(s);
  if (f.final === 'otho' && f.won) return OTHO_HOLDS(s);
  if (f.final === 'patron') return f.won ? PATRON_HOLDS(s) : PATRON_FALLS();
  return `${f.part ? VESP_PART(s) : VESP_NONE(s)}${f.oath === 'vespasian' ? `\n\n${afterOtho}` : ''}`;
}

// ---- the named men ------------------------------------------------------------------------------------------

/** Each named man's last line, by what became of him. {y} the year, {n} his years in the legions. */
const MEN: Record<string, Record<Fate, (s: Run) => string>> = {
  Kaeso: {
    living: (s) => `**Kaeso** is still in the bunk under yours. He has learned to write, slowly, with his tongue out. ${s.said.letter === 'truth' ? 'He writes to his mother, who must be dead by now, and he tells her the truth, as you did.' : 'He writes to his mother, who must be dead by now, and he tells her that everything is all right.'}`,
    retired: (s) => `**Kaeso** got out, in {y}, after {n}. He has a share in a mule. He owes money on the other half of it, to a man who is coming to see him about it, and he has written to ask ${s.said.dice === 'leave' ? 'nothing of you, and says so' : 'whether you are doing anything with your savings'}.`,
    dead: (s) => `**Kaeso** died in {y}. ${s.year - yearOf(s, 'Kaeso') >= 10 ? 'You are a good deal older than he ever was, now.' : 'You still turn round to tell him things.'} He was the first man who spoke to you at the depot, and you have never been able to remember what he said.`,
  },
  Varro: {
    living: (s) => `**Varro** is still there. ${s.said.rampart === 'wake' ? 'You have never mentioned that night on the rampart, and nor has he. He has stood your watch for you, now and then, for twenty-three years, without giving a reason.' : s.said.rampart === 'report' ? 'He has the marks across his back that you got him, in 46. He showed them to a recruit the other day. "That was him," he said, and he jerked his thumb at you; and it was very nearly pride.' : 'He says that he was always the better man with a sword. You have told him that you will fight him for it, when you are both seventy.'}`,
    retired: (s) => (s.said.held === 'promise' && yearOf(s, 'Varro') === 69 ? '**Varro** got out, in {y}, after {n}. You had given him your word, and you kept it. He did not thank you. He told several people that he could have managed it by himself.' : '**Varro** got out, in {y}, after {n}. You were glad to see the back of him. It is only that nobody has annoyed you properly since.'),
    dead: () => '**Varro** died in {y}. You never did settle which of you was the better man. You have caught yourself, lately, telling people that it was him.',
  },
  Celer: {
    living: (s) => `**Celer** is still here, and nobody knows how. He was old when you were a boy. ${s.said.knee === 'carry' ? 'He gives you his pack to carry now without pretending that it is anybody else\'s idea.' : 'His knee tells him when it is going to rain, and it is always right, and it is always going to rain.'}`,
    retired: (s) => `**Celer** got out, in {y}, after {n}. He is behind the counter of a wine shop, with his leg up. ${s.said.knife === 'learn' ? 'When there is trouble he looks at the man, and puts a certain knife down on the counter, very gently; and he has never had to say anything.' : 'He tells the customers about the Rhine. They have started coming in the mornings, before he has got his voice.'}`,
    dead: () => '**Celer** died in {y}. You do the things that he told you to do, and in the order that he told you to do them, and when the new men ask you why, you hear him answer.',
  },
  Pudens: {
    living: () => '**Pudens** is on the wall tonight. It is not his turn. He says that he cannot sleep if he does not know who is up there.',
    retired: () => '**Pudens** got out, in {y}, after {n}. He has a field. He walks round the edge of it, last thing, with a spear.',
    dead: () => '**Pudens** died in {y}. Somebody else has his place on the wall. You still look up, going by, to see if he is awake.',
  },
  Fronto: {
    living: () => '**Fronto** is asleep. He can do it anywhere. He did it at Bedriacum, or he says that he did, for a little while, in the middle.',
    retired: () => '**Fronto** got out, in {y}, after {n}. He said that he was going to sleep for a year; and his sister writes that he is up before the hens.',
    dead: () => '**Fronto** died in {y}. They had to be sure, because he slept like that. You were the one who was sure.',
  },
  Silvanus: {
    living: () => '**Silvanus** has carved a horse, out of a bit of a tent-peg. He gives them away. There are children all over the empire with a horse of his, and he has never told anyone what his own one was called.',
    retired: () => '**Silvanus** got out, in {y}, after {n}. He makes doors, and does it well. On the inside of each of them, low down, where only a child would find it, there is a horse.',
    dead: () => '**Silvanus** died in {y}. You have one of his horses. It has lost a leg, and has been to more places than most men.',
  },
};
const lastFallen = (s: Run, name: string) => s.fallen.find((f) => f.name === name);
const yearOf = (s: Run, name: string) => lastFallen(s, name)?.year ?? s.retired.find((r) => r.name === name)?.year ?? s.year;
const years = (n: number) => `${n} years`;
const ranOff = (s: Run, name: string) => s.told.some((t) => t.e === 'fallen' && t.name === name && t.how === 'deserted');

/** What became of each named man who was ever in the section. */
export function menLines(s: Run): string[] {
  const out: string[] = [];
  const early = s.year < 69; // his own story ended first: theirs goes on
  for (const name of NAMED) {
    const lad = s.lads.find((l) => l.name === name && l.named !== null), gone = s.retired.find((r) => r.name === name), dead = lastFallen(s, name);
    const w = MEN[name]!;
    if (ranOff(s, name)) out.push(`**${name}** went over the wall, and was never found. You have looked for his face since then in some odd places.`);
    else if (gone) out.push(w.retired(s).replace('{y}', String(gone.year)).replace('{n}', years(gone.served)));
    else if (lad?.alive) { if (!early) out.push(w.living(s)); }
    else if (dead || lad) out.push(w.dead(s).replace('{y}', String(dead?.year ?? s.year)));
  }
  const living = s.lads.filter((l) => l.alive), named = living.filter((l) => l.named !== null).map((l) => l.name), rest = living.filter((l) => l.named === null).map((l) => l.name);
  if (early && named.length) out.push(`${listOf(named.map((n) => `**${n}**`))} ${named.length > 1 ? 'go' : 'goes'} on with the legion. There is a new man in your place, and nobody is allowed to say a word against him.`);
  if (rest.length) out.push(`${listOf(rest)} ${rest.length > 1 ? 'are' : 'is'} alive at the end of it.`);
  return out;
}

// ---- the household -------------------------------------------------------------------------------------------

export function householdLine(s: Run): string {
  const h = s.household, gone = s.ending === 'killed';
  if (h?.alive && !h.estranged) {
    const kids = h.children, grown = h.born.some((y) => y <= 53);
    const child = kids === 0 ? '' : kids === 1 ? ' and a child' : ` and ${['', '', 'two', 'three', 'four', 'five', 'six'][kids] ?? 'several'} children`;
    if (gone) return `There is a woman${child}, in a house that you had meant to do something about. Somebody from the section went to tell her. It is against the law for a soldier to have a wife, and so the army had nobody to write to.`;
    return `At home there is a woman${child}. The law says that she is not your wife${kids > 1 ? ', and that they are not anybody\'s' : kids ? ', and that the child is nobody\'s' : ''}. ${s.finale.walked || s.ending === 'broken' ? 'You go there now. You have to ask the way to your own house from the new gate.' : grown ? 'The eldest has started to stand with his feet apart, like you; you have told him that there are other trades.' : 'She has kept your place at the table for so long that it has begun to look like one.'}`;
  }
  if (h?.estranged) return 'There was a woman, and she got tired of it. She was quite right. You send money, and it does not come back; and that is a sort of letter.';
  if (s.stats.householdLost) return 'There was a house, at Camulodunum. You went there, once, when the grass had come up over it. You could still tell which side the door had been.';
  return gone ? 'Nobody had to be told. You had always said that it was simpler.' : 'You never did have anyone, outside the gate. There was always going to be time for that.';
}

/** The whole of the ending above the record. */
export function endingText(s: Run): string {
  const cause = s.log.find((x) => x.includes('ENDING')) ?? '';
  return [mainPage(s, cause), ...menLines(s), householdLine(s)].join('\n\n');
}
