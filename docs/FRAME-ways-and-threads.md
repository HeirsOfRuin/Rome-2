# FRAME: ways through a mission, and the threads

Status: **approved** (2026-12-09): "Go with recommendations", every question and fix as
recommended. Built in the career layer the same day (DESIGN, as built). DESIGN §7.2 set the two
kinds of branch and the rule that keeps each finite; this frame proposes what each does to the
rules, what will be measured, seven questions, and four calibration faults the instruments
found after the port (section 4). Recommendations are marked. Once answered,
the answers go in the SPEC's decisions table and this frame is built into the career layer
and measured with the gate before any prose is written for it.

Why the frame comes before the prose: the kill gate measured one way through each mission
and no threads. Both change who wins fights, who lives and who is promoted, so they change
the numbers the SPEC's targets are set on. Writing 102,000 words of threads on top of rules
nobody has measured is how the other games found dead branches after the words were spent.

## 1. Ways through a mission

### What the kill gate has now
One score per posting: the skills and languages it reads, plus the section's strength and
his rank, against a difficulty (`objectiveScore`). One roll decides it. Met rates over all
policies (200 seeds an arm): Gannascus 68.9%, Messalina 45.7%, Bosporus 50.7%, Chatti 63.5%,
Gorneae 42.0%, Cumanus 69.1%, Felix 77.9%, Artaxata 65.8%.

### Proposal
Each posting gets three ways. The real objective is revealed after the posting's first
fight; then a new question, `way`, offers the ways he can take.

| Way | Reads | Costs and gains, beyond the objective |
|---|---|---|
| **By force** | His fight styles that suit the posting's kinds, the section's strength, his rank | One more fight, at the posting's danger. More fame if met (the army sees it) |
| **By craft** | The posting's languages, fieldcraft, letters, engineering (each posting its own mix, from the current `obj` weights) | No extra fight. Average fame |
| **Through people** | A contact for that place, the patron's favour, or a lad with a link (his language or home), plus presence | No extra fight. Less fame (the credit goes elsewhere); the contact or lad is *spent*: owed nothing more until rebuilt in a winter |

- **A locked way says why** (F35): "You have no one in Jerusalem who would open a door."
  People needs a contact, a patron favour of 3, or a lad with a link at bond 1.5 or more.
  Craft needs one of its keys at level 1 or more. Force is always open.
- **Every way rejoins at the posting's climax.** What differs afterwards is state: fame,
  favour, a contact made or spent, a lad's bond, a flag.
- **Difficulty is re-centred, not lowered.** Choosing the way that suits him is the skill;
  it should not make the missions easier for everyone. Each way's difficulty is set so that
  the strategic policies' met rate stays within 3 points of the kill gate's for that posting.

### Proposed targets (measured with `npm run choices` and the gate)
- Each way is the best way for at least 15% of builds on its posting, and for none above
  60%. A way best for every build is cut or retuned (DESIGN §7.2).
- People is best for the mates and climber policies more often than for the loneblade.
- The gate's existing targets hold: survival, the trained man's 75–80%, fame and missions
  within their bands.

## 2. The threads

Short arcs of 4 to 8 scenes, queued in winters and quiet seasons, never inside a mission's
climax, never more than two deep. Each ends in one of four states the main line reads:
**alive** (kept), **estranged**, **dead**, **owed** (he owes or is owed a debt that pays out
once).

### What each does to the rules

| Thread | State it adds | What it changes |
|---|---|---|
| **Contacts** (8: one per posting's place, plus Rome) | Warmth 0–3 per contact. Met objective: 1. A winter letter: +1. Used for a way: back to 0 | Opens the people way on a later posting in that place. Impact in 69 (warmth ≥ 2). Once in a career: a rescue from disgrace, spending him |
| **The household** (3 women: Britain, the Rhine, the East; their children) | Who she is, where she is, the children and their ages | As now (upkeep, loss abroad, Camulodunum in 60), plus: one household at a time; a woman left behind on a posting becomes estranged, not lost. A grown child (born by 50) in 69 adds a little impact or a way |
| **The section** (3 written lads; the others' bond scenes) | For a lad at bond 2 or more: his want or grudge, met or not | A lad with a link opens the people way. A lad owed stands with him in 69 (impact) and covers him once without being asked. A grudge left: a cover refused |
| **The patrons** (the original patron, Corbulo, a rival) | Favour with each; a rival appears when another patron's favour reaches 3 | Posting offers; protection from envy; the patron's road in 69. Favour with one costs some with the rival |

### Proposed targets (the reach report and the gate)
- Every thread scene is reached by some policy; no thread is reached by all of them.
- No single thread choice moves the grade by more than one fame tier's worth on its own.
- The household is kept to 69 in 35–55% of runs that took one (the SPEC's "real stakes").

## 3. Questions for the author

1. **When is the way chosen?** Recommendation: inside the mission, after the first fight,
   when the real objective is revealed. The alternative is at the posting screen, which
   makes the posting choice heavier and the mission a single roll again.
2. **Does choosing well make missions easier?** Recommendation: no. Re-centre each way so
   the strategic player's met rate stays near the kill gate's; the reward is fitting the
   mission to the build, not a higher rate for everyone. The alternative is to let rates
   rise 5–10 points, which story mode could carry.
3. **Is a contact spent when used?** Recommendation: yes, back to warmth 0 until he writes
   again. Without a cost, the people way is the best way for anyone who has a contact, and
   the 15–60% target fails.
4. **One household at a time?** Recommendation: yes, with a woman left behind becoming
   estranged (her scenes can return, her children are still his). The SPEC says "one or
   more women over the career, as the player chooses"; this keeps that, one after another.
5. **Do thread scenes cost a winter action?** Recommendation: no. The scene comes free;
   following it up (a letter, tending a lad, seeing the household) costs an action, as
   now. Otherwise the threads compete with training and the policies that train never see
   them, and the reach report fails.
6. **The rival patron.** Recommendation: leave who he is to `FRAME-sixtynine.md`, and build
   only the favour see-saw now, so the posting offers and envy can be measured.

7. **Do the later named men count like the first three?** (Added 2026-12-09, with the six
   named men.) Today the grade gives 3 points for each of the first three alive at the end
   and 1 for any other veteran, and the bots favour the first three when they cover and tend.
   A later named man counts as any other man. Recommendation: count all six named men alike
   in the grade and the bots, and re-measure the grade with this frame's gate run. Measured
   over 5,600 careers (seven policies, four backgrounds, 200 seeds each): the named men alive
   at the end rise from 1.23 of the first three to 2.19 of all six, and the mean grade from
   57.6 by 2.06 ± 0.03 points (about 4%), so the grade bands move a little. The
   alternative is to keep the grade on the three he started with, as the SPEC's target on
   the written lads is now written.

## 4. Calibration the instruments found, to fold into this build

`npm run choices`, `styles` and `skills` ran on the ported rules (2026-12-09; the tables are
in `KILLGATE.md`, "After the port"). Four faults, each a change to the rules, so each goes
into this frame's single gate run rather than a run of its own:

| Fault | Measured | Proposal |
|---|---|---|
| The special move is close to decoration | Taking it away costs −1.4 ± 0.6 grade (5,600 careers); within the noise for every policy | Open it at style level 3, not 4, and keep it once a fight. Target: taking it away costs grade beyond the noise for at least three policies |
| Judaea under Felix dominates Armenia | Always Felix: +3.3 ± 0.6, never worse than any policy's own choice | Re-centred with the three ways (question 2). Target: each posting of the pair best for some policies |
| Extra jobs never pay in the grade | Always going: −0.9 ± 0.6; it buys only fame (tier 4 by 58 up to 37 points) | Raise what a met extra job pays in favour and contacts, not fame, so it feeds the people way and 69. Target: going best for at least two policies |
| The spear is best nowhere by the career measure | Last on grade on every background (50.4 against 56.7 for drill); best in no kind of fight | Give the spear the line's second place it should have (the pilum volley before contact), or a posting that needs it besides the mounted ones. Settle together with open issue 1 (the generalist) |

## 5. The build, once answered

1. The `way` question and the three scores in the career layer; the people way's links.
2. Contact warmth, the winter letter, the household's three women, the lads' wants, the
   rival's favour.
3. The bot's policies taught to pick a way and follow threads (each policy as its name
   says: the mates policy tends lads, the climber courts patrons).
4. The gate re-run (200 seeds an arm) against the SPEC's targets; `choices` for the ways;
   the reach report. The commit carries the numbers with run counts and ± error, and the
   kill-gate prototype is retired as the record (CLAUDE.md).
5. Placeholder scenes for each way and thread step, so the engine path and the reach
   report run before any prose.
