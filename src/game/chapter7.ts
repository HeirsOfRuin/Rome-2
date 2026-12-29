// Chapter 7's words: the year of four emperors in the order it happened (FRAME-chapter7, approved
// 2026-12-29: "Yes to all seven, go ahead"). The rules are career/sixtynine.ts and data.ts
// KEYFIGHTS.bedriacum/cremona/guardcamp (rules 25).
//
// PLACEHOLDER WORDS: a paragraph where the written scene will stand (the frame's build order: the
// rules first, measured, then the words). Each says what happened and nothing the scene will contradict.
//
// History (docs/HISTORY.md, Tacitus, Histories, checked December 2026): Bedriacum 2.41-45, the raised
// road among vines and ditches; the men who wept in the same tents, 2.45; Otho's death, 2.46-49; the
// legion sent back to Britain, 2.66; Cremona by night, 3.22-25; the Guard's camp, 3.84.

import type { Query, Run } from './career/state';
import type { CrossingWords } from './crossing';

export const KEY_TITLES7: Record<string, string> = { bedriacum: 'Bedriacum', cremona: 'Cremona', guardcamp: "The Guard's camp" };

export function yearOpening(s: Run, key: string): string {
  if (key === 'bedriacum') {
    const why = s.finale.cand === 'otho' ? 'You chose this. You are where you said you would be.'
      : 'It is not your quarrel. The legion is Otho\'s, whatever the men in it think, and nobody has asked them.';
    return `April. Two thousand men of the Fourteenth have been sent ahead of the rest, and the section is with them. The road runs along a bank above wet fields, with vines strung between the trees on both sides, and Vitellius's army of the Rhine is coming down it.

${why}`;
  }
  if (key === 'cremona') return 'October, and night. Nobody can see whose standards are whose. Somewhere in the dark ahead an engine as big as a house is throwing stones into the line, and each one takes a whole file of men.';
  return 'December. The city has been fought through street by street, with people watching from the windows. What is left of Vitellius\'s Guard is behind the walls of its own camp, and means to die there.';
}

export function yearTurn(key: string): string {
  if (key === 'bedriacum') return 'The line comes apart among the vines and the ditches. After that every man fights whoever is in front of him.';
  if (key === 'cremona') return 'The two lines run into each other in the dark and stick there. It is all shoulders and short swords now.';
  return 'You are through the gate. There is one man in front of you, an old Guardsman with his back against a barrack door.';
}

export function yearAfter(key: string, result: string, rescued: boolean): string {
  if (result === 'down') return rescued ? 'You go down, and one of the section drags you out by the straps.' : 'You go down. When you wake it is over, and somebody has put you with the wounded.';
  const held = result === 'won' || result === 'decisive';
  if (key === 'bedriacum') return `${held ? 'The section is still standing when the trumpets blow, and it has given no ground. The army behind it has.' : 'The section is pushed back off the road, and so is the whole army.'} The battle is lost. By evening men from both sides are sitting in the same tents, looking after each other's wounded.`;
  if (key === 'cremona') return held ? 'The moon comes up behind you and into their eyes, and the line goes forward.' : 'You are pushed back, and others go forward past you. By morning the field is Vespasian\'s all the same.';
  return held ? 'The camp is taken. It is very quiet afterwards.' : 'The section is thrown back from the gate. The camp falls an hour later, to other men.';
}

// ---- the moments and the seal (rules 26): placeholder words, as above ------------------------------

const same = (t: string) => ({ clean: t, price: t, wrong: t });
export const CHAPTER7_WORDS: Record<string, CrossingWords> = {
  // Histories 2.27: the Batavian cohorts parted from the Fourteenth "during the Neronian war"
  batavians: { title: 'The Batavians go', text: 'The eight cohorts of Batavians are leaving the legion. They have not been told to. They say that they won the battle in Britain, and that they take orders from nobody who says otherwise, and they are packing in broad daylight. {man} wants to know what you are going to do about it.', answers: {
    gate: { label: 'Stand the section across the gate.',
      clean: 'They come up to the gate, and look at the section, and go round to another gate. It is a small victory, and an officer sees it.', price: 'They go through you. It is shoulders and fists, not swords, and they get out, but not quickly.', wrong: 'They go through you as if you were not there.' },
    drink: { label: 'Take a skin of wine over, to the ones you know.',
      clean: 'You do not change anybody\'s mind. But you part as friends, which is more than anyone else in the legion can say.', price: 'They drink the wine. They are still going.', wrong: 'Somebody says something about Britain, and somebody answers.' },
    let: { label: 'Let them go. It is not your business.', ...same('You watch them march out, singing. {man} says that you will see them again, and that you will not like it.') },
  } },
  // Histories 2.46-49. The rest of the Fourteenth was a few days away (2.32)
  brixellum: { title: 'Brixellum, that night', text: 'Otho was not at the battle. He is across the river at Brixellum, with his Guard round him, and they are begging him to go on. He has heard that it is lost. He has not heard that most of the Fourteenth was never there, and is a day\'s march away. You cross the river with {man} to tell him. Somebody lets you in.', answers: {
    soldier: { label: 'Tell him as a soldier: you have not been beaten.', clean: 'He looks at you properly. "Say that again," he says.', price: 'He listens, politely, with his mind on something else.', wrong: 'It comes out badly. He thanks you for it.' },
    plan: { label: 'Give him Paulinus\'s plan, day by day.', clean: 'He pulls the lamp closer, and asks which day the legion crosses.', price: 'He follows some of it. He is very tired.', wrong: 'He was never any good at maps, and you are not much good at explaining them.' },
    men: { label: 'Bring him the section, and say nothing.', clean: 'They stand there in their mud, all of them. He goes along the line and asks each man his name. He is a different colour when he gets to the end of it.', price: 'He looks at them for a while. "They are very young," he says, though they are not.', wrong: 'He looks at them, and you see that he is counting what it would cost.' },
  } },
};

export const SEAL_VARS = ['seal_line'];
export function sealVar(s: Run, q: Query | null, name: string): string | undefined {
  if (name !== 'seal_line') return undefined;
  if (q?.q !== 'seal') return '';
  const men = q.held.map((i) => s.lads[i]!.name), list = men.length > 1 ? `${men.slice(0, -1).join(', ')} and ${men.at(-1)}` : men[0];
  if (!men.length) return 'Nobody in the section is owed anything. But you are. You swore the oath in 42.';
  return s.said.held === 'promise' ? `${list} ${men.length > 1 ? 'have' : 'has'} come for it. You gave your word, that winter, that ${men.length > 1 ? 'they' : 'he'} would walk out of that gate.`
    : `${list} ${men.length > 1 ? 'have' : 'has'} come for it.`;
}
export const sealTold = (name: string, stage: 'sealed' | 'stayed') => stage === 'sealed'
  ? `${name} has his seal at last, and goes home. **${name} leaves the legion, alive.** Another man takes his place.`
  : `**${name} stays** until it is finished, because you asked him to.`;
