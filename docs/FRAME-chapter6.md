# FRAME: chapter 6, the revolt (AD 60–61: Mona, the colony, the battle, the reckoning)

> Written 2026-12-23, before the chapter's scenes, for the author's approval. It follows chapter 5
> (`docs/FRAME-chapter5.md`, built as rules 20; the deserter's favour as rules 21). The author,
> 2026-12-23, on the next step: "Go ahead".
> Status: **approved 2026-12-23** ("1. yes 2. yes 3. yes 4. yes"); built as rules 22 (section 12).

## 1. What the chapter is for

Chapters 2 to 5 sent the section abroad and asked what kind of master it wants to be known to.
Chapter 6 brings it home and takes the question away. There is no posting to choose. The province
it helped to conquer in 43 rises behind it, the colony it watched being built burns, and if the
household made its home there, it is in the town.

The chapter is about **what the section owes, and to whom, when everything is owed at once**:
- to the household at Camulodunum, 250 miles behind the army;
- to the people of Londinium, whom the governor leaves to die to save the province;
- to the men in the line, in the one battle the whole career has been leading to;
- and, after it, to the Britons it knows: the hide trader Camulorix, a Trinovantian, and the
  family at the farm.

History decides how it ends. Mona falls; Camulodunum, Londinium and Verulamium burn; about 10,000
men of the Fourteenth, the veterans of the Twentieth and the auxiliaries beat a host Tacitus puts
at 80,000 dead; Boudica takes poison; the governor is recalled the next year. The section changes
only what it saved, what it did with its hands, and whose eye it caught. The Fourteenth comes out of
the chapter as the legion "particularly distinguished ... by quelling the revolt in Britain"
(Histories 2.11). That reputation is what makes the section worth buying in 69.

## 2. Decisions already made

| Decision | Source (author's words, date) |
|---|---|
| Chapter 6 is "The revolt, 60–61, Britain: Mona, the march, the battle". "Rumours of trouble in Britain reach them abroad, and they are sent back. They return to their own legion as men with a name: Mona, Camulodunum burned, the last battle. *Martia Victrix*." Rank at entry: optio to centurion | SPEC section 3 (2026-12-08) |
| "Back to Britain for the revolt" | SPEC 2026-12-08 |
| Chapters 1, 6 and 7 are shared by every run | SPEC section 3 |
| "Big battles are scenes, not a tactics layer. The battle is authored; his part in it is a" fight | SPEC section 7 |
| The household's danger: "danger can reach them (Camulodunum in 60)" | SPEC section 9 |
| The rumours of 60 are a test: Camulorix's warmth counts half ("Halve it") | SPEC 2026-12-18 |
| Stopping the eviction at the farm in 56 has the family hide the household in 60 | SPEC 2026-12-23 ("Keep the farm as built") |
| Venutius's captured kin are left for chapter 7 | SPEC 2026-12-23 |
| 24,000 words: rumours, the return, Mona, the march, the battle | DESIGN 7.1 |
| The battle strip draws every fight; Romans against Britons is the calibrated set | SPEC 2026-12-19 |

## 3. What the career already does in 60–61

The two seasons play fully as rules (`TIMELINE`: 60 `revolt` with the deed `mona` and the rumours;
61 `revolt` with the battle). Only the words are generic (`britain.ts` REVOLT_DUTIES; one line in
`beats.ts`: "The province is burning behind the army").

- **The season** (`SEGMENTS.revolt`): danger 1.3, 3.3 fights a season (line 0.6, close 0.2,
  single 0.1, skirmish 0.1), plunder; the strip draws Britons in the field.
- **The rumours (60):** a hidden roll on Celtic, fieldcraft, presence and Camulorix's warmth.
  Heard in time: fame 6, the patron's favour +1, the household's loss halved.
- **Mona (60):** a hidden deed on swimming: 4% hurt, else 50% at level 1 (+15% a level), fame and a
  30% chance of a decoration.
- **The household (60):** if it is in Britain, `go` or `stay`. Going is a close fight at 1.4; the
  household is lost with 75% (stay, or the fight lost) or 25% (went and won), halved if warned,
  halved again if the farm family hides it.
- **The battle (61):** one line fight at danger 1.5 after the season's fights; not down: fame 4 and
  a field promotion.

Measured on 1,680 careers (60 seeds, 4 backgrounds, 7 policies; scratch, `tools/_ch6.mjs`, rules 21):

| Policy | Reach 60 | Household in Britain | Rumours heard | Household lost (of those in Britain) | Mona deed | Battle not down | Ends 60–61 (killed) | Questions (60, 61) | Fights (60, 61) | Section fallen |
|---|---|---|---|---|---|---|---|---|---|---|
| specialist | 86% | 96% | 90% | 35% | 12% | 98% | 8% (4%) | 23, 22 | 2.7, 3.0 | 0.42 |
| generalist | 83% | 97% | 93% | 21% | 44% | 98% | 7% (3%) | 26, 27 | 3.3, 3.7 | 0.88 |
| mates | 85% | 98% | 85% | 30% | 15% | 99% | 5% (1%) | 26, 24 | 3.3, 3.2 | 0.76 |
| loneblade | 88% | 0% | 86% | — | 12% | 96% | 6% (5%) | 22, 25 | 3.3, 3.8 | 0.95 |
| climber | 70% | 11% | 97% | 21% | 16% | 96% | 13% (7%) | 20, 21 | 2.5, 3.0 | 0.54 |
| quiet | 85% | 91% | 83% | 32% | 14% | 99% | 8% (3%) | 22, 20 | 2.6, 2.6 | 0.58 |
| moneymaker | 79% | 86% | 99% | 23% | 13% | 99% | 9% (5%) | 20, 21 | 2.5, 2.7 | 0.68 |

Read:
- **The chapter has no choices of its own.** About 22 questions a season, all of them the generic
  duties, fights, nights and winters. The only answer that is the chapter's is `go`/`stay`, and every
  bot with a household goes. The rumours and Mona are hidden rolls.
- **The battle is not a climax.** 96–99% come through it standing, and it is one ordinary fight at
  1.5. The battle the career has been leading to since 43 plays like a hard skirmish.
- **The household is the chapter's real weight.** A fifth to a third of households in Britain are
  lost, and the player has one blind choice about it.
- **The order is off by a year.** The career puts the revolt in 60 and the battle in 61. Every source
  tells Mona, the revolt and the battle as one season (section 4).

## 4. The history (checked 2026-12-23)

Read in the Perseus translations (Tacitus, Church and Brodribb, Annals and Histories; Agricola,
Church and Brodribb). Dio's book 62 is not in the Perseus Greek (only the books that survive whole
are); what he adds is from memory and marked so.

**The year.** Tacitus tells Mona, the revolt and the battle under the consulship of Caesonius Paetus
and Petronius Turpilianus, AD 61 (Annals 14.29). Modern writers give 60 or 61; the SPEC says "60 or
61". The Agricola says Paulinus had "success for two years" before Mona (Agricola 14). All three
are **one campaigning season**: Mona in the spring, the revolt behind him, the march back, the
battle before the harvest (the Britons had "been careless about sowing corn", 14.38). The next
season was the reckoning.

**Mona (Annals 14.29–30).**
- Suetonius Paulinus "vied with Corbulo ... and aspired to equal the glory of the recovery of
  Armenia". Mona "had a powerful population and was a refuge for fugitives".
- "He built flat-bottomed vessels to cope with the shallows ... the infantry crossed, while the
  cavalry followed by fording, or, where the water was deep, swam by the side of their horses."
- On the shore: "women, in black attire like the Furies, with hair dishevelled, waving brands. All
  around, the Druids, lifting up their hands to heaven ... scared our soldiers ... so that, as if
  their limbs were paralysed, they stood motionless, and exposed to wounds." Then they "bore the
  standards onwards, smote down all resistance, and wrapped the foe in the flames of his own
  brands". The groves were destroyed.
- The Agricola adds that in doing it "he left his rear open to attack" (Agricola 14).

**The revolt (Annals 14.31–32; Agricola 15–16).**
- Prasutagus of the Iceni left the emperor co-heir with his two daughters. "His kingdom was
  plundered by centurions, his house by slaves." Boudica was flogged and the daughters raped; the
  chief men stripped of their lands; the king's kin made slaves.
- The Trinovantes joined. "It was against the veterans that their hatred was most intense": the
  colonists at Camulodunum "drove people out of their houses, ejected them from their farms, called
  them captives and slaves, and the lawlessness of the veterans was encouraged by the soldiers".
  The temple of Claudius was "a citadel ... of perpetual tyranny". The colony had no walls.
- The omens: the statue of Victory fell "and turned its back to the enemy", wailing in the theatre,
  "the appearance of an overthrown town" in the Thames estuary, the sea like blood.
- Catus Decianus, the procurator, sent "two hundred men, and no more, without regular arms". No
  ditch or rampart; the old men and women were not sent away. "Secret accomplices in the revolt"
  hindered the defence. The temple, where the soldiers gathered, fell "after a two days' siege".
- Petilius Cerialis came with the Ninth; its infantry was destroyed, and he escaped with horse to
  his camp. Catus fled to Gaul.
- The Britons in the Agricola: "a legate to tyrannise over our lives, a procurator to tyrannise
  over our property ... The centurions of the one, the slaves of the other, combine violence with
  insult ... our children torn from us, the conscription enforced". "Now even the gods are beginning
  to pity us, for they are keeping away the Roman general ... in another island."

**Londinium and Verulamium (Annals 14.33).**
- Paulinus "marched amidst a hostile population to Londinium", a town "much frequented by a number of
  merchants and trading vessels". Looking at "his scanty force", he "resolved to save the province at
  the cost of a single town". "Nor did the tears and weeping of the people, as they implored his
  aid, deter him from giving the signal of departure and receiving into his army all who would go
  with him." Those who stayed were killed.
- Verulamium likewise. The Britons "passed by the fortresses with military garrisons, and attacked
  whatever offered most wealth". About 70,000 citizens and allies died; they took no prisoners,
  only "the gibbet, the fire and the cross".

**The battle (Annals 14.34–37).**
- "The fourteenth legion with the veterans of the twentieth, and auxiliaries from the neighbourhood,
  to the number of about ten thousand armed men."
- The ground: "a narrow defile, closed in at the rear by a forest", an open plain in front. The
  legions in close order, light troops round them, the cavalry on the wings. The Britons' wives
  watched from wagons "placed on the extreme border of the plain".
- Boudica in a chariot with her daughters: "in this battle you must conquer or die. This is a
  woman's resolve; as for men, they may live and be slaves." Paulinus: "Only close up the ranks,
  and having discharged your javelins, then with shields and swords continue the work of bloodshed
  ... without a thought of plunder."
- "At first, the legion kept its position, clinging to the narrow defile ... when they had exhausted
  their missiles ... they rushed out in a wedge-like column." The wagons blocked the flight. "Our
  soldiers spared not to slay even the women." About 80,000 Britons dead, about 400 Romans, as many
  wounded. Boudica took poison.
- Poenius Postumus, camp prefect of the Second, who had not brought his legion, "threw himself on his
  sword".

**The reckoning (Annals 14.38–39; Agricola 16).**
- The army kept under canvas; 2,000 legionaries, eight cohorts and 1,000 horse from Germany; "whatever
  tribes still wavered or were hostile were ravaged with fire and sword". Famine: they had not sown.
- The new procurator, Julius Classicanus, was at odds with Paulinus and told the Britons to wait for
  a milder governor; he wrote to Rome that the fighting would not end unless Paulinus were
  replaced.
- Nero sent the freedman Polyclitus, who "failed not, as soon as he had crossed the ocean, to make
  his progresses a terror even to our soldiers. But to the enemy he was a laughing-stock". Paulinus
  was kept on, then, after losing a few ships, made to hand over to Petronius Turpilianus, who
  "veiled this tame inaction under the honourable name of peace".
- The Agricola: Paulinus's "policy to the conquered was arrogant, and exhibited the cruelty of one who
  was avenging private wrongs". Agricola himself was a young tribune on Paulinus's staff (Agricola
  5): "Our veteran forces were put to the sword; our colonies smoked on the ground; and the legions
  were intercepted on their march."

**What it reaches in 69 (Histories).**
- The Fourteenth was "particularly distinguished ... by quelling the revolt in Britain. Nero had
  added to their reputation by selecting them as his most effective troops" (Histories 2.11).
- Suetonius Paulinus was one of Otho's three generals in 69 and commanded his infantry; "no one at
  that period was looked upon as a more skilful soldier" (Histories 1.87, 2.24–26, 2.31–32).
- Petronius Turpilianus was put to death by Galba in 68 "as one of Nero's generals" (Histories 1.6).

**From memory, unchecked:**
- Dio (62.1–12): Seneca calling in loans to the British chiefs; Boudica's height, hair and torc;
  the hare let go from her cloak; the atrocities on the women of Londinium; her death by sickness.
- *Martia Victrix* as the title won for the battle (attested later; when it was given is not
  checked).
- The battle's site is unknown; the Fourteenth's base in 60 (Viroconium/Wroxeter is usual).
- The distance Mona to Londinium (about 250 miles) and the days it took.

## 5. The spine

**Recommendation: one season of war, one of reckoning.** The sources tell one campaigning season;
the career has two. Keep two played seasons and put the war in the first and its consequences in
the second, so that the battle is the climax of 60, not an afterthought in 61.

**60, the war (one season, in order):**
1. **Spring: the rumours.** As built (the hidden roll), now told: what Camulorix's people say, the
   omens at the colony. Heard in time, the player gets one choice: send word to the household (see
   section 6, R3).
2. **Mona (key fight).** The crossing and the shore: the boats or the swim with the horse (the deed,
   now a choice), the women with brands, the Druids, the line that stands paralysed; the turn when
   it moves.
3. **The groves (moment).** The order to cut and burn them, and the captives at the altars.
4. **The news.** The colony has fallen; the Ninth is broken. The household question (as built, now
   told; section 6, R3).
5. **Londinium (moment).** The governor leaves the town. The section at the gate, the people begging.
6. The season's ordinary fights: the march through "a hostile population".
7. **The battle (key fight, the climax of the career's Britain).** The defile, the javelins, the
   wedge, the wagons. Written by exchange, the strip at its largest.
8. **The wagons (moment).** After the battle, the women and the beasts at the wagons.
9. Winter: the colony's ashes, Boudica's death, Postumus's sword.

**61, the reckoning:**
1. Fire and sword, and the famine: the season's fights are the punitive war (skirmish and close
   work, not the line).
2. **Camulorix (moment).** The section finds the hide trader among the hungry or the hunted.
3. **Polyclitus (moment).** The freedman's progress; the procurator's man asks the section what it
   saw of the governor's war.
4. Winter: the governor recalled; Turpilianus's "peace"; the Fourteenth's name.

## 6. Recommendations

**R1. Move the battle into 60, and make 61 the reckoning.** The sources put it in one season, and the
career's battle in 61 now comes after a whole season of ordinary fights and plays like one of them
(96–99% stand). The battle becomes 60's climax; 61's segment becomes a reckoning (skirmish and
close, no line, danger about 1.1). The revolt's numbers move (the timeline changes): measured with
the gate. Kept as is, the chapter tells the battle a year late against every source.

**R2. Two key fights: Mona and the battle.** Written by exchange like the river and Volandum.
- Mona: the line, danger about 1.2, with its turn when the Druids' curses stop the line ("as if their
  limbs were paralysed").
- The battle: the line, danger set by the key-fight rate (70–90% won), with the turn at the wedge.
  The field promotion stays on it. This is where the strip should be at its biggest.

**R3. The household question, told and made honest.** The household is at Camulodunum and the section
is in Wales; no man reaches the colony in two days. Keep `go`/`stay` but make `go` what was
possible: ask leave to ride with the governor's horse, which went ahead to Londinium, and search the
roads for them (a close fight, as built). Rumours heard in time add one choice in the spring: send
word, or money, to get them out of the colony (the warning's halving, made the player's act rather
than a roll). No new numbers beyond what is built, except that sending word costs money.

**R4. Four moments, each the chapter's own question:**
- **The groves** (Mona, 60; contact none): burn them as ordered; spare the captives at the altars; or
  take what is in the groves (the gold, the torcs). Measured like the caves.
- **Londinium** (60; contact `britain` or a new Londinium merchant): march with the column; take in
  the stragglers (slows the section, the fights of the march are harder); or go back for someone.
  The governor's order is history; what the section does at the gate is not.
- **The wagons** (60, after the battle; contact none): kill as ordered ("spared not to slay even the
  women"); stop at the wagons; or plunder them. The same weight as the caves, and told as plainly.
- **Camulorix** (61; contact `britain`): the hide trader, a Trinovantian, is found among the starving
  or the hunted. Hand him over; hide him; or buy him out as a slave (money). If the farm family was
  saved in 56, they are with him. The thread the career has carried since 44 ends here.

**R5. Polyclitus as told, not a moment.** The procurator against the governor is history the section
watches. A moment there would ask the section to testify against the man it fought under, and the
rules cannot make that matter except through a new contact. Instead (R6) the governor is the contact.

**R6. A new contact: Suetonius Paulinus (`paulinus`), counted for Otho in 69.** The governor is the
man the section fought under in the career's biggest battle, and in 69 he is Otho's general
(Histories 1.87, 2.24–26, 2.31–32). Warmth comes from Mona, the battle and Londinium (marching with the column
pleases him; going back does not). It joins `rome` in the 69 tally for Otho (`FINALE.contacts.otho`).
Otho's road has had one contact and every other candidate two; this is its second.

**R7. *Martia Victrix* is told in the winter of 60 as the army's name for the legion, not as a
dated title**, until the date of the title is checked.

## 7. Who is alive, and what they are called

- The section as it stands after chapter 5; Celer and the veteran named men if alive.
- **Suetonius Paulinus**, the governor (real). **Agricola**, a young tribune on his staff (real; one
  line, the man who will govern Britain later; nothing he did is invented).
- **Boudica** and her daughters (real), seen once, at a distance, in the chariot.
- **Catus Decianus** (real), named in the news of the colony only. **Petilius Cerialis** (real), the
  Ninth's legate, named in the news only. **Poenius Postumus** (real), the winter line.
- **Polyclitus** (real) and **Julius Classicanus** (real), in 61's words.
- **Camulorix**, the hide trader (invented, rules 14), and the farm family (invented, rules 19).
- Not used: no Druid named; no British warrior named beyond Boudica.

## 8. Words

24,000 (DESIGN 7.1): the rumours and the return 2,000; Mona and the groves 4,000; the colony's news
and the household 2,000; Londinium 2,000; the battle by exchange and the wagons 5,000; the reckoning,
Camulorix and Polyclitus 4,000; the nights (60) and the winters (60, 61) 4,000; the revolt's duties
are already written (`britain.ts`). The words name what the sources name and no more: the wagons
and Londinium are told as Tacitus tells them, without relish and without looking away.

## 9. What will be measured

- The battle and Mona as key fights: won or decisive in 70–90%.
- R1's timeline: the gate (alive at 69 by policy) against rules 21, and the share of careers that
  end in 60–61 (now 5–13%).
- Each moment's answers forced (choices ablation, 800 a cell): no answer best in every cell; the
  household's loss by the new spring choice.
- R6: the Otho road's reach (`changed/alive` for Otho in the gate's 69 table) before and after.
- `revolt`/`chapter6` as a switch in the inert list.

## 10. For the author

1. **R1: the battle in 60, and 61 the reckoning?** (Recommended. The alternative keeps the battle in
   61 after a season of waiting, against the sources.)
2. **R4: the four moments — the groves, Londinium, the wagons, Camulorix?** The wagons are the
   hardest scene in the game so far; it can be told and not chosen, if you would rather.
3. **R6: Suetonius Paulinus as a contact who counts for Otho in 69?**
4. **R3: the household's `go` as riding with the governor's horse, and a spring choice to send word
   if the rumours are heard?**

## 11. Status

Approved 2026-12-23: "1. yes 2. yes 3. yes 4. yes". R2, R5 and R7 stand as recommended.

## 12. As built (rules 22)

See DESIGN, "Rules 22". Four things met in the building:

- A man put down earlier in 60 still fights the battle, a wound worse. Left out of it, as the rule
  for a downed man had it, 310 of 666 careers missed the battle the career leads to.
- The battle's danger is 1.2, not the old hidden fight's 1.5: at 1.5 it was won 54.9% of the time.
- Paulinus reaches nearly every career that survives, because letters and quiet years warm any
  contact. Otho's threshold rises by the point he is worth (8.5 to 9.5).
- The spring warning is a moment of its own (`warning`), and a third answer takes the news to the
  governor's staff and does not warn her.
