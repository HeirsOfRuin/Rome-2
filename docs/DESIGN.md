# DESIGN: Martial and Victorious

Stage 3 of the game-building workflow: the Phase 0 proposal. It covers the stack, the
architecture, state, the content schema, saves, instruments, screens, the look, scope and the
build plan.

Status: **draft, for the author's approval** (2026-12-08). It builds on `SPEC.md`, which says
what the game is and records every decision in the author's words, and on `KILLGATE.md`, the
numbers model the rules below come from. Where this page and the SPEC disagree, the SPEC wins
and this page is wrong. The questions at the end (§14) need the author's answer before
Phase 1.

## 0. Decisions already made

From the SPEC's dated table. Not reopened here.

| Date | Decision |
|---|---|
| 2026-12-08 | A legionary of the Fourteenth (XIV Gemina), 43 to 69: Britain, four mission chapters abroad, Boudica, the year of four emperors |
| 2026-12-08 | Individual fights with narrative and sentiment, not a squad-tactics layer. Plausible exaggeration, no fantasy |
| 2026-12-08 | Individuality through styles, languages, contacts, wealth, land and the equestrian order |
| 2026-12-08 | History is the default; strong play can change who holds the throne in 69. Candidates: Otho, Vespasian, the patron. "Personally" means a part at the deciding moment |
| 2026-12-08 | Four mission chapters × two postings; four backgrounds; an unofficial household with real stakes |
| 2026-12-08 | Free reloads: death ends the run, but any save can be loaded, and loading gives new luck |
| 2026-12-08 | Pixel scenes from sources, as Vikingr and In the Trenches |
| 2026-12-08 | **Story mode first**: a trained man wins about 75–80% of the fights he is made for. Hardcore mode later (success 50% or less, no saves) |
| 2026-12-08 | The kill gate's answers: fights change kind halfway; always covering may tie selective covering; equestrian about 5%; the fame burden kept and shown on the posting screen; spear and horse are specialist roads and their postings say so |

## 1. Pillars

The SPEC's seven pillars (section 2), with what each means on screen:

1. **One man's life, told like a book.** Prose leads every screen. Numbers sit under it, never
   in place of it.
2. **Fights are personal.** Each exchange is one choice, and the screen names the man in front
   of him and the mate beside him.
3. **You become what you practise.** Every skill, style and language says on the Soldier tab
   what it opens. A skill that opens nothing is cut (the inert check).
4. **The section is the heart.** Seven names on every campaign screen; the dead stay dead.
5. **Fame is a burden.** The posting screen says what the section's name costs: harder
   postings and better enemies.
6. **Grounded.** Dates, places and institutions are checked before their chapter is written.
7. **Agency grows.** The choices widen with rank and fame: how he fights, then where they go,
   then whom they serve.

## 2. Stack

Shape C, the same as Knight of Adalia, Vikingr and In the Trenches, laid by game-scaffold and
game-narrative.

| Choice | Decision | Why |
|---|---|---|
| Language and build | TypeScript (strict) + Vite | Static files that run offline on any host. The career layer and the content need types |
| UI | Preact + `@preact/signals` | Small; the screens are separate components |
| Story engine | game-narrative's engine (Knight of Adalia's), unchanged, through a game module | Scenes, choices, checks, effects, text templates, pools, queued events, saves and save codes already exist and have carried three games |
| Career layer | The game's own pure modules in `src/game/career/`, ported from the kill-gate model | Fights, the section, fame, postings, winters, money and 69 are this game's rules, not the engine's |
| Content | YAML, compiled to one JSON bundle, checked by a Zod schema | Prose is easier to write in YAML; the validator, bot and tests read the same bundle |
| Tests | Vitest | |
| Deploy | GitHub Actions to Pages; an installable PWA, offline after the first load | Same workflow as the other games |
| Saves | localStorage slots, plus a text save code (`MVICT1.` + base64url of deflated JSON) | Same family as `KOAD1.`, `VIKR1.`, `TRENCH1.` |

**No calendar spike this time.** The engine counts time in seasons, four to a year, and this
game's turn is a season. In the Trenches proved the pattern for the date (the war layer owns
it, the engine's season count follows) and it carries over. The two time skips (53–55 and the
interlude, 61–68) move the season count forward in one step; a test holds that ages and
cooldowns come out right across both.

## 3. Architecture

Imports only go downward.

```
UI (Preact)  ->  facade (src/game/index.ts)  ->  career layer (src/game/career/, pure)
                                              ->  story engine (packages/engine, pure, unchanged)
                                              ->  content bundle (data)
   tools/ (validator, bot, measurement, text tools) call the facade and the career layer in Node
```

Each rule below comes from a game that paid for it:
- **Pure engine** (all games): `(content, state, input) -> new state`. No DOM, no clock and no
  `Math.random`. The RNG streams live in the save.
- **One resolver per kind of risk** (The Company, Vikingr). An exchange played by hand, by the
  bot and 50,000 times by the measurement kit all call the same `resolveExchange()`. The same
  holds for missions, wounds, envy and 69.
- **One derivation per number** (Silk Road, Cradle). The words under a move ("a sure read",
  "costs breath") come from the same function that resolves it.
- **The bot plays the game, not a model of it.** The kill-gate prototype is retired once the
  real engine reproduces its numbers (§9). In the Trenches got there character for character.
- **A step machine that stops at every decision** (In the Trenches). The kill gate's `play()`
  runs a career straight through. The port breaks it at each point where the player chooses:
  - each exchange's move
  - covering a mate
  - the style to turn to when a fight changes kind
  - each winter action
  - the posting
  - the household
  - buying in
  - the candidate in 69, and changing sides

  The seven policies answer the same questions the player does (game-building rule 7).

### Facade

```ts
newGame(content, { background, name, seed }): GameState
view(content, state): View   // season | fight | scene | winter | posting | sixty-nine | record
act(content, state, action): { state, result }
reseed(state, salt): GameState   // a load from a save gives new luck (§8)
```

### Modules

| Module | Responsibility | From | Phase |
|---|---|---|---|
| `packages/engine/*` | Scenes, choices, checks, conditions, effects, text, director, saves | game-narrative, unchanged | 1 |
| `career/data.ts` | Every tunable number (the kill gate's `data.js`, typed) | kill gate | 1 |
| `career/clock.ts` | Seasons, chapters, the date, the time skips, the engine's season count | new | 1 |
| `career/fight.ts` | Kinds, styles, `power()`, the matched enemy, reads, moves, `resolveExchange()`, the turn of kind, cover, covered back | kill gate `fight` | 1 |
| `career/wounds.ts` | Going down, rescue, lasting wounds, broken, age | kill gate `down` | 1 |
| `career/section.ts` | Seven named lads: bond, skill, losses, replacements, what they owe him | kill gate `ladsSeason` | 1 |
| `career/growth.ts` | Styles, skills, languages, training, rank and promotion, fame and its tiers | kill gate `grow`, `promote`, `addFame` | 1 |
| `career/postings.ts` | `postingOffers()`, objectives (official and real), what each posting needs, the fame burden in words | kill gate missions | 1 |
| `career/winter.ts` | Winter actions (two, three from immunis), money, trade, the household, the patron, envy | kill gate `winter` | 1 |
| `career/sixtynine.ts` | `impactOf()`, the candidates' thresholds, changing sides, the key fight | kill gate `finale` | 1 |
| `career/grade.ts` | Endings and the grade | kill gate `grade` | 1 |
| `career/policies.ts` | The seven kill-gate policies, as the bot | kill gate | 1 |
| `game/module.ts` | The engine's hooks: paths (`career.*`), effects, text variables, the date | new | 1 |
| `game/save.ts` | Save format, version, migrations, slots, `reseed` | game-narrative template | 1 |

## 4. Time

- **The turn is a season.** Spring to autumn is campaign: the orders play out as scenes.
  Winter is quarters: the winter actions.
- **Chapters** (SPEC section 3):

  | Chapter | Years | Seasons |
  |---|---|---|
  | Prologue | 42–43 | 4 |
  | 1. Britannia | 43–47 | about 16 |
  | 2–5. Two years each, the posting taken in each | 47–48, 49–50, 51–52, 56–59 | 8 to 12 each |
  | 6. The revolt | 60–61 | 6 |
  | Interlude | 61–68 | one sitting |
  | 7. The year of four emperors | 68–69 | 6 |

- **Time skips** are told, not played: 53–55 (one scene of garrison years) and the interlude.
  Each skip applies the career layer's quiet-season rules in bulk (age, pay, the lads' own
  lives), so a skip never changes the odds compared with playing the seasons.
- **Real dates** (the Medway, Mona, the battle against Boudica, Bedriacum, the fall of Rome in
  December 69) are fixed in `clock.ts` once checked (SPEC section 15).

## 5. The legionary: state

| Part | What | Shown as |
|---|---|---|
| Background | One of four; a starting language, a hometown skill, how fast each grows | Soldier tab |
| Styles | Drill, spear, knife, sling or bow, spatha from horseback (0–5); each level opens moves and reads | Soldier tab: the moves he has and the next one |
| Skills | Fieldcraft, swimming, engineering, medicine, letters, command, presence (0–5) | Soldier tab, each with what it opens |
| Languages | Latin; Greek, Celtic, Germanic, Aramaic at phrases, speaks or passes for a local | Soldier tab |
| Body | Lasting wounds (a bad knee, a weak shield arm), age; both lower his power | Soldier tab, in words |
| Rank | Miles, immunis, tesserarius, optio, centurion, primus pilus; what the next step needs | Header; Soldier tab |
| Fame | The section's name, in five tiers; the fame burden | Header (tier in words); the posting screen |
| The section | Seven lads: name, bond, skill, alive; who owes him; three written in full | Section tab |
| Patrons and contacts | Favour with each patron; contacts by place, and the candidate each matters to | Contacts tab |
| Money | Purse, savings with the standards, land, progress toward the census | Household tab |
| The household | The woman (or women), the children, where they are, whether money keeps them | Household tab |

## 6. The systems (rules of record: `prototypes/killgate/`, ported in Phase 1)

### 6.1 The fight

A fight is a scene of 3 to 5 exchanges. Each exchange is one screen and one choice.

**What he sees.** The kind of fight in words ("the line", "close work in a crowd"), the man
in front of him, and his own state as marks:
- blood: 4, a fifth for some farmers
- breath: 3
- footing: −3 to +3; at +3 the enemy breaks

**His moves** are his style's: press and guard at first, feint from level 2, and the style's
own move at level 4, once a fight. Press beats feint, feint beats guard, guard beats press.
Each button says what the move does and costs, not what will happen ("Press: drive him back;
costs breath").

**The read.** Before each exchange he reads the enemy's next move. How well depends on
experience, his level in the style, fieldcraft in a skirmish and the other styles he knows,
capped at 65% (story mode). The read is shown in three strengths:

| Read | Shown as | Means |
|---|---|---|
| Sure | "He will press." | The enemy's move |
| Likely | "He'll likely press." | The enemy's move about two times in three |
| One of two | "Press or feint." | One of these two |

The kill gate's bot plays a sure read perfectly and otherwise picks blind. A player uses
"likely" and "one of two" better than blind, so **the measured win rates are a floor for a
careful player**. Phase 1 adds a reader bot that plays the three strengths as a person would,
and the gate reports both (§14, question 3).

**Chance moves numbers, about ±15%, on both sides.** It never decides which move beats which.
The enemy is matched to him: a trained man is sent against trained men (the enemy closes 70%
of the gap).

**When the fight changes kind** (a quarter of fights, once, halfway), the screen says so ("The
line has broken. It is close work now.") and offers the styles he knows at level 2 or better.
A man with one style fights on in it.

**Covering a mate.** In the line and in close work, a mate is in danger in about two fights
in five. That exchange's screen names him and offers *cover him*:
- **Cost:** half the time, a wound (two in close work), and always a step of ground.
- **Return:** the bond grows. A lad with bond 1.5 or more can drag him out when he goes down.
  A lad with bond 2 or more can take a blow for him.

The choice is the player's every time. There is no setting for it.

**Going down** is not always death. The chance depends on the kind of fight and the danger,
and it shrinks with each lad near enough to drag him out. A man who survives can still take a
lasting wound, and enough of those end his service.

**Key fights are written.** About 25 named fights (the Medway crossing, Gannascus, the
Gorneae gate, the last battle in 61, Bedriacum) have their own prose for each exchange. Every
other fight is told from fragments by kind, style, move and outcome (§7).

### 6.2 The section

Seven lads. Three are written with arcs (a mentor, a rival, a friend), and four are generated
from the background's name pools. A replacement is a stranger and a green one. Their skill
grows with the fights they survive; their bond with him grows when he covers them or tends
them in winter, and falls when he leaves them uncovered. Bond is capped at 3. When his service
ends by any road, the section's end is told.

### 6.3 Growth: styles, skills, rank, fame

- **Training** happens in fights (the style he fought in), in winter (one action a skill), and
  through postings (a language where it is spoken, a style where it is taught).
- **Promotion** needs a skill or style at a level, favour, and a vacancy (a field promotion
  after a hard fight). The requirements for the next rank are on the Soldier tab.
- **Fame tiers** change who calls on the section. Tier 3 opens the missions and tier 4
  insertion into other units. Tier 5 comes only in chapter 7. Tier 3 never comes before 47,
  and tier 4 comes by 58 for strong play (KILLGATE).
- **The fame burden.** Every point of fame makes enemies stronger (1/190 a point) and postings
  harder. Fame is the biggest late killer, by the author's choice: "fame comes with glory!
  And hard work that doesn tlet you rest".

### 6.4 Postings and missions

At the start of chapters 2–5 the patrons offer two postings. **The posting screen** shows
these for each:
- the patron and why he asks for them
- the official objective
- **what it will need**, each marked as one he has, one he is near or one he lacks:
  - the kinds of fight it brings, and so the styles that suit them
  - the skills and languages its objective reads

  For example: "Mounted fights: you ride with an allied cavalry wing. Spear or horse." The
  Bosporus and Artaxata postings, the ones with mounted fights, say so, by the author's
  decision.
- the danger, in words
- **the fame burden**, in a line of its own: "Your name reached the governor. They will send
  you where the enemy is best: harder fights than a section without a name would see."

The real objective is revealed inside the mission. It is scored from his styles, skills,
languages and the section (`objectiveScore()`). A met objective brings fame, favour and the
contact for 69; a failed one costs favour, and in Rome (48) and Gorneae (51) it can disgrace
him.

### 6.5 Winter

Two actions a winter, three from immunis (the exemption from fatigues):
- train a style or skill
- learn a language (faster with a teacher)
- tend to a lad
- court a patron
- write to a contact
- trade (once a winter, on postings that allow it)
- see the household
- bank or spend money

A quiet winter takes one tap: "As last winter". Envy arrives here: jealous officers cost
favour first, and only a man with no patron left can be disgraced by them.

### 6.6 Money, household, land, the equestrian order

One money chokepoint writes a ledger, and a test holds purse plus savings equal to the ledger.
The rest:
- **Savings with the standards** are lost if the standard is lost.
- **The household** costs money each winter. A posting abroad can leave them behind. Danger
  reaches them in 60 if they are at Camulodunum.
- **The census** shows as progress on the Household tab. **Buying in** needs the wealth and a
  patron's word, and costs bond with the lads, as the SPEC says.
- **Equestrian by 69** is about 5% of runs (accepted): about 14% by rank for a climber, about
  16% by wealth for a moneymaker.

### 6.7 The year 69

- **The candidate.** The section chooses Otho, Vespasian or the patron, and can change sides
  while there is time.
- **Impact.** `impactOf()` sums what the career built: fame, veterans alive, rank, the
  contacts that matter to that candidate, presence and command, the key fight, and the
  patron's favour.
- **Thresholds.** Otho needs 8.5 and the patron 12 (KILLGATE). Below the threshold, history
  holds.
- **On screen.** The Contacts tab shows each part in words and a band: "not yet enough to
  turn a battle", "enough, if the day goes well". It never shows the number (§14, question 4).

### 6.8 Endings and the grade

The kill gate's grade, accepted as set for now: alive and in what state, rank and decorations,
lads alive, household, wealth, land, equestrian status, contacts and favour, and 69. Endings:
- alive at the end of 69 (by road and candidate)
- discharged with land
- broken
- disgraced (by cause)
- killed (by where and how)

Each ending has its own text and the record screen.

## 7. Content

### 7.1 What is authored

| Content | Count | Words (estimate) |
|---|---|---|
| Prologue, per background | 4 | 12,000 |
| Chapter 1, Britannia (shared) | The landings, the Medway, the Thames, Camulodunum, the push west, the detachment | 18,000 |
| Postings | 8 × about 8,000 | 64,000 |
| Chapter 6, the revolt | Rumours, the return, Mona, the march, the battle | 15,000 |
| The 53–55 skip and the interlude | 2 | 6,000 |
| Chapter 7 | A shared opening plus three roads | 28,000 |
| Key fights, written by exchange | About 25 × 600 | 15,000 |
| Fight fragments | 5 kinds × 5 styles × 4 moves × 3 outcomes, about 300 × 25 | 7,500 |
| Season duties (a deck, by place and year) | About 100 | 15,000 |
| Winter, the lads' arcs, the household, patrons, contacts | | 25,000 |
| Endings | About 30 | 9,000 |
| **Total** | | **about 215,000** |

That is nearly twice In the Trenches and about 60% of Knight of Adalia's target. The prose,
not the code, is the budget (§12).

### 7.2 Schema additions (on the engine's scene format)

The engine's scenes, choices, checks and effects, plus the game's own effects and fields. A
key fight:

```yaml
- id: medway_crossing
  chapter: c1_britannia
  kind: spine
  fight: { kind: line, danger: 1.2, turns: close, name: "the Medway" }  # the resolver reads this
  text: |
    The river is wider than the centurion said. {mentor.name} is at your shoulder, water to
    the chest, shield up. [if section.alive < 7]There were seven of you on the bank.[/if]
  exchanges:                  # optional per-exchange prose; fragments fill any gap
    - at: 1
      text: A Briton comes down the bank at you, spear first.
    - at: turn
      text: The line breaks on the far bank. It is every man for himself in the reeds.
  after:
    won: medway_far_bank
    decisive: medway_far_bank_noticed   # fame, and the legate's eye
    lost: medway_dragged_back
    down: medway_down
```

The moves are not written in the scene: the career layer offers his style's moves, and the
screen labels them. Writers supply the fight's setting and its turning points, not its maths.

Game effects:
- `fight`, `posting`, `objective`, `cover`
- `fame`, `favour`, `contact`
- `train`, `language`, `promote`, `wound`
- `money`, `household`, `buy_in`
- `candidate`, `switch`, `end`

Game paths:
- `career.rank`, `career.fame_tier`, `career.style.<s>`, `career.skill.<k>`, `career.lang.<l>`
- `career.lasting`, `career.age`, `career.money`, `career.household.*`, `career.patron.favour`,
  `career.contact.<id>`
- `section.alive`, `section.<id>.alive`, `section.<id>.bond`, plus `mentor.*`, `rival.*`,
  `friend.*` for the written lads

Every flag set is read by something later, or it is listed as flavour in its frame.

### 7.3 Continuity

`content/continuity.yaml` from day one. It holds that:
- the dead are never named alive
- ranks and titles in text come from state
- a lad left behind on a posting is not in its scenes
- *Martia Victrix* is never named before 61
- Corbulo is alive until 67
- the children's ages come from their birth season

`continuity --strict` and `scan --strict` run in `npm run check`.

## 8. Saves

- Key `martial-victorious.save.v1`; the payload carries `v`; a migration chain; a fixture from
  every shipped version, loaded and played on in tests.
- **Slots:** an autosave at the start of every season and before every key fight, plus three
  manual slots. Text save code `MVICT1.`; a file download too.
- RNG streams in the save (fight, section, career, mission, finale, money, home), as in the
  kill gate.
- **Loading gives new luck** (SPEC, free reloads). The engine stays pure: loading calls
  `reseed(state, salt)`, where the salt counts the loads of that save. A loaded save replays
  its decisions with fresh rolls; the same save loaded the same number of times is the same
  game, so a bug can be replayed.
- **Hardcore mode** (later): one slot, deleted at death, no reseed. Its own frame.
- A scene id that no longer exists falls back to the chapter's checkpoint, with a journal
  line.

## 9. Instruments

| Tool | Question | Must assert |
|---|---|---|
| `npm run validate` | Does every link, flag, condition and text resolve? | Every fight scene names a kind the resolver knows; every flag is read |
| `npm run bot` | Do the seven kill-gate policies play every background to an ending? | Progress every season; no softlock; every ending reachable |
| `sim/adapter.js` + game-measure (`npm run gate`) | The KILLGATE tables from the real engine | **Identical** to the prototype on the same seeds before it is retired (In the Trenches did it) |
| Reader bot | How far a careful player beats the measured floor | Story mode's 75–80% still holds for a player who reads well, or the gap is reported |
| `npm run choices`, `styles`, `skills` | Every move, winter action and posting best somewhere; no style, skill or language inert | Same claims as the kill gate |
| Render scan, continuity, style lint, choice audit | Leaked tokens; the dead speaking; banned phrases; hollow choices | Clean (`--strict`) |
| Smoke test at 390 px | Does every screen render on a phone? | No overflow; screenshots looked at |
| Save fixtures | Does an old save still load and play? | Every shipped version |

## 10. Screens

Phone first; every screen tested at 390 px. Every number shown comes from the career layer.

| Screen | Content |
|---|---|
| **The season** | Chapter, date and place; the orders in a line; the scene; the section as seven marks |
| **Scene** | The engine's prose column for events, letters, the lads' arcs and the household |
| **Fight exchange** | The pixel scene; the kind of fight in words; blood, breath and footing as marks; the read; his moves as buttons with what each does and costs; *cover him* when a mate is in danger, naming him; the style choice when the fight changes kind |
| **Winter** | The actions left this winter, each saying what it gives; "As last winter" |
| **Posting offer** | Two postings side by side: the patron, the official objective, what it needs (has / near / lacks), the danger in words, the fame burden line |
| **The section** | Seven names: alive, wounded, gone; bond in words ("would drag you out"); the three written lads first |
| **The soldier** | Styles with their moves and the next one; skills and languages with what each opens; rank and what the next needs; lasting wounds; fame tier and its burden |
| **Household** | Purse, savings with the standards, the household and where it is, land, the census |
| **Contacts** | Patrons and favour; contacts by place; in 69, each candidate's band |
| **The record** | How it ended, the grade and its parts, which lads lived, what became of the household |

**Every empty or locked state says why** (failure F35). For example: "No third winter action:
an immunis is excused fatigues; you are a miles." Or: "The Bosporus posting brings mounted
fights. You have trained neither spear nor horse."

## 11. Look and art

**Pixel scenes, as Vikingr and In the Trenches** (decided 2026-12-08). A source image per key
scene is converted by a committed tool (Vikingr's `tools/art.ts`, copied) to wide pixel art
in one fixed master palette, with no dithering. Sources are kept in `art/src/`, and every key
has a code-drawn fallback, so missing art never blocks the game. Animation is done in code
over the stills:
- palette cycling for torches, fires and water
- sprite loops
- particles for dust, rain, smoke and sling stones

Reduced motion is respected.

**Palette (proposal, settled at calibration): "Martia".** Madder red (tunics, shields),
bronze, iron grey, ochre, olive, limestone, a cold Channel grey-green for Britain, and the
warmer dust and stone of the East for the mission chapters. It must not look like Vikingr's
Runestone, Knight of Adalia's brown and burgundy, or In the Trenches' Field Service khaki.

**Sources.** There are no photographs of the period:
- photographs of the real places (the Medway, Mona, Artaxata's plain) and of museum objects,
  with each image's rights checked
- generated images that follow a shot list (`docs/ART.md`, written in Phase 2)

The shot list carries the period details:
- the curved rectangular scutum
- the Imperial Gallic helmet
- segmented armour and mail both in use in 43
- caligae
- no stirrups: the four-horned saddle
- the auxiliaries' oval shields

Reenactors' photographs need their permission, so they are left out unless it is given.

**About 40 key images:**
- the prologue × 4
- chapter 1 × 6
- the postings × 8 × 2
- the revolt × 5
- chapter 7 × 6
- the title, a winter camp, the household

## 12. Scope and risks

1. **Prose is the budget: about 215,000 words**, the second-largest workshop game. It is
   contained by:
   - shared chapters 1, 6 and 7
   - fight fragments instead of written fights, except about 25 key ones
   - the season-duty deck
   - generated lads beside the three written ones

   **The pushback:** build the *spine* first (§13), one posting per mission chapter, so the
   game is playable end to end before the second postings are written. A half-built game is
   then a shorter game, not a broken one.
2. **The fight prose is the hardest writing.** Fragments are the risk: 300 short pieces that
   must not repeat to the ear over 26 years. Calibration (Phase 2) writes one key fight and
   one kind's fragments in full before any more are written.
3. **Historical accuracy is a constraint.** Every date, place and institution in SPEC
   section 15 is checked against sources before its chapter is written. Sources go in
   `docs/HISTORY.md`. Until then, numbers are marked "tuned, not sourced".
4. **Distance from the novels.** No Macro, no Cato, no plots from the books, no imperial
   secretary running spies, no Vitellius as nemesis (SPEC section 1). A check before each
   chapter's frame is approved.
5. **Two models drift.** The kill gate is retired once the real engine reproduces it.
6. **Kill-gate issues carried forward:**
   - the generalist is best nowhere
   - the backgrounds are level only when pooled
   - story mode moves deaths into "broken" (10–19%)

   Each is re-measured at the slice and at every chapter.
7. **The reader bot may show the game is easier than measured.** If a careful player wins
   well above 80%, the read words are retuned, not the enemy (§14, question 3).
8. **Scope held back:** hardcore mode; a non-citizen auxiliary start; any campaign map; women
   as soldiers. Each is a backlog line, not a plan.

## 13. Build plan

### Phase 1: engine and instruments (no real prose)
- `init.mjs --shape=C`, then game-narrative `install.mjs`; the Pages workflow and the PWA.
- The career layer ported from the kill gate as a step machine; the game module; placeholder
  scenes for every decision (exchange, cover, turn, winter, posting, household, buy-in, 69);
  the seven policies as the bot; the reader bot.
- `sim/adapter.js`; the gate, choices, styles and skills configs.
- Saves: slots, `reseed`, the save code, the first fixture.

**Exit:**
- `npm run gate` reproduces `KILLGATE.md`'s 5,600-run matrix identically on the same seeds
- the bot plays 50,000 careers with no stalls
- `npm run check` green
- installs on a phone

### Phase 2: calibration
- One key fight written in full: the Medway crossing, in the line, turning to close work.
- One kind's fight fragments in full (the line).
- One winter; the first posting offer (Gannascus or Messalina) with real text.
- A style tile (palette, type, the fight screen) and two pixel scenes from sources.

**Exit:** the author's verdict on voice, look, screen density, the read words and the number
of choices in a fight.

### Phase 3: the vertical slice
- **The prologue and chapter 1 for the townsman from southern Gaul**, 42 to 47: enlistment,
  the beach, the Medway, the Thames, Camulodunum, the push west, the detachment and the first
  posting offer.
- **Why the Gaul:** he is the weakest background in the kill gate (59.2% alive, grade 53.4,
  pooled), so building him first forces his strength to be found. In the Trenches did the
  same with its mill town.
- The three written lads; the household thread begun; all five kinds of fight met at least
  once.

**Exit:** the author plays it and wants chapter 2; the bot runs 2,000 slices with no
softlocks; the backgrounds and the generalist re-measured.

### Phase 4 onward: the breadth loop
1. **The spine.** One posting per chapter in 2–5, then chapter 6, the interlude and
   chapter 7's three roads. The game is playable from 42 to 69.
2. **The second postings**, then the other three backgrounds' prologues.

Each goes through frame, approve, build, measure, playtest. `FRAME-sixtynine.md` fixes the
patron, the thresholds and the side-switching before chapter 7 is written.

### Later: hardcore mode
Its own frame and its own targets (success 50% or less, no saves), measured with its own
gate run. It starts from the switches the kill gate named: `ENEMY.match`, `FIGHT.readCap`,
`DOWN.death`.

### Release
game-release: the itch kit and the Pages link.

## 14. Open questions for the author

Each has a recommendation. Answer "yes to all" or change any.

1. **The slice is the townsman from southern Gaul, 42–47.** He is the weakest background
   pooled. The alternatives are the camp-born son, the strongest, which is easiest to make
   feel good, or the farmer, the most typical recruit. *Recommended: the Gaul.*
2. **The spine first:** one posting per mission chapter, playable to 69, before the second
   postings are written. *Recommended: yes.* The alternative writes each chapter's pair
   together, which gives richer chapters sooner but no ending for months.
3. **The read words and the reader bot.** A careful player uses "likely" and "one of two"
   better than the kill gate's bot does, so story mode may play easier than 75–80%.
   *Recommended:* measure it with a reader bot in Phase 1. If a careful player wins more than
   80%, weaken the reads (more "one of two", fewer "sure"), not the enemy. The fights stay
   readable, and their difficulty lives in what he can see.
4. **69 shown as bands, not numbers.** The Contacts tab shows each part of the section's
   impact in words, and a band for each candidate ("not yet enough to turn a battle"), never
   the threshold. *Recommended: bands.* Exact numbers would turn the end of a life into a
   checklist.
5. **Saves:** an autosave every season and before every key fight, plus three manual slots;
   loading gives new luck. *Recommended: yes.*
