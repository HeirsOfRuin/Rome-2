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

import type { Run } from './career/index';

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
