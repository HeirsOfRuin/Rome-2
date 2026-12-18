# FRAME: chapter 1, Britannia (AD 43–46, the detachment in the winter of 46/47)

> Written 2026-12-15, before the chapter's scenes, for the author's approval. It follows the
> prologue (`docs/FRAME-prologue.md`, built: the crossing ends on the beach in the spring of 43).
> Status: **approved** 2026-12-15 ("I like Publius Volsenus. I agree with all other recommendations"); rules 12 built (section 13).

## 1. What the chapter is for

A recruit becomes a soldier: the first fights inland, the river, the Thames, the emperor at
Camulodunum, then three years of the push north-west. Here the section becomes his or does not,
and a young tribune who saw him on the beach decides whether to ask for him. The question
the player answers is **what the section is for, under fire, the first time it matters**: how
he fights at the river, whether he goes into the marsh after the beaten, and what he does when
the tribune puts him in front of the emperor's army.

## 2. Decisions already made

| Decision | Source (author's words, date) |
|---|---|
| Chapter 1 is 43–47: the Medway, the Thames, Camulodunum, the push north-west; the section forms; it ends with the section detached, asked for by the original patron, then a young tribune | SPEC section 3 (2026-12-08) |
| The young tribune first sees him at the refusal to sail; the crossing's choices are rules | SPEC 2026-12-15: "Approved, make the crossing choices rules, tribune at the refusal" |
| Key fights are written by exchange; the Medway crossing is the first, in the line, turning to close work | DESIGN 6.1, Phase 2 |
| Kaeso the friend, Varro the rival, Celer the veteran; Celer and the old hand start as veterans | SPEC 2026-12-15 |
| The outcome is told plainly, the result in bold | SPEC 2026-12-15 |
| Every decision is a beat with odds in words, never numbers | FRAME-decisions-and-prose (approved 2026-12-10) |
| No Macro, no Cato, no plots or devices from the novels | SPEC section 1 |
| Chapter 1 has 28,000 words | DESIGN 7.1 |

## 3. The spine

What the career does in 43–46 now: the crossing, then the 43 season (two duties, two or three
fights drawn by kind, a hidden swimming roll for "the medway" deed), then 44, 45 and 46 as
ordinary seasons in Britain, then in 47 the first posting. The chapter keeps that skeleton and
puts four fixed moments into 43, and words into the rest.

| # | Scene | Where, when | The choice that matters | What it sets | Read by |
|---|---|---|---|---|---|
| C1 | **Inland** | Summer 43: the first fights, against Caratacus, then Togodumnus | The season's first duty and first fight, as now | as now | the career |
| C2 | **The night before the river** (rules) | The near bank; the auxiliaries are to swim at first light | Volunteer to swim it with them (swimming) / get the section ready for the second day (command) / sleep while you can (none) | the deed (fame, a chance of a decoration) or a fall in the water; or the river fight begun a step up | the river (C3); the deed count; fame |
| C3 | **The river** (key fight, rules) | The second day; the legions cross | The fight itself: a line fight, danger 1.2, turning to close work. Written opening, written exchanges, a written after for won / routed / lost / down | the result, fame, a man down, a named man lost | the grade, the section, the after's words |
| C4 | **The marsh** (rules) | The Britons fall back over the Thames; the Romans follow into the marshes and lose men there (Dio 60.20) | Go in after them (fieldcraft) / hold the edge and keep the section together (section) / pull back and report what you saw (letters) | fame; a man hurt; an ambush; the section's trust | the season |
| C5 | **Camulodunum** (rules) | Autumn 43: the emperor comes, the last battle, the town taken | The tribune needs men for the emperor's day. Put yourself forward (presence: opens only if the tribune remembers you, the refusal's favour) / put Kaeso forward instead (the friend's trust) / stay in the ranks | the patron's favour, fame; Kaeso's trust | the detachment (C7); chapter 2's posting |
| C6 | **North-west** (words) | 44, 45, 46: the legion going north-west, fort by fort | The seasons, duties and fights as now, told in Britain's own words by year | as now | the career |
| C7 | **The tribune asks** (words) | The winter of 46/47 | The chapter 2 posting choice, as now. It is the tribune who asks, and what he says reads his favour: he remembers the beach and Camulodunum, or he only needs men | as now (the patron's favour +1) | chapter 2 |

**What reads what.** C2's choice changes C3's odds; C3's result is in every later grade; C5
reads the refusal (the first read-back of a prologue choice) and is read by C7's words and the
patron's favour from then on. Nothing set here is flavour only.

## 4. How it plays

**The recommendation: C2–C5 are rules (rules 12), C1, C6 and C7 are words.**
- **C2 replaces a hidden roll.** Today "the medway" deed is a swimming check the player never
  sees. Made a choice, a swimmer can take it and a poor swimmer can see what it would cost.
- **C3 is the season's second fight, fixed.** It takes the place of one fight drawn by kind, so
  the season's fight count is held where it was (KILLGATE round 6 kept fight counts steady).
  The first fight of 43 stays drawn: Dio has two actions before the river.
- **C4 and C5 are beats, a duty's size,** like the crossing.
- **The key fight's words live with the rest of the game's words.** DESIGN 7.3 sketched the key
  fight as a YAML scene with `exchanges` and `after`. Since then every beat's words have gone in
  TypeScript, keyed by id and read through the screen's variables (`crossing.ts`, `beats.ts`).
  The river would be the same: `src/game/keyfights.ts`, keyed by the fight's name, read by the
  fight screens. No engine schema change; the YAML draft in `docs/calibration/` moves across.

**The alternative: C3 only.** The river as a named fight, the rest as words. Cheaper, but it
leaves the deed hidden and the refusal's favour unread until 47.

## 5. Who is alive, and what they are called

| Person | At the start | Can die here? | Title, and when it changes |
|---|---|---|---|
| Celer, Kaeso, Varro, the old hand, three others | alive | **Yes, from C1 on**: the first deaths of the career. A named man's death at the river gets its own line | none |
| The young tribune (the patron) | a military tribune of the Fourteenth | no | named here (decision 2) |
| Aulus Plautius | commander of the invasion, then governor | no | "the general" in 43; governor from 43 |
| Flavius Vespasian, his brother Sabinus | legate of the Second; Sabinus with him | no | named once, at the river, at a distance |
| Hosidius Geta | an officer who wins the second day | no | named once; triumphal honours (not shown) |
| Caratacus | son of Cunobelinus | no (escapes west) | named as the enemy; he is still fighting in 51 |
| Togodumnus | son of Cunobelinus | dies after the Thames, off-screen (Dio 60.21) | a continuity rule: never alive after 43 |
| Claudius | emperor | no | in Britain about sixteen days in 43 |

## 6. Endings and deaths

Death, discharge as unfit, or nothing, from the first fight of 43 as now. The river can kill
him (a line fight, then close work). The after for "down" has two tellings: a man of the section
drags him out, or nobody does (DOWN.rescueBond, as in the Medway draft).

## 7. What will be measured

| Question | Tool | Target |
|---|---|---|
| The river is a real fight, not a wall | `npm run gate` + a scratch count | won by a recruit in 43 at about the rate of a line fight that year (measure first); death at the river under 3% of careers |
| Survival holds | `npm run gate`, paired with the four beats off | alive in 69 within ±2 of rules 11 for every policy, or the cause read in a trace |
| Each answer is taken and best nowhere | the crossing's own `best` run, extended | no answer always best, none never taken |
| The refusal now reads forward | `npm run reach` | C5's "put yourself forward" open in some runs, shut in others |
| Words hold in every state (a named man dead before the river) | playtest tests, `scan --strict` | no token left; a dead man is never at your shoulder |

## 8. Calibration round

The river is already drafted (`docs/calibration/medway-crossing.yaml`, the Duet session's,
revised 2026-12-14). It becomes the chapter's calibration piece once it plays: the author reads
it in the game, at the river, before C4–C7 are written.

## 9. History behind it (checked 2026-12-15; rows in `docs/HISTORY.md`)

- **The river (Dio 60.20; the Cary translation as quoted, and secondary sources):** the Britons
  thought the Romans could not cross without a bridge; auxiliaries used to swimming in full
  armour crossed and went for the chariot horses; Vespasian and his brother Sabinus crossed;
  the fight went to a second day, when Hosidius Geta, nearly captured, won it, and received
  triumphal honours though he had not been consul. Dio names no river: "the Medway" is a modern
  reading, and the game says "the river".
- **The Thames (Dio 60.20):** the Britons fell back to the Thames near its mouth, where at flood
  tide it forms a lake; the swimmers crossed again and others by a bridge a little upstream;
  following carelessly, the Romans got into marshes and lost a number of men.
- **After (Dio 60.21):** Togodumnus died; Plautius halted, held what he had and sent for Claudius.
  Claudius joined the army at the Thames, crossed, beat the Britons and took Camulodunum, the
  capital of Cunobelinus; he stayed in Britain about sixteen days.
- **Disputed, so not shown:** the elephants. Dio says equipment "including elephants" was
  gathered; a 2022 *Britannia* article argues they never crossed. The men can talk about them.
- **Disputed, so not counted:** the kings who surrendered. The arch in Rome is restored as
  "eleven kings"; the number is a restoration. The game says "the kings".
- **Vespasian (Suetonius, Vespasian 4):** thirty battles, two powerful tribes, more than twenty
  strongholds, the Isle of Wight. That is the Second's war in the south-west, not the
  Fourteenth's; it is heard of, not fought.
- **The Fourteenth in 44–46: not known.** Its march north-west along Watling Street, and the
  camps at Mancetter and Leighton, belong to Ostorius Scapula, 47 on (secondary; Mancetter's date
  is uncertain, c. 45 is a guess). Wroxeter is c. 57–60. So C6 names no fort and no road: "north
  and west, fort by fort", the tribes "that have not come in".

## 10. Distance from the novels

This is the novels' second book's ground: the river, the Thames, the emperor's arrival,
Camulodunum. The frame keeps clear by:
- The Fourteenth, not the Second. Vespasian is a name across the water, never a character.
- No plot against the emperor, and no threat to him at Camulodunum. The emperor's day is a
  parade of men, not a danger.
- No elephants on screen (history and distance agree).
- Celer is a ranker, not a centurion; the tribune is not a spymaster.
The author knows the books: check C3 and C5 against the second.

## 11. Words

| Piece | Words |
|---|---|
| C2 the night before the river | 700 |
| C3 the river: opening, four exchanges, the turn to close work, four afters (two for down) | 2,400 |
| C4 the marsh | 900 |
| C5 Camulodunum | 1,400 |
| C7 the tribune asks | 1,000 |
| C6 Britain's words by year (orders for 44–46, the duty deck told on British ground: twelve duties) | 4,500 |
| The first deaths: a line for each named man killed in 43–46 | 600 |
| **This pass** | **about 11,500** |
| Left of chapter 1's 28,000 | about 16,500: the section's first scenes (Kaeso, Varro, Celer), the winters of 43–46, Britain's nights |

## 12. For the author

1. **Approve the frame**, or say what to change.
2. **The tribune's name.** He is fictional (in 69 he can take the throne), so he cannot be a
   real man, nor share a family name with a man prominent in 43–69 (Vettius Bolanus governed
   Britain in 69; a Sentius Saturninus served in the invasion; Petillius, Cestius, Calpurnius
   and Statilius are all taken). Three from families that existed and left no one in those
   years (from memory, to check before use):
   - **Marcus Aufidius Lurco**
   - **Gnaeus Tremellius Scrofa**
   - **Publius Volusenus**, as if a descendant of the officer Caesar sent to scout Britain in
     55 BC
   - Or name him yourself.
3. **C2–C5 as rules** (recommended) or the river only.
4. **The key fight's words in TypeScript** like every other beat (recommended), not the YAML
   schema DESIGN 7.3 sketched.

## 13. As built

**Rules 12, 2026-12-15: the river, C2-C5.** Built as framed, with these changes:
- **The river's danger is 1.0, not 1.2.** At 1.2 it put 28% of careers down against 9% for an
  ordinary line fight in 43; the forced turn into close work does most of that. At 1.0: won or
  routed 58%, down 23%, killed 2.2% of careers (KILLGATE round 13).
- **Camulodunum ends the season,** dated autumn, and is asked of a man who went down at the
  river: it is a parade, and a fifth of careers would otherwise never have the refusal read.
- **The key fight's words are in `src/game/chapter1.ts`,** with the moments' and the tribune's
  (not `keyfights.ts`): the river's after names only men alive when it ended.
- **The night's swim is carrying lines over in the dark,** ahead of the Batavians, so the
  section's own crossing next morning still stands.
- **C7 is a line before the first posting** (`{posting_intro}`): the tribune by his favour, three
  tellings (he remembers the beach and Camulodunum; he places you; he only needs men).
- **C6:** the orders for 44-46 read "north and west from the Thames, fort by fort" (no fort or
  road named). Britain's deck is told on British ground (2026-12-16, `src/game/britain.ts`): the
  six duties beside the ford, about 4,300 words, the same answers and effects. They are dealt in
  43 too, so they name no fort, road, tribe or year. Britain's deck is seven duties, not the
  frame's twelve. The revolt of 60-61 has its own words too (2026-12-16, `REVOLT_DUTIES`, about
  4,000), naming no town, battle or leader: chapter 6 is not framed.
- **The first deaths** (2026-12-16, words.ts `FIRST_DEATHS`): Kaeso, Varro and Celer killed in
  43-46 each have a written line in place of "His story ends here", one for a death beside you in
  a fight and one for the campaign's (about 500 words). The newcomers can only die here in rare
  careers and keep the plain line. Chapter 1's pass of the frame is built.
- **The quiet's -2.4 ±1.3** with the river on is accepted (SPEC 2026-12-16).
- **Britain's nights** (2026-12-18, `src/game/britain.ts` `BRITAIN_NIGHTS`): the six nights in
  camp told in Britain as the legion comes into winter quarters in 44 and 46, about 3,300 words,
  the same answers and effects. The letter-home night is a soldier's will here: in 44 it could
  fall on Kaeso, whose letter home is his own section scene that winter. The night is now dated
  autumn, the season's end, where it falls (it read "Summer" over a winter's night); no rule
  reads the date, and the golden set is unchanged. Left of chapter 1: the winters of 43-46.

