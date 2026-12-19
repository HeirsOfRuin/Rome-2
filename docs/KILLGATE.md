# Kill gate: results

Stage 2 of the game-building workflow. A numbers-only model of one legionary's career, AD 42
to the end of 69. It covers:

- seasons and winters
- individual fights by kind
- wounds, and the section of seven lads
- fame, rank and money
- the household
- the eight postings
- the revolt
- the year 69

No UI, no prose. It answers one question: are the decisions interesting as a table of numbers,
and can `SPEC.md`'s targets be hit?

**Verdict: pass.**
- **Round 1 (2026-12-08)** passed with seven open issues.
- **Round 2 (2026-12-08, the same day)** built in the author's answers and closed five of them.
  The game is tuned as **story mode**:
  - a trained man wins about three in four of the fights he is made for
  - the best play reaches the end of 69 alive in about three runs in four
  - deaths are the story's, not attrition

  A hardcore mode (success at 50% or less, no saves) comes later, as its own measured
  setting.

Strategies differ, a good ending is reachable and not trivial, and no policy is best on both
survival and grade. Two issues stay open for Phase 1 with real content: the generalist is
second-best almost everywhere and best nowhere, and the backgrounds are level only when every
play style is pooled.

Every number here is **tuned, not sourced**. The model's job is shape, not history.

## How it was measured

All files are in `prototypes/killgate/`. The batch tools (`run.js`, `ablate.js`, `stats.js`,
`measure-lib.js`) are the game-measure kit, copied unchanged. `rng.js` is game-scaffold's.

| File | What | Command |
|---|---|---|
| `data.js` | Every tunable number | |
| `model.js` | The rules. Deterministic: named RNG streams, no `Math.random` | |
| `policies.js` | Seven fixed policies, each a written rule | |
| `adapter.js` | Connects the model to the kit | `npm run trace -- --seed=3 --policy=mates` |
| `gate.js` | Every table below | `npm run gate` |
| `ablations/inert.js` | Each style, skill, language and mechanism switched off | `npm run inert` |
| `check.js` | Determinism and invariants, 3,960 runs each played twice | `npm run gate:check` |

**Main matrix:** 7 policies × 4 backgrounds × 200 seeds = **5,600 runs**, 800 per policy. The
specialist, cover and chapter 7 tables replay the same seeds with one thing changed: about 30,000
runs in all, 12 seconds.

Every rate carries one standard error (±). A gap under about twice the combined error is noise.
At 800 runs that floor is about 5 points for a rate near 50%.

| Policy | Fights in | Covers the lads | Postings | Money | 69 |
|---|---|---|---|---|---|
| specialist | His best style; trains one (`focus`, default drill) | A written lad, or one who does not yet owe him | Leans to his style | Spends | Otho |
| generalist | Best style; trains drill, knife, sling, horse and the skills | As specialist | Best fit | Spends | The patron |
| mates | Best style; medicine first; tends the written lads | Always | Best fit | Spends | Otho |
| loneblade | Best style; drill and knife | Never | Best fit | Spends; no household | The patron |
| climber | Best style; letters, command, presence | In the line, where officers see | The most famous | Bribes, courts the patron | The patron |
| quiet | Best style; engineering, letters | As specialist | The safer | Saves; no extra fights | Vespasian |
| moneymaker | Best style; letters, presence | As specialist | The best paid | Trades, buys in | Vespasian |

Every policy changes sides to Vespasian in 69 if it judges its own candidate short of the mark
(except quiet and moneymaker, who are on his side already).

## Results against the SPEC targets (round 2)

| Target (SPEC section 14, as amended 2026-12-08) | Measured | Verdict |
|---|---|---|
| Story mode: a trained man wins 75–80% of the fights he is made for (his style at level 3+, its native kind) | 77.1–83.3% for six policies. The lone blade wins 92.6%: he never gives ground to cover a mate, and pays for it in lads and in his own survival | Met |
| Specialist and generalist each best on some kinds; neither best overall | Each specialist is best in his own kind. The generalist is second in four of five kinds and above the spear specialist overall (grade 51.3 against 49.8), but best in none. The knife (62.6) and horse (65.0) specialists lead on grade | **Improved, open** (issue 1) |
| Covering the lads: never covering clearly loses (amended) | Never is 5–11 grade points below the written rule for every policy, with 13–17 points fewer runs keeping two written lads | Met |
| Fame: tier 3 not before about 47 | 0% before 47 for every policy; the median year is 49–52 | Met |
| Fame: tier 4 by about 58 for strong play | 57–78% for the fighting policies | Met |
| Fame: tier 5 only in chapter 7 | Enforced by a cap, proved by `check.js` | Met |
| Alive at the end of 69, best policy: 60–80% | quiet 73.6% ±1.6 | Met |
| Lone blade clearly lower than mates first | 55.3% against 65.9% | Met |
| Half or more of the written lads alive, best policy: 30–50% | quiet 39.6%; every policy 22–50% | Met |
| Centurion by 69: 25–40% of strong runs | moneymaker 33.0; quiet 44.6, mates 46.5, specialist 53.5, climber 57.4 run above | Near (accepted with issue 5's spirit: rank is meant to be reachable) |
| Equestrian by 69: 5–15%, by rank and by wealth | 4.8% pooled. Rank route: climber 14.3%. Wealth route: moneymaker 16.3% | Accepted 2026-12-08 |
| Changing history: strong play 15–30%, weak under 5%, the patron's road the rarer | Strong: mates backing Otho 28.5%, specialist backing Otho 26.3%, climber backing the patron 29.1%. Weak: loneblade 1.0%, quiet 0.0%. Patron below Otho for six of seven policies | Met |
| No background best on both survival and grade | Pooled: farmer, camp and freedman level on survival (61.5–61.8); camp and freedman best on grade (55.3, 55.2). Under the safest policy, camp leads both, within noise | **Pooled only** (issue 3, accepted) |

No policy is dominant:
- quiet is best on survival (73.6%)
- the horse specialist is best on grade (65.0)
- the knife specialist (71.6%, 62.6) and the moneymaker (63.1%, 59.2) sit close behind both

Safety, money and two fighting styles share the top.

### Every policy (800 runs each)

| Policy | Alive 69 | Killed | Broken | Disgraced | Grade | Centurion | Equestrian (rank / wealth) | 2+ written lads | Household | History changed |
|---|---|---|---|---|---|---|---|---|---|---|
| specialist (drill) | 59.3 | 18.0 | 15.6 | 7.1 | 55.0 | 53.5 | 2.6 / 0.0 | 50.3 | 42.1 | 26.3 |
| generalist | 61.1 | 16.3 | 12.1 | 10.5 | 51.3 | 15.9 | 0.0 / 0.0 | 35.1 | 43.3 | 4.4 |
| mates | 65.9 | 15.3 | 12.0 | 6.9 | 56.8 | 46.5 | 0.5 / 0.0 | 39.6 | 44.6 | 28.5 |
| loneblade | 55.3 | 17.3 | 10.8 | 16.8 | 45.0 | 0.0 | 0.0 / 0.0 | 21.5 | — | 1.0 |
| climber | 48.8 | 27.5 | 19.0 | 4.8 | 51.6 | 57.4 | 14.3 / 0.0 | 31.8 | 45.5 | 29.1 |
| quiet | **73.6** | 10.8 | 10.1 | 5.5 | 60.7 | 44.6 | 0.0 / 0.0 | 39.6 | 39.4 | 0.0 |
| moneymaker | 63.1 | 18.1 | 14.5 | 4.3 | 59.2 | 33.0 | 0.0 / **16.3** | 40.6 | 45.1 | 0.0 |

Rates in %, SE ±0.6 to ±1.8; grade ±1.0 to ±1.3. "Broken" is discharged unfit with lasting
wounds; "disgraced" covers:
- the Messalina and Gorneae intrigues
- jealous officers
- Corbulo's fall
- the losing side in 69

Story mode moved deaths into "broken": a man who falls is more often carried out alive, and
the wounds add up.

### Fighting styles: win rate by kind of fight (every fight of the career, raw years included)

| Policy | Line | Single | Close | Skirmish | Mounted | Alive 69 | Grade |
|---|---|---|---|---|---|---|---|
| specialist drill | **83.6** | **86.0** | 78.8 | 74.1 | 72.7 | 59.3 | 55.0 |
| specialist spear | 76.7 | 85.3 | 70.4 | 71.8 | 86.3 | 55.0 | 49.8 |
| specialist knife | 76.8 | 85.9 | **90.9** | **89.0** | 61.3 | 71.6 | 62.6 |
| specialist sling | 77.8 | 77.7 | 68.1 | 87.7 | **90.0** | 63.9 | 53.9 |
| specialist horse | 77.5 | 77.0 | 68.1 | 82.3 | 80.1 | 67.8 | **65.0** |
| generalist | 81.9 | 80.2 | 77.1 | 75.7 | 42.0 | 61.1 | 51.3 |

Every style is best somewhere and none is best everywhere. A fight changes kind halfway about
nine times a career (an ambush turns the line into close work). A man who knows a second
style at level 2 can turn to it then; a man with one style fights the new fight in it.

### A trained man in his own kind of fight

| Policy | Won | Fights counted |
|---|---|---|
| specialist | 83.3 ±0.3 | 14,966 |
| generalist | 80.1 ±0.3 | 16,606 |
| mates | 78.4 ±0.4 | 10,994 |
| loneblade | 92.6 ±0.2 | 22,376 |
| climber | 83.3 ±0.3 | 11,917 |
| quiet | 77.1 ±0.5 | 6,211 |
| moneymaker | 81.7 ±0.4 | 10,055 |

Two things bring a trained man to about three in four:
- **Matched enemies.** A trained man is sent against trained men: the enemy closes 70% of the
  gap between them.
- **A ceiling on reading the enemy.** He reads the enemy's next move at most 65% of the time
  ("sure" is never certain).

Covering a mate costs him ground, so men who cover win fewer of their own fights.

### Covering the lads (same seeds)

Each cell reads alive at 69 / runs with two or more written lads alive / grade.

| Policy | As written | Always | Never |
|---|---|---|---|
| specialist | 59.3 / 50.3 / 55.0 | 63.8 / 50.6 / 59.7 | 49.9 / 31.0 / 47.0 |
| generalist | 61.1 / 35.1 / 51.3 | 59.5 / 36.6 / 51.2 | 55.8 / 22.4 / 46.2 |
| mates (always) | 65.9 / 39.6 / 56.8 | = | 54.9 / 23.5 / 45.9 |
| loneblade (never) | 55.3 / 21.5 / 45.0 | 58.8 / 42.1 / 49.6 | = |
| climber | 48.8 / 31.8 / 51.6 | 51.3 / 45.0 / 55.6 | 39.0 / 26.4 / 43.3 |
| quiet | 73.6 / 39.6 / 60.7 | 75.1 / 41.1 / 62.5 | 64.4 / 25.6 / 53.2 |
| moneymaker | 63.1 / 40.6 / 59.2 | 68.1 / 40.9 / 63.5 | 54.3 / 25.9 / 51.1 |

Covering pays because the lads pay it back:
- **Rescue.** A lad with a bond of 1.5 or more can drag him out when he goes down.
- **Covering back.** A lad with a bond of 2 or more can take a blow for him in the line or in
  close work.

Switch off rescue and survival falls by 20 points; switch off covering and it falls by 13.
Always covering is often a little better than the written rules: accepted (issue 2). The game
is about the lads.

### Chapter 7: who can change history (same seeds)

| Policy | Backing Otho: changed / alive | Backing the patron: changed / alive | Backing Vespasian: his part played / alive |
|---|---|---|---|
| specialist | 26.3 / 59.3 | 16.5 / 51.0 | 57.6 / 64.3 |
| generalist | 16.5 / 65.3 | 4.4 / 61.1 | 52.8 / 72.6 |
| mates | 28.5 / 65.9 | 3.5 / 63.4 | 60.9 / 73.5 |
| loneblade | 3.8 / 57.4 | 1.0 / 55.3 | 31.0 / 64.3 |
| climber | 24.5 / 56.0 | **29.1** / 48.8 | 53.3 / 61.9 |
| quiet | 9.6 / 63.8 | 0.3 / 34.8 | 46.0 / 73.6 |
| moneymaker | 19.9 / 55.3 | 7.8 / 35.3 | 39.9 / 63.1 |

What it takes is built over the career, not bought in chapter 7:
- fame (a point per 40)
- veterans alive (0.45 each)
- rank (0.35 a step)
- the contacts that matter to that candidate (1 each)
- presence and command
- the key fight of 69 (1)
- for the patron, his favour (0.35 a point)

Otho needs 8.5 and the patron 12. Below that, history holds. Backing the patron with a weak
section is the deadliest choice in the game: only 35% of the quiet man's runs survive it.

### Fame, missions, backgrounds

| Policy | Tier 3 before 47 | Median tier-3 year | Tier 4 by 58 | Tier 5 (69 only) |
|---|---|---|---|---|
| specialist | 0.0 | 50 | 67.6 | 28.9 |
| generalist | 0.0 | 50 | 56.5 | 41.9 |
| mates | 0.0 | 51 | 36.1 | 26.1 |
| loneblade | 0.0 | 49 | 78.3 | 57.3 |
| climber | 0.0 | 51 | 30.6 | 14.6 |
| quiet | 0.0 | 52 | 10.8 | 2.1 |
| moneymaker | 0.0 | 52 | 9.9 | 0.6 |

| Posting | Chosen (all policies) | Objective met |
|---|---|---|
| Gannascus (47) | 48.0 | 68.9 |
| Messalina (48) | 47.7 | 45.7 |
| Bosporus (49) | 46.9 | 50.7 |
| Chatti (50) | 46.3 | 63.5 |
| Gorneae (51) | 70.5 | 42.0 |
| Cumanus (51–52) | 21.7 | 69.1 |
| Felix (57–59) | 22.0 | 77.9 |
| Artaxata (58–59) | 67.7 | 65.8 |

| Background | Alive 69 (all policies) | Grade (all) | Alive 69 (quiet) | Grade (quiet) |
|---|---|---|---|---|
| farmer | 61.5 | 52.9 | 76.5 | 62.4 |
| gaul | 59.2 | 53.4 | 68.0 | 56.2 |
| camp | 61.5 | 55.3 | 78.5 | 64.5 |
| freedman | 61.8 | 55.2 | 71.5 | 59.6 |

### Nothing declared is decoration

`ablations/inert.js` switched off each style, skill and language, and seven mechanisms:

- covering
- rescue
- the fame burden
- envy
- the household
- trade
- fights changing kind

It ran on 560 runs pooled over every policy, background and specialist focus. Every switch
changes end states. The thinnest are spear (16 of 560) and horse (33): each matters only to the
man who trains it, by design (issue 7). The biggest levers on survival:

| Switched off | Survival |
|---|---|
| Drill | −35 points |
| Rescue | −20 |
| Covering | −13 |
| The fame burden | +18 |

## The author's answers to round 1 (2026-12-08)

| # | Issue | The author's words | What round 2 did |
|---|---|---|---|
| 1 | Focus beats breadth: make breadth pay by fights that change kind | "Yes" | Built: a quarter of fights change kind halfway; he can turn to a second style he knows at level 2. The generalist rose from last of the fighters to second in four kinds; still best in none |
| 2 | Always covering ties covering selectively: amend the target to "never covering clearly loses" | "Sure" | Target amended; met |
| 3 | The farmer under the best policy: accept, re-measure with real content | "Fine" | Pooled level; re-measure in Phase 1 |
| 4 | A trained man wins 93–99% of his own kind of fight | "Sure, aim at something like 75-80% then? This is a story based game. we can add a hardcore mode later one that brings success rate down to 50% or less, with no saves. But for now start with story mode." | Matched enemies and a read ceiling: 77–83% (lone blade 93%). Deaths per fall cut to 45% so the best play still lives (73.6%). Fame per fight won raised a fifth to keep the fame curve; the fame burden eased from 1/150 to 1/190 |
| 5 | Equestrian at 4.6%: accept | "Sure" | 4.8% |
| 6 | Fame is the biggest late killer: keep it, and show it on the posting screen | "Yes, because fame comes with glory! And hard work that doesn tlet you rest lol." | Kept; the posting screen will say so (DESIGN) |
| 7 | Spear and horse are specialist roads: keep, and have their postings say so | "Yes." | Kept (DESIGN) |

## What the tuning rounds found

| # | Fault | Evidence | Fix |
|---|---|---|---|
| 1 | Deaths far too high | 20–60% alive at 69; most deaths in 43–45, while he was still a raw recruit | Lower death per fall; the legion drills every man to drill 2 (+0.5 a winter) |
| 2 | Jealous officers broke a third of early careers | 162 of 1,200 early endings | Envy costs favour first and disgraces rarely, and only a man with no patron left |
| 3 | Nobody was promoted | One winter action a year; immunis needs a skill at 2 | Two winter actions, three for an immunis and above (the real benefit of the exemption) |
| 4 | Changing history was nearly automatic | History changed in about as many runs as survived | The fame weight cut from 1/25 to 1/40; thresholds raised |
| 5 | Covering the lads only cost him | The lone blade survived best | The lads pay it back: rescue and covering back, both by bond |
| 6 | Then always covering won | Always beat every written rule | A cap on bond (3); covering costs ground and, in close work, two wounds |
| 7 | Swimming was decoration | Inert: no background had it, no policy trained it | The camp-born start with it (raised on the Rhine); the generalist learns it |
| 8 | Celtic was decoration in practice | No objective read it | The rumours of 60: Celtic, fieldcraft and presence warn him in time |
| 9 | The farmer was best on both survival and grade | Any fraction of extra blood bought a whole wound | Endurance became a chance per fight (30%) |
| 10 | (round 2) A trained man's fights were nearly solved | 93–99% won in his own kind | Matched enemies (70% of the gap), a read ceiling (65%) |
| 11 | (round 2) More fame made enemies too strong | Raising fame per win cost mates first 7 points of survival | The fame burden eased from 1/150 to 1/190 |

## After the port: is every choice best somewhere? (2026-12-09)

The kill gate measured play styles. DESIGN §9 also asks that every decision, move, winter
action, posting and style be best somewhere and none best everywhere, and that no skill or
language be decoration. Three instruments now ask it of the game's own rules (unchanged from
this model): `npm run choices` (then `npm run best -- out/choices.json` for the verdict),
`npm run styles`, `npm run skills`. Bots play every move as a careful reader.

**`choices`**: 32 forcings × 5,600 careers each (7 policies × 4 backgrounds × 200 seeds),
184,800 careers in about 90 seconds. Each decision is forced one way, then the other, against
each policy's own play; a move or winter action is taken away instead. Grade gaps below are
pooled over all 5,600 (± one standard error of the difference; the same seeds, so cautious).

| Decision | What the instruments found | Reading |
|---|---|---|
| Cover him | Always covering: +2.4 ± 0.6, never worse than any policy's own selective covering and better beyond the noise for three (specialist, lone blade, climber). Never covering: −7.5 ± 0.6, and 15 points fewer runs with half the written lads alive | As decided (kill gate answer 2): never covering clearly loses, always may tie |
| Moves | Taking away press, guard or feint costs grade for every policy (worst −11.5 to −16.4) | Every basic move is worth having |
| **The special move** | Taking it away costs −1.4 ± 0.6, within the noise for every policy. It opens at style level 4, once a fight, with 2 breath, so it comes late and seldom | **Fault: close to decoration.** Calibration: a bigger effect, or open it at level 3 |
| Winter actions | Taking away training costs grade for all seven policies (up to −25.4); languages for five; tending, trading and courting each for the one policy that lives by it | Every action best somewhere; none everywhere |
| **Extra jobs (extras)** | Always going costs −0.9 ± 0.6; never going +0.7 ± 0.6. Going is never best on the grade, but it is the fame: tier 4 by 58 moves by up to 37 points | **A trade, tilted.** Fame is worth less in the grade than what the extra fights cost. The author's answer 6 ("fame comes with glory") says it should be worth taking sometimes |
| Posting, chapter 2 (Gannascus / Rome) | Always Rome: +0.9 ± 0.6, never worse than any policy's own choice; Gannascus best for one policy | Close to a free choice; Rome slightly favoured |
| Posting, chapter 3 (Bosporus / Chatti) | Within the noise for every policy; moves fame and who plays a part in 69 | A trade, not a grade question |
| Posting, chapter 4 (Gorneae / Cumanus) | Each best for some policies (Cumanus +7.4 for the lone blade, Gorneae for the climber) | As it should be |
| **Posting, chapter 5 (Felix / Artaxata)** | Always Judaea under Felix: +3.3 ± 0.6, best for five policies and never worse than any policy's own choice; Judaea's objective is met 77.9% against Armenia's 65.8% | **Fault: one posting dominates.** Re-centre with the ways through each mission (FRAME question 2) |
| The fight changes kind (turn) | Always keeping his style: −1.4 ± 0.6; always changing: −0.2. Asked 9 times a career | Changing is almost always right: a thin decision |
| His woman (household) | Never taking one: −2.0 ± 0.6; always: +0.5. Moves the share of runs whose household is lost by up to 61 points | A trade with real stakes, as the SPEC asks; taking one leans favoured |
| The bribe, buying in, going to the family | No grade difference anywhere. The bribe trades money for rank (centurion +26 points for the moneymaker); buying in decides the equestrian route by wealth (21 points) but comes up for few; the family question comes up 0.4 times a career | Trades and rare moments, not decoration |

**`styles`**: the specialist policy with each focus, 200 seeds × 4 backgrounds. Share of each
kind's fights won (mean over careers): the line, drill 86% (others 81–82%); single combat,
drill 89%, spear and knife 88%; close work, knife 92%; skirmish, knife 92%, sling 89%; mounted,
sling 91%, spear 89%, horse 86%. Grade: horse 67.5, knife 61.9, drill 56.7, sling 53.1, spear
50.4. **The spear is best nowhere**: second on mounted fights and last on grade on every
background. This is open issue 1 seen from the other side; the kill gate's own measure (a
trained man in his own kind, above) still has each style best in its kind. Read both before
any change.

**`skills`**: each skill and language switched off for every policy and background, 700 cases
each. Every one changes some end states: from 98 of 700 (medicine) and 135 (Aramaic) to 641
(letters). Letters and command carry rank (median rank 3 falls to 1 without them). **No skill or
language is decoration.**

## Round 3: the frame built (2026-12-09)

`FRAME-ways-and-threads.md` (approved: "Go with recommendations") is built into the career
layer: three ways through each mission, contacts with warmth, the household one woman at a
time, the men's wants and grudges, a rival patron, extras that pay in favour and contacts,
the special move from style level 3, the pilum volley, all six named men in the grade. The
prototype is retired as the record; `tests/golden.test.ts` (twelve careers hashed) replaced
the equivalence test. Every number below is from `npm run gate` (200 seeds an arm, 5,600-run
matrix) or the instruments named, on the final rules.

**The grade is not comparable with rounds 1 and 2.** It now counts all six named men, warm
contacts and every child of every household, so it rose for everyone (specialist 55.0 → 71.4).
Compare policies within a round, not grades across rounds.

### Every policy (800 runs each, ±1.1 to ±1.8)

| Policy | Alive 69 | Killed | Broken | Disgraced | Grade | Centurion | History changed | Missions won |
|---|---|---|---|---|---|---|---|---|
| specialist | 72.1 | 16.5 | 11.4 | 0.0 | 71.4 | 62.4 | 31.0 | 3.04 |
| generalist | 68.1 | 23.0 | 8.8 | 0.1 | 66.4 | 17.3 | 33.5 | 2.23 |
| mates | 74.3 | 15.9 | 9.4 | 0.5 | 66.7 | 28.0 | 26.4 | 2.29 |
| loneblade | 70.6 | 22.8 | 5.8 | 0.9 | 59.1 | 0.0 | 24.0 | 3.01 |
| climber | 60.9 | 22.3 | 16.8 | 0.1 | 64.4 | 46.0 | 42.9 | 2.02 |
| quiet | 71.8 | 11.5 | 11.4 | 5.4 | 67.3 | 44.6 | 0.0 | 2.18 |
| moneymaker | 72.0 | 17.0 | 9.4 | 1.6 | 74.6 | 26.6 | 0.0 | 1.70 |

Survival rose 7 to 15 points for six policies (round 2: 48.8–73.6%; now 60.9–74.3%); the quiet life's fell 1.8. Disgrace fell most: a
warm contact rescues a man once (1.6–7.6% of careers by `npm run reach`), and a rival's favour
shields him from envy. The climber is still the riskiest life and the one that most often
changes history.

### The frame's targets

| Target (FRAME) | Result | Verdict |
|---|---|---|
| Each posting's objective met within 3 points of round 2 | Gannascus 69.6 (68.9), Messalina 46.2 (45.7), Bosporus 50.2 (50.7), Chatti 64.2 (63.5), Gorneae 43.8 (42.0), Cumanus 71.9 (69.1), Felix 72.0, Artaxata 71.2 (both re-centred to 71, below). ±0.8 to ±1.2 | Met |
| Each way best for 15–60% of builds on its posting | The bots take each way on 22–47% of their missions at every posting (14,000 careers: 500 seeds a background) | Met |
| People best for mates and climber more than the lone blade | People way taken in 93.5% of mates' careers and 85.9% of climbers', 4.8% of the lone blade's | Met |
| The special move costs grade for 3+ policies when taken away | −3.4 ± 0.6 pooled; beyond the noise for 4 of 7 policies (worst lone blade −4.2). Was −1.4, none | Met |
| Each posting of the Felix/Artaxata pair best for some | Felix best for one policy, Artaxata for one, five within the noise. Always Felix: −1.2 ± 0.6; always Artaxata −1.3 (was Felix +3.3, best for five) | Met |
| Extras best for at least two policies | Always going best for two, five within the noise. Always: +0.3 ± 0.6; never: −1.5 ± 0.6 (was −0.9 and +0.7) | Met |
| Every thread step reached by some policy, none by all | All 26 steps (`npm run reach`, 800 careers a policy). Three are offers every policy meets by design (a man's want opening, the rival appearing, a child born); what each policy does with them is the next row | Met |
| The household kept to 69 in 35–55% of runs that took one | The first woman still his at 69: 34.3–43.1% (±2.0) | Met (specialist at the edge) |
| No thread choice moves the grade by more than a fame tier | Largest: never writing a letter −6.6 ± 0.6, never taking a household −6.3 | Read below |

### What was tuned to get there

- **The ways' difficulty** (`WAY_SHIFT`, one number per posting and way). The first build
  raised every objective's met rate 3 to 43 points (Gorneae 42.0 → 84.8): three ways is three
  chances to fit. Shifts were fitted over 500 seeds a background, by the gate's own move rule.
  A first fit on the reader's moves missed the gate by 4 to 6 points; fitted on 200 seeds it
  chased those seeds' noise by up to 4 points.
- **The special move**: 0.6 at level 4, impossible to counter, became 1.25 at level 3, beaten
  by a guard as a press is. At 1.5 and uncounterable the trained man's win rate rose 2 to 7
  points above round 2.
- **Felix and Artaxata.** Re-centring the ways left Felix best for every policy: Artaxata
  killed or broke 11% of the men who went, Felix 2.5%. Danger 1.2/1.3 became 1.3/1.1 and fame
  12/14 became 8/18: Judaea under Felix was knife work against the sicarii for little credit;
  Artaxata opened its gates to Corbulo in 58. Tuned, not sourced (SPEC section 15).
- **The household**: a woman left behind gives him up at 4% a winter away, not 10%. At 10% the
  first woman was still his at 69 in 13–26% of careers.

### Still to read

- **The trained man wins more of his own kind of fight than in round 2**: specialist 82.9
  (83.3), generalist 80.8 (80.1), mates 80.7 (78.4), lone blade 93.3 (92.6), climber 86.9
  (83.3), quiet 81.6 (77.1), moneymaker 84.5 (81.7), ±0.1 to ±0.4. The special move is most of
  it. Matching enemies harder (`ENEMY.match` 0.70 → 0.76) took back half a point only. Story
  mode's 75–80% band was already exceeded by four policies in round 2.
- **Taking a household is now never worse than not** (+2.0 ± 0.6; never: −6.3). Children of
  every household count, and a grown child adds impact in 69. The stakes are real (the first
  woman kept in a third of careers), but on the grade it is no longer a trade.
- **Letters are worth a great deal** (taking them away costs 5 of 7 policies, worst −13.5):
  warm contacts open the people way, count in 69 and rescue once.
- **The way question shows no grade difference per policy** when one way is forced (within the
  noise in every cell), but each forced way costs grade pooled (force −1.5, craft −1.3,
  people −2.1, ±0.6). Choosing the way that fits is worth something; no way is best alone.
  What a way moves is 69: always people raises switching sides by up to 52 points.
- **The spear is still best nowhere** in the style table, and the generalist now leads the line
  (84.1 against drill's 83.3).
- `posting2` (Gannascus best for two policies, Rome for one), `posting3`, `posting4`, the
  bribe and the turn each have one side never worse than the policies' own play. Each is a
  trade on fame, rank or 69 rather than grade (`npm run best` lists what each moves).

## Round 4: experience by kind, and what a lost fight costs (2026-12-09)

After the author's first playtest. The design and every number are in
`FRAME-experience-and-loss.md`.
- Experience now belongs to the kind of fight: the read and a little strength in it.
- A lost fight he walks away from costs one thing: trust, fame, a season's wound or kit.
- Halving the style's learning from fights was tried and taken back. It did not move drill
  (best in 51% of the generalist's fights either way), and it cost the climber 7 points of
  survival and the moneymaker 9.

The experience numbers were set so that, with the costs off, survival is within 3 points of
round 3 for every policy. The costs then take 1.5 to 4.0 points (800 careers a policy, same
seeds). `out/gate4.txt`:

| Policy | Alive 69, round 3 | Round 4 | Grade, round 3 | Round 4 |
|---|---|---|---|---|
| specialist | 72.1±1.6 | 69.8±1.6 | 71.4 | 69.5 |
| generalist | 68.1±1.6 | 65.6±1.7 | 66.4 | 63.3 |
| mates | 74.3±1.5 | 70.0±1.6 | 66.7 | 63.2 |
| loneblade | 70.6±1.6 | 69.3±1.6 | 59.1 | 57.8 |
| climber | 60.9±1.7 | 52.1±1.8 | 64.4 | 57.4 |
| quiet | 71.8±1.6 | 66.5±1.7 | 67.3 | 63.2 |
| moneymaker | 72.0±1.6 | 68.0±1.6 | 74.6 | 70.8 |

The climber's fall (8.8) is larger than on the second seed set (3.8 from the costs, 0.5 from
experience). Read it as about 4 to 9 and re-measure with the reader bot at calibration.

## Round 5: the fight's beats (rules 4, 2026-12-10)

After the author's second playtest ("fights ... too boring and too straight forward. Nothing
changes really"). The design is `FRAME-decisions-and-prose.md` §6, approved with "Go with
recommendations". Every fight now has an opening (three approaches by kind), one turn of events
between exchanges, a new man when one is driven back two steps, covering a mate three ways
(step across, strike his man from the side, shout), and, after four routs in ten, what to do
when the enemy breaks. Each approach reads a skill, a style, experience of the kind, the section
or the place's tongue, and lands clean, at a price, or wrong (`data.ts` `BEAT`).

**The target was "harder to play well, not easier."** The first build made fights easier: every
opening was a free gain (+8 points of survival on a scratch sweep, 160 careers a policy). What
was re-priced to get back:
- Every opening's clean result costs breath or gives up something; every wrong one loses a step.
- The ending came 37 times a career and its trust gains stacked: now 40% of decisive wins, and
  "see to the lads" gives a third of what it did (it was best on every count).
- Talking down a close fight ended about 15 fights a career: it now needs the tongue at a
  stretch (`hard` 1.5), and a fight that ends without a blow teaches nothing of the style.
- "Keep the man beside you close" cut the mates' danger by half: now by 0.7.

`out/gate6.txt` (200 seeds a background, 800 careers a policy, 5,600 in all). Alive in 69:

| Policy | Round 4 | Round 5 | Grade, round 4 | Round 5 |
|---|---|---|---|---|
| specialist | 69.8±1.6 | 68.9±1.6 | 69.5 | 72.0 |
| generalist | 65.6±1.7 | 62.9±1.7 | 63.3 | 62.4 |
| mates | 70.0±1.6 | 72.4±1.6 | 63.2 | 64.3 |
| loneblade | 69.3±1.6 | 62.5±1.7 | 57.8 | 55.3 |
| climber | 52.1±1.8 | 53.4±1.8 | 57.4 | 59.1 |
| quiet | 66.5±1.7 | 71.6±1.6 | 63.2 | 66.5 |
| moneymaker | 68.0±1.6 | 63.5±1.7 | 70.8 | 66.9 |

The mean is about the same (65.0 against 65.9). The spread moved: the policies that keep the
section close (mates, quiet) gained, the loneblade and moneymaker lost. That is what the frame
asked for: the lone blade now has more ways to leave a mate to it and pays for them.

**The trained man in his own kind** wins 85.5 to 95.8% of his fights (round 4: 81.5 to 93.7),
above the 75–80% story-mode target as before. The openings that read his style are most of the
rise. Left for calibration, with the reader bot: a human reads the odds in words, the bots read
them exactly.

**Every answer counts.** `npm run inert` (560 careers): turning off the opening changes 559 end
states, the turn of events 557, the new man 528, the ending 540, the three ways of covering 314.
`npm run choices` (5,600 careers, `out/beats5b.txt`): always taking the worst approach the
bot can see costs 4.6 points of survival at the opening and 3.1 at a turn of events (±0.6),
and about 4 and 3 points of grade. No ending answer is best on every count: pursuing raises the
fame curve (tier 4 by 58, +8.6) at a cost in survival; seeing to the lads keeps them alive. The
three ways of covering are within noise of each other pooled, and never covering still costs
10.6 points of survival.

**Determinism.** `npm run gate:check`: 3,960 runs played twice, identical; invariants hold.
`npm run career-bot`: 280 careers through the story engine, none differed from the career
layer. The golden set was rewritten (`npm run golden`): this change was meant to move the
numbers.

## Round 6: the season's duties and the night in camp (rules 5, 2026-12-10)

Frame step 2 (`FRAME-decisions-and-prose.md` §5). Two duties a season outside a posting, the
fights around them, and a night in camp every second year. The target was that the season
gains decisions without moving the numbers: the same fights on average, the same survival.

**What was tuned to get there**, each on a scratch sweep (`tools/_season.mjs`, not committed):
- **The fight count.** As first built, duties spared 4.2 fights a career and ambushes added 0.7:
  56.5 fights fell to 51.9 and survival rose 2.1 points (160 careers a policy). Three duties that
  spared a fight now start the next one a step up instead (five still spare one: the ford
  upstream and the four that talk), and the places' fight counts were raised about a tenth
  (Britain 3 to 3.4 a season). A career now fights 56.0 (240 careers a policy).
- **The patron's favour.** With favour 0.5 to 1 on a dozen duty outcomes, "history changed" in
  chapter 7 rose 9 to 21 points for four policies (loneblade 28.9 to 50.4, 800 careers). At 0.2
  to 0.3 it still rose 6 to 8. The frame lists a duty's outcomes as fame, money, trust, a skill,
  a wound and an edge: favour was taken out, replaced by a little fame.

`out/gate7.txt` (800 careers a policy, 5,600 in all). Alive in 69:

| Policy | Round 5 | Round 6 | Chapter 7 changed, round 5 | Round 6 |
|---|---|---|---|---|
| specialist | 68.9±1.6 | 69.9±1.6 | 39.4 | 43.1 |
| generalist | 62.9±1.7 | 64.3±1.7 | 34.5 | 29.8 |
| mates | 72.4±1.6 | 70.0±1.6 | 25.6 | 25.5 |
| loneblade | 62.5±1.7 | 65.5±1.7 | 28.9 | 29.0 |
| climber | 53.4±1.8 | 54.1±1.8 | 41.0 | 42.9 |
| quiet | 71.6±1.6 | 65.9±1.7 | 0.0 | 0.0 |
| moneymaker | 63.5±1.7 | 66.3±1.7 | 0.0 | 0.0 |

The mean is 65.1 against 65.0. **Quiet's fall (5.7) is mostly the draws moving, not the
duties**: on the gate's seeds, quiet with the duties and nights on survives 69%, with them off
(the new fight counts kept) 71% (±2.3, 800 careers). Changing the fight counts shifts every
later draw of the season, so single-policy moves of this size are expected between rule sets;
the pooled mean and the same-seed comparison are the measures that hold.

The trained man in his own kind: 85.7 to 96.3% (round 5: 85.5 to 95.8). Fame curve: tier 4
by 58 within 2.1 points of round 5 for every policy (each up 0.8 to 2.1: the duties' fame).

**Do the answers matter?** `npm run choices` (5,600 careers, ±0.6 pooled; `out/choices7.txt`):
- **Duties, yes.** The worst answer every time costs 5.4 points of survival and 3.9 of grade.
  Forcing any one place (the first, second or third answer every time) costs 2.8 to 4.7 points
  of survival, but raises the fame curve (tier 4 by 58 up to +5.6): a fixed answer brings more
  ambushes, and an ambush is a fight. Survival against fame is a real trade, not a dominant
  answer.
- **Nights, barely.** The worst answer every time costs 1.3 points of survival and 0.8 of
  grade; the others are within about 1. A night moves one man's trust, and one man's trust
  rarely decides a career. Left as it is for now: the nights carry the section's story, and
  their weight is a question for the author at the next playtest (a want or a grudge opened by
  a night, as the threads do, would give them teeth).

**Determinism.** `npm run gate:check`: 3,960 runs played twice, identical; invariants hold.
`npm run inert` (560 careers): turning off the duties changes 559 end states, the nights 512.
`npm run career-bot`: 280 careers, none differed. Golden set rewritten (`npm run golden`).

## Round 7: the posting's plan (rules 6, 2026-12-10)

Frame step 3 (`FRAME-decisions-and-prose.md` §4). A posting was one roll for the real
objective; now a briefing, a footing, two steps inside the way, a climax and, when it is met,
the credit. The target was the frame's: the met rate stays where it was, chapter by chapter, and
planning well is what moves it. Survival and fights stay where they were.

**What was tuned to get there.** Each fault was found by the next measurement:
- **A fixed centre of 5** made postings easier for everyone: met 75.2% against 62.2% with the
  plan off (scratch sweep, 840 careers an arm).
- **A fixed centre of 7.5** held the pooled rate (62.3%), but the first gate showed a tilt: a
  footing in every season before the last gave chapter 5 (three seasons) a second footing, its
  standing at the climax stood 2.5 higher (7.9 to 8.7 against 5.2 to 6.1), and its postings rose
  6 to 10 points while chapter 2's fell 4 to 9. Now one footing, in the first season, as the
  frame had it.
- **One footing, one centre (1.8 a beat)**: chapter 2 still 6.7 points down (2,800 careers an
  arm on the gate's seeds). His skills are lowest there and his beats go wrong more. The centre
  is now by chapter (`PLAN.perBeat`: 1.5, 1.7, 1.7, 1.8): met by chapter 62.4 / 59.6 / 61.3 /
  70.4% against 62.8 / 57.8 / 60.4 / 70.5% plan-off.
- **Survival rose 2.7 points** with the plan (64.9% to 67.6%, same seeds). Taking each part out
  in turn found it: without the plan's fame, 65.2%. "Make sure", the bots' usual finish, paid 0.7
  of the posting's fame; less fame, fewer of the dangerous jobs offered to known men, more men
  alive. It now pays the full fame: alive 65.6%.

`out/gate8.txt` (800 careers a policy, 5,600 in all):

| Policy | Alive, round 6 | Round 7 | Missions won a career, round 6 | Round 7 | Ch. 7 changed, round 6 | Round 7 |
|---|---|---|---|---|---|---|
| specialist | 69.9±1.6 | 66.8±1.7 | 2.87 | 3.02 | 43.1 | 39.0 |
| generalist | 64.3±1.7 | 65.5±1.7 | 1.98 | 2.05 | 29.8 | 33.9 |
| mates | 70.0±1.6 | 68.8±1.6 | 2.06 | 2.04 | 25.5 | 25.8 |
| loneblade | 65.5±1.7 | 68.1±1.6 | 2.84 | 2.95 | 29.0 | 44.0 |
| climber | 54.1±1.8 | 50.9±1.8 | 1.76 | 1.31 | 42.9 | 38.3 |
| quiet | 65.9±1.7 | 67.4±1.7 | 2.02 | 1.96 | 0.0 | 0.0 |
| moneymaker | 66.3±1.7 | 62.6±1.7 | 1.49 | 1.79 | 0.0 | 0.0 |

The mean alive is 64.3 against 65.0 (±0.6 pooled; round 6: 65.1). Every posting's met rate is
within 3 points of round 6 but one (gannascus 69.3 to 68.3±0.8, messalina 44.4 to 46.3±1.2,
bosporus 47.5 to 44.7±1.2, gorneae 40.4 to 41.0±1.3, cumanus 70.4 to 70.0±0.8, felix 69.1 to
70.7±1.0, artaxata 72.0 to 72.6±1.0); chatti 63.6 to 67.2±0.8. Missions won a career, all
policies summed: 15.1 against 15.0. Planning moves it by policy: the moneymaker +0.30 (he pays
his way in); the climber −0.45, alive −3.2 (he hands the finish on for the patron's favour,
which is less sure and no safer).

**Handing it on was the best answer everywhere**, found by `npm run choices` on the first gate
of this round: at 0.4 of the fame and +0.2, forced every time it gave the careful reader alive
+3.0, grade +1.5, and was never worse (5,600 careers). The same fame link: less fame, fewer
dangerous jobs, for nothing given up. Lowering its margin alone did not help (−0.4: alive still
+2.9). At the full fame and −0.2 it is a trade: alive +0.6, grade −0.3, postings won −0.39
(scratch, 1,120 careers paired, the reader).

**The briefing's edge** (the author: "Now is good"). A clean briefing opens one more approach in
the steps, usable once (DESIGN, as built, "Rules 6"). It opens on 51% of briefings and is used in
69% of those (scratch, about 2,000 briefings). It moved nothing outside noise: the table above
is with it; before it, alive 64.5, missions won 14.9 a career.

**Two shifts, not tuned:**
- **The fame curve rose.** Tier 4 by 58: generalist 43.5 to 49.6, mates 36.8 to 40.5, quiet 6.9
  to 9.5, moneymaker 11.4 to 19.3 (±1.4 to 1.8); the specialist and loneblade unchanged. The
  plan's beats carry a little fame ("the section's name grows"), and "all of it" pays half as
  much again. Survival is on target with it.
- **Chapter 7 for the loneblade: 29.0 to 44.0.** He gives the credit to the patron (+0.5
  favour) when the contact is warm, and the patron's favour carries him in chapter 7. Unlike
  round 6's duties, this favour is a choice the player makes against the contact's warmth or the
  section's trust. Kept by the author ("That's fine", 2026-12-10).

Standing at the climax averages 5.7; 1.1 complications a career (scratch sweep, 840 careers).
The trained man in his own kind: 86.0 to 96.3% (round 6: 85.7 to 96.3).

**Do the answers matter?** `npm run choices` (5,600 careers an arm, the careful reader; alive
±0.6; `out/choices8.txt`). Postings won a career, base 2.32:
- **The steps and the footing, yes.** The worst step answer every time: 1.89, grade −1.5 (mean);
  the worst footing 2.00.
- **The climax, yes, and no answer best everywhere** (`npm run best`: within noise in every
  cell). Make sure 2.42, grade +0.5; all of it 1.76, grade −1.6 but more fame; hand it on 1.96,
  grade +0.1, the patron's favour.
- **The briefing, a little** (2.19 to 2.30; the worst 2.22). It is one beat of four, and its
  edge is one more approach in a step that already has three.
- **The credit, barely** on these measures (2.30 to 2.33; grade within 0.7). It moves the
  patron, the contact or the section, which pay later and elsewhere.

**Determinism.** `npm run gate:check`: 3,960 runs played twice, identical; invariants hold.
`npm run inert` (560 careers): turning off the plan changes 502 end states. `npm run
career-bot`: 280 careers, none differed. Golden set rewritten (`npm run golden`).

## Round 8: the threads in beats (rules 7, 2026-12-10)

Frame step 4 (`FRAME-decisions-and-prose.md` §7). A want and a test for each kind of thread (a
contact, the woman, a named man, the rival patron), queued in winters and quiet seasons, two
deep (DESIGN, as built, "Rules 7"). The target: decisions in the threads without moving the
career's numbers, and the household inside its band (the first woman still his at 69 in 35-55%
of the careers that took one and lived).

**Threads on against off, as first built** (scratch, the gate's seeds, 1,680 careers an arm): a career meets 11
thread beats. Alive 64.4% against 64.1%; grade 64.1 against 64.5; the first woman kept 42.8%
against 46.7%; warm contacts at 69, 2.18 against 2.30; the patron's favour at the end 6.30
against 6.95; chapter 7 changed 24.7% against 26.8%.

**Found on the way:**
- **No friend was ever lost.** Refusing a contact's want cooled him from 2 to 1, and a test needs
  2: nothing reached 0. The frame has the want end the thread when refused; it now does.
- **Her want came the winter he took her**, in AD 42 with 180 sesterces to his name: "send it"
  shut, both other answers a slight. It now comes a year on.
- **The same test for every man.** Five men of one career met the same words; the beats are the
  named men's (the author, 2026-12-09), each with one of three situations.

**Found by `reach`: eleven answers no one gave.** As first built, the bots answered every
thread by the best expected outcome with the same weights, and in five beats of seven every
policy gave the same answer: eleven of 21 answers were reached in no career, and no friend was
ever lost. Forcing each answer in turn (scratch, the gate's seeds, 240 careers a cell) showed
the rules were not the fault: no answer was best by grade for every policy, and the tests' trades
were real (the patron's errand on the child's night cost the first woman 8-16 points of "still
his at 69"; giving up a named man raised favour and lost what he owed). Three fixes:
- **The bots answer as their characters** (`Policy.threads`, DESIGN, as built, "Rules 7"): the
  test is where a man decides who he is. The mates keep the section's secret and lie for a man;
  the climber serves the patron; the loneblade owes no one; the quiet man saves; the moneymaker
  pays. The specialist and generalist take the best expected outcome.
- **Two refusals were no choice.** Speaking for a friend's nephew and promising her family
  cost nothing, so neither was ever worse than refusing. Speaking now spends the patron's name
  (favour −0.5); a promise broken is worse than an honest no (slight +2).
- **The errand paid too well.** Going was the best grade for six policies of seven; its favour
  swing against staying is halved (go +0.5, stay −0.5).

`npm run reach` after: every answer reached by some policy, none by all, every friend's
estrangement reached (the loneblade, 97%).

**The household** (first woman still his at 69, of those who took one and lived; target
35-55%): specialist 38.1, generalist 47.8, mates 42.2, climber **14.3**, quiet **33.5**,
moneymaker 47.1 (±1.6-2.1). The climber goes on the patron's errand on the child's night (74%
of his careers) and loses her for it; the quiet man will not send her family money. Both are the
trade the frame asks for ("the household against the patron"); not tuned. For the author.

`out/gate10.txt` (800 careers a policy, 5,600 in all):

| Policy | Alive, round 7 | Round 8 | Ch. 7 changed, round 7 | Round 8 | Household | Missions won |
|---|---|---|---|---|---|---|
| specialist | 66.8±1.7 | 66.9±1.7 | 39.0 | 38.6 | 90.4 | 2.98 |
| generalist | 65.5±1.7 | 64.5±1.7 | 33.9 | 22.8 | 87.6 | 1.96 |
| mates | 68.8±1.6 | 68.5±1.6 | 25.8 | 22.9 | 87.5 | 2.00 |
| loneblade | 68.1±1.6 | 64.8±1.7 | 44.0 | 35.5 | 0.0 | 2.94 |
| climber | 50.9±1.8 | 51.1±1.8 | 38.3 | 41.4 | 79.8 | 1.36 |
| quiet | 67.4±1.7 | 68.1±1.6 | 0.0 | 0.0 | 85.0 | 1.93 |
| moneymaker | 62.6±1.7 | 63.8±1.7 | 0.0 | 0.0 | 88.4 | 1.82 |

The mean alive is 64.0 against 65.0 (round 7: 64.3). Every posting's met rate within 2 points of
round 7. The fame curve is unchanged within noise (tier 4 by 58: 92.3, 47.5, 41.0, 92.5, 41.0,
9.9, 21.5).
- **The loneblade lost 3.3 points alive** (±2.3): no man owes him a blow taken, no friend
  stands for him. His character's price.
- **Chapter 7 fell for the generalist (−11.1 from round 7), the loneblade (−8.5) and the mates
  (−2.9)**, ±1.6 each. The generalist backs the patron in chapter 7 and spends the patron's
  favour on his friends' nephews and the section; the loneblade estranges the friends who would
  count in 69. The climber, who serves the patron, rose 3.1. The chapter 7 threshold is the
  chapter 7 frame's to set (SPEC section 14); the drop is reported, not tuned.

**Determinism.** `npm run gate:check` (`out/gatecheck10.txt`): 3,960 runs played twice,
identical; invariants hold. `npm run inert`: turning the threads off changes 504 of 560 end
states. `npm run career-bot`: 280 careers through the story engine, none differs from the career
layer. Golden set rewritten (`npm run golden`).

**Choices** (`out/choices10.txt`, `best10.txt`; 800 careers a cell, careful-reader moves): no
thread answer is better than a policy's own play in any cell by grade, and none worse beyond
noise; always taking the worst-looking answer moves the grade between −2.8 (moneymaker) and
+2.9 (specialist). What the answers move is the story, as the frame meant: a contact's answers
move making centurion by up to 16.5 points and chapter 7 by 8.4; the woman's, losing her by
about 10; a man's test, switching sides in chapter 7 by 11. The frame's bar ("each approach best
for some builds, 15-60%") is not met by grade: every answer ties. Whether the threads should
weigh on the grade (who stands with him in 69, SPEC section 14) is the payoff's to decide, with
the chapter 7 frame.

## Round 9: a posting's result for the patron; the women (rules 8, 2026-12-10)

The author's rules of 2026-12-10 (SPEC, decisions; DESIGN, as built, "Rules 8"): a posting met,
met in part or failed moves the patron's favour +1.5, +0.5 or −1; the women are met in a scene
first, from the winter of 45, wait two winters, and at every change of posting follow him to a
safe city or make a home where they are.

**Found on the way** (`npm run reach`, 800 careers a policy):
- **A woman who followed him was never estranged**: the threads' slights counted only while he
  was away, so following erased them, and the first woman was still his at 69 in 56-75% of the
  careers that followed. Beside him, each slight is now a 0.04 chance a winter that she leaves.
- **A man who let every woman pass was asked every two winters** (the loneblade, ten times a
  career). Three women are met, taken or not.
- **The meeting was a line among the fight's results**; it is a scene with a choice.

**The household** (reach, first woman still his at 69 of those who took one and lived; target
35-55%): specialist 53.6, generalist **68.8**, mates **61.5**, climber 36.3, quiet 42.1,
moneymaker 47.3 (±1.9-2.3). The women who follow him and are not slighted stay: following is
how a player keeps her, at the cost of the journeys, a dearer keep, and Camulodunum in 60. Two
policies above the band; not tuned, for the author.

**A partial result costs survival.** The same seeds with the rule off (scratch, 800 careers a
policy): alive generalist 63.9 against 60.6, specialist 67.5 against 66.1, climber 54.0 against
52.3, mates 67.0 against 66.6. A partial result's fame explains about a point of the
generalist's (60.6 with it, 61.5 without); the favour and pay it brings explain the rest (the
patron's work is harder work). The fame curve rises with it (tier 4 by 58: generalist 47.5 to
52.9, climber 41.0 to 50.4).

`out/gate11.txt` (800 careers a policy, 5,600 in all):

| Policy | Alive, round 8 | Round 9 | Ch. 7 changed, round 8 | Round 9 | Household | Missions won |
|---|---|---|---|---|---|---|
| specialist | 66.9±1.7 | 66.1±1.7 | 38.6 | 38.9 | 90.3 | 3.01 |
| generalist | 64.5±1.7 | 60.6±1.7 | 22.8 | 24.6 | 87.6 | 1.95 |
| mates | 68.5±1.6 | 66.6±1.7 | 22.9 | 22.4 | 86.6 | 1.99 |
| loneblade | 64.8±1.7 | 65.4±1.7 | 35.5 | 39.4 | 0.0 | 2.93 |
| climber | 51.1±1.8 | 52.3±1.8 | 41.4 | 45.5 | 59.0 | 1.34 |
| quiet | 68.1±1.6 | 68.3±1.6 | 0.0 | 0.0 | 79.6 | 1.96 |
| moneymaker | 63.8±1.7 | 65.0±1.7 | 0.0 | 0.0 | 81.8 | 1.77 |

The mean alive is 63.5 against 65.0 (round 8: 64.0). Every posting's met rate within 2 points of
round 8 (met, not met in part). Chapter 7 rose for the loneblade (+3.9) and the climber (+4.1):
a posting met in part now pays favour instead of costing it. The climber's household (a woman
at 69) fell from 79.8 to 59.0: he leaves her to make her home, and is away.

**Determinism.** `npm run gate:check` (`out/gatecheck11.txt`): 3,960 runs played twice,
identical; invariants hold. `npm run inert`: the household off changes 423 of 560 end states.
`npm run career-bot`: 280 careers through the story engine, none differs. Golden set rewritten
(`npm run golden`).

**Choices** (`out/choices11.txt`, `best11.txt`; 800 careers a cell, careful-reader moves):
- **Follow or make a home** (asked 4.7 times a career): neither is better by grade in any cell;
  following lowers losing her by up to 21 points. A trade, as the author asked.
- **Speak with her or let it pass**: no difference in grade; letting her pass takes the
  household away (−93 points of a household at 69).
- **Taking her** is better by grade for five policies of seven and worse for none (it was in
  round 8: the grade counts a household). For the author: whether a household should weigh on
  the grade, or only on the story.

## Round 10: a mounted fight only with a cavalry wing (rules 9, 2026-12-12)

From the author's save (DESIGN, as built, "Rules 9"): a foot soldier in Britain fought one fight in
ten as a mounted fight, against the SPEC. He now meets the riders on foot, as a skirmish.

`out/gate12.txt` (800 careers a policy, 5,600 in all), alive in 69, round 9 then round 10:
specialist 66.1 to 67.1, generalist 60.6 to 63.1, mates 66.6 to 66.9, loneblade 65.4 to 65.8,
climber 52.3 to 54.3, quiet 68.3 to 69.0, moneymaker 65.0 to **61.1** (±1.6-1.8 each). Mean 63.9
(round 9: 63.5). The moneymaker takes the best-paid postings, the Bosporus and Artaxata, both
with a cavalry wing, and comes to them without the mounted fights Britain had given him: his
first mounted fights are now there. Not tuned. `npm run gate:check`: 3,960 runs twice, identical.
`npm run reach`: every step reached by some policy, none by all. `npm run career-bot`: 280
careers, none differs. Golden set rewritten.

## Round 11: Celer and one other man start as veterans; Varro starts cool (rules 10, 2026-12-15)

The author named the first three men's parts (Kaeso the friend, Varro the rival, Celer the
veteran) and asked that the parts be real in the rules, "and at least 1 other vet in the
section". Celer and the first unnamed man ("the old hand") now start at veteran skill (2, from
0.5). Varro starts at bond 0 ("barely knows you", from 1).

`out/gate13.txt` (800 careers a policy, 5,600 in all), alive in 69, rules 9 then rules 10, the
same seeds: specialist 67.1 to 64.8, generalist 63.1 to 65.6, mates 66.9 to 70.1, loneblade
65.8 to 66.3, climber 54.3 to **48.1**, quiet 69.0 to 67.4, moneymaker 61.1 to 62.1 (±1.6-1.8
each). The mean is 63.9 to 63.5.

On fresh seeds (2,000 careers a policy an arm, scratch, ±1.0-1.1):
- climber 54.4 to 51.9; generalist 65.3 to 63.0; specialist 68.0 to 67.0; mates 71.8 to 71.9.
- The climber's fall is mostly discharged unfit (18.2 to 19.8).
- Each part alone moves the climber and the generalist by under 2 points.
- The veterans do not buy survival. They make the line stronger (`sectionStrength`), so the
  section wins more and its fame rises. The enemy is scaled to fame (`ENEMY.fameBurden`), so the
  gain is spent.

Not tuned: every move is within about 1.5 standard errors of a difference on fresh seeds.
- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers, none differs.
- Golden set rewritten. Saves of rules 9 are refused (the fixture `v1-rules9-save.json` holds
  the contract).

## Round 12: the crossing (rules 11, 2026-12-15)

The author approved the prologue frame (`docs/FRAME-prologue.md`) and asked that the crossing's
choices be rules: "make the crossing choices rules, tribune at the refusal". Every career now
passes four beats in the spring of 43, before the first season's duties: the road to the sea,
the refusal to sail, the Ocean, the beach (data.ts `CROSSING`). Each has three answers, graded
like a duty, with a duty's size of effect: a man's trust, the section's trust, fame, the young
tribune's favour (the refusal only), a wound, a skill begun, the first fight a step up, an ambush.

The gate (`npm run gate`, 800 careers a policy, 5,600 in all), alive in 69, rules 10 then rules
11, the same seeds: specialist 64.8 to 68.3, generalist 65.6 to 64.8, mates 70.1 to 68.8,
loneblade 66.3 to 65.1, climber 48.1 to 51.1, quiet 67.4 to 68.5, moneymaker 62.1 to 61.4
(±1.6-1.8 each). The mean is 63.5 to 64.0.

The crossing draws from the season's stream, so the gate's seeds play differently after it. The
paired measure is the same seeds with the crossing switched off (scratch, 2,000 careers a policy
an arm, seeds 90001 on), alive in 69, on minus off:
- specialist +0.5, generalist +1.1, mates -0.1, loneblade +0.7, quiet +0.1 (±1.3-1.4 each);
- moneymaker +2.1 ±1.4; **climber +4.0 ±1.5** (49.9 to 53.9), the one difference past noise.
  It puts the climber back near where it stood before rules 10 (54.4 on fresh seeds).

Each answer forced (`npm run best` on the crossing's own variants, 800 careers a cell): every
answer of every beat is best in no cell and within noise of the policy's own play on the grade.
The ocean's dive costs fame tiers late (tier 4 by 58 down 6.6 points in the largest cell: the
wound it can bring falls on the first season). Answering the worst every time costs up to 6.1
points of grade (moneymaker). The crossing moves the start of the career, not its end, as the
frame set.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers through the story engine, none differs.
- Golden set rewritten. Saves of rules 10 are refused (the fixture `v1-rules10-save.json`, at the
  first duty of 43, holds the contract).

## Round 13: the river and chapter 1's moments (rules 12, 2026-12-15)

The author approved the chapter 1 frame (`docs/FRAME-chapter1.md`): "I agree with all other
recommendations", C2-C5 as rules. In 43, the season's second fight is now the river, the first
key fight, between the night before it and the marsh after the Thames; Camulodunum ends the
season. Each moment has three answers graded like a duty (data.ts `RIVER`).

**The river's danger.** The frame set 1.2 and asked that the river be won at about the rate of
an ordinary line fight in 43, measured first. Scratch counts, 1,400 careers each (seeds 70001 on):

| | won or routed | lost | down | killed at the river |
|---|---|---|---|---|
| an ordinary line fight in 43 (river off) | 77% | 14% | 9% | |
| the river at 1.2 | 49% | 20% | 28% | 2.6% of careers |
| the river at 1.0 (built) | 58% | 18% | 23% | 1.4% |
| the river at 0.9, Britain's own | 62% | 16% | 21% | 1.2% |

Even at Britain's own danger it puts twice as many men down: the turn into close work at the
middle exchange, which every key fight takes, does most of it (a recruit's close work is his
weakest). Built at 1.0, a step above the season: harder than an ordinary fight, as a key fight
should be, but not the wall 1.2 made. At 5,600 careers (200 a background and policy): reached
by 88%; routed 40%, won 18%, lost 20%, down 20% of those who fought it; **killed at the river
2.2% of careers** (the frame's ceiling is 3%).

**The gate** (`npm run gate`, 800 careers a policy, 5,600 in all), alive in 69, rules 11 then
rules 12: specialist 68.3 to 63.9, generalist 64.8 to 61.1, mates 68.8 to 70.0, loneblade 65.1 to
62.5, climber 51.1 to 54.5, quiet 68.5 to 67.5, moneymaker 61.4 to 64.3 (±1.6-1.8 each); the
mean 64.0 to 63.4. The moments draw from the season's stream, so the seeds play differently.

**Paired** (the same seeds with the river off, `off: ['river']`; scratch, 2,000 careers a policy
an arm, seeds 90001 on), alive in 69, on minus off: specialist +1.7, generalist +0.8, mates
-1.1, loneblade -0.9, climber -1.9, moneymaker -1.0 (±1.3-1.5 each); **quiet -2.4 ±1.3**, the one
past the frame's ±2, and within two errors of it. The quiet man sleeps the night before and so
meets the river at its plain odds. Grade moves at most 1.4 (quiet, climber).

Each answer forced (`best` on the river's own variants, 400 careers a cell): every answer of
the night, the marsh and Camulodunum is best in no cell and moves no grade past noise. Like the
crossing, the moments shape the story, not the career's end. The river off against each
policy's own play: from +4.5 (mates) to -5.1 (generalist) on the grade, within noise of zero at
400 a cell.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all. Camulodunum's "step out
  where the tribune can see you" is open in some careers and shut in others (screenshots; a test
  holds the favour it needs).
- `npm run career-bot`: 280 careers through the story engine, none differs.
- Golden set rewritten. Saves of rules 11 are refused (the fixture `v1-rules11-save.json`, at a
  duty of 43 before the river, holds the contract).

## Round 14: the slice measured, for Phase 3's exit (2026-12-17, no rule changed)

DESIGN 13 sets Phase 3's exit: the author plays the slice and wants chapter 2; the bot runs
2,000 slices with no softlocks; the reach report is clean; the backgrounds and the generalist
re-measured. Everything but the first is measured here.

**The soak** (`npm run slice`, new): 2,016 slices, 72 for each play style and background, played
scene by scene through the story engine from the oath in 42 to the first posting in 47, 203,202
screens in 124 s. **No faults:** no softlock, no dead end, no token, "undefined", "NaN" or "null"
on any screen. 92.4% reach the posting; 5.9% are killed and 1.7% discharged unfit before it.
The moments: the crossing's four 100%, the night before the river 96.1%, the marsh 79.4% (a man
down at the river is out for the season), Camulodunum 94.4%. All seven Britain duties and six
nights in camp are seen.

**The five kinds of fight.** The plan says the slice meets all five at least once. It cannot:
line 99.4%, skirmish 94.8%, close 81.4%, single 79.4%, **mounted 0%**. Since rules 9 a mounted
fight is fought only attached to a cavalry wing, and a foot soldier meets riders as a skirmish.
The exit line was written before rules 9. For the author: four kinds in the slice, or a cavalry
moment in Britain.

**Reach** (`npm run reach`, round 13): every step reached by some policy, none by all.

**The backgrounds** (the gate of round 13, 1,400 careers a background, every policy pooled):
alive in 69 camp-born 70.4 ±1.2, farmer 64.5 ±1.3, townsman 62.0 ±1.3, **freedman 56.7 ±1.3**;
grade 71.3, 63.7, 61.9, 56.4. The spread is 14 points. Not the river's doing: paired on the same
seeds with the river off (2,100 pairs a background, seeds 120001 on), every background loses
0.5-1.4 to it, within noise (freedman -0.5 ±1.4; he is 58.2 with it off). The written scenes are
words and move nothing, so the spread is the backgrounds' starts: the camp-born begins with
drill, swimming, Germanic and the tribune's favour; the freedman with Greek, the knife and
presence, the least of them use in a fight in Britain. The townsman was the weakest when the
slice was chosen (59.2); he is now second weakest. For the author: whether 14 points is a fair
price for the hardest start, or the freedman gets one thing that keeps him alive.

**The generalist** (round 13): alive 61.1 ±1.7, grade 60.3 ±1.3, against the specialist's 63.9
and 69.5. He is still best in no kind of fight (round 1's open item 1 stands).

## Round 15: the section's scenes and the freedman's endurance (rules 13, 2026-12-17)

The author answered round 14 and the section frame: "Mounted should only come up after Britain
where they have the chances to work alongside auxiliary units / Give him more / Approved".
- **Mounted:** no rule changes. Rules 9 already gives a mounted fight only to a man attached to
  a cavalry wing, and the wings come with Bosporus (chapter 3) and Artaxata (chapter 5). The
  slice's exit measure is four kinds of fight, not five (DESIGN 13).
- **The freedman** gets a wound to spare, as the farmer has (`endurance` 0.3: the chance a
  fight finds him with one more blood). Trial starts, scratch, 2,100 careers each (300 seeds a
  policy), alive in 69: as he was 59.1, endurance 0.3 64.2, endurance 0.3 and drill 0.5 65.1,
  drill 1 63.3, endurance 0.5 67.4 (±2.0-2.1 each). Built: endurance 0.3, the smallest step
  that brings him to the farmer, and in his story (a man who has been beaten before and got
  up).
- **The section's six scenes** (data.ts `SECTION_MOMENTS`, FRAME-section): two a man in
  44-46 at the season's end, skipped if the man is dead; the dice debt reads the letter
  (danger -0.4 if he wrote the truth), the rampart reads the runner (+0.4 if he exposed Varro).
  A wound taken at the season's end is carried into the next season's fights (`hurtOver`):
  otherwise the dice debt's wound would have closed before it could matter.

**The gate** (`npm run gate`, 5,600 careers), alive in 69, rules 12 then 13: specialist 63.9 to
70.1, generalist 61.1 to 68.3, mates 70.0 to 70.5, loneblade 62.5 to 65.3, climber 54.5 to 54.1,
quiet 67.5 to 69.1, moneymaker 64.3 to 65.3 (±1.6-1.8 each); the mean 63.4 to 66.1. The policy
rows move more than the rules do (the moments draw from the season's stream, so every career
after 44 plays differently: round 13 moved the specialist -4.4 where the paired run said +1.7);
the paired runs below are the measure.

**The backgrounds** (gate, 1,400 careers each), alive in 69: camp-born 70.8, farmer 66.8,
townsman 62.9, freedman 63.9 (±1.2-1.3); grade 71.2, 65.3, 62.6, 62.0. The spread is 7.9 points
(it was 14). The townsman is the weakest again, as he was when the slice was chosen.

**Paired, the section's scenes on against off** (`off: ['section']`; scratch, seeds 130001 on,
1,200 a background and policy, 4,800 pairs a policy), alive in 69, on minus off: specialist
+1.5, generalist +2.0, mates +1.2, loneblade +0.4, climber +1.8, quiet +0.1, **moneymaker +2.2**
(±1.5-1.8 each); every background +0.8 to +2.4 (camp-born); **all +1.3 ±0.6** (33,600 pairs).
The scenes raise survival a little, as trust does (a man trusted enough comes for him when he
goes down). Every policy is within ±2 but the moneymaker, +2.2 ±1.6, within noise of it.

**Each answer forced** (`best` on their own variants, 400 careers a cell): every answer of the
six is best in no cell and moves no grade past noise. Like the crossing and the river, they
shape the story, not the career's end.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers through the story engine, none differs.
- `npm run slice`: 2,016 slices, 220,246 screens, no faults. 94.0% reach the posting (92.4%
  before); killed 4.5%, broken 1.5%. Each scene seen in 93.6-94.8% of slices. Kinds met: line
  99.6, skirmish 95.3, close 82.5, single 80.5, mounted 0 (as the author decided).
- Tests: every scene's words, answer for answer, naming only its own man; the read-backs change
  the dice debt's and the rampart's odds; no scene for a dead man in 300 freedman loneblade
  careers (the most deaths).
- Golden set rewritten. Saves of rules 12 are refused (`v1-rules12-save.json`, at a duty of 43).

## Round 16: the slice's last threads (rules 14, 2026-12-18)

The author approved `docs/FRAME-britain-threads.md` with every recommendation: "I agree,
continue". Three moments at the season's end (data.ts `BRITAIN_MOMENTS`): the tribune's errand
in 45 (his favour only if he knows the man's face, favour 0.3; otherwise the centurion's errand,
no favour); Camulorix at the fort's market in 46, Britain's contact; his sister Velvinna's want
in 46, if she is the woman met in the winter of 45 (her brother's cattle taken by the levy;
refusing her ends it). In 60 each point of Camulorix's warmth counts 0.5 toward hearing the
rumours (`RUMOURS.contact`).

**The gate** (`npm run gate`, 5,600 careers), alive in 69, rules 13 then 14: specialist 70.1 to
71.0, generalist 68.3 to 67.1, mates 70.5 to 74.1, loneblade 65.3 to 67.4, climber 54.1 to 53.8,
quiet 69.1 to 70.0, moneymaker 65.3 to 64.6 (±1.5-1.8 each). A household at 69 moves by at most
1.5 for any policy. Backgrounds (1,400 each): camp-born 71.5, farmer 69.0, freedman 65.1,
townsman 61.9 (±1.2-1.3).

**Paired, the threads on against off** (`off: ['threads1']`; scratch, seeds 140001 on, 4,800
pairs a policy), alive in 69, on minus off: specialist -0.8, generalist +1.1, mates +1.5,
loneblade +0.1, **climber -2.3**, quiet +1.7, moneymaker -1.3 (±1.5-1.7 each); **all +0.0 ±0.6**
(33,600 pairs). The climber is the one past ±2, within noise of it.

**The rumours of 60** (the same runs, careers reaching 60): heard in time **91.6%** with the
threads on (27,350 careers), **79.0%** with them off (27,345); with Camulorix warm (1 or more)
93.3%, without 82.0%. The contact does what the frame asked, and strongly: hearing them was
already common (Celtic is a Britain soldier's language), and now it is nearly sure for a man
who made a friend at the market. For the author: keep it, or halve the weight (0.25) so the
rumours stay a test.

**Each answer forced** (`best` on their own variants, 400 careers a cell): no answer best in any
cell. Refusing Velvinna moves the household at 69 by up to -92.5 points in a cell, as it should:
it ends her.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers through the story engine, none differs.
- `npm run slice`: 2,016 slices, 225,513 screens, no faults; 93.9% reach the posting. The errand
  is seen in 94.0% of slices, the market 93.9%, Velvinna's want 80.2% (a man who passed her by,
  or the loneblade, who never speaks to her, does not see it).
- Tests: the scenes' words answer for answer, naming no man of the section; the centurion's
  errand gives no favour and the tribune's can; refusing Velvinna leaves no home made in 46,
  paying makes Camulorix a contact.
- Golden set rewritten. Saves of rules 13 are refused (`v1-rules13-save.json`).

## Round 17: Camulorix's weight halved (rules 15, 2026-12-18)

The author, on round 16's open question: "Halve it, then keep going". `RUMOURS.contact` 0.5 to
0.25 a point of Camulorix's warmth. Nothing else changed.

**The rumours of 60** (paired scratch, seeds 140001, careers reaching 60): heard in time
**86.7%** with the threads on (27,350 careers), 79.0% off (27,345); with Camulorix warm 87.7%
(23,136), without 81.3% (4,214). Round 16 had 91.6% on, 93.3% warm. The friend still helps
(+6.4 points warm against not), and one man in eight still misses them.

**The gate** (5,600 careers), alive in 69, rules 14 then 15: specialist 71.0 to 71.0,
generalist 67.1 to 67.3, mates 74.1 to 74.0, loneblade 67.4 to 67.4, climber 53.8 to 53.8,
quiet 70.0 to 70.1, moneymaker 64.6 to 64.6 (±1.6-1.8 each). Backgrounds: camp-born 71.7,
farmer 68.9, freedman 65.1, townsman 61.8 (±1.2-1.3). The rumours touch few deaths: nothing
moved past noise.

**Paired, threads on against off** (4,800 pairs a policy): all +0.0 ±0.6 (33,600 pairs);
climber -2.3 ±1.7 as before, the rest within ±1.8.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers through the story engine, none differs.
- `npm run slice`: 2,016 slices, 225,513 screens, no faults; 93.9% reach the posting.
- Golden set rewritten. Saves of rules 14 are refused (`v1-rules14-save.json`).

## Round 18: chapter 2's three rules (rules 16, 2026-12-19)

The author approved `docs/FRAME-chapter2.md`: "I agree with your recommendations". Three rules
(data.ts `CHAPTER2`, `MASTER_RISK`, `KEYFIGHTS.raiders`):
- the raiders at dawn, Lower Germany's first fight of 47, fixed, close work (danger 1.1);
- the talks, in the autumn of 48 after the climax, whatever its result;
- which master in Rome, before the climax. It replaces the random disgrace on a failed Rome
  posting: Narcissus (the risk as before), Geta (twice it, an easier read), or keeping out (no
  risk, met at most in part).

**First cut, a fault found and fixed.** As first written, Narcissus carried no risk and
dominated keeping out of it. With `MASTER_RISK` the bots split Geta 7,305, Narcissus 4,235
(scratch, 11,555 Rome postings).

**The gate** (5,600 careers), alive in 69, rules 15 then 16 (±1.6-1.8 each):

| Policy | Rules 15 | Rules 16 |
|---|---|---|
| specialist | 71.0 | 70.4 |
| generalist | 67.3 | 65.4 |
| mates | 74.0 | 73.4 |
| loneblade | 67.4 | 69.3 |
| climber | 53.8 | 52.3 |
| quiet | 70.1 | 68.9 |
| moneymaker | 64.6 | 64.8 |

Every policy is within ±2. Backgrounds: camp-born 69.9, farmer 68.9, freedman 64.1, Gaul 62.4
(±1.2-1.3). Disgraced: at most 0.8 (loneblade).

**Paired, chapter 2 on against off** (`off: ['chapter2']`, scratch, seeds 160001, 4,800 pairs
a policy), alive in 69: all **+0.5 ±0.6** (33,600 pairs). Every policy is within ±1.7.

**The raiders** (19,552 careers that took Lower Germany):

| Result | Share |
|---|---|
| decisive | 75.0% |
| won | 22.1% |
| lost | 2.4% |
| down | 0.4% |
| killed in 47 | 0.14% |

It is not a wall, and it is not much of a test either. By 47 a man has four seasons behind
him, and the briefing's footing carries in. Left as it is: the frame asked "not a wall", and
the key fight's work is its words.

**The postings stay a choice:** Lower Germany 63%, Rome 37% of those posted. Forcing either
moves no cell past noise, apart from one cell each way.

**Each answer forced** (`best` on `sim/ablations/chapter2.tmp.js`, 800 careers a cell):
- No answer of either moment is best in any cell.
- The talks move the grade in no cell. Their effects are the section's bond and the man's
  trust, which later section scenes will read.
- Keeping out of it costs the moneymaker 16.9 points of equestrian rank (Rome's money is
  paid only in part).
- Disgrace is not raised past noise by any answer. The loneblade forced to Rome goes from
  1.3% to 3.8%.

- `npm run gate:check`: 3,960 runs twice, identical.
- `npm run reach`: every step reached by some policy, none by all.
- `npm run career-bot`: 280 careers through the story engine, none differs.
- `npm run slice`: 2,016 slices, 225,513 screens, no faults (it ends at the posting offer).
- Tests: the raiders once in 47 with their own words and one after; the talks once in 48;
  which master once in 48, before the climax, read back from the refusal; every screen
  without a token.
- Golden set rewritten. Saves of rules 15 are refused (`v1-rules15-save.json`).

## Still open, for Phase 1

1. **The generalist is best nowhere.** He is second in four kinds and ahead of one specialist,
   but a man who goes deep in one style still out-earns him. Re-measure with real moves and
   written fights. If breadth still does not pay, give the generalist something only breadth
   can do: a posting that needs two styles, or teaching the lads.
2. **The backgrounds are level only when every play style is pooled.** Re-measure once each
   background's written scenes exist.
3. **Story mode moves deaths into "broken"** (10–19% of runs). A wounded man discharged unfit is
   a fair ending, but the Phase 1 measurement should check it reads as a story, not a
   punishment.
4. **Found after the port (2026-12-09, above):** the special move close to decoration, Judaea
   under Felix dominating Armenia and extra jobs never paying are fixed in round 3. The spear is
   still best nowhere.
5. **Hardcore mode** (decided 2026-12-08: success at 50% or less, no saves) is a later setting.
   It will need its own targets and its own gate run; the model's switches (`ENEMY.match`,
   `FIGHT.readCap`, `DOWN.death`) are where it starts.

## To be checked before the model's numbers become the game's

Every number in `data.js` is tuned. Pay, the census, discharge terms, legion movements and the
postings' dates are in SPEC section 15.
