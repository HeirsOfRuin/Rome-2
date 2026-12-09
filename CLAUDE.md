# Martial and Victorious: working rules

- Read `docs/SPEC.md` first in every new session (the design and every decision in the
  author's words), then `docs/KILLGATE.md` (what the numbers model showed), then
  `docs/DESIGN.md` (approved 2026-12-09: the architecture, the branching rules, the
  build plan). Do not
  re-derive any of it from chat.
- Built with the HeirsOfRuin game-building skills (`Game-Workshop/skills/`). Read
  `game-building/SKILL.md` before writing game logic. Follow its stages and gates; skipping
  a stage is allowed, skipping it silently is not.
- The game is tuned as **story mode** (the author, 2026-12-08). Hardcore mode comes later,
  with its own targets and gate run. Do not tune story mode toward it.
- **The career layer is the model** (`src/game/career/`). Phase 1 reproduced the kill gate
  on it identically; the frame of 2026-12-09 changed the rules and retired the prototype
  (`prototypes/killgate/`) as the record. Any change to the rules or `data.ts` re-runs
  `npm run gate` and `npm run gate:check`, and the commit carries the numbers with run counts
  and ± error.
- **The golden set.** `tests/golden.test.ts` hashes twelve fixed careers. A neutral refactor
  leaves them unchanged; a change meant to move the numbers runs `npm run golden` to rewrite
  them, and its commit says so and carries the re-measured gate.
- **One `ask()` for the player and every bot** (game-building rule 7). The screens and the
  story engine reach the rules only through the answers the career records;
  `npm run career-bot` holds that every policy played scene by scene ends exactly where the
  career layer ends. The screens compute nothing: words come from `src/game/sheet.ts`,
  `words.ts` and the module's text variables.
- Saves are contracts: keys `martial-victorious.save.v1`, `.auto.v1`, `.slot1-3.v1`, never
  renamed; a fixture for every shipped version (`npm run fixture`, before the version rises).
  A load gives new luck through `reseed`; Continue does not.
- Every commit runs `npm run check` first, and looks at `out/shots/` after a screen change.
- Measurement: `npm run gate`, `gate:check`, `inert`, `choices` (then `best`), `styles`,
  `skills`, `reach` (the threads and the household), `career-bot`. A choice is forced on the bots' side (`sim/adapter.ts` `pick`, `ban`),
  never by a switch in the rules the player cannot reach.
- The kit files (`prototypes/killgate/` and `sim/`: `rng.js`, `run.js`, `ablate.js`,
  `stats.js`, `measure-lib.js`; `src/game/career/rng.js`) are copied from Game-Workshop and
  not edited here. A fault in one is fixed in Game-Workshop.
- Content is fiction inside history: real campaigns and commanders, fictional men. No
  characters, plots or devices from the *Eagles of the Empire* novels (SPEC section 1).
  Historical numbers are marked tuned, not sourced, until checked.
- Decisions go in the SPEC's dated table with the author's words quoted.
- Scratch files are `tools/_*.mjs` or `*.tmp.*` and are never committed. `dist/`, `out/`,
  `release/` are output and never committed.
- Do not open a pull request unless the author asks.
- Write for a reader who was not there: plain words, the failure behind each rule, the
  number that was measured.
