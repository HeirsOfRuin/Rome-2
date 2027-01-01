# DESIGN: Martial and Victorious

Stage 3 of the game-building workflow: the Phase 0 proposal. It covers the stack, the
architecture, state, the content schema, saves, instruments, screens, the look, scope and the
build plan.

Status: **approved** (2026-12-09): "Yes I agree with your recommendations." The author set
the prose budget at 400,000–450,000 words, with branching ways through the missions and
story threads off the main line (§7). It builds on `SPEC.md`, which says what the game is
and records every decision in the author's words, and on `KILLGATE.md`, the numbers model
the rules below come from. Where this page and the SPEC disagree, the SPEC wins and this
page is wrong.

Phase 1 (engine and instruments) was built on 2026-12-09: see **As built** at the end.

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
| 2026-12-09 | This design approved, with its five recommendations: the Gaul slice, the spine first, the reader bot, bands for 69, the save slots |
| 2026-12-09 | Six named men: three from the start, three more who may join after the first fall. Every man has a name; the others share scenes and have a voice (§6.2) |
| 2026-12-09 | Prose budget 400,000–450,000 words, with several ways through each mission and story threads off the main line, opened by contacts, the household, the section and the patrons |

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
it, the engine's season count follows) and it carries over. The quiet years' time skip (63–65, since rules 24)
moves the season count forward a year at a time (the garrison years, 53–56, are played: SPEC
2026-12-23); a test holds that ages and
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
  | 2–5. Two years each, the posting taken in each | 47–48, 49–50, 51–52, 57–59 | 8 to 12 each |
  | The garrison years (played) | 53–56 | about 60 questions |
  | 6. The revolt | 60–61 | 6 |
  | The quiet years (rules 24) | 62–67 | 62, 66 and 67 played; 63–65 told |
  | 7. The year of four emperors | 68–69 | 6 |

- **Time skips** are told, not played: 63–65. (Until 2026-12-23 this said 53–55 too, as
  "one scene of garrison years"; the timeline played them as four seasons from the first, and the
  author kept that: "4 played seasons". FRAME-garrison.)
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
| The section | Seven men: name, bond, skill, alive, the year he joined; a voice for each man who is not a named man; who owes him; the fallen | Section tab |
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
his experience of this kind of fight, his level in the style, fieldcraft in a skirmish and the
other styles he knows, capped at 65% (story mode). Experience in a kind also adds a little to
his strength in it, whatever his style (`FRAME-experience-and-loss.md`, 2026-12-09). The read is
shown in three strengths:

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

**A lost fight** he walks away from costs one thing, drawn: the lads' trust, the section's
name, a wound that stays the season, or kit stopped from his pay. It is felt, never crippling:
3 to 4 points of survival over a career (`FRAME-experience-and-loss.md`, 2026-12-09).

**Going down** is not always death. The chance depends on the kind of fight and the danger,
and it shrinks with each lad near enough to drag him out. A man who survives can still take a
lasting wound, and enough of those end his service.

**Key fights are written.** About 25 named fights (the Medway crossing, Gannascus, the
Gorneae gate, the last battle in 61, Bedriacum) have their own prose for each exchange. Every
other fight is told from fragments by kind, style, move and outcome (§7).

### 6.2 The section

Seven men, and every one has a name (the author, 2026-12-09). **The named men** have stories
of their own:
- **Three from the start**, written with arcs: Celer the veteran (the `mentor`), Varro the rival,
  Kaeso the friend (the author, 2026-12-15; `names.ts` `NAMED_PART`).
- **Three who may join later.** Each of the first three to fall makes room for one. He joins
  at a replacement at least a year after that death, one a winter, in a fixed order. Measured
  over 5,600 careers (seven policies, four backgrounds, 200 seeds each): the first newcomer
  joins in 84.5% of runs (median year 52), the second in 51.9% (57), the third in 14.7% (60).
  All three of the first named men fall in 22.3% of runs, so newcomers who waited for all
  three would be seen in at most a fifth of runs.

**The other men** are generated: a name and a **voice** (the joker, the grumbler, the old
hand and nine more) that the shared scenes speak through. No two living men share a name, and
a dead man's name is not reused while the pool lasts. Names and voices are drawn from their
own stream (`names`), which no rule reads; they are placeholders, and the pools by
background come with the prose. A replacement is a stranger and a green one.

Who a man is does not touch the rules yet: the grade's "written lad" and the bots' cover and
tend choices read only the first three. Whether the later named men count with them is
question 7 in `FRAME-ways-and-threads.md`, to be settled with the next gate run.

Every man's skill grows with the fights he survives; his bond grows when he is covered or tended
in winter, and falls when he is left uncovered. Bond is capped at 3. When his service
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

The real objective is revealed inside the mission. **It can be reached three ways** (§7.2):
- by force
- by craft (languages, fieldcraft, letters)
- through people (a contact, the patron, a lad's own link)

Each way is scored from the styles, skills, languages, contacts and lads it reads
(`objectiveScore(s, id, way)`, an extension of the kill gate's single score). A met objective
brings fame, favour and the contact for 69. A failed one costs favour, and in Rome (48) and
Gorneae (51) it can disgrace him.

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

**Budget: 400,000–450,000 words** (the author, 2026-12-09). It is planned at about 420,000,
which leaves the top of the range for what playtesting asks for. That is the same order as
Knight of Adalia's target (400,000–500,000), and three and a half times In the Trenches.

**The main line** (every run, or one of its roads):

| Content | Count | Words |
|---|---|---|
| Prologue, per background | 4 × 5,000 | 20,000 |
| Chapter 1, Britannia (shared) | The landings, the Medway, the Thames, Camulodunum, the push west, the detachment | 28,000 |
| Postings | 8 × 16,000: the frame 5,000, three ways 3,000 each, the climax and aftermath 2,000 | 128,000 |
| Chapter 6, the revolt | Rumours, the return, Mona, the march, the battle | 24,000 |
| The garrison years 53–56 (FRAME-garrison) and the interlude | 2 | 13,000 |
| Chapter 7 | A shared opening 8,000, three roads × 14,000, changing sides 4,000 | 54,000 |
| Key fights, written by exchange | About 30 × 600 | 18,000 |
| Fight fragments | 5 kinds × 5 styles × 4 moves × 3 outcomes, with variants | 10,000 |
| Season duties (a deck, by place and year) | About 120 | 15,000 |
| Endings | About 36 | 12,500 |
| **Main line** | | **about 318,000** |

**The threads** (opened by what he builds; §7.2):

| Thread | Count | Words |
|---|---|---|
| Contacts | 8 contacts × 5 scenes, from first meeting to 69 | 24,000 |
| The household | 3 women he may take up with, 5 scenes each; the children, from birth to grown | 26,000 |
| The section | The first 3 named men × 8 scenes; bond scenes for the other men (about 40) | 28,000 |
| The later named men | 3 men who join after the first fall: 6, 5 and 4 scenes, by how often each is met (84%, 52%, 15% of runs) | 9,000 |
| Voices | Lines for each voice in the shared scenes (12 voices) | 4,000 |
| The patrons | The original patron, Corbulo, a rival patron: 6 scenes each | 14,000 |
| Winter scenes not in a thread | | 10,000 |
| **Threads** | | **about 115,000** |

**Total: about 433,000**, inside the 400,000–450,000 budget with 17,000 to spare (the six
named men, 2026-12-09, added 13,000 to the 420,000 first planned).

**What one run reads.** A run sees one background, four postings each by one way, one road in
69, and the threads it opened. That is about 150,000–180,000 words, a long novel, and less
than half of what is written. The rest is the second, third and fourth lives.

### 7.2 Branching: branch and bottleneck

The author's words: "a few branching ways plays can achieve missions and off branch story
options depending on contacts, woman/child choices, section relationship building, patron
relationship building". Two kinds of branch, each with one rule that keeps the writing
finite:

**1. Ways through a mission.** Each posting's objective can be reached three ways (§6.4):
- by force
- by craft
- through people

The way is chosen inside the mission, from the ways he can take. A way he cannot take says
why: "You have no one in Jerusalem who would open a door."
- **The rule:** every way rejoins at the posting's climax. What differs afterwards lives in
  state (fame, favour, a contact made or burned, a lad's bond, a flag), not in parallel text
  for the rest of the game.
- **The measurement:** each way must be best for some builds and some section, never best
  for all (`npm run choices`). A way that is best for every build is cut or retuned.

**2. Threads off the main line.** Short arcs of 4 to 8 scenes, opened by what he has built:

| Thread | Opened by | Pays off in |
|---|---|---|
| Contacts | Meeting a man on a posting and keeping him (a met objective, a favour, a winter letter) | A way through a later mission; impact in 69; a rescue from disgrace |
| The household | Taking up with a woman (three possible over the career, in Britain, on the Rhine and in the East); the children he has with her | Winters; Camulodunum in 60; a grown son or daughter in 69 |
| The section | Bond with a named man at 2 or more; his own want or grudge. A later named man's thread opens when he joins | A lad's own way through a mission; who stands with him in 69; who lives |
| The patrons | Favour with the original patron, Corbulo or a rival | The posting offers; protection from envy; the patron's road in 69 |

- **The rule:** a thread's scenes queue in winters and quiet seasons (the engine's queued
  events), never in the middle of a mission's climax. A thread never branches more than two
  deep. Its ending is one of a few states the main line reads (alive, estranged, dead,
  owed).
- **The measurement:** a reach report. Over the bot's runs, every thread scene must be
  reached by some policy, and no thread can be reached by all of them. A scene no policy
  reaches is a dead branch, and the validator fails it.

**These change the numbers, so they are built after the port.** Phase 1 reproduces the kill
gate exactly first. The ways and the threads' effects then go into the career layer through
a frame (`FRAME-ways-and-threads.md`), and the gate is re-run against the SPEC targets.

### 7.3 Schema additions (on the engine's scene format)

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
  `friend.*` for the first named men and `named4.*` to `named6.*` (placeholder ids) for the
  later three; `career.named` (the named men alive); `{voice:<voice>}` picks the living man
  with that voice for a shared scene's line, or skips the line

Every flag set is read by something later, or it is listed as flavour in its frame.

A way through a mission, and a thread scene:

```yaml
- id: cumanus_way_people
  chapter: c4_cumanus
  way: people                       # objectiveScore(s, 'cumanus', 'people')
  requires: "career.contact.judaea >= 1 or friend.lang.aramaic >= 2"
  locked_text: You know no one in the Temple courts who would talk to a soldier.
  text: ...
  next: cumanus_climax              # every way rejoins here

- id: thread_wife_britain_3
  thread: { id: wife_britain, step: 3 }
  queue: winter                     # never inside a mission's climax
  requires: "career.household.wife_britain.alive and career.posted_abroad"
  text: ...
```

### 7.4 Continuity

`content/continuity.yaml` from day one. It holds that:
- the dead are never named alive
- a later named man is not named before he joins, and the fallen are not spoken of as present
- ranks and titles in text come from state
- a lad left behind on a posting is not in its scenes
- *Martia Victrix* is never named before the winter of 60 (61 until rules 22 moved the battle)
- Corbulo is alive until 67
- the children's ages come from their birth season
- a woman he left, or who left him, is not spoken of as his
- a contact burned on one posting does not greet him warmly on the next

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
| `npm run choices`, `styles`, `skills` | Every move, winter action, posting and way through a mission best somewhere; no style, skill or language inert | Same claims as the kill gate |
| Reach report | Is every thread scene reached by some play, and no thread by all? | No dead branch; no thread every run takes |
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
| **The section** | Seven names: the named men first, then each other man with his voice; alive, wounded, gone; bond in words ("would drag you out"); the year he joined; the fallen |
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
in one fixed master palette, with no dithering. Sources are kept in `art/src/` (as JPEG at quality 92: a generated 3 MB PNG is 0.5 MB, and the 400 × 160 conversion is the same to the colour count), and every key
has a code-drawn fallback, so missing art never blocks the game. Animation is done in code
over the stills:
- palette cycling for torches, fires and water
- sprite loops
- particles for dust, rain, smoke and sling stones

Reduced motion is respected.

**The screens: "Caeruleum"** (decided 2026-12-09, built in `src/ui/styles.css`). This replaces
the "Martia" proposal, which led with madder red. Nearly every sibling game also leads with red:
Imperator #C8102E, Middle Sea's vermilion #B8432F, Vikingr's rune red #b3352a, Knight of
Adalia's #7a2e1d, and this game's own first screens #8e2a1e. Caeruleum leads with Egyptian
blue, the pigment the Romans made rather than dug.

| Token | Hex | Use |
|---|---|---|
| marble | #ECEBE6 | the ground (Luna marble) |
| slab | #F8F7F3 | cards and buttons |
| vein | #D3D0C7 | rules and borders |
| ink | #1C1F23 | text (carbon ink) |
| ink-2 | #5B6169 | quiet text |
| caeruleum | #1F5F86 | identity: the primary button, the active tab, the card rule, the icon field |
| aes (bronze) | #84622E | ornament: numerals, heading rules, the tablet's ears |
| minium (red lead) | #B23A22 | interpuncts and alarms only |
| verdigris | #3B7D6E | good news |

What is borrowed from Borrowed Crowns (Middle Sea) is its method, not its look. The method:
- one material for the whole screen
- colours named for period pigments, and used sparingly
- small capitals over a serif
- thin ruled ledgers with dotted rows
- a little motion, with reduced motion respected

The accents are period ones:
- a tabula ansata, the dovetailed inscription tablet, on the title and the icon
- interpuncts between words (LEG·XIIII·GEMINA)
- inscriptional capitals: Marcellus and Marcellus SC
- Roman numerals before the choices

Prose is set in Spectral. The fonts are self-hosted, so they work offline.

The motion:
- each scene, page and tab rises 8px and fades in over 0.26 s
- the active tab's bar slides in
- hover is used only on devices that hover; a tapped phone button keeps `:hover` and showed the wrong tab colour

**Night: "Vigilia"** (decided 2026-12-09, built the same day). Vigilia is the watch kept through
the night: the same inscription, read by lamplight. The ground is Egyptian blue gone to shadow.
It is not soot (Vikingr #111213), and not the scaffold's brown-black (#17130f), which was this
game's first background.

| Token | Day | Night |
|---|---|---|
| ground | #ECEBE6 | #121A21 |
| slab | #F8F7F3 | #19232C |
| ink | #1C1F23 | #E4E2DA (the marble, now the letters) |
| ink-2 | #5B6169 | #9AA4AE |
| caeruleum (lines, active tab) | #1F5F86 | #78B0D6 |
| primary fill | #1F5F86 | #2A6A93 |
| bronze | #84622E | #C49A5A |
| red lead | #B23A22 | #E06A4C |

Bronze and red lead are ground lighter at night, because a dark ground eats a dark pigment. A
faint bronze lamp glow falls from the top of the screen. Every text pair passes WCAG AA in both
looks:
- ink on the ground: 13.9:1 by day, 13.5:1 at night
- quiet text: 5.2:1 and 6.9:1
- bronze numerals: at least 4.7:1

How it switches:
- **Day, Night or Device**, under the Menu's "The screen". Device is the default and follows
  the phone, including a phone that turns to night at sunset.
- The choice is a preference, not part of a save. It lives under
  `martial-victorious.look.v1`; losing it costs only the choice.
- `index.html` sets `<html data-look>` before the first paint, so a night phone never flashes
  the marble screen. `src/ui/look.js` keeps it current after that, and sets the browser bar's
  colour.
- The manifest's splash colour stays marble, because a manifest cannot carry two colours.

**The pixel-art master palette (settled at calibration)** must sit inside Caeruleum. The rules:
- Egyptian blue and bronze carry the period colour
- marble and limestone are the light
- iron grey, ochre, olive and a cold Channel grey-green for Britain
- the warmer dust and stone of the East for the mission chapters
- madder red is kept to tunics and shields, small in the frame

It must not look like Vikingr's Runestone, Knight of Adalia's brown and burgundy, or In the
Trenches' Field Service khaki. The art is the same at night: Vigilia changes the frame around a
picture, not the picture.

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

1. **Prose is the budget: 400,000–450,000 words**, planned at 420,000 (§7.1). It is the
   joint-largest workshop game, with Knight of Adalia. It is contained by:
   - shared chapters 1, 6 and 7
   - branch and bottleneck: ways rejoin at the climax, threads end in a few states (§7.2)
   - fight fragments instead of written fights, except about 30 key ones
   - the season-duty deck
   - generated lads beside the three written ones

   **The pushback:** build the *spine* first (§13), one posting per mission chapter, so the
   game is playable end to end before the second postings are written. A half-built game is
   then a shorter game, not a broken one. Threads are written chapter by chapter alongside
   the spine, so a thread is never half-written across the whole game.

   **The branch risk.** Every branch multiplies continuity checks. A woman, a child, eight
   contacts, seven lads and three patrons are each alive or not, near or not, owed or not.
   The validator, the continuity rules and the reach report run in every check from the
   first thread, and a thread is not done until all three are clean.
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
- After the gate matches: `FRAME-ways-and-threads.md` for the author, then the three ways
  and the threads' effects in the career layer, measured (§7.2).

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
- The three written lads; the four kinds of fight a foot soldier meets in Britain met at least
  once (mounted fights come only after Britain, with a cavalry wing: the author, 2026-12-17).
- The first threads, at full depth: the first woman (Britain), each written lad's first two
  scenes, the patron's first scenes, and one contact made in Britain.
- About 45,000–50,000 words, the slice's share of the budget.

**Exit:** the author plays it and wants chapter 2; the bot runs 2,000 slices with no
softlocks; the reach report is clean; the backgrounds and the generalist re-measured.

### Phase 4 onward: the breadth loop
1. **The spine.** One posting per chapter in 2–5 (all three ways), then chapter 6, the
   interlude and chapter 7's three roads, with each chapter's thread scenes. The game is
   playable from 42 to 69.
2. **The second postings**, then the other three backgrounds' prologues, then the threads
   the spine left thin.

Each goes through frame, approve, build, measure, playtest. `FRAME-chapter7.md` fixes the
patron, the thresholds and the side-switching before chapter 7 is written.

### Later: hardcore mode
Its own frame and its own targets (success 50% or less, no saves), measured with its own
gate run. It starts from the switches the kill gate named: `ENEMY.match`, `FIGHT.readCap`,
`DOWN.death`.

### Release
game-release: the itch kit and the Pages link.

## 14. Open questions for the author

None. The five recommendations were approved on 2026-12-09:
1. The slice is the townsman from southern Gaul, 42–47.
2. The spine first.
3. A reader bot measures how much a careful player beats the floor; if it is past 80%, the
   reads are weakened, not the enemy.
4. 69 shown as bands, not numbers.
5. An autosave each season and before each key fight, three manual slots, new luck on load.

To be settled in frames, not here:
- the three ways for each posting
- the three women and the children
- the eight contacts
- the rival patron
- the original patron's name and career (`FRAME-chapter7.md`)

## As built

### Phase 1: engine and instruments (2026-12-09)

What exists, what was measured, and what is still open. The rules are unchanged from the
kill gate; nothing here was tuned.

**Built**
- **The career layer** (`src/game/career/`): the kill-gate model ported to TypeScript as a
  step machine. A career is saved as its seed, its options, every answer given and every
  load (`Career`). `play()` replays the rules from the seed; a rule that needs a decision
  calls `ask()`, which returns the recorded answer, else the source's (a bot's policy), else
  stops the replay there (`Pause`). The run at the pause plus the question is what the screen
  shows. Thirteen kinds of question: style, move, turn, cover, extras, posting, family,
  household, winter, bribe, buy-in, candidate, switch. The player and the bots answer the
  same `ask()` (game-building rule 7).
- **The game module** (`src/game/module.ts`): the engine reads the career through `career.*`
  paths and `{text}` variables, and drives it through one effect, `career: <answer>`. Every
  question scene routes on `career.q` (`content/route.yaml`), so the engine always shows the
  question the career is asking. The date is the run's season (summer campaign, winter
  quarters, autumn of 69).
- **Placeholder content**: four starts, a scene per question, five endings. 22 scenes,
  0 errors, 0 warnings from `validate`; the render scan reads 8,343 views with no leaks.
- **Screens**: the story column, plus Section, Soldier, Home, Journal and Menu tabs, and the
  record at the end. Everything shown comes from `src/game/sheet.ts` and the text variables;
  the screens compute nothing.
- **Saves** (§8): the live game after every choice (Continue resumes it exactly); an
  autosave at the start of every season and before every fight; three manual slots; a file
  download; the `MVICT1.` save code. Loading a slot reseeds every stream from where it was
  made, with a salt that counts that slot's loads: new luck, and the same slot loaded the
  same number of times is the same game. The first fixture is `tests/fixtures/v1-save.json`.
- **Instruments** (`sim/`): the kit's runner, ablation and stats, an adapter onto the career
  layer, `npm run gate` and `gate:check` ported from the prototype, the inert check, and a
  new last table: the reader bot. Then `npm run choices` (every decision forced each way, or
  a move or winter action taken away, 184,800 careers in about 90 s) with `npm run best` for
  the verdict, `npm run styles` and `npm run skills`. The adapter forces answers on the bots'
  side (`pick`, `ban`), never in the rules. Findings: `KILLGATE.md`, "After the port"; the
  four faults go to `FRAME-ways-and-threads.md` section 4.

**Exit criteria**
| Criterion | Result |
|---|---|
| `npm run gate` reproduces KILLGATE's matrix on the same seeds | Identical output, 200 seeds an arm (5,600-run matrix and every later table). `tests/equivalence.test.ts` holds it: 1,120 careers plus the focus, candidate, force and switch-off variants, log and grade compared line for line; a 1% change to the fight's rock-paper-scissors weight fails it |
| The bot plays 50,000 careers with no stalls | 50,000 careers (seven policies × four backgrounds, reader moves): 0 stalled, 0 threw, 27 s. Mean 335 answers a career, most 493. Endings: alive 31,725 (63.5%), killed 7,798, broken 5,842, disgraced 4,635 |
| Through the story engine | Every policy played scene by scene ends exactly where the career layer ends: 1,120 careers (seven policies × four backgrounds × 40 seeds, `npm run career-bot -- --runs 40`), 0 failed or differed. `tests/game.test.ts` holds 28 of them in every check. The random bot: 400 runs, 0 failed |
| `npm run check` green | Green: build, 18 tests, validate, style, continuity, render scan, bot, bundle check, phone smoke on all six tabs |
| Installs on a phone | The manifest, service worker and Pages workflow are in place and the smoke passes at 390 px. The workflow's build and tests pass on GitHub; the deploy stops at `configure-pages` because Pages is not switched on for the repository (Settings > Pages > Source: GitHub Actions, the author's step). Not yet installed on a real phone |

**The reader bot** (DESIGN question 3). The kill gate's bots fought blind or by the model's
rule. The reader bot counters a sure or likely read, plays its special when there is no
read, and against "one of two" plays the move that loses to neither. Over the gate's arms
(200 seeds each): a trained man wins +0.4 to +1.7 points more of his own kind of fight,
survival moves −0.9 to +4.9 points, the quiet arm's win rate 73.6% → 77.8%, the grade
+0.2 to +5.3. It stays inside story mode's 75–80%, so no read was weakened.

**Found on the way**
- `play()` first pushed answers onto the caller's career. A reloaded copy that shared the
  array replayed the old luck. `play()` now copies and returns the career; the load test
  holds it (18 of 18 reloaded careers changed after the load, none before it).
- Reseeding first replaced the stream objects, which a fight holding its stream across a
  question never saw. Streams are now reseeded in place. The reseed hash includes the point
  of the load, so loads at two points with the same count do not start the same luck.
- A load followed by the same question would rewrite the autosave with its load count at
  zero, and every reload of it would then give the same luck. The autosave is not rewritten
  at a point it already holds.
- The engine's validator refuses a question whose every answer is conditional, so the turn
  question answers `keep` (fight on in the style he is in) and the posting question `A`/`B`
  (choice ids `first`/`second`). The equivalence test still holds.
- The render scan caught a template prefix clash (`{lad_bond}` read as lad number "bond",
  printing NaN; now `{cover_lad}`/`{cover_bond}`) and five variables starting sentences in
  lower case.
- A kit fault: game-narrative's `make-fixture.ts` failed when `tests/fixtures/` did not
  exist. Fixed in Game-Workshop.

**Open**
- Every choice replays the career from its seed: about 1 ms a replay at the start and a few
  ms by 69, about half a second for a whole career through the engine. Fine on a phone (one
  replay a tap); slow for engine batches (1,120 careers take about ten minutes on one core). Snapshots
  would fix it if Phase 2 needs engine batches at scale.
- Names and voices are placeholders (the named men Pudens, Fronto and Silvanus; Kaeso, Varro
  and Celer are the author's, 2026-12-15; 51 cognomina for the others, with the names of real men of the period left out).
  Place names and all prose are placeholders too. The content has
  one chapter, `career`; the seven chapters come with the slice.
- Contacts were names only, and the threads and ways waited on `FRAME-ways-and-threads.md`:
  built the same day (below).
- The kill-gate prototype stayed in `prototypes/killgate/` until the first rule change: retired
  by the frame build (below).

### The frame: ways through a mission, and the threads (2026-12-09)

`FRAME-ways-and-threads.md`, approved ("Go with recommendations"), built into the career layer
and measured. The numbers and what was tuned are KILLGATE round 3.

**Built**
- **Three ways through each mission** (`postings.ts`). After a posting's first fight a new
  question, `way`, offers force, craft or people; a shut way says why in words. Force reads
  his styles against the posting's kinds of fight and the section, and adds a fight; craft
  reads the posting's skills and languages; people reads a warm contact, the patron's favour
  or a man of the section who speaks the language, plus presence, and spends what it leaned
  on. Each posting and way has its own difficulty shift (`WAY_SHIFT`), fitted so each
  posting's met rate stays within 3 points of the kill gate's.
- **Contacts with warmth** 0–3: a met objective makes him 1, a winter letter (`write:<place>`,
  a new winter action) +1, the people way spends him to 0. Warm (2+) contacts count in 69.
  Once a career a warm contact saves him from disgrace, and is spent.
- **The household one woman at a time**, up to three: where he took up with her, the
  children's birth years; away on a posting she may give him up (estranged, the children still
  his). A child born by 50 is grown in 69 and adds impact.
- **The men's threads**: a man at bond 2 wants something; sitting with him then meets it and
  he is owed: once he takes a blow meant for him, and in 69 he stands with him. Below bond 0 a
  grudge. Some men speak a language (a link) that opens the people way.
- **A rival patron** appears at the patron's favour of 3; courting him (`court:rival`) costs
  the patron half a point; his favour shields from envy.
- **Calibration**: the special move from style level 3 at 1.25 (beaten by a guard); the pilum
  volley in a line fight's first exchange; extras pay in favour and a warm contact; all six
  named men in the grade; Felix and Artaxata re-centred.
- **Screens**: the way scene (`q_way`), letters and the rival in winter, warmth and the rival
  on Home, wants, debts, grudges and languages on Section.
- **Instruments**: `npm run reach` (every thread step by policy, and the household); the way
  question and the letter in `npm run choices`; `RULES` and the golden set (below).

**Exit**
| Criterion | Result |
|---|---|
| The frame's targets (FRAME sections 1, 2, 4) | Eight of nine met (the household at the edge); the ninth, no thread choice worth more than a fame tier, is to read (letters and the household, −6.6 and −6.3 when taken away). KILLGATE round 3 has each with its number |
| `npm run gate`, `gate:check` | Run on the final rules (200 seeds an arm); deterministic, every run progressed, invariants hold (3,960 runs played twice) |
| No stalls | 50,000 careers (seven policies × four backgrounds, reader moves) on the final rules: 0 stalled, 0 threw, 31 s. Mean 362 answers a career, most 489. Endings: alive 36,272 (72.5%), killed 7,869, broken 5,050, disgraced 809 |
| Through the story engine | `npm run career-bot`: 280 careers scene by scene, 0 failed or differed from the career layer |
| `npm run check` | Green |

**Found on the way**
- A man at full bond whose want was open could not be sat with: the winter offered `tend` only
  below the cap, the bot asked for it anyway, and 292 of 5,600 careers stalled. Tend is offered
  while a want is open.
- **Saves and rules.** A save is its answers replayed under the rules. A Phase 1 career meets
  the new `way` question and its later answers no longer fit. Careers now carry `RULES` (2); a
  save from other rules is refused on the title screen with its reason, never replayed into
  nonsense. The one-answer Phase 1 fixture is kept and must be refused; a new fixture,
  `v1-rules2-save.json`, is 98 answers in, past a way question. Any future rule change that
  moves a question raises `RULES`.
- **The golden set** (`tests/golden.test.ts`): twelve careers, each by the model's rule and by
  the careful reader, hashed. It replaced the equivalence test when the prototype retired.
  `npm run golden` rewrites it, only with a change meant to move the numbers.
- The way lines first printed `**bold**` raw and the shut-way reason in rule ids ("a friend in
  corbulo"). The posting lines had printed raw `**` since Phase 1; the render scan does not
  look for it (a kit gap, for Game-Workshop).

**Open**: KILLGATE round 3, "Still to read": the trained man's win rate above round 2, the
household now never worse than none, letters worth a great deal, the spear best nowhere.

### The author's first playtest (2026-12-09)

The author played a townsman from southern Gaul to the summer of 50, on a phone, at night, and
sent the save. Their words:
> "It is rather difficult to follow fights. I found legion drill almost always was the best, and
> I could get through near every fight just by pressing. Money was hard to follow. Didn't know
> when section mates died. Definitely needs prose to understand story and such."

**What the save showed.** The save was replayed answer by answer, and the replay matched its
journal.
- 27 fights, 13 won and 14 lost; he went down in 4 of the lost ones.
- Pressing did not carry the fights; nothing said they were lost.
- In story mode a lost fight costs no blood beyond the exchanges themselves, so the career went
  on and losing felt like getting through.

**Measured** (`tools/_press.mjs`, not kept: the generalist policy, four backgrounds × 200 seeds,
800 careers an arm; the per-fight rates are over about 25,000 fights an arm, ±0.3; the career
rates are ±1.7):

| Moves | Fights won | Alive in 69 | Grade |
|---|---|---|---|
| The careful reader | 83.8% | 73.5% | 70.8 |
| The model's rule | 79.8% | 72.0% | 68.4 |
| Guard every exchange | 60.7% | 60.1% | 55.7 |
| Random | 58.2% | 55.3% | 51.2 |
| Press while breath lasts, then guard | 47.2% | 51.0% | 45.9 |
| Press every exchange | 41.9% | 41.6% | 39.4 |

With the policy's own styles the reader wins 83.8% of fights; with drill in every fight he
wins 78.3%, and alive in 69 falls from 73.5% to 64.5%. Drill loses most in close work (63%
against 80%).

**Classified, by the game-building playtest protocol:**

| Point | Class | What was done |
|---|---|---|
| Fights hard to follow | Missing explanation | See below |
| Pressing gets through | Missing explanation; the numbers say it loses | See below |
| Drill almost always best | Design: drill is "your best here" by the numbers, because every man drills to 2 for free and fights grow the style he fights in | Open question 1 |
| Money hard to follow | Missing explanation | See below |
| Mates' deaths unseen | Bug: results never reached the story screen | See below |
| Needs prose | Known: Phase 2 | Phase 2 |

**What was fixed:**
- **The bug.** An answer's results were shown only under a choice that had outcome prose. No
  question scene has any yet, so every lost fight, death and coin went only to the Journal. The
  outcome card now shows whenever there are results.
- **Each exchange is told** under the next screen:
  - what met what ("his guard beat your press")
  - whether strength overturned it ("but you were the stronger")
  - the step and the wound
  - where footing, blood and breath now stand
- **Each fight's end is said plainly**, with what it is worth: "A skirmish, lost: you ended it
  giving ground. No credit to the section's name, and less learned from it."
- **The fight screen:**
  - says that a fight not ahead after the last exchange is lost
  - says what the man's temper means ("he presses more than most")
  - keeps the triangle in view: guard beats press, press beats feint, feint beats guard
  - each move's button says what it beats and what it loses to
  - spent breath reads "spent (−1)", not "breath −1"
- **Money.** Every sesterce goes through one function (`purse()` in `state.ts`, the kit's
  money chokepoint: nine places had changed `money` directly). Each change is told with its
  reason and the savings after it.
  - The winter prices the gift and the venture, with the venture's odds from the rules' own
    numbers ("about 2 in 10 lose money").
  - Home has "Money in and out": the last four years, and what pay and keep are.
- **The dead.** A man who dies is named, with how he died, marked θ in red lead. θ is the
  theta nigrum, the mark set against a dead man's name on a legion's roster. The section
  tab marks the dead of this year until winter fills their places.
- **The news from the rules' log.**
  - "Tyou civic crown" is fixed: the first letter was raised before "he" became "you".
  - Ids are now names: "posted to gannascus" reads "posted to Lower Germany, against
    Gannascus", and "a woman in britain" reads "a woman in Britain".
  - A/An follows the temper's first letter.

**What the player is told is not the rules.** The exchanges, the purse and the fallen are kept in
`Run.told` (`state.ts` `Told`), which the rules never read. The golden set hashes the run without
it, and all 24 careers were byte-identical after the change: no number moved, and the gate
needs no re-run. `tests/playtest.test.ts` holds the reported paths:
- every exchange answered shows its result
- every fight's end is said
- every death names the man
- every coin has its reason and balance
- across 168 careers, no news line carries a raw id, a broken capital or "undefined"

**Open questions for the author** (both answered the same day and built:
`FRAME-experience-and-loss.md`. The author: "Fighting experience should play into it", and
losing should cost "trust lost, fame lost, a wound, or other such penalty like money lost. It
shouldn't be crippling, but it should have an effect"):
1. **Drill.** Every man drills to 2 for free, and each fight grows the style he fights in, so
   drill stays "your best here" for a player who does not invest elsewhere. The measured cost
   of drill everywhere is 9 points of survival, mostly in close work. Options:
   - leave it, now that losing shows
   - lower drill's fit off the line (close 0.60 and mounted 0.55), so a second style overtakes
     sooner
   - let fight experience go partly to the kind of fight, not only the style
2. **What a lost fight costs.** In story mode losing costs only fame and learning, which a
   player does not feel exchange to exchange. The screens now say it. Whether it should also
   cost something felt (a wound that stays the season, the lads' trust) is a design question.

### The author's second playtest (2026-12-10)

A career from the Gaul, AD 43 to about 63, played on rules 2 (344 decisions). It no longer
loads: a save is only continued under the rules it began with (`save.ts`), and rules 3 came
the day before.

**What worked.** Fights now read: 48 won, 10 lost, 2 down (80%); guard 82, feint 45, press 31,
the special move 18, against "pressing every exchange" in the first playtest. He rose to optio
in 60.

**What the replay showed.** All four postings failed. Replayed on the build he played: Gannascus
by force at 45% (people was 75%); the Chatti by craft at 70%; Cumanus through people at 79%;
Felix by force at 45%. One roll decides a whole posting, so luck can undo a chapter of good
play, and the way question's words ("more likely than not" for both 70% and 79%) did not
separate the ways. The author: "Don't add numbers." The answer is a posting of several
decisions, not numbers on the screen (`FRAME-decisions-and-prose.md`, a draft for the
author).

**Fixed the same day, in words only** (the golden set unchanged, so no gate re-run):
- **The dead are told apart.** Six men died in that career, every one "lost on campaign to a
  fever, a stray arrow or a river crossing". Each death is now told by where the season was
  (the marsh fever in Britain, a raider's boat in the mist on the Rhine, a knife in the crowd
  in Judaea), and a man left uncovered by the kind of fight. A named man's death ends "His
  story ends here."
- **Promotions read as words.** "Promoted optio (winter)" reads "Promoted to optio at the
  winter review", or "in the field, after the battle".
- **Covering a mate is told as it fell** (the author: "block the blow, or kill his man from the
  side, or are too late"): on the shield's boss, his man killed from the side, hauled back by
  the belt, a moment late, the point under the shield's rim. The rules still settle only
  whether he took a wound. A cover that can fail is question 3 of the new frame.

The telling is picked by a hash of the man's name, the year and the exchange (`words.ts`
`pickBy`), so the same event is always told the same way and no stream is drawn.
`tests/playtest.test.ts` holds it: across 112 careers, more than 15 different deaths and 6
different covers, every named man's death marked, and every promotion in words.

### Rules 4: the fight's beats (2026-12-10)

Frame step 1 of `FRAME-decisions-and-prose.md` (approved: "Go with recommendations"): the fight
first, then the season, then the postings, then the threads.

**What a fight is now.** The style, then an **opening** (three approaches by kind: `data.ts`
`OPENINGS`), then the exchanges with **one turn of events** between two of them (twelve, drawn by
kind and footing: `EVENTS`), a **new man** with his own temper when the one in front is driven
back two steps, a mate in trouble answered **four ways** (step across, strike his man from the
side, shout, hold), and after four routs in ten, **what next** (`ENDINGS`: pursue, see to the
lads, strip the dead). About eight decisions a fight, against five and a half.

**One beat, one rule.** An approach reads one thing (a skill, his style, his experience of the
kind, the section, the tongue of the place) and lands clean, at a price or wrong, by
`fight.ts` `beatChance` (`BEAT`: a logistic on the level read, less the approach's difficulty
and the fight's danger). Its effects (`FightFx`) move footing, breath and blood at once, or mark
the rest of the fight: the next exchange, the next read, the guard, the press, the enemy shaken
or fired up, a second man, the danger to the mates. The marks show under the exchange line ("For
the rest of this fight: ..."). An approach the player cannot take is not hidden in silence: the
scene says why ("you have no word of the tongue they speak here").

**Covering.** Stepping across stays sure for him at a price to you, as before. Striking his man
from the side reads your strength against the enemy's: in time, no ground given; too late, the
blow lands on him. Shouting reads your command and his own skill, and costs you nothing. A man
the blow lands on is wounded, and sometimes killed ("killed by the blow you were too late to
stop").

**The words.** `src/game/beats.ts` holds every button, situation and outcome, and turns the
effects into words without numbers (the author: "Don't add numbers"): odds as "you are strong
here", "you could do this", "a stretch for you", "a long shot"; outcomes as "a step gained",
"your guard weaker for the rest of the fight". Placeholder prose until calibration. The opening
and turn-of-events scenes list approaches by place (`n1` to `n3`, in the order the career offers
them), because the approaches differ by kind and the validator requires one choice always open;
`module.ts` `choiceIdFor` maps an answer to its choice and the `career` effect maps `#2` back.

**State.** `RULES` 4: careers begun under rules 3 are refused with their reason. A new stream,
`beat`, so the fight's own draws hold where the rules did not change. New fixture
`v1-rules4-save.json` (157 answers in, at a turn of events). Measured in KILLGATE round 5.

**Next.** Frame step 2: the season's duties and the night in camp (built the same day, below).

### Rules 5: the season's duties and the night in camp (2026-12-10)

Frame step 2 of `FRAME-decisions-and-prose.md` §5. A season outside a posting (Britain 43–46,
the garrison years, the revolt, the quiet years, 68–69) was its fights and nothing else.

**What a season is now.** The orders (one line, by place: `beats.ts` `ORDERS`); a **duty**
before the fights and a second between them (`data.ts` `DUTIES`: twelve, each in the decks of
the places it belongs to, none repeated until the place's deck is spent); the fights; and in
even years, at the season's end, **a night in camp** about one man of the section (`NIGHTS`:
six, in postings too).

**A duty is one beat**, three approaches, each reading one key: swim the rope across
(swimming), lash a raft-bridge (engineering), find a ford upstream (fieldcraft). Its outcomes
are small: a little fame, silver, the lads' trust, a step of a skill, a wound for the season.
Never the patron's favour: with it, nearly thirty duties a career moved chapter 7 by 6 to 21
points (KILLGATE round 6). What ties it to the fights: done well, the next fight begins a step up
(`next`), or, for the duties that talk or slip past, a fight is spared (`avoid`); gone wrong,
an ambush (`ambush`: a skirmish begun a step down). The places' fight counts were raised about
a tenth so that a career fights as many as under rules 4 (56.0 against 56.5 on a scratch
sweep, 240 careers a policy).

**A night is about one man**, drawn from the living: a quarrel over dice, a letter he cannot
write, his fear before the season, the fire, his fever, a theft he is blamed for. The answers
move his trust in you (`man`) and sometimes his skill (`manSkill`); one answer costs money
(pay his debt, shut without it: "you have not the money"); one covers for him against the
centurion (the patron's favour falls).

**Screens.** `q_duty` and `q_camp`, choices by place as in the fight's beats; the words are
`beats.ts` (`DUTY_WORDS`, `NIGHT_WORDS`), told without numbers ("the next fight begun a step
up", "a fight spared the section", "Celer's trust in you grows").

**State.** `RULES` 5: careers begun under rules 4 are refused with their reason. A new stream,
`season`, for the duty and night draws and grades. New fixture `v1-rules5-save.json` (156
answers in, at a duty, past a night in camp). Measured in KILLGATE round 6.

**Next.** Frame step 3: the postings' six beats (built: "Rules 6", below).

### Rules 6: the posting's plan (2026-12-10)

Frame step 3 of `FRAME-decisions-and-prose.md` §4. A posting was two decisions (which posting,
which way) and then one roll for the real objective: the playtest's "79% failure", one bad roll
undoing a chapter of good play.

**What a posting is now.** Up to seven beats around its fights, each one screen:

| Beat | When | Screen | What it sets |
|---|---|---|---|
| The briefing | Before the first season, with the official objective | `q_brief` | Standing; done well by drilling the section, the first fight begins a step up; done cleanly, an extra approach in the steps (below) |
| A footing | The first season | `q_into` | Standing |
| The way | After the first fight (as before), with the real objective | `q_way` | Which steps follow |
| Two steps | Around the last season's fights, inside the way | `q_step` | Standing; complications |
| The climax | The end of the last season | `q_climax` | The objective's chance: make sure (+0.4, the posting's fame), all of it (−0.4, half as much again), hand it on (−0.2, the patron's favour) |
| The credit | Only when the objective is met | `q_after` | The patron's favour, the contact's warmth, or the section's trust |

**The plan's standing.** A clean outcome adds two, one done at a price adds one, gone wrong
takes one away and brings a complication by the way taken: by force one more fight, by craft
suspicion (standing down again), through people silver (or suspicion when he has none), before
the way a man of the section hurt. At the climax the chance is the way's margin, as before, plus
`PLAN.weight` (0.3) × (standing − `PLAN.perBeat` × the beats it had: four), plus the climax's
margin. `perBeat` is by chapter (1.5, 1.7, 1.7, 1.8): what is expected of his plan at that point
in his career.

**Re-centred, as the frame asked.** The met rate stays where it was without the plan, chapter by
chapter; planning well is what moves it. Three tries, each found by the next measurement:
- A fixed centre of 5 made postings easier for everyone: met 75.2% against 62.2% plan-off (840
  careers an arm, scratch sweep).
- A fixed centre of 7.5 held the pooled rate (62.3%), but the first gate showed a tilt: a
  footing in every season before the last gave chapter 5 (three seasons) a second footing, it
  stood 2.5 higher, and its postings rose 6 to 10 points while chapter 2's fell 4 to 9. Now one
  footing, as the frame had it.
- With one footing and one centre, chapter 2 was still 6.7 points down (2,800 careers an arm on
  the gate's seeds): his skills are lowest there and his beats go wrong more. The centre is now
  by chapter. As set: met 62.4 / 59.6 / 61.3 / 70.4% by chapter against 62.8 / 57.8 / 60.4 /
  70.5% plan-off.

**Fame, and survival.** With "make sure" paying 0.7 of the posting's fame, the bots' usual finish
cost them fame; fewer men were known enough for the dangerous jobs, and survival rose 2.7 points
(64.9% to 67.6%, the gate's seeds). With the plan's fame taken out it was 65.2%, which found the
cause. "Make sure" now pays the posting's full fame: alive 65.6%.

**Handing it on.** At 0.4 of the fame and +0.2, handing the finish on was the best answer
everywhere for the careful reader (`npm run choices`: alive +3.0, grade +1.5, never worse): the
same link, less fame and fewer dangerous jobs, for nothing given up. It now pays the posting's
fame, is less sure (−0.2: others finish it their way) and wins the patron's favour: alive +0.6,
grade −0.3, postings won −0.39 against the policies' own play (1,120 careers, paired).

**What each beat reads.** The approaches are `data.ts` `BRIEF`, `INTO`, `STEPS` (two steps for
each way) with new reads: his first and second craft key, the posting's contact (shut when he is
cold), the patron's favour (shut under the people way's threshold), and money (pay your way in,
600 sesterces; the bribe, 1,000: sure, small, never wrong).

**The briefing's edge** (the author, 2026-12-10: "Now is good"). A clean briefing opens one more
approach in the steps, usable once in either (`data.ts` `EDGE`): learning the ground opens "use
what you scouted", finding a guide "ask the man you found", making the section ready "the drilled
section". It reads what the briefing read, easier by what was prepared (`hard` −1.5), and never
brings a complication. It opens on 51% of briefings and is used in 69% of those (the rest of the
time a better approach is on offer), for the model rule and the careful reader alike (1,960 to
2,080 briefings, scratch). The met rate held without re-tuning: 63.4% against 62.7% plan-off,
every chapter within 2.1 points (2,800 careers an arm).

**Words.** `beats.ts`: the official and the real objective of each posting (placeholders from
memory, marked so, until the postings are framed and the history checked), the briefing, the
footing, each way's two steps, the climax and the credit. The steps are written once per way,
not per posting: the frame's 15,700 words a posting are the content stage, not this one. The
frame's aftermath asked three questions (credit, the man who helped, the truth to the patron);
one is built (the credit). The briefing's edge has words of its own (`EDGE_WORDS`), shown as a
fourth answer in the step (`q_step` `n4`).

**Screens.** The step and the climax show the real objective; "The plan so far" in words
(barely begun to as far forward as it can be: the chance itself shows at the climax, where it
decides, since earlier it would read "unlikely" for a plan on course); what going wrong brings
in words, by the way.

**State.** `RULES` 6: careers begun under rules 5 are refused with their reason. A new stream,
`plan`, for its grades; `Run.plan` holds the posting's standing. New fixture
`v1-rules6-save.json` (107 answers in, at a step, past a briefing and a footing). Measured in
KILLGATE round 7.

**Next.** Frame step 4: the threads (built: "Rules 7", below).

### Rules 7: the threads in beats (2026-12-10)

Frame step 4 of `FRAME-decisions-and-prose.md` §7. The threads (a contact, the woman, the named
men, the rival patron) were marks the rules kept: a contact warmed by a met objective or a
letter, a man's want met by sitting with him, a woman taken or lost. None was a decision of its
own, and none cost another thread.

**What a thread is now.** Each kind has two beats, each one screen (`q_thread`), three
approaches graded clean, at a price or wrong (`data.ts` `THREADS`, `src/game/career/threads.ts`):

| Thread | The want | The test: what it costs |
|---|---|---|
| A contact (warmth 2+) | His nephew wants a place: pay, speak for him on the patron's name (presence; the patron's favour falls), or refuse (the friendship ends) | A winter later: he asks where the cohort marches. Tell him (the section's trust falls), refuse (he cools), or tell him something true and useless (presence) |
| The woman (a year after he takes her) | Money for her hungry family: send it, promise and find a way (presence; a promise broken is worse than a no), or refuse | When a child is born and the patron has favour to call on: the patron's errand that night. Go (favour, she holds it against him), stay (favour falls), or send a man of the section |
| A named man (his want open) | Money and a letter home: send the money, write it (letters), or later (sitting with him in winter can still meet it) | Once he is owed or close: he asks him to swear to a lie. Swear it (the patron thinks less of him), tell the truth (the man's trust falls to a grudge), or pay to make it go away |
| The rival patron (a winter after he appears) | (none: his want is the test) | His freedman asks what the patron writes. Show him (the rival's favour, the patron's falls), refuse, or please both (presence) |

The woman's slights (0 to 3) each multiply her chance of giving him up while he is away. A man
owed takes a blow meant for him, as before.

**When.** One beat a winter, before the winter's actions, and one in a garrison or quiet
season; at most two waiting (`THREAD.queue`). A beat no longer worth asking (the man dead, the
woman gone, the friend gone cold) is dropped. Each person's want and test come once. The
situations of the men's beats vary by the man (three each), so six named men do not meet the
same words.

**Changes from the frame.** The meeting stage is what already begins each thread (an objective
met, a woman taken, a man's bond, the rival's notice); the turn and the payoff are what the
threads already did (a door opened, a blow taken, a rescue from disgrace, impact in 69). The
beats built are the two between them, the want and the test: the frame's "important one" is the
test. The men's beats are the named men's only (the author, 2026-12-09: the named men are the
ones with stories); an unnamed man's want is still met by sitting with him.

**Who answers how.** The test is "where the player decides who he is", so each bot answers the
threads as its character would (`Policy.threads`, like `climax` and `credit`), and any beat it
does not name by the best expected outcome. Built first with the best expected outcome alone,
every policy gave the same answer in five beats of seven and eleven answers were never reached
(KILLGATE round 8):

| Policy | Its own answers |
|---|---|
| mates | the section first: the contact is not told where the cohort marches; a man owed is lied for |
| loneblade | owes no one: a friend's want refused, a man's put off, the truth told on a man, his word to both patrons |
| climber | the patron first: pays rather than spend his name, goes on the errand, sends a man's money, gives the man up, shows the rival's freedman the letters |
| quiet | keeps out of it: something true and useless, no money for her family (he saves), money where money ends it |
| moneymaker | pays: the nephew's place, her family, a man's money, a man's trouble |
| specialist, generalist | the best expected outcome throughout |

**Words** (since replaced by owed.ts and women.ts, 2026-12-31). `beats.ts` `THREAD_WORDS`: each beat's situation and answers, placeholder prose,
fiction. Told without numbers ("Rufus owes you", "she holds it against you", "the freedman in
the palace cooler towards you", "the patron thinks less of you").

**State.** `RULES` 7: careers begun under rules 6 are refused with their reason. A new stream,
`thread`. `Run.tqueue`, `tdone`, `rivalSince`; `Household.slights`, `since`. New fixture
`v1-rules7-save.json` (280 answers in, at a thread's beat). Measured in KILLGATE round 8.

**Next.** The calibration round (DESIGN, Phase 2; frame §12 step 5): one fight, one duty and one
posting beat written in full, in the house voice, for the author to read.

### Rules 8: a posting's result for the patron; the women met, tied and following (2026-12-10)

The author, 2026-12-10 (SPEC, decisions): a posting done for a patron pays in favour by how it
went; a woman is not there every winter; each is met in a scene first and tied to him later;
at every change of posting she follows him or makes a home where she is.

**A posting's result** (`postings.ts` `resolveMission`, `data.ts` `RESULT`). It was met or failed.
Of the postings whose objective is missed, 40% are now met in part:

| Result | The patron's favour | Fame | Pay |
|---|---|---|---|
| Met | +1.5 (and the climax's) | in full | the reward and the patron's gift |
| Met in part | +0.5 | 0.4 of it | 0.6 of the reward |
| Failed | −1 | the failure's cost | 0.3 of the reward |

Every posting is the patron's (he asked for them in chapter 2); Corbulo's own two move his
favour the same way (they did not before on failure). The result is told in words.

**The women** (`winter.ts`, `season.ts` `moved`, `data.ts` `WOMAN`, `SAFE_CITY`):
- **None in his first three years**: the first is met in the winter of 45 at the earliest.
- **Each is met first, in a scene of her own** (`q_woman`, by where he is): speak with her, or
  let it pass. Let pass, she is gone.
- **She can be tied to him in the two winters after** (`q_household`), when he is where she is;
  then she is gone. The next is met two winters on. Three women are met over a career, taken
  or not; one household at a time, as before.
- **At every change of posting** (`q_follow`), she follows him or makes her home where she is.
  She cannot go on the posting itself: following, she waits in its nearest safe city
  (Camulodunum for Britain, Ara Ubiorum, Ostia, Byzantium, Mogontiacum, Antioch, Caesarea,
  Verona; from memory, unchecked).

| | Follows him | Makes her home |
|---|---|---|
| Cost | the journey (200) and her keep half again dearer in a city | her keep as it was |
| Apart from him | never | while he is posted elsewhere |
| Children | as before | none born while he is away |
| Giving him up | only if he has slighted her (0.04 a slight, a winter) | 0.04 × (1 + slights) a winter while he is away; as when beside him while he is there |
| Danger | where he goes: a woman who followed him back to Britain is at Camulodunum in 60 | none where he goes: the revolt reaches only a household in Britain |

**Bots.** A policy that keeps a household speaks with the women; the loneblade lets them pass. The
climber and the moneymaker leave her to make a home; the rest bring her. Choices force each.

**Found on the way.**
- The meeting was first a line told among the fight's results; it is now a scene with a choice.
- **A woman who followed him was never estranged.** The threads' slights (the errand on the
  child's night, a promise broken) counted only while he was away. Beside him, each slight now
  gives her a chance to leave him.
- **A man who let every woman pass was asked again every two winters**, ten times a career.
  Three women are met, taken or not.

**State.** `RULES` 8: careers begun under rules 7 are refused with their reason. `Run.woman`,
`nextWoman`, `womenMet`, `post`; `Household.post`, `follows`; `Stats.missionsPart`. New questions
`woman` and `follow`; the household question carries her place and whether she waits again. New
fixture `v1-rules8-save.json`. Measured in KILLGATE round 9.

### Rules 9: a mounted fight only with a cavalry wing (2026-12-12)

The author's save of 2026-12-12 (a freedman, killed in 49): he fought "mounted" fights in Britain
in 43 and 45, as a foot soldier, told "your horse is hit and going down". The SPEC (section 6)
has a mounted fight as one he fights attached to an auxiliary cavalry wing; Britain's seasons
gave one fight in ten that kind to every man. A man not yet attached to a wing now meets the
riders on foot, as a skirmish (`season.ts` `weightedKind`). Two words fixed with it: "leans on
your the spatha from horseback" reads "your spatha from horseback"; a death told "0 lads near
enough to drag him out" now says, in words, that no man of the section trusted him enough to come
for him. `RULES` 9; fixture `v1-rules9-save.json`. Measured in KILLGATE round 10.


### Calibration, first batch: words only (2026-12-14)

The calibration round's first pieces are in the game for the author's verdict on the voice. They
were drafted by the Claude Duet session (2026-12-13), reviewed here, and wired in with their
faults fixed. The full account, with the author's four open decisions, is in
`docs/calibration/README.md`. No rule changed, and the golden set is unchanged.

- **In the game:**
  - the paragraph before a line fight (`{open_line}`);
  - the line's openings, its three turns (the gap, the split shield, a centurion down) and the
    endings;
  - exchange images for the line in drill and spear (`fragments.ts`);
  - the ford in Britain;
  - the letter home;
  - Lower Germany's offer, briefing and edges.
- **Words by place:**
  - `DUTY_PLACE_WORDS` and `BRIEF_POSTING`/`EDGE_POSTING` give one place its own words without
    changing a deck.
  - The draft proposed a new duty for the ford. That would have changed the deck, and with it
    the golden set and the gate.
- **Words dealt everywhere name no people and no ground.** A test holds it. The draft stripped
  torcs from the dead in every place the line is fought, Italy in 69 among them.
- **The exchange image is two halves:**
  - what the man in front did, by his move;
  - what the hero did and how it went.

  One image keyed on the hero's move contradicted the state line ("his feint beat your guard"
  under "He comes in hard").
- **The told exchange now carries its kind and style.** The told record is outside every hash,
  so this moves no number.
- **The Medway, the key fight, is parked** in `docs/calibration/`. It needs the key-fight
  schema, a named fight in 43 (a rules change) and the named-man paths.
- **`docs/HISTORY.md` is started.** Every claim the prose leans on is listed there, all unchecked.
- **Checks:** `npm run check` passes (39 tests, bot 400 runs, smoke clean). The screens were
  read at phone size.
- **A gap, noted:** the story of the invasion before the river is not written at all (the author, 2026-12-15:
  "we have no story as of yet of the actual marching, boarding, passage, and landing of
  Britannia, nevermind the establishment before the real push inland"). The SPEC plans it (the
  prologue, 42-43, and chapter 1) and DESIGN budgets it (Phase 3, the slice), but the game goes
  from the winter of 42 at the depot on the Rhine straight to Britain's fights in 43. Missing,
  in order:
  1. the march from the Rhine to the Channel coast (Gesoriacum, unchecked);
  2. the refusal to sail, and how it ended (Dio 60.19 has Narcissus, the "Io Saturnalia" jeer;
     unchecked);
  3. boarding, and the passage (Dio: three divisions, driven back once; unchecked);
  4. the landing (Rutupiae/Richborough is the usual reading; Dio says unopposed; unchecked);
  5. the establishment: the beachhead and its works, finding the Britons, the first actions
     against Caratacus and Togodumnus before the river (Dio 60.20; unchecked).
  The Medway draft already leans on it ("There were eight of you on the beach"). It is the
  first writing the slice needs, before the Medway can mean anything.
  Framed 2026-12-15 in `docs/FRAME-prologue.md`, approved the same day, with the history behind
  it checked (`docs/HISTORY.md`). Items 1-4 and the beachhead are built (rules 11, below); the
  townsman's oath and the first winter for every background are written (FRAME-prologue 13).
  The other three oaths are still placeholders.

### Rules 10: the veterans and the rival (2026-12-15)

The author's decision (SPEC, 2026-12-15): the first named men's parts are real in the rules,
"and at least 1 other vet in the section".
- **The start:** Celer and the first unnamed man start at veteran skill (2). Varro starts at
  bond 0.
  - The unnamed veteran speaks as "the old hand", a voice only the story reads.
  - The Section tab shows Celer and the old hand as "a veteran" from the first day, and Varro
    as "barely knows you".
- **The data:** `SECTION.startVeterans`, `rival`, `rivalBond`; RULES 10.
- **Measured:** the survival mean is flat (63.9 to 63.5, 5,600 careers). The climber drifts
  down (fresh seeds: 54.4 to 51.9, ±1.1 each). The veterans' strength is spent against
  enemies scaled to the section's fame (KILLGATE round 11). Not tuned.

### Rules 11: the crossing (2026-12-15)

The author approved the prologue frame: "make the crossing choices rules, tribune at the
refusal".
- **The rules:** four beats in the spring of 43, before the first season's duties, asked once
  each, in order (data.ts `CROSSING`, season.ts `crossing`): the road to the sea, the refusal to
  sail, the Ocean, the beach. Graded like a duty; a beat's step up carries to the season's first
  fight; an ambush is a skirmish then and there. The refusal is about Varro, and is where the
  young tribune's favour can first be won. RULES 11.
- **The question:** `crossing` (state.ts Query), answered by the bots like a duty
  (policies.ts), forced per beat in the measures (`pick: { 'crossing:<beat>': ... }`), switched
  off with `off: ['crossing']` (inert).
- **The screen:** one scene, `q_crossing`, its title from the beat. The words are
  `src/game/crossing.ts`: each scene, its answers and outcomes, and a line for each background
  set inside the scene. The date reads Spring, AD 43 (a `spring` phase no rule reads).
- **Words with it:** the orders in Britain's first year are the invasion's ("after the sons of
  Cunobelinus, toward a great river and the Thames beyond it"), not the push west, which is
  44-46 (beats.ts `ordersFor`). A button about one man names him ("Varro's trust in you falls").
- **Measured** (KILLGATE round 12): the mean flat (63.5 to 64.0); against the same seeds with the
  crossing off, every policy within noise but the climber, +4.0 ±1.5. Every answer is best in
  no cell and moves no grade past noise: the crossing shapes the start, as framed.

### Rules 12: the river and chapter 1's moments (2026-12-15)

The author approved the chapter 1 frame (`docs/FRAME-chapter1.md`): "I like Publius Volsenus. I
agree with all other recommendations" (C2-C5 as rules; the key fight's words in TypeScript).
- **The rules:** in 43, the season's second fight is the river, fixed, in place of one drawn
  (the first if the season has one): the night before it (a moment), the river itself (the
  first key fight), then the marsh after the Thames (a moment). The season's last beat is
  Camulodunum, the emperor's day (a moment), asked even of a man who went down in the summer:
  it is a parade, and the refusal's favour would go unread for a fifth of careers. RULES 12.
- **Moments:** the crossing's four beats and chapter 1's three are one kind, data.ts `MOMENTS`
  (`CROSSING`, `RIVER`), one question, `moment` (it was `crossing`), one screen, `q_moment`.
  An answer may need the patron's favour (`needFavour`: Camulodunum's "step out where the
  tribune can see you" opens at 0.3, which the refusal's shout gives) or a living man
  (`needsMan`: "push Kaeso forward" is shut once he is dead, with the reason on the screen).
- **The deed:** "the medway" was a hidden swimming roll in 43. It is now the night's first
  answer, carrying the lines over in the dark (`FightFx.deed`: a deed, fame, a chance of a
  decoration, `DEED.decoration` 0.3). DEEDS keeps Mona's swim.
- **A key fight** (fight.ts `fight(..., key)`, data.ts `KEYFIGHTS`): a fight with a name. Its
  turn comes at the middle exchange always (the river: the line, then close work in the reeds),
  `Run.keyFight` holds its name while it is fought so the screens can give its words, and at
  its end a `key` told record carries the result, whether a man of the section would have come
  for him, and the section as it stood (names or the dead), so the after names only the living.
  The river's danger is 1.0, a step above Britain's 0.9 (the frame's 1.2 put 28% of careers
  down at the river against 23%; an ordinary line fight in 43 puts 9% down).
- **The screens:** the fight screens read `{key_line}` (the opening on the style screen, each
  exchange's words, the turn's) and `{fight_title}` ("The river"); the opening beat's generic
  line is left out in a key fight. The words are `src/game/chapter1.ts`: the three moments, the
  river's opening, exchanges, turn and afters (won, routed, lost, down with or without a man
  who came for him), and the tribune's words at the first posting, 47 (`{posting_intro}`, by his
  favour). A date phase `autumn` (no rule reads it) dates Camulodunum.
- **Measured** (KILLGATE round 13): with the river on against off, the same seeds, every policy
  within ±2 of alive in 69 but the quiet, -2.4 ±1.3; death at the river 2.2% of careers.

### The playtest menu (2026-12-16; screens only, no rules)

The author asked for a way to test parts of the story without playing up to them.
- **What it is:** a page from the title screen and from Menu (`src/game/playtest.ts`, App.tsx).
  Pick a man: one rolled at random (a background, a play style, a seed, a name), or one of six
  premade ones (fixed background, play style and seed: the same man every time). Pick a point:
  26, grouped by chapter, from the oath to the finale of 69, including every moment of the
  crossing and the river, the first posting, a briefing, a climax, the first woman and the first
  thread's beat.
- **How it gets there:** a new game played scene by scene by the bots' policy for his play style,
  through the same answers a player gives, until the point is on screen. The result is an
  ordinary game: it saves, loads and plays on. A man who dies first is rolled again on the next
  seed (up to 25); a point that can only come in one year is given up once he is past it.
- **Cost:** under a second to 69 on a desktop (about 500 answers); a few on a phone.
- **Release:** `PLAYTEST_MENU` hides it; set it false before the game ships.
- **Tested** (`tests/playtest-menu.test.ts`): every point reached and played on from, no token
  left on its screen; the same man at the same point is the same game, and it saves and loads.

### Rules 13: the section's scenes, and the freedman's endurance (2026-12-17)

The author approved `docs/FRAME-section.md` ("Approved") and asked for more for the freedman
("Give him more"); mounted fights stay after Britain ("Mounted should only come up after Britain
where they have the chances to work alongside auxiliary units": rules 9 already does it).
- **The scenes:** data.ts `SECTION_MOMENTS`, six moments by year: 44 Kaeso's letter home
  (`letter`) and the centurion's runner, Varro (`runner`); 45 Celer's knife (`knife`) and
  Kaeso's dice debt (`dice`); 46 Varro asleep on the rampart (`rampart`) and Celer's knee
  (`knee`). Each is asked at the season's end, after the night in camp, in the date phase
  `autumn`, and only while its man lives (`alone`). Moment `man` gains `vet` (Celer,
  `SECTION.startVeterans[0]`).
- **Read-backs:** `Run.said` keeps every moment's answer; a moment's `after` moves its danger
  when an earlier one was answered a given way (the dice debt -0.4 after the truthful letter;
  the rampart +0.4 after Varro was exposed). The words read it too: `{back}` in a scene's text
  (section.ts `SECTION_BACK`).
- **A wound at the season's end** is carried into the next season (`Run.hurtOver`; "a wound you
  will carry into the spring" on the button), because a season's own wounds close when the next
  begins.
- **The words:** `src/game/section.ts`, about 4,300. They name only the scene's own man (any
  other may be dead: "the veterans"). The trust sentence on a button names the man even at the
  start of a sentence ("Kaeso's trust in you grows"; it said "His trust" before).
- **The freedman:** `endurance` 0.3, the farmer's wound to spare.
- **Measured** (KILLGATE round 15): the scenes on against off, alive in 69 +1.3 ±0.6 overall,
  every policy within ±2 but the moneymaker (+2.2 ±1.6); no answer best in any cell; the
  backgrounds' spread 14 points to 7.9.

### Rules 14: the slice's last threads (2026-12-18)

The author approved `docs/FRAME-britain-threads.md`: "I agree, continue".
- **The moments:** data.ts `BRITAIN_MOMENTS`, asked after the section's at the season's end:
  45 the tribune's errand (`errand`); 46 Camulorix at the market (`market`), then Velvinna's want
  (`cattle`). Moment gains `favourFrom` (below it, its favour is not given: the centurion's
  errand), `contact` (its warmth goes to that contact, made if new) and `woman` (asked only while
  the woman met there is his to lose); FightFx gains `gone` (she is gone, as if her two winters
  were over). The bots count losing her as -3 when they mean to make a home within the year.
- **The contact** `britain`, "Camulorix, the hide trader": written to in winter like the others,
  and in 60 its warmth counts toward the rumours (`RUMOURS.contact` 0.5 a point).
- **The words** (`src/game/threads1.ts`, about 5,000): Velvinna at the bread oven (the woman
  question in Britain by 46; a later woman met in Britain keeps the general words), the home
  question, the errand (who sends him is `{back}`), the market (whether he knows whose brother
  Camulorix is), the cattle, and the winters of 43-46 (the winter screen's first action). The
  journal and the buttons leave out the favour a centurion's errand does not give, and a loss of
  favour now reads "the patron hears of it, and thinks less of you".
- **Measured** (KILLGATE round 16): survival on against off +0.0 ±0.6 overall, the climber -2.3
  ±1.7; the rumours heard in time 91.6% against 79.0%; no answer best anywhere.

### Rules 15: Camulorix's weight halved (2026-12-18)

The author: "Halve it, then keep going". `RUMOURS.contact` 0.25 a point of warmth (was 0.5).
The rumours of 60 are heard in time by 86.7% of careers reaching 60 (was 91.6%; 79.0% with the
threads off). Survival unmoved (KILLGATE round 17).

### Rules 16: chapter 2's raiders, the talks, and which master (2026-12-19)

The author approved `docs/FRAME-chapter2.md`: "I agree with your recommendations".
- **The raiders at dawn** (`KEYFIGHTS.raiders`, close, danger 1.1): Lower Germany's first fight of
  47, fixed, in place of one drawn, at the footing the briefing gave. Its words are in
  `src/game/chapter2.ts`. The opening reads the briefing (the one-eared man, the creek, the
  drill), there are written exchanges, a turn into single combat with a deserter in an
  auxiliary's mail, and afters by result.
- **The talks** (`CHAPTER2.talks`): after Lower Germany's climax, whatever the result. Varro asks,
  or any man left if he is dead (`Moment.orAny`). The choices are the truth (section), that it
  was orders (command), or nothing. The `{back}` tells what was done, by the posting's result.
- **Which master** (`CHAPTER2.master`, `MASTER_RISK`): before Rome's climax, at Ostia. The choices
  are Narcissus, Geta or keeping out. The answer's standing goes to the plan (a moment's
  `standing`, new). A failure's disgrace chance is multiplied by the master: 1, 2 or 0. Keeping
  out caps the result at "met in part". The `{back}` reads the refusal: Narcissus was the man on
  the tribunal in 43.
- **Words:**
  - Rome's official objective is now the harbour works at Ostia, not the palace.
  - Rome has a story line on the posting screen.
  - Volusenus goes home to stand for office (`TRIBUNE_HOME`, after `tribuneAsks`).
  - About 3,500 words in all.
- **Measured** (KILLGATE round 18): survival on against off +0.5 ±0.6. The raiders killed 0.14%
  of the careers that met them. No answer is best anywhere.

### The battle strip, calibration round (2026-12-19; screens only, no rules)

The author approved `docs/FRAME-battle-strip.md` ("Go with recommendations and continue") and
asked for its sample ("Go ahead"): the Romans against the Britons, the river first.
- **What it is:** on a fight's screens, a 400 × 160 canvas at the top, above what the last answer
  did, in the scene art's place. Small soldiers, about 21 px tall in the band, act out the
  exchange the words below tell: who strikes, who is hit and gives ground, a cover, a man down,
  a new man in front, the end. Then they hold the last frame and nothing runs.
- **Where it reads from:** `src/game/strip.ts` (`stripFor`) reads the told records and the
  fights' results since the last answer, the same records the words are made from, so it cannot
  show what the text does not say. No rule reads it. It shows against the Britons only (43–46 and
  the garrison and revolt years); other enemies get no strip until their set is drawn.
- **How it is drawn** (`src/ui/strip/`): `figure.ts` builds each man part by part into a pixel
  buffer and outlines it, in six poses (stand, step, strike, block, hit, down), in the master
  palette. `scene.ts` places the men by kind of fight (a line four rows deep with men behind;
  knots for close work; two men alone with the rest watching; a loose skirmish), turns each
  event into four to six frames of 250 ms, and paints the ground (field; the river, where the
  water is at the knee; the reeds and the mud of the bank). The river is the river until the
  fight turns, then the reeds.
- **The section:** his man has the bronze helmet and a small blue pointer above it; Celer has a
  grey beard, Varro a black one, Kaeso a blue neck-cloth. A man dead before the screen is never
  drawn; a man who falls in it lies still.
- **Switch:** Menu, The screen, Soldiers on / off (`martial-victorious.strip.v1`, a preference,
  never renamed). Under reduced motion it shows the last frame only.
- **Cost:** 0.46 ms to paint a frame on the desktop (the ground is painted once and copied).
- **Tested** (`tests/strip.test.ts`): each event in each kind of fight has a clip and its outcome
  matches the event; no dead man drawn and every man an event names is on the ground; master
  palette only; three careers played through, the strip present on every fight screen in
  Britain and absent everywhere else.
- **Waiting on the author:** size and proportion, from the contact sheet and the recorded clip,
  before the other six sets are drawn.

### The battle strip, every set (2026-12-19; screens only, no rules)

The author accepted the river sample ("It looks so good! Amazing! Keep going!"). Every place a
fight can come now has its set and its ground (`src/game/strip.ts` `PLACES`): the Britons on the
field, the Germans on the Frisian mud and among the Chatti's firs, toughs in a street of Rome,
Judaeans in a town, Armenians and Iberians under the mountains, the steppe men on the grass, the
other legion in 69 with a blue shield. The figures are one body re-kitted (`figure.ts` `kitOf`);
FRAME-battle-strip section 11 has each set and HISTORY the sources. Riders are not drawn yet: a
mounted fight shows as a skirmish on foot. Tested (`tests/strip.test.ts`): five careers played
through; on every fight screen the strip shows, with the set of the place, every enemy of that set,
every event with a clip; every body, pose and ground in the master palette.

### The battle strip: riders and volleys (2026-12-22; screens only, no rules)

Mounted fights are drawn on horseback (`src/ui/strip/rider.ts`): both sides ride, the section with
the cavalry's oval shield and spear. Skirmishers carry the sling, the bow, the thrown spear or the
pilum by people, and in a skirmish or on horseback the men behind loose a volley at each exchange
and cover; it falls between the lines and is gone by the frame the screen holds. FRAME-battle-strip
section 12 has the detail; HISTORY the sources (Maiden Castle's sling stones; Longinus Sdapeze).

### Chapter 2 finished: the halt and the winters (2026-12-22; words only, no rules)

The winter screen's opening (`first_winter`) now has chapter 2's winters, by posting and year
(`chapter2.ts` `CHAPTER2_WINTERS`). Lower Germany's winter of 48 is the halt, as a scene of its
own; the posting's end stops at the letter from Rome. Chapter 2 has no words left to write.

### The battle strip: chariots (2026-12-22; screens only, no rules)

Britons now field chariots (`src/ui/strip/chariot.ts`): two in a fight on horseback, one in a
skirmish, one standing off behind a battle line. A chariot throws a javelin in the volleys and is
never the man in front of you, so it is never drawn down. FRAME-battle-strip section 13.

### Chapter 2's nights (2026-12-22; words only, no rules)

The night in camp of 48 is told in the posting's place: `src/game/chapter2nights.ts` holds the
six nights for Lower Germany and the six for Ostia, the same answers and effects as data.ts
NIGHTS. beats.ts picks them by the posting under way (`where.mission`) when asking, and by the
told record's `place` afterwards; season.ts now writes that `place` on the night's record (told
only: the golden set does not hash it, and is unchanged). Tests: every night has both places'
words answer for answer, naming no man; a night of 48 on a posting shows its place's words.
Chapter 2's words are now complete except the halt as a scene of its own.

### Rules 17: chapter 3 (2026-12-22)

FRAME-chapter3, approved with every recommendation. The rules: `data.ts` CHAPTER3 (three moments:
the levies, Uspe, the men of Varus), KEYFIGHTS.aorsi (mounted, danger 1.0), `Run.levies`; in
`season.ts` the levies are asked before the Bosporus's fights of 49 and add their footing to each
line fight of the posting, the first fight of 49 there is the ride with the Aorsi, and the two
moments follow each posting's climax. Switch `chapter3` (inert, ablations) takes all of it away.
The words: `chapter3.ts` (the key fight and the moments), `chapter3bosporus.ts` and
`chapter3chatti.ts` (the plan from briefing to end), `chapter3nights.ts` (the nights and the
winters of 49-50). History checked against the Perseus translation of the Annals (HISTORY rows of
2026-12-22).

Measured (rules 17): the gate (200 a background, 5,600 careers) alive at 69 specialist 69.1,
generalist 66.8, mates 73.9, loneblade 66.5, climber 53.0, quiet 73.5, moneymaker 65.9 (each
±1.6-1.8; rules 16: 70.4, 65.4, 73.4, 69.3, 52.3, 68.9, 64.8). Paired on the same seeds, chapter 3
on against off moves alive at 69 by +0.9 ±2.1 (2,800 pairs), every policy within noise. No
moment answer is best in any cell (choices, 800 a cell); forcing the Bosporus costs the
generalist 6.5 points alive (the harder posting, as framed). gate:check deterministic on 3,960
runs; inert: chapter 3 changes 504 of 560 end states; career-bot 280 careers, none differed;
slice 2,016, no faults.

### Chapter 3 read through, Uspe's risk (2026-12-22; rules 17, one number)

Uspe's "out" gone wrong: disgrace chance 0.1 to 0.5 (`data.ts` CHAPTER3.uspe). The rescue from
disgrace by a warm contact, until now silent, is told (`Told` `saved`; beats.ts `savedTold`), and
the moment's buttons name the levies and the risk. The read of one career in each posting moved
each posting's end before its moment and the history after it into the winter of 50
(FRAME-chapter3, section 11). Gate (5,600): alive at 69 specialist 69.1, generalist 66.4, mates
73.9, loneblade 66.5, climber 53.3, quiet 73.5, moneymaker 65.8 (±1.6-1.8); disgraced at most
1.0±0.4 (loneblade). No Uspe answer best in any cell (choices, 800 a cell). Golden unchanged.

### Rules 18: chapter 4 (2026-12-22)

FRAME-chapter4, approved with every recommendation ("1. i agree. 2. sure 3. ok 4. sure 5. yes").
The rules: `data.ts` KEYFIGHTS.wall (line, danger 1.0) and KEYFIGHTS.cloisters (close, danger
1.5), the first fight of 51 in Gorneae and in Judaea; CHAPTER4 (two moments: the prefect's silver
after Gorneae's climax, contact armenia; the scroll after Judaea's steps of 51, contact judaea).
The silver's "proof" reads letters (a written report sent after Casperius). Switch `chapter4`
(inert, ablations) takes all of it away. Gorneae's real objective is reworded (SPEC row of
2026-12-22). The words: `chapter4.ts` (the key fights and the moments), `chapter4armenia.ts` and
`chapter4judaea.ts` (the plan from briefing to end), `chapter4nights.ts` (the nights and the
winters of 51-52). History checked against the Perseus translations of the Annals and of Josephus
(HISTORY rows of 2026-12-22).

Danger set by the key-fight rate (scratch, 40 seeds x 28 cells): the wall won or decisive 72.5%
(245/338) at 1.0, down 4.4%; the cloisters 80% (555/690) at 1.5, down 4.3%; both inside the
70-90% the key fights aim at (FRAME-chapter4 section 12).

Measured (rules 18): the gate (200 a background, 5,600 careers) alive at 69 specialist 66.5,
generalist 64.1, mates 72.8, loneblade 68.1, climber 56.1, quiet 71.6, moneymaker 65.5 (each
±1.6-1.8; rules 17 after Uspe: 69.1, 66.4, 73.9, 66.5, 53.3, 73.5, 65.8), every change within two
standard errors of the difference; disgraced at most 0.9±0.3 (loneblade). inert: chapter 4 moves
alive at 69 by -0.9 (within noise) and changes 498 of 560 end states. No answer to the silver or
the scroll is best in any cell (choices, 800 a cell); forcing Gorneae (posting A) is best in one
cell of seven; chapter 4 off against each policy's own play moves the grade from +2.6
(moneymaker) to -3.0 (specialist). gate:check deterministic on 3,960 runs; career-bot 280
careers, none differed; slice 2,016, no faults; golden rewritten (rules moved). A read of one career in each posting
fixed four lines of words (FRAME-chapter4 section 12).

### Rules 19: the garrison years (2026-12-23)

FRAME-garrison, approved ("1. 4 played seasons 2. Yes 3. Yes it should 4. Sure"). The garrison
years stay four played seasons, 53-56; chapter 5 is 57-59 (this document's "one scene of garrison
years" is withdrawn). The rules: `data.ts` GARRISON.oath (1 January 55, the year's first beat:
hush Senecio, take his name, or let it lie), KEYFIGHTS.queen (line, danger 1.25: the first fight
of 55, the cohorts sent to hold Cartimandua's throne, Annals 12.40) and GARRISON.farm (autumn 56,
contact britain: help the veterans put a Trinovantian family off its land, stop them, or walk on).
Stopping it, whatever the grade, has the family hide his household in 60 (GARRISON_FARM.hidden
0.5). The author asked that the farm feed the rumours of 60 through Camulorix's warmth; measured
first that way it moved the rumours heard in time from 84.5% to 85.3% and the household's loss
not at all (about 900 careers an answer), because most households are already warned; so the
family hides it. Households in Britain lost in 60, by the farm answer: help 55.0%, stop 32.0%,
walk 55.2% (scratch, about 900 careers an answer). Switch `garrison` takes all of it away. The
words: `garrison.ts` (the orders of each year, the homecoming of 53, the queen's war, the two
moments), `garrisonnights.ts` (the nights on the Welsh march and the winters of 53-56: Didius,
Claudius's death, Nero, Britannicus, the temple). Venutius's captured kin are left for chapter 7.

Measured: the queen's war won or decisive 80.9% of 687, the section member down 4.1%, the man
killed in 55 never (0/687); 840 paired careers on and off, alive at 69 -1.4 ±3.4. Gate (5,600
careers, alive at 69, ±1.6-1.8): specialist 69.3, generalist 62.5, mates 74.0, loneblade 67.6,
climber 55.6, quiet 71.5, moneymaker 64.1, all within two errors of rules 18. Inert: `garrison`
changes 493 of 560 cells, alive at 69 +0.5 (noise). Choices (800 a cell): no answer to the oath
or the farm is best in any cell for the grade; stop moves the household's loss down 4.4 to 14.5
points by policy; the garrison off against each policy's own play moves the grade from +1.0
(climber) to -1.9 (moneymaker). The bots always hush or name, and always help: the farm's stop is
a player's choice the bots never make. gate:check deterministic on 3,960 runs; career-bot 280
careers, none differed; slice 2,016, no faults; reach: every step reached; golden rewritten
(rules moved). A read of one career's 53-56 moved the oath ahead of the year's first duty and
took "in the spring" out of the winter of 53.

### Rules 20: chapter 5, the knife and the general (2026-12-23)

FRAME-chapter5, approved ("1. yes 2. yes 3. escort as a moment 4. yes"). 57-59 is chapter 5: the
posting is Judaea under Felix (`felix`) or Armenia with Corbulo (`artaxata`), and 59 is its last
season (the plan's ways, steps and climax). The rules (`data.ts`, `season.ts`): KEYFIGHTS.olives
(line, danger 1.3: the Egyptian on the Mount of Olives, Judaea's first fight of 57) and
KEYFIGHTS.volandum (line, danger 1.0: the fort taken in a day, Armenia's first fight of 58);
CHAPTER5.prisoner (the escort, 58 in Judaea, after the fights: the prisoner of Tarsus taken by
night to Caesarea, named once as "a Jew of Tarsus, a citizen"), CHAPTER5.caesarea (the market, 59,
before the climax: the plunder of the Jews' houses; contact judaea), CHAPTER5.deserter (the snow,
spring 58 in Armenia: a man of the section with his boots on; contact corbulo) and CHAPTER5.caves
(59, before the climax: the general's order to fire the caves; contact armenia). Armenia's climax
and objective are Tigranocerta, put in 59 (Tacitus tells it under 60). New in the rules: a moment
can lose a man without a fight (`FightFx.manGone`: `executed` or `deserted`, told among the
fallen); the bots count a man lost as -2 (`policies.ts` fxValue), because without it they reported
the deserter half the time and 205 men of 378 careers were executed. Switch `chapter5` takes all of
it away. The moment ids are `prisoner` and `caesarea`: `market` was already a Britain moment and
`escort` an answer id, and the collision crashed the bots. The words: `chapter5.ts` (the two key
fights and four moments), `chapter5judaea.ts`, `chapter5armenia.ts` (each posting's plan),
`chapter5nights.ts` (the night of 58 in each place and the winters of 57-59: the Egyptian gone,
Drusilla, the amphitheatre, the prisoner kept for money, Festus and Pallas; the winter under canvas,
Artaxata burned, Tigranocerta's citadel, Tigranes; Agrippina's murder in both). The artaxata
objective is reworded to Tigranocerta. A words fault met in the read: "You are a immunis" (all
winters since the first) now reads "an immunis" (`rank_line`).

Measured: the Mount of Olives won or decisive 84.4% (319/378) at 1.3 (91.3% at 1.0); Volandum 75.5%
(277/367), the section member down 1.3% and 4.1%; careers ending in 57-59, Judaea 15/378, Armenia
38/378; 420 paired careers on and off each posting, alive at 69 +1.7 ±5.1 (Judaea) and -1.9 ±5.0
(Armenia). Gate (5,600 careers, alive at 69, ±1.6-1.8): specialist 69.1, generalist 66.5, mates
73.3, loneblade 65.6, climber 55.3, quiet 70.3, moneymaker 65.6, all within two errors of rules 19
(generalist +4.0, the largest, against ±2.4). The posting is chosen in 44.8% (Judaea) and 43.7%
(Armenia) of careers (the rest ended before 57); the objective met in 69.8% and 72.7% of those who
finished it. Inert: `chapter5` changes 483 of 560 cells, alive at 69 +1.2 (noise). Choices (800 a
cell, each moment forced on its own posting): the escort, the market and the caves are best in no
cell for the grade; the deserter's answers fall hold, report, let, by 1 to 4 grade points a step
(report and let each lose the man), and hold is best in 2 of 7 cells, noise in the rest. The
caves' refuse disgraces the loneblade 7.6% (base 1.6%). Chapter 5 off against each policy's own
play: +1.2 (loneblade) to -1.4 (climber). The bots always take the market's plunder, always hold the
deserter and open the caves; the escort splits close 85, talk 109, scout 51. gate:check
deterministic on 3,960 runs; reach: every step reached; golden rewritten (rules moved).

### Rules 21: the deserter pays in favour (2026-12-23)

The author, on rules 20's deserter, where holding him was best for the grade in every cell that
differed: "Pay off in favour." Reporting him now raises the patron's favour by 2, 1.2 or 0.6 and
Corbulo's household's warmth by 2, 1.5 or 1 (clean, price, wrong); the man is still put to death.
The words of each outcome say the general's household took his name and the patron heard. Favour 1
was tried first and moved reporting's grade by 0.2 at most (forced, 800 careers a cell): a man lost
costs more than a step of favour, because he is one fewer man to cover you (about 3 points alive at
69). At favour 2, forced on Armenia (800 a cell, grade): hold, report, let = specialist 76.6, 72.2,
71.6; generalist 63.6, 60.1, 59.7; mates 65.7, 64.4, 62.3; loneblade 64.4, 67.4, 61.1; climber 67.1,
64.8, 62.0; quiet 72.0, 70.8, 68.8; moneymaker 79.2, 78.3, 76.9. Reporting is now best for the
loneblade and within about a point of holding for mates, quiet and moneymaker; holding stays best
for the specialist and generalist.

The bots now report (400 careers a policy): climber 309 of 312, quiet 216 of 345, moneymaker 226 of
333, loneblade 52 of 163; the others rarely reach the moment. Gate (5,600 careers, alive at 69):
specialist 69.3, generalist 66.5, mates 73.3, loneblade 65.8, climber 51.0, quiet 70.1, moneymaker
63.5. The climber falls 4.3 from rules 20 (55.3), beyond two errors (±2.5), and its grade 3.0
(60.5 to 57.5): it trades the man for the favour, and the trade is worse for it than holding. The
moneymaker falls 2.1. Armenia's objective met rises from 72.7% to 77.5% (Corbulo's warmth). Inert:
`chapter5` changes 483 of 560 cells. gate:check deterministic on 3,960 runs; career-bot 280
careers, none differed; reach: every step reached; golden rewritten.

### Rules 22: chapter 6, the revolt (2026-12-23)

FRAME-chapter6, approved "1. yes 2. yes 3. yes 4. yes". The year 60 is now the war in Tacitus's
order, and 61 the reckoning. Switch `chapter6`; off restores the old 60 (a hidden swimming roll at
Mona) and 61 (the battle, unnamed).

- **60.** The rumours; the spring warning, only if they were heard and his household is in Britain;
  the strait; Mona (key fight, line, danger 1.2); the groves; the news of the colony and the question
  to ride for Londinium or stay; Londinium; the march's duty and fights; the battle (key fight,
  line, danger 1.2); the wagons; the night; the winter.
- **61.** `SEGMENTS.reckoning`: danger 1.1, 2.4 fights; its own openings for the revolt's duties; then
  Camulorix. Handed over, he is no contact any more.
- **The warning.** The household's loss is halved only if word reached her: a rider always, a letter
  unless it goes wrong, the governor's staff never. Before, hearing the rumours was enough.
- **The battle takes every man who can stand.** One put down earlier in 60 fights it a wound worse.
  As first built he sat it out, and 310 of 666 careers missed the battle.
- **The battle's danger is 1.2.** At 1.5, the old fight's, it was won 54.9% (344 of 627), a man in
  four down. At 1.2 it is won 75.8% (1,644 of 2,169), 10.7% down; Mona 87.4% (1,982 of 2,267), 2.7%.
- **Paulinus and Otho.** `paulinus` is Otho's second contact. Letters and quiet years warm any contact,
  so 1,647 of 2,057 careers past 61 ended with him warm, and at Otho's old threshold of 8.5 the
  specialist changed history in 58.9% of careers against 44.4% with the chapter off. Smaller thanks
  for the battle did not move it (400 careers a policy at three sizes). The threshold is now 9.5: the
  point he is worth is needed. Otho's road, rules 20 to rules 22: specialist 40.0 to 37.5, generalist
  32.6 to 30.8, mates 25.0 to 23.4, loneblade 9.9 to 0.6 (it keeps no contacts), climber 30.3 to
  24.1, quiet 21.0 to 15.4, moneymaker 38.1 to 31.1. The SPEC's 15-30% for strong play is still
  exceeded by the best styles, as it was before this chapter.

Measured. Gate (5,600 careers, alive at 69, rules 21 to 22): specialist 69.3 to 68.9, generalist
66.5 to 64.5, mates 73.3 to 73.5, loneblade 65.8 to 69.8, climber 51.0 to 49.4, quiet 70.1 to 66.3,
moneymaker 63.5 to 59.1 (each +-1.6 to 1.8). Grade: 73.2, 63.3, 66.3, 63.2, 56.0, 64.5, 70.9. No
change passes two errors of the difference (+-2.4 one error). Chapter on against off, paired at the
old threshold: alive at 69 -0.8 +-1.8 (95%, 2,800 pairs); careers ending in 60-61 215 of 2,272
against 163; households lost 552 of 1,453 against 500 of 1,500. Choices (800 careers a cell, seven
policies, at the old threshold): no answer of the six moments moves the grade beyond noise in any
cell; the warning moves the household (rider 5.8 points fewer lost, staff 16.8 more, largest cells).
Inert: `chapter6` changes 445 of 560. gate:check deterministic, invariants hold; reach: every step
reached; career-bot 280 careers, none differed; slice no faults; golden rewritten.

### Rules 23: a man's time in the legions (2026-12-24)

The author's rule (SPEC 2026-12-24). `SERVICE` in data.ts, `terms` in winter.ts, the words in
`src/game/service.ts`, the counter on the Section tab, a playtest jump ("A man's time is up").

- **The counter** runs from each man's oath. Kaeso and Varro 42, with the hero; Celer 23 ("twenty years
  on the Rhine" by 43); the old hand 27; the other three 1 to 6 years before 42.
- **At 25, and every 5 after**, he leans to go, to stay, or neither, and says so. The hero asks him to
  stay, tells him to go, or leaves it to him. His word moves the chance by 0.15 a point of trust, and
  against him under a grudge. Each later term a man is 0.15 less likely to sign. He is told at the start of
  that winter, so he can be sat with first.
- **Each answer costs or pays.** Asked to stay and then falls: every other man's trust falls 0.25. Told
  to go, and goes: every other man's rises 0.25. Left to choose, and stays: his own rises 0.5.
- **A man who retires counts as one who lived** in the grade (a named man always; another if he was a
  veteran five years beside the hero). He does not make room for a later named man: that still takes a
  death (the author, 2026-12-09).
- **Transfers.** Half of all new men arrive with 2 to 16 years served, and the skill of them, to 2.
- **Nobody is let go in 68 or 69** (a judgement). The question stops before the empire breaks. (Since rules
  24 it does not stop: from 67 a man who would go is held, and it is a scene.)
- The draws are on a stream of their own: with `service` off, rules 23 plays exactly as rules 22.

Measured. Gate (5,600 careers, rules 22 to 23). Alive at 69: specialist 68.9 to 64.0, generalist 64.5
to 62.8, mates 73.5 to 70.9, loneblade 69.8 to 66.6, climber 49.4 to 48.1, quiet 66.3 to 62.8, moneymaker
59.1 to 54.0 (each +-1.6 to 1.8). Every style falls, the specialist and moneymaker by about two errors of
the difference (one is 2.4): men leave in 67, the last winter before the war. Grade: 70.6, 63.4, 65.7, 62.8,
56.4, 64.0, 68.8 (from 73.2, 63.3, 66.3, 63.2, 56.0, 64.5, 70.9). History changed: 33.0, 21.5, 11.5, 40.4,
41.4 (from 37.5, 26.1, 23.4, 41.5, 42.8): nearer the SPEC's 15-30% for two styles, under it for mates, who tells
every man to go. A career is asked 3.5 to 5.7 times and sends 1.4 to 3.2 men home.

Each answer forced on every man (800 careers a cell, before the last tuning of the third answer): asking
men to stay is best for the specialist (grade 70.6, against 68.0 go and 67.2 left alone) and the climber;
telling them to go is as good or better for generalist, loneblade and quiet; mates and moneymaker see no
difference. As first tuned (transfers fewer and greener, no gain from a send-off) the specialist lost 7
points of grade by letting men go. Leaving it to the man is never clearly best.

Inert: `service` changes 507 of 560. gate:check deterministic, invariants hold; reach: every step reached;
career-bot 280 careers, none differed; slice no faults; golden rewritten. The scene was first built with no line in `content/route.yaml`, and careers stopped at
it: six tests failed, `validate` warned.

### Rules 24: the quiet years, 62–67 (2026-12-24)

`docs/FRAME-quiet.md`, and the author's word on the men held back (SPEC 2026-12-24). The rules are `QUIET` in
data.ts, `toldYear` and `moment` in season.ts, `terms` in winter.ts; the words are `src/game/quiet.ts` and
`quietnights.ts`; four playtest jumps under "The end of the story".

- **62, 66 and 67 are played; 63, 64 and 65 are told**, a winter's page each: no duty, no fight, no fame.
  62 and 66 have their own duties and nights. 67 is a new place, `transit`, northern Italy: the legion
  waits for a war beyond the Caspian Gates that never comes, among deserters and river fever.
- **The letter (65).** Volusenus writes, a little too frankly, while Piso's friends are dying. Burn it,
  answer and hide it, or hand it in for money: which ends most of his favour and feeds the rival.
- **The last evening in Britain (spring 67).** The graves, Camulorix (if he is a friend), or the Batavians.
- **Corbulo (autumn 67).** Every career hears of his death. Those who served him are asked about it by officers
  of the Guard: say so and risk disgrace, say little, or give another man's name for money. This replaces
  the hidden roll. A patron at favour 4 or more still lowers the risk.
- **No discharges (winters 67 and 68).** A man at 25 (or 30) who would go is refused. One scene a winter,
  for all of them, about a written man if there is one. Go to the legate; give your word that he will walk out
  (if he then falls, the others remember); or tell him the truth, and he may be gone by morning. The hero's
  own discharge is due the same winter, and not sealed.
- **A loss is named on the button.** A moment that could cost him the man read "If not: nothing lost"; it
  now says "he is gone by morning" or "he dies for it". The chapter 5 deserter had the same fault.

Measured. Gate (5,600 careers, rules 23 to 24). Alive at 69: specialist 64.0 to 62.1, generalist 62.8 to
63.1, mates 70.9 to 69.3, loneblade 66.6 to 66.5, climber 48.1 to 44.6, quiet 62.8 to 61.9, moneymaker 54.0 to
56.0 (each +-1.6 to 1.8). Only the climber moves by more than one error of the difference (2.5). Grade: 69.6,
64.1, 64.9, 63.1, 54.5, 63.3, 70.0 (from 70.6, 63.4, 65.7, 62.8, 56.4, 64.0, 68.8). History changed: 33.1, 26.6,
17.9, 42.0, 40.1, 0, 0 (from 33.0, 21.5, 11.5, 40.4, 41.4): generalist and mates rise, most likely
because the men held in 67 are veterans in 69. The target waits for chapter 7.

Each answer forced (400 careers a cell). The letter: handing it in is worst for the men who rest on the patron
in 69 (loneblade grade 57.7 against 61.7, climber 54.2 against 57.3) and no worse for the rest. The bots
first took the money every time, so a bot backing the patron now refuses it. Corbulo: giving a name was first the best
answer for two styles (loneblade 65.3 against 61.7) because it won the patron's favour; it now pays money
and helps the rival, and no answer is more than 2.1 of grade from another. The held men: the answers are
within 0.5 of each other; the truth loses a man in 0 to 10 careers of 400. That choice is a story choice, and
its weight is meant to land in chapter 7.

Inert: `quietyears` changes 377 of 560. gate:check deterministic, invariants hold; reach: every step reached;
career-bot 280 careers, none differed; slice 2,016, no faults; golden rewritten.

### Rules 25: the year 69 in its order (2026-12-29)

`docs/FRAME-chapter7.md`, approved "Yes to all seven, go ahead": step 1 of its build order. Switch `chapter7`;
off plays the year as rules 24 did (175 careers identical, before the marks below moved). The rules are
`spring69` and `autumn69` in sixtynine.ts, called from season.ts and machine.ts; the words, **placeholders for
now**, are `src/game/chapter7.ts` and three scenes in questions.yaml. Five playtest jumps; a jump can now
name whose road it is on.

- **January:** whose man he is. Until now he chose Otho in the autumn, when Otho had been dead since April.
- **April, Bedriacum:** every man's first fight of the year, in place of one drawn. Otho's fate is decided after it.
- **July:** Otho's survivors swear to Vespasian (impact -1, no disgrace) or go home to Britain with the
  legion (alive, no throne, no part). The patron's men may go over, as before, and be seen to.
- **October, Cremona; December, the Guard's camp in Rome:** the last fight, a key fight now.
- **A man who came to Vespasian second** has 7.5 for the throne in the grade, not 15. Without it, Otho first and Vespasian
  after was the best road for grade in five styles of seven: a free try.

**What it uncovered: the last fight could not be won.** Drawn as a key fight at its old danger, Cremona was won
about one time in five and the Guard's camp about one in a hundred, with nine men in ten put down. A man of 44
meets the enemy at its strongest. It had never shown, because survival hardly depends on it. At 0.9, 0.85
and 0.8 (from 1.4, 1.3, 1.5) the three are won 73%, 75% and 74% of the time (about 3,750 careers each); the generalist and the
lone blade win over nine in ten, the others 46 to 85%. The point of impact it gives is now really earned, so the marks go up by one:
Otho 10.5 (from 9.5), the patron 13 (from 12).

Gate (5,600 careers, rules 24 to 25). Alive at 69: specialist 62.1 to 65.4, generalist 63.1 to 68.9, mates 69.3
to 70.9, loneblade 66.5 to 76.5, climber 44.6 to 48.3, quiet 61.9 to 63.5, moneymaker 56.0 to 58.4 (each +-1.5 to 1.8).
The rise for the generalist and the lone blade is the patron's road, whose last fight no longer puts them down. On
Vespasian's road every style is 1 to 3.3 points above rules 24 (800 careers a cell; the frame allowed 2, and
the excess is the last fight's lower danger). Grade: 71.7, 66.7, 64.9, 69.6, 56.0, 64.6, 71.8 (from
69.6, 64.1, 64.9, 63.1, 54.5, 63.3, 70.0). History changed: 26.6, 26.1, 13.6, 45.0, 40.0, 0, 0 (from 33.1, 26.6, 17.9,
42.0, 40.1, 0, 0). On Otho's road it is 13 to 27% for the styles that are not alone; **the patron's road is still too
easy for the lone blade and the climber**, and that is the cap's work in rules 26.

Each road forced (400 careers a cell): the last oath, home against Vespasian, is worth 0 to 3 points of survival and
costs 3 to 8 of grade: the quiet ending it was meant to be.

Inert: `chapter7` changes 362 of 560. gate:check deterministic (3,960 runs), invariants hold; reach: every step
reached; career-bot 280 careers, none differed; slice no faults; golden rewritten. Fault on the way: the new jump
was given the id `oath`, which 42 already had, so it could not be reached; a test now refuses a repeated id.

### Rules 26: the seal, Brixellum, the rival, the cap (2026-12-29)

Step 2 of the chapter 7 frame's build order. Switch `roads`. The numbers are data.ts `CHAPTER7`, `SEAL` and
`FINALE`; the rules are in sixtynine.ts; the words in `src/game/chapter7.ts` were placeholders until 2026-12-30.

- **The Batavians go (spring 68).** Stand across the gate (command), drink with them (Germanic), or let them. Easier
  for a man who drank with them on the last evening in Britain.
- **Brixellum (April 69), Otho's road.** After the battle, before Otho's fate: as a soldier (presence), with
  Paulinus's plan (letters; needs Paulinus as a friend), or bring him the section. Up to a point of impact.
- **The seal (June), every road unless Otho holds.** The men held back in 67 go home alive, or are asked
  to stay and answer by their trust, as at 25. A man given a word and then asked trusts the hero less, and so do the
  others. A man let go is replaced. He may walk out himself: alive, no throne, no part.
- **The rival, Titus Cominius Secundus.** Vitellius's officers come for Otho's centurions: twice the risk of death for a centurion
  who backed Otho, a quarter of it if the rival thinks well of him (favour 2 or more). The rival's favour counts in 69 for the first time.
- **The cap and the marks.** No more than 10 points of the patron's favour count (3.5 of impact). Otho 11.5 (from
  10.5), the patron 14 (from 13).

Gate (5,600 careers, rules 25 to 26). **History changed**, each road forced (800 careers a cell; a man may still go over):
on Otho's road specialist 25.8, generalist 25.3, moneymaker 23.5, climber 18.4, mates 14.1, quiet 8.1, loneblade
3.3. On the patron's, with no going over (400 a cell): climber 29.0, moneymaker 16.8, specialist 15.0, generalist 13.5,
loneblade 6.3, mates 4.3, quiet 1.3. So four styles are at 24 to 29% on their better road, the patron's road is the
rarer for five of seven, and **mates sit at 14%, just under the SPEC's 15**; Brixellum won them back
from the 12% the frame feared. The lone blade falls from 45% to 6% at best: he had been putting an emperor on the throne
on favour alone, which is what the cap is for.

Alive at 69: specialist 62.1, generalist 68.3, mates 67.8, loneblade 80.1, climber 47.0, quiet 63.5, moneymaker 58.0 (from
65.4, 68.9, 70.9, 76.5, 48.3, 63.5, 58.4; +-1.4 to 1.8). Grade: 69.9, 65.8, 63.6, 64.1, 52.2, 61.5, 71.7 (from 71.7,
66.7, 64.9, 69.6, 56.0, 64.6, 71.8). The generalist bot now backs Otho, his better road; with the patron it changed
sides in July six times in ten. The lone blade bot still starts with the patron and leaves him eight times in ten.

Each answer forced (800 careers a cell, at rules 25's marks). Brixellum: the best answer differs by style (the section for
specialist, mates and loneblade, the plan for moneymaker and quiet), and is worth up to 7 points of changed history. The
seal: letting go and asking to stay are within 1.5 of each other in grade; asking helps the patron's bid by up
to 4 points. Walking out is worth up to 3.5 points of survival and costs 8 to 15 of grade. The Batavians: within 0.5, a story choice.
The held men are few, 0.1 to 0.7 a career, because men are replaced young.

Inert: `roads` changes 374 of 560. gate:check deterministic (3,960 runs), invariants hold; reach: every step
reached; career-bot 280 careers, none differed; slice no faults; golden rewritten.

### Chapter 7's words and the endings (2026-12-30; words only)

About 22,000 words replace every placeholder of rules 25 and 26. The files:

- `chapter7.ts`: the shared road and Otho's (the Batavians, January's three letters, Bedriacum, Brixellum, the seal,
  the last oath). A letter comes only from a man he knows; a stranger's is talk at the fire.
- `chapter7roads.ts`: Cremona, Volusenus's room, the Guard's camp.
- `chapter7nights.ts`: the duties of 68 and, apart from them, of 69 (after July, so they name no side), the nights and winter of 68.
- `ending.ts`: one page for each way through 69 and for each way of dying, breaking or being disgraced; then a line for
  every named man, living, retired or dead; then the household; then the record. It reads the run and decides nothing.

The rules tell 69's turns as they fall (`Told` `fate`: Otho's end, the list of centurions, the oath, the horse at the
bridge). Nothing in the rules reads it, and the golden set is unchanged. The raw log lines ("HISTORY CHANGED: otho
holds the throne") no longer reach the screen. Each road was played from January and read in full. Found that way and
fixed: a favour shown as 1.2000000000000002, bold marks shown raw in scene text, and the duties of 69 asked in the words of 68.

### Rules 28: his kit (2026-12-31)

The author: "Yes to both" (equipment changes fights slightly, each piece trading one thing for another); "Go ahead".

- **The data** (`data.ts` `KIT`, `ARMOURER`). Six slots: helmet, body, shield, sword, dagger, boots. The army's issue does nothing;
  each of the other two gives one thing and takes another. Prices 30 to 200 sesterces. The armourer comes in twelve winters (44-49,
  then 52 to 62 by twos), one slot each, so every slot comes twice. He offers what the man lacks and can pay for.
- **In a fight** (`fight.ts` `kitEdge`, `kitSum`) the numbers go on the exchange's edge, by the kind of fight and the move, or on the
  chance of a sure read. They do not go on his strength: the enemy closes 70% of any gap there, so a bonus would mostly vanish.
- **In words** (`src/game/kit.ts`): twelve short scenes. What a piece trades is worked out from the numbers, never typed, so the
  words cannot disagree with the rules. The style question says when the kit helps or hurts in this kind of fight.
- **On the page:** the Soldier page lists the six and their sum; the figure wears them. Playtest jump `armourer`.
- **The bots** take the piece that suits the fights they have had most.
- **Off** (`equipment`) gives the rules 27 careers exactly: 280 careers, no figure different.

**Measured.** Each piece forced against army issue throughout, 800 careers for each of 7 policies (5,600 a piece). Fights won, in
points: plates close +1.6, skirmish -2.9; oval skirmish +2.6, mounted +5.3, line -1.0; short sword close +1.3, line -0.6; long
sword single +1.4, skirmish +1.4, mounted +5.0, close -0.8; broad dagger close +1.0, single -3.5; thin single +2.1, close -0.8;
heavy nails line +1.1, skirmish -2.4; soft soles skirmish +3.1, close -1.6. Three pieces matched to skirmish and horse (with the cap)
give +6.0 and +12.3, and cost 1.8 in the line and 2.6 close. The four that work through moves (deep, cap, short mail, thick) move no
kind by as much as a point: their trade is felt move by move. Alive at 69, mean over policies: between -1.5 (cap) and +0.6 (long),
each +-0.9, so no piece is best for everyone or a trap. The cap and the thick shield (-1.4) are the two to watch.

Gate (800 careers a policy): alive at 69 specialist 61.5, generalist 67.8, mates 66.4, loneblade 81.8, climber 50.4, quiet 63.4,
moneymaker 56.0 (from 63.3, 69.3, 67.5, 80.1, 48.3, 63.5, 60.5; +-1.4 to 1.8 each). Moneymaker's -4.5 is under two errors of the
difference; on another 800 seeds the kit cost him -1.5. Grade: 69.8, 65.1, 62.1, 65.0, 54.1, 61.7, 69.4. History changed on the
better road: 26.9, 24.8, 13.3, 4.0, 27.4, 8.9, 22.0. The lone blade's fall from 6.4 is luck, not kit: 3,200 more careers on Otho's
road gave 2.9 with the kit off and 3.1 with it on, so his true figure is about 3, not 6. `gate:check`: 3,960 runs, deterministic.

**A fault caught on the way.** A search-and-replace on the kit's numbers also changed Artaxata's mix of fights, and the first gate
measured it. The check that the off switch reproduces the last rules found it; do that check for every rules change with a switch.

### Every exchange has its image (2027-01-01; no rules)

The author: "Yes, go ahead with the exchanges".

**The count** (168 bot careers): 121 exchanges a career, the line with the drill 34, close work 42, skirmish 27,
single combat 13, mounted 5. Only the line with drill or spear had images (one for each way it could go), so
about 87 exchanges showed the bare result.

- **`src/game/fragments.ts`**: still two halves, his and yours, each true whatever the other did. His are by kind
  of fight and move. Yours are dealt from the kind's own list (`ANY`, no weapon named, so every style has words
  everywhere), the style's own where it is at home or much used (`MINE`), and each style's own move (`SPECIAL`).
- **A blow a mate took** has words of its own (`SAVED`); it had none.
- **A fight can turn** (data.ts TURNS). A line in an open field becomes close work, so the close lists have no
  walls, doors or lamps. Close work becomes single combat, so a line with people watching is marked `@` and told
  only where the fight was a single combat from the start. Tests hold both.
- **A line that needs him to attack, or to hang back,** is marked (`^`, `~`) and not told against the other.
  Reading a career in order showed "He holds still" followed by him wearing himself out on your shield.
- **Taken in turn** through the career: of the lines that are true here, the one told least, then the longest
  ago (`inTurn`). No stream is drawn.

**After** (84 careers, 116 exchanges each): none bare. New to the career when read: your half 85%, his half 59%.
The line met most often is met 3 times in the median career, 4 at the 90th percentile.

**Thin:** the horse, the spear outside the line and the sling have fewer lines of their own. The bots seldom or
never use them, so a player who lives by one of them will meet repeats sooner than these numbers say.

### Ordinary fights, told more than one way (2026-12-31; no rules)

The author: "Let's do it!", to counting how often one career shows the same opening or event, and then
writing for the worst.

**The count** (360 bot careers): 46 ordinary fights a career, 32 of them opening with no words at all (only the
line had a paragraph, one, read 14 times). 53 openings chosen, one of them (shields locked) 17 times with three
outcomes in all; 27 turns of events, many a single line; 14 broken enemies and 12 other jobs, always the same.

- **`src/game/fightscenes.ts`**: 118 scenes above the choice of a style, by the enemy and ground of the
  place (the same table the battle strip draws by) and the kind of fight.
- **`src/game/fights.ts`**: more tellings of each opening's outcome, each turn of events, the enemy breaking,
  what he does then, and another job. The one-line turns and outcomes of beats.ts were rewritten. Each agrees
  with what its answer does in data.ts, whose effect is printed after it.
- **Taken in turn** (`nth`): a telling does not come again until its list is used up, and each career starts at a
  place of its own. No stream is drawn. To count by, a fight and another job leave a mark in `Run.told`
  (`fight`, `job`), which no rule reads and nobody is told. A key fight keeps the first, plainest telling.
- `foreign` marks a telling that has the other man speaking another tongue: not told in Italy or at Rome.
- A turn of events was printed twice, on its own screen and again above the next with its outcome. Once now.

**After** (144 careers): what is read for the first time in a career, of all that is shown: scenes 95%, other
jobs 93%, turns 73%, their outcomes 83%, the enemy breaking 75%, opening outcomes 61%, endings 57%. One telling
is met at most 3 or 4 times in the median career, where the line's one paragraph was met about 14 times.

**Not done then (see the section above):** the exchanges, about 120 a career. Only the line, for legion drill and spear, has images
(fragments.ts); the other kinds of fight show the bare result.

### The three later named men arrive (2026-12-31; no rules)

The author: "Go ahead", to an arrival scene each for Pudens, Fronto and Silvanus with no choice in it.

- **The fault.** A man with a story of his own turned up as a new name in the Section list. Of 600 bot
  careers Pudens joins in 441, Fronto in 254 and Silvanus in 57.
- **`src/game/arrivals.ts`**: a scene each, naming no province (they join in all of them), with a line for
  whichever of the first three has left the place he comes into, dead or deserted (`GONE`). What lies behind
  each man is held back for what he asks later (owed.ts).
- **How it is shown.** `GameState.arrivals` holds the names still to be met. The `career` effect fills it when
  an answer brings one in, the route sends the player to `s_arrival` before the next question, and the one
  choice there (`career: met`) takes the name off. `met` is not an answer: the career, its luck and the
  golden set never hear of it. The field is optional, so older saves load as they were; a man who had
  already joined in one is not introduced late.
- `toldAt` marks that the last answer's keepsake and fight picture were shown above the arrival, or the next
  screen would show them again.
- Three new playtest points. Silvanus comes in about one career in ten, and finding one scene by scene ran past
  a minute; `Jump.can` now asks the rules alone first (under 2 s for every ready-made man).

### What people ask of him, and the women after Velvinna (2026-12-31; no rules)

The author: "Yes", to starting the writing list with the contact, the woman and the lad.

- **The fault.** The seven thread beats (rules 7) had one set of words each. Every contact had the same
  nephew, every man the same mother, every woman the same field at home, under one title, "Owed and
  owing"; and a woman met after 46 was "the woman you met in Mogontiacum" for the rest of his life.
- **`src/game/owed.ts`** (about 12,700 words with its code): a want and a test for each of the eight
  contacts, each of the six named men, and the rival patron's freedman. Of 600 bot careers about nine
  askings in ten found the contact in another province, so they ask by letter or messenger. Camulorix has
  words for both, and a third want for 61 and after, when everything has burnt. The three later
  named men always join as recruits (`replace` in winter.ts), so their pasts are from before the army.
- **`src/game/women.ts`** (about 11,000 with its code): eight women after Velvinna, each met, each with a
  home, a want and the night a child is born. `womanOf` finds who she is from the winter he met her, not
  from where she lives. A woman who has followed him abroad has the general scenes (her shop and her
  brothers are not there); what comes of a promise made to one a province away comes by letter. A second
  woman of the same place (7 in 600 careers) keeps the general words.
- `threadScene` in beats.ts picks the scene, and `told(t, run)` now takes the run, to know her name.
  Eight new playtest points begin at these scenes.
- The headman of Upper Germany is Liudger of the Vangiones everywhere; the sheet had called him a Ubian.
- Words only: golden and saves unchanged, so no gate. Names and customs are from memory (HISTORY).

### Keepsakes, and three more pictures (2026-12-31; no rules)

The author: "Yes, go ahead with the keepsakes".

- **`src/game/keepsakes.ts`** works out his pack from the record the career already keeps (`told`, `said`, the section), so
  nothing new is saved, an older save fills its pack at once, and no rule reads it. The golden set is unchanged.
- **Where each comes from.** One thing from home by background; fourteen from an answer at a moment (a few only if it went well);
  two from a key fight won (the river, the Aorsi); Celer's knife, if he taught you and died; one of Silvanus's horses, which has
  lost a leg if he is dead, as the ending says; a stone, for a man who walks out of the gate in 69 with his section alive. Where a
  scene names the object it is that object. The bead, the arrowhead, the belt plate, the flask and the pin are new. The ring or
  the letter that got him disgraced is taken away.
- **On the screen:** a grid on the Soldier page; tap a thing to read its line, the newest open. A new one is told once under
  the answer that brought it. The ending shows the whole pack. The icons are drawn in code, 32 x 32 (`src/ui/portrait/icons.ts`),
  with the portrait's tools, moved to `draw.ts` (40 portraits hashed the same before and after).
- **How full it gets** (1,764 bot careers, 63 seeds for each of 28 play styles and backgrounds): 5.7 things on average, 6.7 for
  a man alive at the end, and 0.1% of those end with two or fewer. The bots never choose the strap or the flask, so those two
  were not seen in a career; a test holds that their answers exist and give them.
- **Pictures:** `medway` at the river, `cremona` at Cremona, and a second Mona, kept as `strait`, on the crossing before the
  fight. Each fight picture takes the battle strip's place on the first screen only (`artFor`). Playtest jump `strait` added.

### The soldier's portrait, the editor and the Soldier page (2026-12-31; no rules)

The author: "Editting the character and seeing him age would be really cool"; "Yes, build the Soldier page and editor".

- **The drawing**, `src/ui/portrait/portrait.ts`: one man, 124 x 202 pixels, from two inputs in `src/game/looks.ts`. `Looks` is
  the player's choice; `Life` is read from the career (age, lasting wounds, a wound this season, dress, decorations). The face in
  the header is a crop of the same drawing. Dress: a recruit's tunic in 42, mail from 43, plumes at tesserarius and optio, a
  centurion's crest. The game runs from 17 to 44. The first draft made a man of 44 look 60, and 17 and 26 the same.
- **No rule reads looks.** They are saved beside the career (`GameState.looks`, optional, so the save version does not rise) and are
  not an answer. `tests/looks.test.ts` plays two faces through 40 answers to the same life. An older save gets a face from its seed.
- **The editor** comes between a start and the game: seven parts, with his face at 17, 30 and 44 beside him. A beard shows as
  stubble from 19 and grows from 21. In service only the cut and the beard change (the Soldier page).
- **Elsewhere:** the battle strip's small man has his skin and beard; the ending stands the recruit beside the man he became.
- **Pictures by moment:** `artFor`. A written scene keeps its own picture: the first draft put the snowy camp over the Rhine depot.
- **Next:** equipment that changes fights slightly (rules, measured).

### Rules 27: talk among Romans (2026-12-31)

The author: "Yes use presence". Switch `latin`; fight.ts `latinHere`, `readsHere`. In Italy, 67 to 69, every answer that leaned on
the local tongue was shut ("you have no word of the tongue they speak here"), though the men there are Romans: the
prisoner and forage duties, talking a man down before close work, calming a crowd. They now lean on presence, and
talking and calming have words of their own. One stays shut: nobody is talked out of the Guard's camp in December 69.

Gate (5,600 careers, rules 26 to 27; specialist, generalist, mates, loneblade, climber, quiet, moneymaker). Alive at 69:
63.3, 69.3, 67.5, 80.1, 48.3, 63.5, 60.5 (from 62.1, 68.3, 67.8, 80.1, 47.0, 63.5, 58.0; +-1.4 to 1.8). Grade: 70.7, 66.4,
63.4, 64.1, 52.9, 61.5, 73.4 (from 69.9, 65.8, 63.6, 64.1, 52.2, 61.5, 71.7). Changed history on each better road (800 a
cell): climber 28.9, specialist 26.9, generalist 25.5, moneymaker 23.1, mates 14.4, quiet 8.1, loneblade 6.4. In 700
careers the bots talked before close work 357 times (178 clean), bartered 119 times and calmed a crowd 52 times; they never
picked the prisoner's question, which they had not wanted before either.

Inert: `latin` changes 180 of 560. gate:check deterministic (3,960 runs). With the switch off, 240 careers are identical
to rules 26. Golden rewritten; fixture v1-rules26.

### The slice soak (2026-12-17; a tool, no rules)

`npm run slice` (tools/slice.ts) plays 2,016 slices, every play style and background, scene by
scene from the oath to the first posting in 47, and checks every screen: no token or
"undefined" left, a choice to take, no dead end. It is Phase 3's "2,000 slices with no
softlocks". Measured in KILLGATE round 14: no faults.

