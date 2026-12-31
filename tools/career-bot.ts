// The kill gate's policies playing the game through the story engine: every scene, every choice,
// as the player does. Each step picks the visible choice whose answer is the policy's answer to the
// question the career is asking, its moves played as the reader bot plays them (the model's own
// move rule, 'auto', has no button; its equivalence is proved on the career layer). A career played this way must end exactly where the same policy
// playing the career layer directly ends (tests/game.test.ts), so the scenes add nothing the gate
// does not measure and take nothing away.
//   npm run career-bot -- [--runs 20] [--part 1/4]   (the policies shared out, to run the parts side by side)
import { loadContent } from './content-loader';
import { newGame, view, choose, playedOf, choiceIdFor, career as C, type GameState } from '../src/game/index';
import type { ContentBundle } from '../src/content/schema';

export interface BotEnd { state: GameState; steps: number; ending: string | null; error?: string }

export function playThrough(content: ContentBundle, background: string, policy: string, seed: number): BotEnd {
  const p = C.POLICIES[policy]!;
  let state = newGame(content, { start: background, seed, name: 'Bot' });
  state.career.opts.policy = policy; // the bot's own candidate for 69 (the player is asked instead)
  for (let steps = 0; steps < 5000; steps++) {
    const v = view(content, state);
    if (v.ended) return { state, steps, ending: v.ended.ending };
    const avail = v.choices.filter((c) => c.available);
    let id = avail[0]?.id;
    if (state.scene.startsWith('q_')) { // a question scene: the policy's answer (the reader's moves: no 'auto' button exists)
      const { run, pending } = playedOf(state.career);
      if (!pending) return { state, steps, ending: null, error: `${state.scene}: a question scene with no question` };
      id = choiceIdFor(pending, C.answerFor(p, pending, run, true));
    }
    if (!id || !avail.some((c) => c.id === id)) return { state, steps, ending: null, error: `${state.scene}: no choice ${id} (${avail.map((c) => c.id).join(', ')})` };
    state = choose(content, state, id).state;
  }
  return { state, steps: 5000, ending: null, error: 'no ending in 5000 steps' };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2);
  const runs = Number(a[a.indexOf('--runs') + 1]) || 10;
  const content = loadContent();
  const [part, parts] = a.includes('--part') ? a[a.indexOf('--part') + 1]!.split('/').map(Number) as [number, number] : [1, 1];
  if (!(part >= 1 && part <= parts)) throw new Error('--part is n/of, such as 1/4');
  let bad = 0, n = 0;
  for (const policy of Object.keys(C.POLICIES).filter((_, i) => i % parts === part - 1)) for (const bg of Object.keys(content.starts)) for (let i = 0; i < runs; i++) {
    const seed = 1 + i * 7919; n++;
    const end = playThrough(content, bg, policy, seed);
    const direct = C.playPolicy(seed, { background: bg, policy }, C.policySource(policy, true));
    const via = playedOf(end.state.career).run;
    if (end.error || JSON.stringify(via.log) !== JSON.stringify(direct.log)) { bad++; if (bad <= 5) console.log(`!! ${policy}/${bg} seed ${seed}: ${end.error ?? 'differs from the career layer'}`); }
  }
  console.log(`career bot: ${n} careers through the story engine, ${bad} failed or differed from the career layer`);
  process.exit(bad ? 1 : 0);
}
