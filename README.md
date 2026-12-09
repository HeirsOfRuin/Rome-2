# Martial and Victorious

A legionary's life, AD 43 to 69. A recruit in the Fourteenth Legion lands in Britain with
Claudius's invasion and rises with his section until generals and governors send them where
ordinary soldiers fail. In 69 the empire breaks, and the section helps decide who holds it.

Status: Phase 1 (engine and instruments) built 2026-12-09 with placeholder prose, then the
frame for the ways through each mission and the story threads (`docs/FRAME-ways-and-threads.md`)
built into the rules the same day; see the as-built at the end of `docs/DESIGN.md` and
KILLGATE round 3. The career layer (`src/game/career/`) is the model `npm run gate` measures;
the kill-gate prototype in `prototypes/killgate/` is retired as the record. Next: Phase 2,
calibration. Prose budget 400,000–450,000 words. Playable at
https://heirsofruin.github.io/Rome-2/ (installable on a phone). Built with the HeirsOfRuin
game-building skills (`Game-Workshop/skills/`).

    npm run dev          # play it
    npm run check        # build, tests, text tools, bots, phone smoke (before every commit)
    npm run gate         # the kill-gate tables, from the career layer
    npm run career-bot   # the policies played through every scene
    npm run choices      # every decision forced each way (then npm run best for the verdict)
    npm run reach        # every thread step reached by some policy; the household
