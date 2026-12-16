# FRAME: prologue, From the Rhine to the beach (AD 42–43)

> Written 2026-12-15, before the prologue's scenes, for the author's approval. Chapter 1 (the
> Medway to the detachment) gets its own frame after this one is agreed. Status: **approved
> 2026-12-15** ("Approved, make the crossing choices rules, tribune at the refusal").

## 1. What the chapter is for

A citizen with a background becomes a soldier of the Fourteenth, meets the seven men he will
live or die with, and is carried, against the army's own will, across the Ocean to a beach in
Britain. The question the player answers is **what kind of man the section meets**: how he
stands at the depot, on the road, when the army refuses to sail, in the boats, and digging the
first ditch on the far side.

**The gap it fills** (the author, 2026-12-15): "we have no story as of yet of the actual
marching, boarding, passage, and landing of Britannia, nevermind the establishment before the
real push inland". Today the game goes from the oath to two winter actions and then straight
into a 43 duty that says "The legion pushes west from the Thames": two months and a river too
early.

## 2. Decisions already made

| Decision | Source (author's words, date) |
|---|---|
| The prologue is 42–43: the base on the Rhine, the Channel; enlistment, training, the lads, the refusal to sail | SPEC section 3 (2026-12-08) |
| Four backgrounds: the farmer's son, the townsman of southern Gaul, the camp-born, the freedman's son | SPEC section 12 (accepted 2026-12-08) |
| The slice builds the townsman first; the others follow | DESIGN Phase 3 |
| Seven men, every one named; Kaeso the friend, Varro the rival, Celer the veteran; Celer and one other ("the old hand") start as veterans, Varro cool | SPEC 2026-12-09, 2026-12-15 |
| Every decision is a beat: a situation, two or three approaches, clean / at a price / gone wrong; odds in words, never numbers | FRAME-decisions-and-prose, approved 2026-12-10; "Don't add numbers" |
| The original patron is a young tribune in 43; his name and career are for a later frame | SPEC sections 3, 11, 16 |
| No Macro, no Cato, no plots from the novels; the mentor is not a gruff centurion | SPEC section 1 |

## 3. The spine

Seven pieces. P1 and P2 are written per background; P3–P6 are shared, with a line or two per
background inside them. The beats (P3–P6) are new career questions, asked once, in order, in
the spring of 43 before the first campaign season (section 4 below).

| # | Scene | Where, when | The choice that matters | What it sets | Read by |
|---|---|---|---|---|---|
| P1 | **The oath** (per background) | The depot at Mogontiacum, winter 42 | None: the oath is sworn. How he came here, in his background's words | nothing | flavour; the background is already state |
| P2 | **The section** (per background) | The barrack, the drill ground, winter 42 | The two winter actions that exist (train, sit with a man) | bond, skill (existing) | the career, as now |
| P3 | **The road to the sea** | The march from the Rhine to the coast, spring 43 | A beat: the mule that will not go on / a man with ruined feet / the column's pace | bond with one man, fame, a man hurt | rules (beat fx) |
| P4 | **They will not sail** | The coast, the army refusing to board | A beat: stand with the section / speak for sailing where the officers can hear / keep your head down. The young tribune first sees him here | favour (the tribune), bond, fame | rules; the patron's thread |
| P5 | **The Ocean** | The passage, in three divisions; driven back once | A beat: a man over the side / hold the mules / keep your kit dry | bond (named), a man hurt, swimming learned | rules |
| P6 | **The beach** | The landing, unopposed; the first ditch and rampart; the Britons gone into the marshes and the forests | A beat: dig the ditch / go out with the foragers / stand the first night's watch | fame, engineering or Celtic learned, the next fight begun a step up | rules |
| P7 | **Inland** (hand-over) | The first fights of 43: Caratacus, then Togodumnus | The career's own fights, as now | as now | Chapter 1's frame takes over at the river |

The beats use only effects the rules already have (bond, fame, favour, a man hurt, learn,
the next fight a step up). Every answer's effects are listed in the build, and measured.

## 4. How it plays, and the choice for the author

**The recommendation: the beats are rules.** P3–P6 become a short fixed "crossing" in the
spring of 43: four questions the career asks in order, through the same `ask()` as everything
else, so the bots answer them and the gate measures them. Every run passes through them once.
It moves the numbers a little (fame and bond at the start of the career), so it needs a gate
run, the golden set and a fixture. That is the house rule: a choice the player makes changes
something, and what changes is measured.

**The alternative: words only.** The four scenes are told with choices that change nothing.
That is cheaper, but it is the corridor the narrative skill warns against ("a flag only text
reads is flavour; a chapter of flavour reads as a corridor"), on the first screens a player sees.

Also in this pass, words only:
- **The 42 winter screen** gets a preface in its first year: the barrack and the men, with Celer,
  Kaeso, Varro and the old hand introduced in a line each.
- **The 43 orders** stop saying "west from the Thames". The orders are by year inside Britain: 43
  is the invasion (the river, the Thames, Camulodunum); 44–47 is the push west. This is chapter 1's
  work, but it is the line players meet straight after the prologue.

## 5. Who is alive, and what they are called

| Person | At the start | Can die here? | Title, and when it changes |
|---|---|---|---|
| Celer, Kaeso, Varro, the old hand, three others | alive | No: no fight in P1–P6 (a man hurt, never killed) | none |
| Aulus Plautius | commander of the invasion | no | legate; triumphal honours later (not in the prologue) |
| Narcissus | Claudius's freedman, sent to the coast | no | named once, at the refusal |
| The young tribune (the patron) | a military tribune of the Fourteenth | no | named in a later frame |
| Caratacus, Togodumnus | sons of Cunobelinus, who is dead | not here | named only as the enemy inland (P7) |
| Claudius | emperor, in Rome | no | arrives later in 43 (chapter 1) |

## 6. Endings and deaths

None in the prologue. Nobody dies before the first fight; a beat gone wrong hurts a man, never
kills him. The first deaths are chapter 1's.

## 7. What will be measured

| Question | Tool | Target |
|---|---|---|
| Every answer of every crossing beat is taken by some policy and best for none | `npm run choices`, `npm run best` | no answer always best, none never taken |
| The crossing moves the start, not the career | `npm run gate`, `gate:check`, golden | the core tables within noise; alive in 69 within ±2 of rules 10 |
| Each beat's words agree with its effects | the playtest test (as the calibration batch) | every outcome's effect sentence matches |
| Every start reaches the crossing and leaves it | `npm run bot`, `career-bot` | none stuck; the story engine ends where the career ends |
| No place or people named where the words are shared | the calibration test | clean |

## 8. Calibration round

The first batch's voice is still waiting for the author's verdict (`docs/calibration/README.md`,
decision 1). This frame carries one scene drafted in full, **P4, They will not sail**, in that
voice, so the verdict can be given on prologue prose too. The rest is written after the
author approves the frame and the voice.

### P4 drafted: They will not sail

> The sea is the wrong colour. You have seen rivers all your life, and lakes, and once from a
> hill a marsh that went on for a day's walk. This is none of those. It is grey and it moves
> all over at once, and it smells of salt and something rotten underneath, and there is no
> other side to it.
>
> The ships are drawn up along the shore in rows, more of them than you thought there were in
> the world. Nobody is getting into them.
>
> It started with the Ninth, or the Twentieth, depending on who tells it. By the time it reaches
> your barrack it is everyone. Men sit on their packs in the lines and do not get up. The
> centurions shout, and then stop shouting, because the men are not shouting back. They are
> just sitting there, looking at the water.
>
> "Beyond the Ocean," the old hand says. He has his boots off and is working at a blister with
> the point of his knife. "There's nothing beyond the Ocean. Ask anyone. Caesar went, and he
> came back. Twice. That should tell you."
>
> "Caesar came back," Varro says.
>
> "That's my point."
>
> Kaeso laughs, too loudly. Celer does not laugh. He is watching the officers' tents, where men
> have been going in and out since dawn. [if background == camp]Your father told you about a day
> like this, on the Rhine, when he was young. He never told you how it ended.[/if]
>
> Then a man climbs onto the general's tribunal, and he is not the general. He is small and
> very clean, in a tunic too good for a camp, and when he raises his hand for quiet, a sound goes
> through the army that you have never heard before. Somebody near you says the name:
> Narcissus. The emperor's freedman. A slave, once, standing where the general stands, to tell
> free men what to do.
>
> He starts to speak. You cannot hear the words from here.
>
> You do not need to. Down at the front someone shouts it, and it runs back through the ranks
> like fire through stubble, until thirty thousand men are shouting it at the little man on the
> tribunal: *Io Saturnalia!* The feast where the slaves wear their masters' clothes.
>
> They are laughing. All of them, the whole army, sitting on their packs on the beach, laughing
> at him. And when the laughing stops they are getting up, and picking up their packs, and
> walking down to the boats, as if it had been their own idea all along.
>
> A young tribune on a grey horse is watching the men go by. He looks at your section as it
> passes. Before you are past him, you have to decide what he sees.

**The beat** (answers, what each reads, what each does; effects as data.ts already words them):

| Answer | Reads | Clean | At a price | Gone wrong |
|---|---|---|---|---|
| Stand with the section, and let them see you do it | the section | bond with every man | bond with one man | nothing |
| Get them moving: shout the step, loud enough for the tribune | presence | the tribune's favour, fame | the tribune's favour | the section's trust falls a little (Varro's most) |
| Keep your head down and your mouth shut | none | nothing | nothing | nothing |

## 9. History behind it (checked 2026-12-15, `docs/HISTORY.md`)

- **Checked against a translation (Dio 60.19, Loeb via Lexundria):** the army would not go
  beyond Gaul, "outside the known world", until Narcissus climbed Plautius's tribunal; they
  shouted "Io Saturnalia" and followed Plautius willingly; the delay made the start late in the
  season; they crossed in three divisions so a landing could not be stopped; nobody opposed the
  landing; the Britons went into the marshes and the forests.
- **Checked against secondary sources (Dio 60.20 as translated and summarised):** Plautius beat
  Caratacus first, then Togodumnus, the sons of Cunobelinus, who was dead. He took the
  surrender of part of the Bodunni (probably the Dobunni) and left a garrison before the river.
- **Checked against secondary sources:** the Fourteenth (Gemina) was at Mogontiacum (Mainz) from
  AD 9 and is usually listed among the four invading legions, with the Second, Ninth and
  Twentieth. **But** Keppie (*Britannia*) argues there is no direct evidence it was in the
  invasion. The game's premise takes the usual view; the prologue names no other legion's part
  as fact ("the Ninth, or the Twentieth, depending on who tells it").
- **Checked against secondary sources:** Richborough's twin Claudian ditches, at least 650 m
  along the shore, are read as the invasion's defended beachhead. That it was the landing place
  is debated. The prologue says "the beach", and names no place.
- **Not confirmed (from memory):** the fleet driven back once on the passage, and a light in the
  east taken as an omen. P5 leans on them only if confirmed; otherwise the passage is a hard,
  frightening crossing and nothing more.
- **Not checked:** the port they sailed from (Gesoriacum is the usual inference; Dio does not
  name it). The prologue says "the coast".

## 10. Distance from the novels

The prologue is the novels' own opening ground: a recruit on the Rhine in 42, then the
invasion. It keeps clear of them by its people and its devices:
- The Fourteenth, not the Second; Vespasian appears only as a name at the river, if at all.
- The mentor is Celer, a ranker, not a centurion.
- No training-ground montage under a brutal officer; no lost-treasure or conspiracy plot.
- The refusal is Dio's history; its telling is the section's, from the sand.
Checked before the frame is approved, against the first novel's events (the author knows them;
this frame lists what to compare).

## 11. Words

| Piece | Count | Words |
|---|---|---|
| P1 the oath, per background | 4 × 900 | 3,600 |
| P2 the section and the first winter, per background | 4 × 1,500 | 6,000 |
| P3–P6 the crossing: four scenes, each with its beat | 4 × 1,100 | 4,400 |
| Background lines inside P3–P6 | 4 × 4 × 80 | 1,300 |
| **Prologue** | | **about 15,300** (budget 20,000) |

The townsman's P1 and P2 and the shared P3–P6 are written first (the slice), about 7,000 words.

## 12. For the author

1. **Approve the frame**, or say what to change.
2. **The crossing as rules or as words** (section 4). Recommended: rules, with a gate run.
3. **The young tribune meets the hero at the refusal** (P4). His name can wait for the patron's
   frame; his first sight of the hero is here.
4. **The voice:** P4 above, with the first calibration batch already in the game.

## 13. As built

**Rules 11, 2026-12-15: the crossing (P3-P6).**
- Built as framed, with the beats as rules (data.ts `CROSSING`), in one scene with four titles
  (`q_crossing`). The words are `src/game/crossing.ts`: four scenes, about 2,900 words, and the
  sixteen background lines, about 570.
- P4 is the drafted scene, with one change: the camp-born son's line moved into the background
  lines with the others.
- Changes from the frame:
  - P3 is one situation (a man's feet have gone), not three.
  - P5's third answer is "hold your place, as drilled", not the mules. It reads drill, and a dry
    kit starts the first fight a step up.
  - P6's foraging answer teaches Celtic, and can bring an ambush.
- Measured (KILLGATE round 12): every answer best nowhere and moving no grade past noise; climber
  survival +4.0 ±1.5 against the same seeds with the crossing off; the rest within noise.
- Not yet written then: P1 (the oath) and P2 (the first winter).

**Words, 2026-12-15: the townsman's oath (P1) and the first winter (P2).**
- P1, `s_gaul` (prologue.yaml), about 590 words in three pages: the clerk and the letter, the
  father's wine and the creditors, the road north, the surgeon, the line in the yard and the oath
  said back a phrase at a time. The oath's words are not quoted (not checked). The youth with
  good boots who stands apart is Varro.
- P2, `src/game/prologue.ts`, about 360 words shared and a line for each background (all four
  written, about 50 words each): the room of eight, Celer, the old hand by his drawn name, Kaeso,
  Varro, and the other three by name and voice. Shown before the first winter action of 42 only
  (`{first_winter}` on q_winter).
- Both are under the frame's budget (900 and 1,500): the screens were long enough on a phone.
- Still placeholders: the farmer's, the camp-born son's and the freedman's oaths.

**Words, 2026-12-16: the other three oaths (P1).** The farmer's son (the surgeon and the sack of
sand; the third son of a hill farm in north Italy; over the mountains with a draft), the
camp-born son (the centurion who knew his father; the settlement outside the walls; his mother
not asked about), the freedman's son (the clerk and the Greek last name; his father's bakery in
Rome; a knife and a man who would like to find him). About 520 words each in three pages, the
same yard and the same line at the end as the townsman's, with Varro in the line in every one.
The prologue's P1 and P2 are now written for all four backgrounds.

