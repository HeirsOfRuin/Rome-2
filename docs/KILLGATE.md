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

**Verdict: pass, round 1 (2026-12-08), with seven open issues for the author.** Strategies
differ, a good ending is reachable and not trivial, and no policy is best on both survival and
grade. Eight of the eleven targets are met. Two are partly met: covering the lads, and the
backgrounds. One is not: focus against breadth. The equestrian rate also sits just under its
band. The five tuning rounds below found nine design faults on the way.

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

## Results against the SPEC targets

| Target (SPEC section 14) | Measured | Verdict |
|---|---|---|
| Specialist and generalist each best on some kinds of fight; neither best overall | Each specialist is best in his own kind: knife 94.5% in close work against the generalist's 81.6; sling 99.7% in skirmishes against 74.6. The generalist is best in no kind, and his grade (45.1) is below every specialist's (48.5–59.9) | **Not met** (open issue 1) |
| Covering the lads: neither always nor never best | Never is clearly worst for every policy: 10–12 grade points lower, 12–21 points fewer runs with two written lads alive. Always is level with the written rules within noise, +0.6 to +3.1 grade | **Half met** (open issue 2) |
| Fame: tier 3 not before about 47 | 0% before 47 for every policy; the median year is 49–52 | Met |
| Fame: tier 4 by about 58 for strong play | 54–60% for the fighting policies (specialist, generalist, loneblade) | Met |
| Fame: tier 5 only in chapter 7 | Enforced by a cap, proved by `check.js` | Met |
| Alive at the end of 69, best policy: 60–80% | quiet 63.5% ±1.7 | Met |
| Lone blade clearly lower than mates first | 36.5% against 55.4% | Met |
| Half or more of the written lads alive, best policy: 30–50% | quiet 45.4%; every policy 24–50% | Met |
| Centurion by 69: 25–40% of strong runs | quiet 38.5, mates 39.5, moneymaker 28.4; specialist 48.1 and climber 51.6 run above | Met for most |
| Equestrian by 69: 5–15% of runs, by rank and by wealth | 4.6% pooled. Both routes work: by rank (climber 12.3%), by wealth (moneymaker 17.6%) | Just under (open issue 5) |
| Changing history: strong play 15–30%, weak play under 5%, the patron's road the rarer | Strong: specialist backing Otho 20.0%, mates backing Otho 19.3%, climber backing the patron 24.6%. Weak: loneblade 0.6%, quiet 0.0%. Patron below Otho for six of seven policies | Met |
| Every background best somewhere; none best on both | Pooled, the four are level within noise, and none is best on both. Under the best-grade policy (quiet) the farmer is best on both: 72% alive, grade 59.8 | **Pooled only** (open issue 3) |

No policy is dominant:
- quiet is best on survival (63.5%) but not on grade
- the horse specialist is best on grade (59.9) but not on survival (60.0%)
- the moneymaker (53.8) and the knife specialist (54.5) are level with quiet on grade

The SPEC's rule is "no single route grades best alone", and it holds: safety, money and two
fighting styles share the top.

### Every policy (800 runs each)

| Policy | Alive 69 | Killed | Broken | Disgraced | Grade | Centurion | Equestrian (rank / wealth) | 2+ written lads | Household | History changed |
|---|---|---|---|---|---|---|---|---|---|---|
| specialist (drill) | 50.5 | 29.3 | 13.1 | 7.1 | 49.7 | 48.1 | 2.0 / 0.0 | 49.8 | 45.3 | 20.0 |
| generalist | 51.3 | 28.6 | 10.8 | 9.4 | 45.1 | 11.9 | 0.0 / 0.0 | 33.4 | 46.0 | 2.8 |
| mates | 55.4 | 24.6 | 13.1 | 6.9 | 49.5 | 39.5 | 0.3 / 0.0 | 40.0 | 45.6 | 19.3 |
| loneblade | 36.5 | 38.4 | 9.8 | 15.4 | 34.3 | 0.0 | 0.0 / 0.0 | 24.3 | — | 0.6 |
| climber | 40.5 | 38.4 | 16.4 | 4.8 | 46.2 | 51.6 | 12.3 / 0.0 | 33.4 | 50.3 | 24.6 |
| quiet | **63.5** | 22.1 | 9.0 | 5.4 | 54.3 | 38.5 | 0.0 / 0.0 | 45.4 | 41.9 | 0.0 |
| moneymaker | 53.8 | 27.3 | 14.4 | 4.6 | 53.8 | 28.4 | 0.0 / **17.6** | 44.3 | 49.1 | 0.0 |

Rates in %, SE ±0.7 to ±1.8; grade ±1.0 to ±1.3. "Broken" is discharged unfit; "disgraced"
includes the Messalina and Gorneae intrigues, jealous officers, Corbulo's fall and the losing
side in 69.

### Fighting styles: win rate by kind of fight

Fights won over fights fought (tens of thousands of fights a row).

| Policy | Line | Single | Close | Skirmish | Mounted | Alive 69 | Grade |
|---|---|---|---|---|---|---|---|
| specialist drill | **93.1** | 92.7 | 82.0 | 74.2 | 78.3 | 50.5 | 49.7 |
| specialist spear | 88.5 | **95.3** | 71.0 | 73.5 | **98.4** | 52.3 | 48.5 |
| specialist knife | 79.7 | 85.8 | **94.5** | 89.5 | 59.7 | 59.9 | 54.5 |
| specialist sling | 90.3 | 86.3 | 72.2 | **99.7** | 86.4 | 57.8 | 50.5 |
| specialist horse | 89.2 | 83.9 | 72.2 | 84.7 | 84.3 | 60.0 | **59.9** |
| generalist | 88.6 | 86.6 | 81.6 | 74.6 | 48.9 | 51.3 | 45.1 |

Every style is best somewhere, and none is best everywhere: the SPEC's rule for styles holds.
But a trained man wins 93–99% of the fights his style is made for (open issue 4).

### Covering the lads (same seeds)

Each cell reads alive at 69 / runs with two or more written lads alive / grade.

| Policy | As written | Always | Never |
|---|---|---|---|
| specialist | 50.5 / 49.8 / 49.7 | 53.8 / 49.5 / 52.8 | 35.3 / 35.5 / 39.5 |
| generalist | 51.3 / 33.4 / 45.1 | 51.9 / 35.4 / 46.7 | 34.4 / 21.0 / 33.4 |
| mates (always) | 55.4 / 40.0 / 49.5 | = | 40.9 / 27.1 / 38.7 |
| loneblade (never) | 36.5 / 24.3 / 34.3 | 47.0 / 40.9 / 42.5 | = |
| climber | 40.5 / 33.4 / 46.2 | 39.9 / 45.3 / 46.8 | 30.3 / 28.6 / 37.3 |
| quiet | 63.5 / 45.4 / 54.3 | 65.0 / 45.1 / 56.0 | 48.6 / 28.4 / 43.8 |
| moneymaker | 53.8 / 44.3 / 53.8 | 56.0 / 44.5 / 55.8 | 41.5 / 28.3 / 42.8 |

Covering pays because the lads pay it back:
- **Rescue.** A lad with a bond of 1.5 or more can drag him out when he goes down.
- **Covering back.** A lad with a bond of 2 or more can take a blow for him in the line or in
  close work.

Switch off either and survival falls by 34 points (rescue) and 17 points (covering).

### Chapter 7: who can change history (same seeds)

| Policy | Backing Otho: changed / alive | Backing the patron: changed / alive | Backing Vespasian: his part played / alive |
|---|---|---|---|
| specialist | 20.0 / 50.5 | 11.9 / 43.4 | 46.8 / 55.1 |
| generalist | 11.9 / 56.0 | 2.8 / 51.3 | 42.3 / 60.9 |
| mates | 19.3 / 55.4 | 2.5 / 53.0 | 49.0 / 61.5 |
| loneblade | 2.0 / 38.5 | 0.6 / 36.5 | 18.0 / 42.0 |
| climber | 18.0 / 47.5 | **24.6** / 40.5 | 44.4 / 53.8 |
| quiet | 7.0 / 55.0 | 0.1 / 29.4 | 34.1 / 63.5 |
| moneymaker | 15.0 / 46.4 | 4.8 / 26.9 | 34.5 / 53.8 |

What it takes is built over the career, not bought in chapter 7:
- fame (a point per 40)
- veterans alive (0.45 each)
- rank (0.35 a step)
- the contacts that matter to that candidate (1 each)
- presence and command
- the key fight of 69 (1)
- for the patron, his favour (0.35 a point)

Otho needs 8.5 and the patron 12. Below that, history holds. Backing the patron is the
deadliest choice in the game: with a weak section, only 27–29% survive it.

### Fame, missions, backgrounds

| Policy | Tier 3 before 47 | Median tier-3 year | Tier 4 by 58 | Tier 5 (69 only) |
|---|---|---|---|---|
| specialist | 0.0 | 50 | 60.0 | 9.3 |
| generalist | 0.0 | 50 | 53.8 | 13.3 |
| mates | 0.0 | 51 | 26.3 | 7.8 |
| loneblade | 0.0 | 49 | 56.3 | 15.5 |
| climber | 0.0 | 51 | 20.5 | 4.0 |
| quiet | 0.0 | 52 | 3.8 | 0.1 |
| moneymaker | 0.0 | 52 | 5.9 | 0.0 |

| Posting | Chosen (all policies) | Objective met |
|---|---|---|
| Gannascus (47) | 48.9 | 69.7 |
| Messalina (48) | 48.6 | 45.5 |
| Bosporus (49) | 48.3 | 52.0 |
| Chatti (50) | 46.5 | 64.5 |
| Gorneae (51) | 71.5 | 42.7 |
| Cumanus (51–52) | 21.7 | 68.8 |
| Felix (57–59) | 22.0 | 79.7 |
| Artaxata (58–59) | 68.9 | 65.7 |

Every posting is chosen by some policy and has an objective met somewhere between 43% and 80%.

| Background | Alive 69 (all policies) | Grade (all) | Alive 69 (quiet) | Grade (quiet) |
|---|---|---|---|---|
| farmer | 50.7 | 46.6 | 72.0 | 59.8 |
| gaul | 50.2 | 47.4 | 59.0 | 50.3 |
| camp | 49.8 | 48.2 | 65.0 | 55.6 |
| freedman | 50.1 | 48.1 | 58.0 | 51.7 |

### Nothing declared is decoration

`ablations/inert.js` switched off each style, skill and language, and six mechanisms (covering,
rescue, the fame burden, envy, the household, trade), on 560 runs pooled over every policy,
background and specialist focus. Every switch changes end states. The thinnest are spear
(18 runs of 560) and horse (31): each matters only to the man who trains it (open issue 7).
The largest single lever is the fame burden: switched off, survival rises 27 points.

## What the tuning rounds found

Round 1 was the first honest run of the model. Each fault was traced before it was tuned.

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

## Open issues for the author

1. **Focus beats breadth.**
   - **Measured:** the generalist is best in no kind of fight, and his grade is the lowest of
     any fighting policy.
   - **Why:** a specialist reaches his style's depth and fights in it, and depth already counts
     half past level 3.
   - **Options:** (a) accept it, because specialising is what the SPEC promises, and let
     breadth pay outside fights (languages, skills, postings); (b) make breadth pay in
     fights: a fight can change kind halfway (an ambush that turns a line fight into close
     work), and the man who knows several styles adapts.
   - **Recommendation: (b), measured in Phase 1.** It is also more like real fighting.

2. **Always covering is level with covering selectively.**
   - **Measured:** never covering loses clearly, but nothing in the numbers tells a player to
     hold back.
   - **Options:** (a) accept it, and amend the SPEC target to "never covering clearly loses";
     (b) give covering a cost a careful player can avoid: covering while he is himself losing
     the fight risks his life.
   - **Recommendation: (a).** The game is about the lads. That covering them is usually right
     suits the design, and the stories of the men he did not cover carry the weight.

3. **The farmer under the best policy.**
   - **Measured:** pooled over every policy, the four backgrounds are level. Under quiet play,
     the farmer's endurance and early engineering put him best on both survival and grade.
   - **Recommendation:** accept for now and re-measure in Phase 1. The backgrounds' written
     scenes will differ far more than this model does.

4. **A trained man wins 93–99% of the fights his style is made for.**
   - **Why it matters:** not a SPEC target, but the combat pillar says fights are legible
     without being solved.
   - **Recommendation:** in Phase 1, cap a fight's odds by its kind, as the SPEC says. Add
     veteran enemies (champions, other legions in 69) whose strength keeps pace with his.

5. **The equestrian order: 4.6% of runs, against a band of 5–15%.**
   - **Measured:** both routes work: rank for the climber (12.3%), wealth for the moneymaker
     (17.6%).
   - **Recommendation:** accept. The census was meant to be nearly out of reach.

6. **Fame is the biggest killer late in the career.**
   - **Measured:** switching off the fame burden adds 27 points of survival.
   - **Recommendation:** keep it (pillar 5: fame is a burden), and make it visible in the game:
     the posting screen says the section is being sent where it is hardest because of its name.

7. **Spear and horse register only for the man who trains them.**
   - **Context:** spear is native nowhere but single combat and against horse; horse needs an
     attachment to a cavalry wing.
   - **Recommendation:** keep both as specialist roads. Make sure the postings that need them
     (Bosporus, Artaxata, the revolt's pursuit) say so when offered.

## To be checked before the model's numbers become the game's

Every number in `data.js` is tuned. Pay, the census, discharge terms, legion movements and the
postings' dates are in SPEC section 15. The model's job was shape, not history.
