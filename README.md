# Martial and Victorious

A legionary's life, AD 43 to 69. A recruit in the Fourteenth Legion lands in Britain with
Claudius's invasion and rises with his section until generals and governors send them where
ordinary soldiers fail. In 69 the empire breaks, and the section helps decide who holds it.

Status: Phase 1 (engine and instruments) built 2026-12-09 with placeholder prose; see the
as-built at the end of `docs/DESIGN.md`. The career layer (`src/game/career/`) reproduces the
kill gate (`docs/KILLGATE.md`) identically and is now the model `npm run gate` measures; the
prototype stays in `prototypes/killgate/` as the record (`npm run proto:gate`). Next: the
frame for the ways through each mission and the story threads, for the author. Prose budget
400,000–450,000 words. Built with the HeirsOfRuin game-building skills
(`Game-Workshop/skills/`).

    npm run dev          # play it
    npm run check        # build, tests, text tools, bots, phone smoke (before every commit)
    npm run gate         # the kill-gate tables, from the career layer
    npm run career-bot   # the policies played through every scene
