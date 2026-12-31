// What he has kept: the small things in his pack, each from one thing that happened to him (the author,
// 2026-12-31: "Yes, go ahead with the keepsakes"). Read out of the record the career already keeps, so
// there is nothing new in a save, and no rule reads it: a keepsake never changes the odds.
//
// Each line must agree with the scene it comes from. Where the scene names the object (the knife with a
// bone handle, the coin of Pollio's silver, the letter in the scabbard) it is that object. Where it does
// not, the thing is new here and small: the bead, the arrowhead, the belt plate, the flask, the pin.
import type { GameState } from './state';
import { playedOf } from './module';

type Run = ReturnType<typeof playedOf>['run'];
export type Icon =
  | 'copper' | 'silver' | 'case' | 'streetknife' | 'boneknife' | 'oldknife' | 'bead' | 'strap' | 'hide' | 'arrowhead' | 'plate'
  | 'lamp' | 'flask' | 'pin' | 'tablets' | 'ring' | 'toyhorse' | 'peghorse' | 'brokenhorse' | 'letter' | 'stylus' | 'wineskin' | 'stone';
export interface Keepsake { id: string; name: string; line: string; icon: Icon; /** the year it came to him, if it came on a day */ year?: number }

/** The one thing he had with him at the oath, by where he came from (content/scenes/prologue.yaml). */
export const FROM_HOME: Record<string, Omit<Keepsake, 'id' | 'year'>> = {
  farmer: { name: 'Your father\'s coin', icon: 'copper', line: 'He gave it to you in the town, the day you were measured against the wall. You have been hungry since, and have not spent it.' },
  gaul: { name: 'The writing case', icon: 'case', line: 'It was one of the few things in the house that the creditors did not want. The hinge has been mended twice, once with a bit of mail.' },
  camp: { name: 'A copper', icon: 'copper', line: 'An officer gave it to you for holding his horse, when you were seven. It was the first money you ever had from the army.' },
  freedman: { name: 'The knife from the street', icon: 'streetknife', line: 'You did not mention it to the clerk. It is not a soldier\'s knife, and there is a man in Rome who would know it.' },
};

/** Tied to the answer he gave at a moment, and how it went. */
interface FromMoment { id: string; at: string; a: string; grade?: string[]; name: string; icon: Icon; line: string }
export const FROM_MOMENTS: FromMoment[] = [
  { id: 'strap', at: 'market', a: 'buy', name: 'A strap, thrown in for nothing', icon: 'strap', line: 'Camulorix put it on top of the hide, the day you paid what he asked. It has held your bedroll ever since. You never did find a use for the hide.' },
  { id: 'boneknife', at: 'cattle', a: 'speak', grade: ['clean'], name: 'A knife with a bone handle', icon: 'boneknife', line: 'Velvinna\'s brother sent it by a boy, for seven head of cattle, and no message with it. You cut your bread with it.' },
  { id: 'plate', at: 'varus', a: 'order', grade: ['clean'], name: 'An old belt plate', icon: 'plate', line: 'The oldest of the men of Varus gave you this for your cloak. He had kept it polished for forty years, in a forest, with sand.' },
  { id: 'plate', at: 'varus', a: 'choose', grade: ['clean'], name: 'An old belt plate', icon: 'plate', line: 'The oldest of the men of Varus put it in your hand at the Taunus, when he had made up his mind. He had kept it polished for forty years, in a forest, with sand.' },
  { id: 'silver', at: 'silver', a: 'proof', grade: ['clean'], name: 'One coin of Pollio\'s silver', icon: 'silver', line: 'The rest went to the governor of Syria in a sealed bag. You kept this one to remember the weight.' },
  { id: 'silver', at: 'silver', a: 'keep', name: 'One coin of Pollio\'s silver', icon: 'silver', line: 'You spent the rest of it, a little at a time. You have come to the last one, and you do not seem to be able to.' },
  { id: 'lamp', at: 'caesarea', a: 'take', name: 'A lamp from Caesarea', icon: 'lamp', line: 'You took it out of a house while the people were still in it. It is a good lamp. You use the other one.' },
  { id: 'flask', at: 'caesarea', a: 'door', grade: ['clean', 'price'], name: 'A little glass flask', icon: 'flask', line: 'It came the day after you stood in the merchant\'s gate, wrapped in wool, from one of the women of the house. There was oil in it once. It still smells of somewhere warm.' },
  { id: 'pin', at: 'caves', a: 'open', grade: ['clean'], name: 'A bronze pin, with a goat on it', icon: 'pin', line: 'The Armenian lord took it out of his own cloak. He did not say what it was for. He only said that it was a good track, for goats.' },
  { id: 'tablets', at: 'warning', a: 'letter', grade: ['clean'], name: 'Her answer', icon: 'tablets', line: 'It came the day before you marched for the island. It is about the roof. If you did not know, you would think it was about the roof.' },
  { id: 'tablets', at: 'warning', a: 'letter', grade: ['price'], name: 'Her answer', icon: 'tablets', line: 'It came the day before you marched for the island. It is mostly about the neighbours, and what they said, and they were wrong.' },
  { id: 'ring', at: 'groves', a: 'take', grade: ['clean', 'price'], name: 'A ring from the pool', icon: 'ring', line: 'It was given to a god on Mona, and you got it back out of the water, which was so cold that it burned. It is too small for you. You have never tried to sell it.' },
  { id: 'toyhorse', at: 'wagons', a: 'plunder', name: 'A child\'s wooden horse', icon: 'toyhorse', line: 'You found it on the wagons, after the battle. There is a name scratched on the belly, in Latin, by somebody who had only just learned how. You have asked. Nobody knows it.' },
  { id: 'hide', at: 'hunted', a: 'hide', grade: ['clean'], name: 'The best hide in Britain', icon: 'hide', line: 'It was hanging on the gate of the fort, the spring after the byre. Nobody saw who left it. You did not have to ask what he wanted for it.' },
  { id: 'letter', at: 'patronletter', a: 'keep', grade: ['clean', 'price'], name: 'Volusenus\'s letter', icon: 'letter', line: 'It lives in the lining of your scabbard. It would hang him, and it would hang you. Nobody has ever written you a better one.' },
  { id: 'wineskin', at: 'batavians', a: 'drink', grade: ['clean'], name: 'An empty wineskin', icon: 'wineskin', line: 'Chariovalda wiped the neck of it and gave it back to you half full. You finished it that night. You have not filled it since.' },
  { id: 'stylus', at: 'held', a: 'legate', grade: ['clean'], name: 'The legate\'s stylus', icon: 'stylus', line: 'He wrote one line with it on another man\'s tablet, and then he gave it to you. It is a better one than you will ever need.' },
];

/** Tied to a key fight that he came through on his feet and won. */
export const FROM_FIGHTS: (Omit<Keepsake, 'year'> & { key: string })[] = [
  { id: 'bead', key: 'river', name: 'A blue glass bead', icon: 'bead', line: 'You found it in the mud on the far bank, when it was over and you were looking for your own feet. Somebody had been wearing it that morning.' },
  { id: 'arrowhead', key: 'aorsi', name: 'An arrowhead with three edges', icon: 'arrowhead', line: 'You dug it out of your shield, on the grass east of the Bosporus. It had come through as far as your sleeve.' },
];

/** Everything in his pack, oldest first. */
export function keepsakesOf(s: Run): Keepsake[] {
  const out: Keepsake[] = [];
  const home = FROM_HOME[s.background];
  if (home) out.push({ id: 'home', year: 42, ...home });
  // the letter or the ring that ruined him was found, and taken off him
  const last = s.ending === 'disgraced' ? s.told.filter((t) => t.e === 'duty' && t.q === 'moment').at(-1) : null;
  for (const t of s.told) {
    if (t.e === 'duty' && t.q === 'moment') {
      const k = FROM_MOMENTS.find((m) => m.at === t.id && m.a === t.a && (!m.grade || m.grade.includes(t.grade)));
      if (k && t !== last) out.push({ id: k.id, name: k.name, icon: k.icon, line: k.line, year: t.year });
    } else if (t.e === 'key' && (t.result === 'won' || t.result === 'decisive')) {
      const k = FROM_FIGHTS.find((f) => f.key === t.name);
      if (k) out.push({ id: k.id, name: k.name, icon: k.icon, line: k.line, year: t.year });
    } else if (t.e === 'fallen' && t.name === 'Celer' && s.said.knife === 'learn' && t.how !== 'deserted' && t.how !== 'executed') {
      out.push({ id: 'oldknife', name: 'Celer\'s knife', icon: 'oldknife', year: t.year, line: 'They shared out his things round the fire, the way it is done. When it came to the knife nobody put a hand out. They were all looking at you.' });
    }
  }
  const silvanus = s.lads.find((l) => l.alive && l.name === 'Silvanus');
  if (s.fallen.some((f) => f.name === 'Silvanus')) out.push({ id: 'peghorse', icon: 'brokenhorse', name: 'Silvanus\'s horse', line: 'He carved it out of a bit of tent-peg, and never told anyone what his own horse was called. It has lost a leg. It still stands up, if you lean it on something.' });
  else if (s.retired.some((f) => f.name === 'Silvanus') || (silvanus && s.year - silvanus.joined >= 2)) out.push({ id: 'peghorse', icon: 'peghorse', name: 'One of Silvanus\'s horses', line: 'He carves them out of bits of tent-peg, and gives them away. He left it on your bunk and went out before you could say anything.' });
  if (s.finale.walked && s.lads.some((l) => l.alive)) out.push({ id: 'stone', name: 'A stone', icon: 'stone', year: s.year, line: 'Somebody in the section put it in your pack, at the gate, for a joke. You carried it eleven miles before you found it. After that you did not like to put it down.' });
  return out;
}

export interface Pack { items: Keepsake[]; /** what the last answer added, by name */ fresh: string[] }
/** His pack as the screens show it; `fresh` is told once, under the answer that brought it. */
export function packOf(state: GameState): Pack {
  const c = state.career, items = keepsakesOf(playedOf(c).run);
  if (!c.answers.length || state.toldAt === c.answers.length) return { items, fresh: [] };
  const had = new Set(keepsakesOf(playedOf({ ...c, answers: c.answers.slice(0, -1) }).run).map((k) => k.id));
  return { items, fresh: items.filter((k) => !had.has(k.id)).map((k) => k.name) };
}
