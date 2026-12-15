// The prologue's words (FRAME-prologue P2): the first winter at the depot, 42, set before the
// first winter's first action. It brings in the section: the eight to a room he will live or die
// with. Words only: the winter's actions are the rules' as they were.
//
// The men by place (names.ts, data.ts SECTION): 0 Kaeso, the friend; 1 Varro, the rival, who
// starts cool; 2 Celer, the veteran, a ranker (the mentor is not a centurion: SPEC section 1);
// 3 the other veteran, "the old hand", named per career; 4-6 named per career, each with a voice.
// Nobody of the section can die before the spring of 43.
//
// History: kept to what is safe. The depot is on the Rhine (Mogontiacum, unchecked in detail, not
// named here); eight men shared a room in barracks and a tent on campaign (general). Nothing here
// names a campaign, an officer or a date.

import type { Run } from './career/index';

/** How each voice is told when the section is first met (names.ts VOICES). */
export const VOICE_INTRO: Record<string, string> = {
  'the joker': 'who has a joke for everything, and most of them are about the centurion',
  'the grumbler': 'who has complained about the food, the cold and the Rhine since the day he came',
  'the gambler': 'who will bet you on anything, and mostly wins',
  'the pious one': 'who keeps a little bronze Mercury wrapped in a rag and talks to it at night',
  'the quiet one': 'who has said perhaps ten words since you arrived',
  'the boaster': 'who has killed, by his own count, more Germans than live in Germany',
  'the old hand': 'who has seen all of this before',
  'the homesick one': 'who talks about his mother\'s kitchen until somebody throws a boot at him',
  'the hard man': 'who broke a recruit\'s nose in your first week, for looking at him',
  'the kind one': 'who gave you half his blanket the first cold night without being asked',
  'the schemer': 'who can get you anything, for a price, by tomorrow',
  'the singer': 'who sings while he works, badly, and will not stop',
};

const WINTER_42 = `Eight men to a room, and the room is not big enough for four. Two rows of bunks, a hearth that smokes, a shelf for the kit, and a smell that is wet wool and feet and the onions somebody is always cooking. This is the section: you, and seven men you did not choose.

Celer has the bunk by the hearth, which tells you most of what you need to know. He has been in the Fourteenth longer than some of the centurions, and he has never wanted to be one. He has a bad knee, a good cloak, and a way of watching a new man for a whole day before he says a word to him. When he does speak, the first thing he says to you is, "Your sandal's wrong. Fix it before the march, or the march will fix you."

{old} is the other old soldier, the one on the bunk under the shelf. He has a scar across the back of one hand and an opinion about everything, and he has decided you will not last. He tells you so, cheerfully, while he shares his wine.

Kaeso came in the same week you did. He is the one who talks: about his sisters, about the girl at the bathhouse, about what the Germans do to prisoners, which he does not know and makes up as he goes. He is the first man in the room to learn your name, and the first to use it.

Varro came in the same week too, and has made it clear that this was a mistake on somebody's part. His family has land. His boots are better than the centurion's. He does not dislike you. He has not yet decided you are there.

Then there are {lad_4}, {v_4}; {lad_5}, {v_5}; and {lad_6}, {v_6}.

The drill starts in the dark and ends in the dark. The wooden swords are twice the weight of a real one, on purpose. You march with full kit until your legs stop being legs. In the evenings, when there is an evening, the time is your own.

{bg}`;

const WINTER_42_BG: Record<string, string> = {
  gaul: 'Varro finds your writing case on the second night, and turns it over in his hands, and gives it back. "A clerk," he says. It is the most he has said to you. By the end of the week the whole room calls you that, Kaeso loudest of all, and Kaeso means it kindly.',
  farmer: 'You are stronger than most of them, and slower than all of them, and the drill instructor has noticed both. Kaeso says you march like a man walking behind an ox. He is not wrong. The ox never shouted at you, though.',
  camp: 'Half the old soldiers in the fort knew your father. Celer knew him best. He does not say so. He just watches you a little longer than he watches the others, as if he is waiting to see whose son you are.',
  freedman: 'Nobody here knows what your father was, and you do not tell them. Varro asks, once, where your people are from. "Rome," you say. He looks at you a moment longer than he needs to, and lets it go.',
};

/** The first winter's preface (q_winter, 42, the first action): the room and the men in it. */
export function firstWinter(s: Run): string {
  const man = (i: number) => s.lads[i]?.name ?? 'a man of the section';
  const voice = (i: number) => VOICE_INTRO[s.lads[i]?.voice ?? ''] ?? 'whom you do not know yet';
  return WINTER_42
    .replace(/\{old\}/g, man(3))
    .replace(/\{lad_(\d)\}/g, (_, i) => man(Number(i)))
    .replace(/\{v_(\d)\}/g, (_, i) => voice(Number(i)))
    .replace('{bg}', WINTER_42_BG[s.background] ?? '')
    .trim();
}
