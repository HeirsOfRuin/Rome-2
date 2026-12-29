// The career, start to end: the kill-gate model's play(), as a replay. play() runs the rules from
// the start with the saved answers; where the rules ask a question no answer covers, it stops and
// returns the run as it stands and the question (the step the player is at). A bot's source
// answers every question, so the same call plays a whole career.

import { TIMELINE, CORBULO_FALL, RULES } from './data';
import { off, newRun, end, lvl, disgrace, Pause, type Career, type CareerOptions, type Run, type Query, type Source } from './state';
import { toldYear, campaign } from './season';
import { winter } from './winter';
import { finale, autumn69 } from './sixtynine';
import { POLICIES } from './policies';

/** The run as it stands, the question it is at (none at the end), and the career played: the
 *  input's answers plus any `src` gave. */
export interface Played { run: Run; pending: Query | null; career: Career }

const never: Source = () => undefined;

export function newCareer(seed: number, opts: CareerOptions): Career {
  return { seed, opts: { ...opts }, answers: [], reseeds: [], rules: RULES };
}

/** Rebuild the career from its answers (and `src`'s, past them). Pure: `input` is not changed
 *  (a bot's answers once went into the caller's array, and a reloaded copy sharing it replayed
 *  them: tests/career.test.ts). */
export function play(input: Career, src: Source = never): Played {
  const career: Career = { ...input, answers: [...input.answers], reseeds: [...input.reseeds] };
  const pol = career.opts.policy ? POLICIES[career.opts.policy] : undefined;
  const s = newRun(career, src, career.opts.cand || pol?.candidate || 'vespasian');
  try {
    for (const t of TIMELINE) {
      s.year = t.y; s.ch = t.ch;
      if (t.told && !off(s, 'quietyears')) { s.phase = 'autumn'; toldYear(s, t.seg!); }
      else if (t.seg || t.mission) { s.phase = 'campaign'; campaign(s, t); }
      if (s.ending) break;
      if (t.corbuloFalls && off(s, 'quietyears') && s.favour.corbulo >= CORBULO_FALL.favourFrom) {
        const p = CORBULO_FALL.risk - (s.favour.patron >= 4 ? CORBULO_FALL.patronShield : 0) - CORBULO_FALL.presence * lvl(s, 'presence');
        if (s.rng.career.chance(Math.max(0, p)) && disgrace(s, "Corbulo's man, when Nero struck at Corbulo")) break;
      }
      if (t.finale) { if (off(s, 'chapter7')) { s.phase = 'finale'; finale(s); } else autumn69(s); break; }
      s.phase = 'winter';
      winter(s);
      if (s.ending) break;
    }
  } catch (e) {
    if (e instanceof Pause) return { run: s, pending: e.q, career };
    throw e;
  }
  if (!s.ending) end(s, 'alive', 'the end of 69');
  return { run: s, pending: null, career };
}

/** Answer the question the career is at. Returns the new career (the input is not changed). */
export function answer(career: Career, a: string): Career {
  const next = { ...career, answers: [...career.answers, a] };
  play(next); // throws AnswerError if `a` is not allowed
  return next;
}

/** A load from a save: the luck from here on is new (DESIGN 8). `salt` counts the loads. */
export function reseed(career: Career, salt: number): Career {
  return { ...career, reseeds: [...career.reseeds.filter((r) => r.at !== career.answers.length), { at: career.answers.length, salt }] };
}

/** A whole career played by a policy (the kill gate's play(seed, opts)). */
export function playPolicy(seed: number, opts: CareerOptions & { policy: string }, src: Source): Run {
  const out = play(newCareer(seed, opts), src);
  if (out.pending) throw new Error(`policy ${opts.policy} left question ${out.pending.q} unanswered`);
  return out.run;
}
