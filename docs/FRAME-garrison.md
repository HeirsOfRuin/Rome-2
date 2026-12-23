# FRAME: the garrison years (AD 53–56: Britain, the Welsh march and Camulodunum)

> Written 2026-12-22 for the author's approval. It follows chapter 4 (`docs/FRAME-chapter4.md`,
> built as rules 18 the same day). The author, 2026-12-22: "Frame the garrison years 53-56".
> Status: **approved 2026-12-23 and built (rules 19).** See section 12.

## 1. What the garrison years are for

Chapters 2 to 4 send the section abroad. In 53 it comes home to Britain, to its own legion, for
four years with no posting. Nothing in these years is a mission. They are where the section
lives: the threads come due, the household settles, the men train and learn tongues for the East,
and the lads who survived six years of postings get old together.

They also plant 60. Boudica's revolt (chapter 6) burns Camulodunum, and Tacitus names the cause:
the veterans of the colony drove the Britons "out of their houses, ejected them from their
farms, called them captives and slaves, and the lawlessness of the veterans was encouraged by the
soldiers, who lived a similar life and hoped for similar licence" (Annals 14.31). The section are
those soldiers. If the man has a household, it waits for him in Camulodunum, because the rules put
it there (`SAFE_CITY.britain`). So the garrison years answer one question: **what kind of
soldier he is when nobody is watching**, in the place that will burn because of soldiers like him.

## 2. Decisions already made

| Decision | Source |
|---|---|
| "Time skips are told, not played: 53–55 (one scene of garrison years)", with the quiet-season rules applied in bulk | DESIGN section 2, approved 2026-12-09 |
| The garrison years stay as they are, with their own frame later | SPEC 2026-12-22 ("5. yes") |
| Chapter 5 (Felix, or Armenia under Corbulo) is 56–59 | SPEC sections 3–4 |
| Threads beat only in garrison and quiet seasons; the first woman's beats included | rules 7, rules 14 (FRAME-britain-threads) |
| The household in Britain waits at Camulodunum, which "was not safe in 60" | `data.ts` SAFE_CITY (rules 8) |
| The rumours of 60: a Briton who trusts him (Camulorix, contact `britain`) helps him hear them in time; heard in time, the household's loss chance is halved | `data.ts` RUMOURS (rules 14, halved in rules 15: "Halve it") |
| Content is fiction inside history: real campaigns and commanders, fictional men | SPEC section 1 |

**What was built differs from DESIGN, and has since 2026-12-09.** The rules (`data.ts`
TIMELINE) play 53, 54, 55 and 56 as four garrison seasons in full, and chapter 5 runs 57–59 (three
mission years), not 56–59. Nobody decided this in the SPEC; it came in with the timeline. This
frame asks for the author's word on it (section 10, question 1).

## 3. What the career does in 53–56 now

Measured 2026-12-22 (scratch, 50 seeds × 4 backgrounds × 7 policies, 1,400 careers):

| Per career that reaches 53 | Value |
|---|---|
| Reach 53 alive | 83–93% by policy |
| Career ends in 53–56 | 0–1.2% (killed at most 1.2%, the climber) |
| Questions asked in 53–56 | 56–78 (missions: 21–26 a year) |
| Fights | 5.3 (moneymaker) to 9.7 (loneblade) |
| Lads fallen | 0.6–0.9 |
| Duties | 10 |
| Thread beats | 4.2–6.0 (loneblade 0.7: he keeps no one) |
| Winter actions | 8 (two a winter): training, tongues, patrons, contacts |

What a player sees (two careers read screen by screen):
- **53 opens wrong.** The first screen is the household question written for a posting: "You
  are posted to Britain again ... She cannot go with you on the posting itself, but she could
  follow, and wait for you in Camulodunum." There is no return from the East, no legion, no
  Britain.
- **Every season is the same line:** "The legion holds the frontier forts on the Welsh march.
  Patrols, convoys, and the tribes in the hills watching." No year has its own event.
- **No winter has words.** The winters of 43–52 each tell the year; 53–56 tell nothing. Claudius
  dies in 54 and the game does not say so.
- **The nights in camp are the general set**, not Britain's.
- **The threads work** and read well: they are the best of these years already.

So the numbers are sound (a breather: almost no one dies, the section is rebuilt, the threads
come due) and the story is missing. About 60 screens with nothing to say.

## 4. The history (checked 2026-12-22)

Checked in the Perseus translation of the Annals (tertiary, as for chapter 4). Rows go into
`docs/HISTORY.md` when the frame is built.

**Britain.**
- Annals 12.40: on the death of Ostorius (52), Aulus Didius Gallus is sent; a legion under
  Manlius Valens had meanwhile been beaten by the Silures; Didius "hurried up and dispersed them".
  Venutius of the Brigantes, "preeminent in military skill", long loyal and married to the queen
  Cartimandua; a quarrel, then war; she "by cunning stratagems captured the brothers and kinsfolk
  of Venutius"; the picked youth of his party invade her kingdom; "some cohorts were sent to her
  aid and a sharp contest followed, which was at first doubtful but had a satisfactory
  termination. The legion under the command of Caesius Nasica fought with a similar result."
  Didius, "burdened with years and covered with honours, was content with acting through his
  officers and merely holding back the enemy." Tacitus says these events took "several years"
  under two governors: **no year is given.** Putting the queen's war in 55 is judgement.
- Annals 14.29: Didius "merely retained our existing possessions"; his successor Veranius (57)
  raided the Silures and died within the year, saying he would have conquered the province in
  two more.
- Annals 12.32: "a colony of a strong body of veterans was established at Camulodunum on the
  conquered lands, as a defence against the rebels, and as a means of imbuing the allies with
  respect for our laws" (Tacitus tells it under Ostorius; the year 49 is from memory).
  Annals 14.31: the veterans' seizures, the soldiers who "hoped for similar licence", the temple
  of the Divine Claudius "ever before their eyes, a citadel, as it seemed, of perpetual tyranny",
  and priests who "had to squander their whole fortunes". When the temple was begun is not told:
  showing it rising in 55–56, after Claudius was made a god, is judgement.
- Where the Fourteenth was in 53–56 is not known to me from a checked source. Keep "the frontier
  forts on the Welsh march" (already in the game) and name no fortress.

**Rome and the East** (told in the winters).
- 54: Claudius dies on 13 October, poisoned, "writers of the time" said, in mushrooms
  (Annals 12.66–67). At the palace gates "some, it is said, hesitated, and looked round and asked
  where Britannicus was"; Nero promises the guard a donative; "there was no hesitation in the
  provinces"; Claudius is made a god (12.69).
- End of 54: the Parthians drive Radamistus out of Armenia; Nero gives Domitius Corbulo the war
  for Armenia (13.6–8). This sets up chapter 5's Armenia, and Corbulo as patron.
- 55: Britannicus poisoned at dinner, buried the same night "amid storms so violent" (13.15–17).
- Felix is procurator of Judaea from 52 (chapter 4's winter): chapter 5's other posting.
- **Unchecked, from memory:** that the legions renewed their oath to the emperor every
  1 January (the Rhine legions' refusal on 1 January 69 is in Tacitus's Histories, not yet
  checked). The oath moment (G4) needs this checked before it is written.

## 5. The spine

- **G1, spring 53, home.** A told opening in place of the posting's household screen: the
  section crosses back from the East and rejoins its legion on the Welsh march under an old
  governor who fights through his officers. The section is known now; the legion is not sure it
  likes that. The household question stays (bring her to Camulodunum, or leave her where she
  is), reworded for a homecoming. Each year's season line names its year: 53 the Silures, 54 a
  quiet frontier, 55 the queen's war, 56 the colony.
- **G2, 53–56, the seasons as built:** duties, fights, the threads, winters. Unchanged rules.
- **G3, winter 53.** Didius, Manlius Valens's beaten legion, the Silures; the household at
  Camulodunum, the colony of veterans.
- **G4, 1 January 55, the oath (moment, recommended).** The news of Claudius's death reached the
  frontier in the winter. On the first day of the year the legion swears to Nero for the first
  time. In the ranks, a man of the section asks, aloud, where Britannicus is, as men did at the
  palace gate. Hush him before the centurion hears (presence; the man is grateful, or it is seen),
  take his name to the centurion (command; favour, the section's trust falls), or let it lie (he is
  flogged, or nothing happens). A soldier's small choice under a large event, the pattern of the
  scroll and the silver.
- **G5, 55, the queen's war (key fight, recommended).** The cohorts sent to Cartimandua against
  Venutius's picked young men: "a sharp contest ... at first doubtful". The section, lent to them
  for its name. A line fight on the moors against Britons who fight the way the section first
  learned to fight them in 43. Written by exchange. The first fight of the 55 season.
- **G6, 56, the farm at Camulodunum (moment, recommended).** The section is at the colony (an
  escort; leave; the household is there if he has one). Veterans of the legion, men some of them
  served beside, are putting a Trinovantian family off its land, and they ask the section for a
  hand. Help them (some silver; the old soldiers' goodwill), stop it (presence, hard: Camulorix
  hears of it, and a Briton who trusts him is one who warns him in 60; or a veteran's complaint
  reaches the patron), or walk on. This is where the rules already connect: warmth with Camulorix
  counts toward hearing the rumours of 60, which halve the household's loss. No new mechanic.
- **G7, winters 54, 55, 56.** 54: Claudius dead, the mushrooms, Nero, the new god; Corbulo given
  the East. 55: Britannicus. 56: the temple rising at Camulodunum, the priests ruined by it, and
  the offer of chapter 5 coming.
- **G8, the nights.** Six garrison nights on the Welsh march, as each posting has, in place of
  the general set.

## 6. Recommendations

**R1. Keep the four seasons played; correct the DESIGN.** Folding them into one told scene (as
DESIGN planned) would take away about five thread beats, eight winter actions (the training and
the tongues chapter 5 asks for: Aramaic for Felix, Greek for Armenia), eight fights and the
section's rebuilding. The threads only beat in garrison and quiet seasons, so a skip would starve
them. It would move every gate number. The fault is not the length; it is that the years have
nothing to say. Give them a spine (R2, R3) and read them again; if they still drag, shorten to two
played seasons then, measured.

**R2. Rules 19: three additions**, the pattern of chapters 3 and 4.
- The oath (G4), a moment on 1 January 55, any man of the section. Only once the yearly oath is
  checked; if it is not borne out, the same moment moves to the winter of 54, when the news
  comes and the legion swears to the new emperor.
- The queen's war (G5), a key fight of kind `line`, the first fight of 55, danger set by
  measurement to 70–90% won, as the wall and the cloisters were.
- The farm (G6), a moment in 56: help (money, bond), stop (presence, hard; warmth with contact
  `britain`; wrong: favour falls), walk on (the man beside him remembers it). It feeds the
  rumours of 60 only through warmth, which the rules already read.

**R3. Words, no rules:** the return (G1) in place of the posting's household line; a season line
for each year; the winters of 53–56; six garrison nights. About 9,000 words.

**R4. Leave Venutius's captured kin out.** A moment with them (the queen's hostages) was
considered: it is good, but Venutius returns in 69, and the hostages belong to that story if
chapter 7 wants them. Keep the garrison years to three additions.

**R5. Fix the drift in the docs.** DESIGN's "53–55 (one scene)" becomes the four played seasons;
SPEC's chapter 5 "56–59" becomes 57–59, as built. Words only, recorded with the author's answer.

**R6. Name no fortress.** "The frontier forts on the Welsh march" until a checked source says
where the Fourteenth was.

## 7. Who is alive, and what they are called

- The section: whoever survived chapter 4, under their own names. Nobody new is named.
- Didius Gallus: named in winter words only. Cartimandua and Venutius: named in the queen's war.
  Caesius Nasica's legion is mentioned, not met.
- Camulorix (contact `britain`, met 46): he trades at Camulodunum, so the farm in 56 is his
  market's business. He is not in the scene; he hears of it.
- The veterans at the farm: two, unnamed or with ordinary Roman names; no history attached.
- The Trinovantian family: unnamed.

## 8. Words

| Piece | Words |
|---|---|
| The return (G1), household line reworded | 600 |
| Season lines, one a year | 400 |
| The oath (moment) | 1,000 |
| The queen's war (key fight: opening, exchanges, turn, four endings) | 1,500 |
| The farm (moment) | 1,000 |
| Winters 53–56 | 2,000 |
| Six nights on the Welsh march | 2,500 |
| **Total** | **about 9,000** |

## 9. What will be measured

- The gate (5,600 careers) and gate:check; alive at 69 must stay within noise of rules 18.
- The queen's war won or decisive 70–90%; down under 5%.
- The oath and the farm: no answer best in any cell (choices, 800 a cell).
- The rumours of 60 heard in time, before and after the farm (the farm should move it only for
  those who choose to stop it, and only a little).
- inert (`garrison` switch), reach, career-bot, slice; golden rewritten; a fixture before RULES
  rises.
- A read of one career through 53–56 for voice, as for chapters 3 and 4.

## 10. For the author

1. Keep 53–56 as four played seasons (and chapter 5 as 57–59), and correct DESIGN and SPEC to
   match (R1, R5)? Or fold them to a told skip as DESIGN first planned (fewer screens, but the
   threads and the winter training lose their room, and the numbers move)?
2. Approve the three additions (R2): the oath, the queen's war, the farm?
3. The farm ties a soldier's choice in 56 to the household's fate in 60, through Camulorix's
   warmth. Is that the right reach, or should the farm stay a character beat with no effect on 60?
4. Leave Venutius's kin for chapter 7 (R4)?

## 11. Status

Approved 2026-12-23: "1. 4 played seasons 2. Yes 3. Yes it should 4. Sure". Built as rules 19.

## 12. As built

- R1/R5: four played seasons, 53-56; SPEC and DESIGN corrected (chapter 5 is 57-59).
- R2: the oath (1 January 55, before anything else that year), the queen's war (the first fight
  of 55, danger 1.25: at 1.1 it was won or decisive 84.8%, at 1.25 80.9%), the farm (autumn 56).
- Q3: the farm reaches 60. Through Camulorix's warmth alone it moved nothing measurable (rumours
  heard in time 84.5% to 85.3%); built instead as the family hiding his household, halving its
  loss: households in Britain lost in 60, help 55.0%, stop 32.0%, walk 55.2%.
- R4: Venutius's kin left for chapter 7.
- Read-through fixes: the oath moved ahead of the year's first duty; "in the spring" taken out of
  the winter of 53; the elephants, the white stone and the old fort's market taken out of the words.
- Measured: DESIGN, "Rules 19".
