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
- Until Phase 1 reproduces it, the kill-gate model (`prototypes/killgate/`) is the rules of
  record. Any change to its rules or `data.js` re-runs `npm run gate` and `npm run
  gate:check`, and the commit carries the numbers with run counts and ± error.
- The kit files in `prototypes/killgate/` (`rng.js`, `run.js`, `ablate.js`, `stats.js`,
  `measure-lib.js`) are copied from Game-Workshop and not edited here.
- Content is fiction inside history: real campaigns and commanders, fictional men. No
  characters, plots or devices from the *Eagles of the Empire* novels (SPEC section 1).
  Historical numbers are marked tuned, not sourced, until checked.
- Decisions go in the SPEC's dated table with the author's words quoted.
- Scratch files are `tools/_*.mjs` or `*.tmp.*` and are never committed. `dist/`, `out/`,
  `release/` are output and never committed.
- Do not open a pull request unless the author asks.
- Write for a reader who was not there: plain words, the failure behind each rule, the
  number that was measured.
