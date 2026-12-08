# Kill-gate prototype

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
