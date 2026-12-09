# FRAME: fighting experience, and what a lost fight costs

**The author's request** (2026-12-09, after the first playtest):
> "Fighting experience should play into it."
>
> "Yes, losing should be trust lost, fame lost, a wound, or other such penalty like money lost.
> It shouldn't be crippling, but it should have an effect."

The first answers the open question on drill (DESIGN, the author's first playtest, question 1):
fight experience goes partly to the kind of fight, not only to the style. The second answers
question 2.

## The problem

1. **Drill is "your best here" almost everywhere.** Every man drills to 2 for free, and each
   fight grows the style he fights in (0.04 a fight, 0.02 more for a win). So drill grows by
   being used and stays ahead of anything he trains in winter. A man who has fought forty times
   in the line is no better at reading the line than at reading horsemen: the read grows with
   fights of every kind together.
2. **A lost fight costs nothing the player feels.** In story mode a lost fight costs only the
   fame and learning a win would have brought. The author lost 14 of 27 fights and felt they
   "got through near every fight".

## The design rule

- **Experience belongs to the kind of fight.** He learns the line by fighting in the line.
  Experience in a kind makes him read that kind better and fight it a little harder, whatever
  style he carries. The style itself learns less from fights and more from training, so a
  style trained in winter is not overtaken by drill for being used.
- **A lost fight costs one thing, felt but never crippling.** One of four, drawn: the lads'
  trust, the section's name, a wound that stays the season, or kit paid for from his savings.
  Going down keeps its own costs (death, a lasting wound, out for the season); a lost fight
  where he stays up is the new case.

## What is built

**Experience by kind** (`data.ts KINDX`), as built after measurement:
- `Run.kx[kind]` counts the fights fought in each kind.
- Experience in a kind is `min(5, fights in it / 6)`: full after about 30 fights of the kind.
- **The read:** it grows by 0.06 for each point of experience in this kind. It used to grow
  by 0.06 a point for experience over all fights (`fights / 8`). A man who knows the line
  reads it; on horseback for the first time he reads little.
- **Power:** +0.04 for each point of experience in the kind, whatever his style (at most +0.2).
- **Style learning from fights is unchanged** (0.04 a fight, 0.02 more for a win). Halving it
  was built and measured, then taken back (see "Measured").

**A lost fight's cost** (`data.ts LOSS`): one draw, from a stream of its own (`loss`), so the
fights' own draws are untouched.

| Cost | Weight | What happens | Why it is not crippling |
|---|---|---|---|
| Trust | 0.30 | Each man of the section loses 0.2 bond: they saw him give ground | Two seasons of living together win it back; a man who would drag him out (1.5) can drop below it |
| The name | 0.25 | Fame falls by what a win of that kind adds | One won fight puts it back |
| A wound | 0.25 | One blood fewer in every fight for the rest of the season (at most 2) | It heals in winter; never below 2 blood |
| Kit | 0.20 | 150 sesterces from his savings, 225 from tesserarius up: a shield or helmet replaced from his pay | Half a year's savings for a miles; never more than he has |

Deductions from pay for arms and clothing are attested in Roman pay records. The sums here
are tuned, not sourced.

**The player sees it.** The fight's end line says which cost fell, as a Told line: "The lads
saw you give ground: their trust in you falls." The Soldier tab gains "Fighting experience":
fights fought and won in each kind, and what that experience gives.

## What will be measured

The same seeds before and after:
- **The gate.** Every SPEC target, story mode:
  - alive in 69 for the best policy: 60–80%
  - the trained man in his own kind: 75–80% won
  - the fame curve
  - the written lads alive: 30–50%
- **Drill:**
  - the share of fights where drill is the best style, for the generalist
  - drill everywhere against the policy's own styles
- **Moves** (`tools/_press.mjs`, scratch): press every exchange against the careful reader.
  The gap should widen a little; pressing should cost more.
- **What each cost does:** how often each falls in a career, and the inert check on each.

`RULES` rises to 3. Careers begun under rules 2 are refused with their reason. A rules-3
fixture is added. The golden set is rewritten.

## Measured (2026-12-09, built the same day)

The author's direction was the approval. Every number below compares the rules before and after
on the same seeds: 800 careers a policy (four backgrounds × 200 seeds), so survival is ±1.7 a
cell.

**Halving the style's learning from fights was taken back.**
- It was meant to stop drill staying the best style by being used. It did not: drill was the
  best style in 51% of the generalist's fights before and after.
- Drill's level at AD 50 fell from 3.4 to 2.7, against 1.9 for his best other style, but the
  ranking did not change.
- It cost the climber 7 points of survival and the moneymaker 9. Both grow drill in the
  field rather than in winter.

**The experience numbers were set** so that with the lost-fight costs off, every policy's
survival is within 3 points of before (mean gap 1.7). Experience changes who is strong where,
not how hard the game is. Candidates tried:

| per | read | power | style learning | Mean gap from before |
|---|---|---|---|---|
| 4 | 0.06 | 0.06 | halved | 4.4 |
| 4 | 0.06 | 0 | full | 2.1 |
| 5 | 0.06 | 0.03 | full | 1.9 |
| **6** | **0.06** | **0.04** | **full** | **1.7** |

**What a lost fight costs**, all four costs on against all off (same seeds, alive in 69 %):

| Policy | Costs off | Costs on | Cost |
|---|---|---|---|
| specialist | 74.4 | 72.9 | −1.5 |
| generalist | 70.3 | 67.9 | −2.4 |
| mates | 75.9 | 72.9 | −3.0 |
| loneblade | 72.5 | 69.5 | −3.0 |
| climber | 60.4 | 56.6 | −3.8 |
| quiet | 71.1 | 67.1 | −4.0 |
| moneymaker | 69.1 | 67.0 | −2.1 |

**Each cost, switched off alone.**
- Trust is the largest: 0.2 to 3.8 points of survival, through rescue. A man the lads no longer
  trust is dragged out less often.
- The wound is next: 0.9 to 4.5 points.
- Fame moves fame, not survival.
- Kit moves money, not survival.

A careful player meets about 2.4 trust costs, 2.1 fame, 2.1 wounds and 1.6 kit losses in a
career. A man pressing every exchange meets about 3.3, 2.8, 2.8 and 2.2.

**Moves** (the generalist, same seeds):
- Pressing every exchange: alive in 69 fell from 41.6% to 29.8%.
- The careful reader: from 73.5% to 69.3%.
- Losing now costs the man who does not read far more than the man who does.

**By background** (every policy pooled, 1,400 careers a background, ±1.2):

| Background | Before | After |
|---|---|---|
| Farmer | 73.1 | 70.4 |
| Gaul | 68.3 | 64.5 |
| Camp | 73.4 | 68.6 |
| Freedman | 70.4 | 67.3 |

No background is singled out.

**The checks.**
- **The gate** (`out/gate4.txt`, 5,600 careers in the main matrix): the best policy alive is
  72.0% (the knife specialist), inside the 60–80% target.
- **The written lads** (30–50%), centurion, equestrian and history changed still hold.
- **Tier 4 by 58** is down for the middling policies (the generalist from 64% to 49%): fame
  costs. The lone blade and the specialist still reach it.
- **The trained man in his own kind** wins 81.5–93.7%, as before (80.7–93.3%); the 75–80%
  target was already exceeded before this change.
- **`gate:check`**: deterministic; every run progressed; invariants hold (3,960 runs played
  twice).
- **The inert check**: experience by kind changes 522 of 560 end states, and the lost-fight
  cost 539 of 560.

**A standing fault, not new.** "The lone blade clearly lower than mates first" is marginal: the
gate shows 69.3 against 70.0. On the second seed set it was 75.0 against 75.6 before this
change and 69.5 against 72.9 after. The trust cost takes the same 3 points from both. It
stays open in KILLGATE.

`RULES` is 3. Careers begun under rules 2 (the author's playtest save among them) are refused
with their reason. `tests/fixtures/v1-rules3-save.json` is 115 answers in, past a way
question. The golden set is rewritten.
