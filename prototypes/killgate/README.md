# Kill-gate prototype (retired 2026-12-09)

**Retired as the record.** The career layer (`src/game/career/`) reproduced this model
identically (Phase 1), then the frame of 2026-12-09 changed the rules
(`docs/FRAME-ways-and-threads.md`, KILLGATE round 3). This folder is kept so the round 1 and 2
tables can be re-made (`npm run proto:gate`); the numbers that count are `npm run gate`'s.

The Stage 2 numbers model (`docs/KILLGATE.md`): one legionary's career, AD 42-69, with no UI
and no prose. Deterministic: named RNG streams, no `Math.random`.

```
npm run gate          # every table in docs/KILLGATE.md (5,600-run main matrix, about 12 s)
npm run gate:check    # determinism and invariants
npm run inert         # each style, skill, language and mechanism switched off
npm run trace -- --seed=3 --policy=mates --background=gaul
```

`data.js` holds every tuned number; `model.js` the rules; `policies.js` the seven fixed
policies. The kit files (`run.js`, `ablate.js`, `stats.js`, `measure-lib.js`, `rng.js`) are
copied from Game-Workshop and not edited here.
