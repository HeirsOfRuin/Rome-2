// The quiet years, 62-67 (FRAME-quiet, approved 2026-12-24; rules 24): each year's orders, the patron's
// letter (65), the last evening in Britain (spring 67), Corbulo (67), the men who are not released, and
// the winters. Words only: the rules are data.ts QUIET, season.ts and winter.ts.
//
// History (docs/HISTORY.md, checked 2026-12-24 in the Perseus translations unless said):
// - Agricola 16: Turpilianus attempted nothing more; Trebellius Maximus, indolent and courteous; the
//   army grown mutinous in idleness. The year Trebellius came is not told: 63 is from memory.
// - Annals 15.6-17: Paetus shut in with two legions by Vologeses, and giving up; the yoke, a rumour;
//   Corbulo's men in tears; Paccius the first fugitive (15.12). 15.29: the crown before Nero's statue.
// - Annals 15.38-44: the fire, six days, four districts of fourteen untouched; the Christians. 15.45: the
//   provinces stripped to pay for it. 15.48-74: Piso; Subrius Flavus. 16.13: the plague.
// - Histories 2.11, 2.66, 1.6, 2.27: Nero summons the Fourteenth, his best troops, meant for the Caspian
//   passes; its Batavian cohorts and their old feud. The year, and northern Italy in 67, are judgement.
// - Corbulo's death (Dio 63.17: Greece, 67, the port of Cenchreae, "axios") is FROM MEMORY, unchecked.
// The slave, the letter, the officers who ask, and the marine who saw it are invented.

import type { Run } from './career/index';
import type { CrossingWords } from './crossing';

const same = (t: string) => ({ clean: t, price: t, wrong: t });

export const QUIET_ORDERS: Record<number, string> = {
  62: 'Peace. The new governor, Petronius Turpilianus, attempts nothing, and the legion builds roads, guards the tribute, and watches a hungry country begin to plough again.',
  66: 'Peace still, and a governor who does not leave his house. The Fourteenth has built every road there is to build. There is talk that the Emperor wants it for something.',
};
export const TRANSIT_ORDERS = 'Northern Italy. The Fourteenth waits in the river country for the order to go east, to a war at the far end of the world, and the order does not come.';

export const QUIET_WORDS: Record<string, CrossingWords> = {
  patronletter: { title: 'The letter', text: `In Rome a man called Piso was going to be emperor. There were senators in it, and knights, and tribunes of the Guard, and it was all to be done at the games. Somebody talked. They have been dying ever since: some with a sword, some in a hot bath with their wrists open, dictating.

It has nothing to do with you. That is what you think until a slave you have never seen before finds you at the horse trough, asks your name twice, puts something into your hand and walks away without waiting to be thanked.

It is a letter from Volusenus. He has gone a long way since he came down the lines at Camulodunum, looking at faces. He will have a legion of his own before he is done, people say. {back}

It is a cautious letter. He asks how the men are. He asks which of the officers in Britain the men would follow, if it ever came to that, and he says that he always thought well of Piso's judgement in horses. It is not treason. It would do for treason, if someone wanted it to. {man} has seen you reading it.`, answers: {
    burn: { label: 'Burn it, now, and say nothing.',
      ...same('It curls up and goes black, and you stir the ash with your knife until there is no writing on any of it. "Bad news?" says {man}. You tell him that somebody\'s aunt has died. Months later there is a jar of good wine from Italy, with no name on it.') },
    keep: { label: 'Answer it, carefully, and keep it hidden.',
      clean: 'You write back three lines about the health of the men and a horse you once saw. A clerk could read it aloud in front of Tigellinus. Volusenus will understand every word. His letter goes inside the lining of your scabbard, and he knows now that you have it, and that nobody else does.',
      price: 'You write back. It takes four tries, and it is still not quite the letter you meant. But it gets there, and nothing happens, and after a while you stop waking up when somebody passes the door.',
      wrong: 'There is a kit inspection, and the inspecting officer is not one of yours. He does not find it. He finds the place where it has been, and he looks at that for some time. "What do you keep in there?" he says.' },
    give: { label: 'Take it to the procurator\'s office. Let it be somebody else\'s trouble.',
      ...same('The freedman at the desk reads it, and reads it again, and thanks you so warmly that you want to wash. There is a purse. You hear nothing about Volusenus, one way or the other, except that he has suddenly retired to the country for his health. {man} has worked it out. He has not said anything. None of them has.') },
  } },

  evening: { title: 'The last evening in Britain', text: `The legion marches in the morning.

You have had all winter to get used to it, and nobody has. The ships are at the coast. The Emperor is going to make war beyond the Caspian Gates, wherever they are, like Alexander, and he has asked for his most effective troops, and that is the Fourteenth. The men have been saying it to each other all day. His most effective troops. You were a boy when you got off the boat. There is a road now where that beach was.

There are people standing about outside the gate. The families, with their bundles, who do not know whether they are coming. The wine-sellers, who are owed money. Some of the Britons have walked in to see it for themselves, and stand a little apart, and do not say what they think. {back}

You have the evening. In the morning there will be shouting, and mules.`, answers: {
    graves: { label: 'Take the section out to the graves.',
      ...same('They are along the road, as graves are, so that somebody will read them going by. Not all of yours are there. You read out the names of the ones who are, and then the ones who are in the river, and on the moor, and in places you could not find again. {man} has brought a jug. You each pour some out and nobody makes a speech. It is a good while before anyone wants to be the first to turn round.') },
    briton: { label: 'Go and find Camulorix, and say goodbye.',
      ...same('He has a house again, of a kind, and a dog, and he is not surprised. He gives you something to drink that you have never learned to like. You talk about the price of hides. "Twenty-four years," he says, in his own language, when you get up, "and now you go home, and leave the road." He holds on to your wrist for a moment, in the way they do. "It is a good road," he says. By morning half the market knows that the big trader walked a Roman to the gate.') },
    batavians: { label: 'Go and drink with the Batavians, before it turns sour.',
      clean: 'They are the legion\'s own auxiliaries, eight cohorts of them, and they swam the river for you in 43, and they have been saying lately, quite loudly, who it was that really won that battle. You go over to their fires with a full skin and ask them to tell you about it. They tell you. It takes all night. By the end of it you have three new songs, and {man} is asleep on a very large man from the Rhine mouth.',
      price: 'You go over with a full skin. They drink it. They are polite. One of them says that they have been told they are going with you, and nobody asked them. It is not the evening you had in mind, but you went.',
      wrong: 'You go over with a full skin, and a man you have never met says that the Fourteenth would still be standing on that river bank if it had not been for them. He may be right. {man} hits him. By the time it is over you have all been in it, and nobody has won, and it will be remembered.' },
  } },

  corbulo: { title: 'Corbulo', text: `The news comes up the road from Ravenna with a marine, who had it from a man on the ship, who was there.

Corbulo is dead. The Emperor is in Greece, singing. He wrote to Corbulo, a very friendly letter, and called him his father, and asked him to come. So he came, from Syria, without his army, without even a guard. When he stepped off the ship at Cenchreae there was a man on the quay with the order. He was to die, that day.

"He could have had the East," says the marine. "He could have had the lot, any time those ten years. They'd have followed him anywhere." He looks round at you all. "He just stood there and read it. Then he asked somebody for his sword. And he said one word, in Greek. Axios. I don't know. It's what they shout at the games when a man's earned it."

{back}

Two days later there are officers in the camp, from the Guard, very civil, with a clerk. They would like to know which of the men here ever served under Domitius Corbulo. They have asked {man} already. Now they have come to you.`, answers: {
    say: { label: 'Say it: you served him, and you were proud to.',
      clean: 'You say it standing up straight, and loud enough for the next tent. There is a silence. Then someone behind you says, "So did I." It is a man who never went further east than Verona. Then another one says it. The clerk stops writing after about the fortieth. The officers look at each other, and thank you for your time.',
      price: 'You say it. The clerk writes it down, with your name, and asks you to spell it. Nobody else says anything. But that night, when you come to the fire, they have kept you the good place, next to the wall.',
      wrong: 'You say it. "Proud," says the officer, and tastes the word, and has the clerk write that down too. You are walked across the camp between two of them in front of everybody. The section stands up as you go by.' },
    silent: { label: 'Say that you hardly saw the man.',
      ...same('You say that he was a general, and you were a long way off, and it was cold. It is all true. The clerk does not even write it down. You catch {man} looking at you, and then looking at something else.') },
    name: { label: 'Give them another man\'s name.',
      ...same('You say that there is a man in the Third Cohort who used to talk about him a great deal. It is quite easy. They thank you, and there is a little money, which you had not asked for. They come for him in the evening. {man} was standing near enough to hear.') },
  } },

  held: { title: 'No discharges', text: `{man} has been standing outside the clerk's door since before it was light, with his kit already packed. When he comes back he puts the kit down very carefully, as if it belonged to somebody else.

"He's got the tablet," he says. "It's got my name on it. It's all done. It wants a seal, that's all, and there's no seal. Nobody's getting one. He says it's an order and he hasn't seen the order." He sits down. "Twenty-five years I've been counting. And he says it's not a good time."

{back}

"They can't," somebody says. But of course they can. {man} is looking at the gate. It is open, as it always is in the daytime. There is a man on it with a spear.`, answers: {
    legate: { label: 'Go to the legate, and put his case.',
      clean: 'You stand in front of the legate\'s table and say it all in order: the years, the wounds, the places. He listens. He cannot seal it, he says, and it is plain that he does not like saying so. But he takes the stylus, and writes on {man}\'s tablet in his own hand: first to go, on the day it is lifted. He makes you a present of the stylus. It is not a discharge. {man} reads it every night.',
      price: 'The legate hears about half of it. He says that he has six hundred like that, and what would you have him do? But you went. {man} asks you to tell him again what you said, and you tell him, and make it a bit better.',
      wrong: 'The legate asks whether you are here for the man or for yourself. He asks whether there are many who feel like that in your section, and he looks at a list while you answer. {man} says that it was good of you to try. He says it as if you had been ill.' },
    promise: { label: 'Give him your word that he will walk out of that gate.',
      ...same('"I\'ll see you through it myself," you say. You hold out your hand. You have no idea how you are going to do it, and he knows that you have no idea. He takes the hand. The section has gone very quiet. It is the sort of thing you say to one man, and they all hear it.') },
    straight: { label: 'Tell him the truth: nobody is going home, and he is not to do anything stupid.',
      clean: 'You tell him. There is something coming, and nobody is being let out before it, and if he goes through that gate tonight he will be a deserter with twenty-five years behind him, and they will put him on a cross for it. He swears at you for some time. Then he unpacks. He hangs his cloak on the same nail. "Well," he says. "I\'d only have missed the food."',
      price: 'You tell him. He knows it already, and it does not help to have it said. He unpacks, and turns his face to the wall.',
      wrong: 'You tell him. He nods. He says that you are quite right, and he thanks you, and shakes your hand, which he has never done before. You ought to have known by that. In the morning the bunk is empty and made up square, and the tablet is lying on it without its seal.' },
  } },
};

export const QUIET_BACK: Record<string, (s: Run) => string> = {
  patronletter: (s) => (s.favour.patron >= 4
    ? 'He still sends you a word at the new year. He has never before sent one like this.'
    : 'You did not think that he would still know your name. It is an odd moment to find out that he does.'),
  evening: (s) => {
    const h = s.household;
    return h?.alive && h.post === 'britain' ? 'Yours are there too. She has not asked you anything yet. She is waiting until you have thought of what to say.'
      : (s.said.farm === 'stop' ? 'One of them, an old woman, lifts her hand to you. You stood in front of her door once.' : 'Nobody is weeping, exactly. Nobody is cheering.');
  },
  corbulo: (s) => (s.chosen[5] === 'artaxata'
    ? 'You think of him in the snow in Armenia, bare-headed, bawling at a sentry whose hands had frozen to the bundle he was carrying. He knew the man\'s name.'
    : s.chosen[2] === 'gannascus' ? 'You think of him on the Rhine, twenty years ago, coming down a line of ditch-diggers like bad weather. You were all terrified of him. It was the last time you were ever quite sure that somebody knew what he was doing.'
      : 'You knew his people more than you knew him. You think of the few times that you saw him, a head taller than anyone, and how the noise used to stop.'),
  held: (s) => {
    const o = (s.said.heldWith ?? '').split(', ').filter(Boolean);
    const others = o.length ? `He was not the only one at the door. ${o.length === 1 ? `${o[0]} was behind him, and has` : `${o.slice(0, -1).join(', ')} and ${o[o.length - 1]} were behind him, and have`} been told the same.` : 'He was the only one of the section at the door this morning. There were sixty from the other centuries.';
    return `${others} ${s.year === 67 ? 'Your own tablet is in the same box. You swore the oath in 42, on the Rhine, and you can count as well as anyone.' : 'Yours has been in that box for a year.'}`;
  },
};

/** A man who would have gone, and was refused: the line before the scene (service.ts serviceTold). */
export const heldTold = (name: string) => `${name} says that he is going home. **His discharge is not sealed: nobody's is.**`;

const served = (s: Run) => s.contacts.includes('corbulo') || s.favour.corbulo >= 3;
export const QUIET_WINTERS: Record<number, (s: Run) => string> = {
  62: () => `It is a very quiet winter. In the first weeks people keep stopping to listen to it.

There was a harvest, not much of one, and the Britons got it in. Petronius Turpilianus does not raid and is not raided. He goes round the forts in a covered carriage and is pleasant to everyone. The older centurions look at the men lying about the barracks in the afternoons, and say nothing, and set them to moving a heap of stones from one side of the yard to the other.

The news is all from the other end of the world. In Armenia there is a new general, Paetus, who had told everyone that Corbulo was slow. He got two legions shut up in a camp by the Parthian king, and gave in. People say that they were made to walk out under the yoke. He left his wounded on the road. Corbulo's men met them at the Euphrates, and nobody could manage the salute, for crying.

In Rome they put up the arches for the victory all the same. They had already ordered the stone.`,
  63: () => `AD 63 is a year in which nothing happens to you, and you are not used to it.

You build eleven miles of road. You guard a tax collector. The section goes to a wedding. There is a new governor, Trebellius Maximus, who has never commanded so much as a cohort, and does not pretend that he has. He is polite. He has excellent manners at table, and he has found out that the army costs a great deal, and has begun to look into it.

Corbulo has got his war back, and won it without fighting. He marched up to the place where Paetus gave in, and the Parthian king's brother came out to meet him, and took the crown off his own head, and laid it down in front of a statue of the Emperor. He is to go to Rome, and be given it back by hand. They say that Corbulo and he dined together, and got on very well.

At the midwinter feast you find that you cannot remember, for a moment, which winter you are in.`,
  64: () => `In AD 64 Rome burns down.

It takes a month to reach you, and nobody believes it. Six days, and then it started again. There were fourteen districts in the city, and there are four that it did not touch. Men in the section who have never been to Rome in their lives go about looking as if someone had hit them. There are two stories about the Emperor. In one of them he opened his gardens to the people and brought in corn, and in the other he stood on a roof, in costume, and sang. Everybody knows somebody who heard the singing.

They have found out who did it. It was some people called Christians. The things that were done to them, in the gardens, at night, with the lamps, were such that even the crowd was sorry, and you know what that crowd is like.

And it has all got to be built again, larger, with a palace in the middle. So this winter there are clerks. They come to the forts, and to the farms, and to the temples, with lists, and take what is on the lists. The pay is late. Trebellius Maximus is sure that it will come.`,
  65: () => `They are still finding people who knew Piso. They have got to people who knew people who knew him.

The one that the army talks about is a tribune of the Guard, Subrius Flavus. The Emperor asked him how he could have forgotten his oath. And he said: I hated you. Nobody was more loyal to you, while you deserved to be loved. I began to hate you when you killed your mother and your wife, and turned charioteer, and actor, and set fire to things. You hear it told in the bath-house, in whispers, by men who look over their shoulders and then tell it to the end. When they came to dig his grave he looked at it, and said that they could not even do that according to regulations.

That was the summer. In the autumn there was plague in the city: thirty thousand, they say. The houses were full of dead and the streets were full of funerals. Letters come, from people's families, and then for some men they stop coming.

In Britain it rains. The legion had a sit-down in its own yard over the pay, for a whole afternoon, and nobody was punished, and that has frightened the centurions more than anything.`,
  66: () => `It is about the Fourteenth. For once it really is.

The Emperor crowned the Parthian's brother in Rome, in the sun, with the whole city in white, and closed the doors of the temple of Janus because there was peace everywhere on land and sea. Then he began to think about a war. He is going to the Caspian Gates, like Alexander. He has raised a new legion of Italians, every man of them six feet tall, and calls it his phalanx. And he has asked which of the old ones is the best.

So it is in the orders, and it has been read out twice, because the men wanted to hear it again. The Fourteenth, the conquerors of Britain, his most effective troops. They will sail in the spring. For three days nobody in the lines can be spoken to. Then they begin to look round at what they have here. Some of them have been here for twenty-four years.

There is a rumour out of the East as well, that the Jews have risen, and beaten a legate of Syria in a pass, and taken an eagle. {JUDAEA}The Emperor is in Greece, winning prizes. He has given the business to an old general called Vespasian, who fell asleep while he was singing.`,
  67: (s) => `Winter in the river country, in the fog. You can hear Italy, and you cannot see it.

${served(s) ? 'The officers with the clerk have gone. Nobody talks about Corbulo. Nobody has to: men who never set eyes on him have started standing the way he did.'
    : `Corbulo is dead. It came up the road from Ravenna in the autumn. The Emperor wrote to him from Greece, a friendly letter, and called him his father, and when he stepped off the ship there was a man on the quay with an order that he was to die. He had the whole army of the East behind him, and he had left it behind. He asked for his sword, and said one word in Greek, that means a man has earned it. You never served him. It does not seem to make any difference. All over the camp men who never served him are sitting with their hands between their knees.`}

If that is what you get for it, somebody says, at the back, in the dark; and does not finish. If that is what the best of them gets.

You swore your oath on the Rhine in the winter of 42. That is twenty-five years. The clerk has your tablet, and lets you look at it: name, legion, the wounds, all quite correct. There is a place at the bottom for the seal. He says to come back after the new year. The legate is waiting for something, the clerk says. It is to do with the governors in Gaul, and the letters they have been writing to each other, and he did not tell you that.

Outside, a mule-train is coming in. It is not food. It is javelins.`,
};
/** The winter's telling, with what the career knows. */
export const quietWinter = (s: Run) => QUIET_WINTERS[s.year]?.(s).replace('{JUDAEA}', s.chosen[4] === 'cumanus' || s.chosen[5] === 'felix' ? 'You were there. You knew that it would come, and you think that you know which pass. ' : '');
