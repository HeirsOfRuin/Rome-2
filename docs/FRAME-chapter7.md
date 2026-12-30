# FRAME: chapter 7, the year of four emperors (AD 68–69)

> Written 2026-12-26, before any scene of this chapter, for the author's approval. It follows the quiet years
> (`docs/FRAME-quiet.md`, built as rules 24). The author, on writing it next: "Yes". It settles what earlier
> records left to "the 69 frame" (called `FRAME-sixtynine.md` there): the changed-history target, the side-switching,
> the patron's career and the rival patron's name.
> Status: **approved 2026-12-29** ("Yes to all seven, go ahead"). The rules are built (rules 25: the year's order; rules 26:
> the seal, Brixellum, the Batavians, the rival, the cap and the final marks), and the words are written (2026-12-30: `chapter7.ts`, `chapter7roads.ts`, `chapter7nights.ts`, `ending.ts`).

## 1. What this chapter is for

Everything the career built is spent here. The section is a small, famous thing, and three men want it. The
chapter asks one question in three forms: **who are you loyal to, when loyalty has just killed Corbulo?**

- the emperor you swore to (Otho);
- the man who will win (Vespasian);
- the man who picked you out in 43 (Volusenus).

And under it, a second one: **your men were promised a gate. Do you let them walk through it?**

## 2. Decisions already made

| Decision | Source |
|---|---|
| Three candidates: Otho, Vespasian, the section's own patron | "Otho, Vespasian, or an original (patron)" (SPEC, 2026-12-08) |
| History is the default; enough impact changes it | "I want there to be a couple options and they are able to make enough impact for it to change history. But history is the default." |
| "Personally" is a part at the deciding moment: the message, the gate, the arrest. He never claims the throne | SPEC section 11 |
| Impact is built over the career, not bought in chapter 7 | SPEC section 11 |
| Vitellius is not a candidate, and is not made a monster | SPEC section 1 |
| Strong play changes history in 15–30% of its runs; weak play under 5%; the patron's road the rarer | SPEC targets |
| 69 is shown as bands, never numbers | The author, 2026-12-09 |
| His own discharge is due as the empire breaks; from 67 nobody is released, and it is a story point | SPEC section 3; the author, 2026-12-24 |

## 3. What the career does now

Measured on rules 24. Scratch tools: `tools/_ch7.mjs` (400 careers a cell, 11,200 in all) and `tools/_yr68.mjs`
(240 a policy). A percentage near 30 carries about ±2.3.

**The climax is eight questions long.** After 27 years, 68 asks 17 to 22 questions, 69 asks 12 to 16, and
the ending asks 7 to 9: the candidate, whether to change sides, and one fight. None of it has its own words.

**The order is wrong.** The candidate is chosen in autumn 69. Otho killed himself in April.

**Changing sides is wrong for the same reason.** It offers an Otho man the chance to join Vespasian before
Otho's battle. Vespasian was not proclaimed until July.

**Changed history by candidate**, every policy made to back each man, no switching:

| Policy | Otho | The patron | Vespasian: a part played | Alive: Otho / patron / Vespasian |
|---|---|---|---|---|
| specialist | 34.5 | 40.8 | 65.3 | 63.5 / 59.5 / 67.5 |
| generalist | 28.8 | 27.5 | 67.8 | 71.0 / 58.5 / 74.3 |
| mates | 18.3 | 11.8 | 60.3 | 70.5 / 57.0 / 72.5 |
| climber | 25.0 | 41.8 | 48.8 | 50.3 / 46.3 / 53.3 |
| loneblade | 2.8 | **42.8** | 56.0 | 69.3 / 64.0 / 75.0 |
| quiet | 12.0 | 7.8 | 39.8 | 58.5 / 46.5 / 62.0 |
| moneymaker | 29.5 | 37.8 | 48.5 | 55.3 / 49.0 / 57.3 |

Read:
- **The patron's road is the easier one for four styles in seven**, and level for a fifth. The SPEC wants it the
  hardest.
- **One number does it.** At the finale the lone blade's favour with the patron is worth 4.9 of the 12 he
  needs. A man who fights for himself puts an emperor on the throne on favour alone. Against Otho, where favour
  counts for nothing, he manages 2.8%.
- **Vespasian is the safe road**, best for survival in all seven styles, and never changes history. That is right.

## 4. The history

Read in December 2026 in the Perseus translation (Tacitus, Histories, Church and Brodribb).

**68.** The legions Nero drew from Illyricum, "while lingering in Italy, sent deputations to Verginius" (1.9), to whom
"the empire had been offered ... by the soldiery" (1.8). The Batavian cohorts left the Fourteenth "during the
Neronian war" (2.27). Galba had Petronius Turpilianus, the Britain governor of 61, killed "without hearing or
defence" (1.6), and would not pay the men: "I choose my soldiers, I do not buy them" (1.5).

**January 69.** Galba is cut down in the Forum (1.41). The legions of Dalmatia, Pannonia and Moesia swear to Otho;
so do Vespasian's in Judaea and those of Syria (1.76).

**April, Bedriacum.**
- Four legions, the Fourteenth one of them, each send 2,000 men ahead (2.11). It was slow "proportionate to
  their strength" and most of it had not come.
- Suetonius Paulinus, the governor of 60, tells Otho to wait: "In a few days the 14th legion, itself highly
  renowned, will arrive" (2.32). He is overruled. Otho withdraws to Brixellum (2.33).
- The battle on the raised road, among vines and ditches; "the 14th was surrounded by a superior force"
  (2.42–43). Afterwards the two armies wept in the same tents (2.45).
- "No one therefore can doubt that the war might have been renewed" (2.46). Otho would not. Two daggers, one under his
  pillow, and at dawn he fell on it (2.47–49).
- A freedman, Coenus, spread a lie that the Fourteenth had arrived and "the victorious army had been routed"
  (2.54).

**Summer.**
- The Fourteenth said "that they had not been vanquished", that only the advance party had been there. Vitellius
  put them in quarters with the Batavians, who hated them. At Turin a soldier took his host's part
  against a Batavian over a bill, and it nearly became a battle. Then they were marched over the Alps and
  shipped to Britain (2.66).
- Vitellius executed "the bravest centurions" of Otho's side (2.60). To save money, "**discharges were offered
  without distinction**" (2.69).
- Vespasian is proclaimed on 1 July at Alexandria, 3 July in Judaea (2.79). The beaten Danube legions go over to him,
  led by Antonius Primus. "Despatches were sent to the 14th legion in Britain" (2.86).

**October, Cremona.** A night battle until the moon rose behind the Flavians. A huge engine was crushing the line. Two
soldiers took shields from the dead, walked up to it and cut its ropes. "**They were instantly slain, and their
names have consequently been lost**" (3.22–23). A son killed his own father (3.25). Then Cremona was sacked (3.33).

**December, Rome.** Vitellius tries to abdicate and is not let (3.67–68); the Capitol burns (3.71–72); the
crowd watches the street fighting like a show (3.83); the last stand is the Guard's camp (3.84). "Yet I was
your Emperor" (3.85). Mucianus arrives and takes everything into his hands (4.11).

**Judgement, not sourced:** where the Fourteenth stood in 68 (northern Italy, then Dalmatia or Pannonia); that the section was in the
advance party; and that a small detachment could stay in Italy when the legion was shipped to Britain. The legion
itself was **not** at Cremona or Rome. **From memory:** that "the veterans" of 2.66 are men kept on under a flag
of their own past their term, which would make them exactly our held men.

## 5. The spine

The year is told in the order it happened. Everyone shares one road until the summer.

| When | What | Who |
|---|---|---|
| **68** | Played. Nero dies; Verginius says no; the Batavians leave (moment, S1) | All |
| **Winter 68** | Galba, who does not pay. The tablets are still not sealed | All |
| **January 69** | **Three letters** (S2): the choice of candidate | All |
| **April** | **Bedriacum.** The held men are put under a flag and sent first, and the section goes with them. For Otho's men, the key fight; for the others a battle to live through | All |
| The night after | **Brixellum** (S3): Otho has two daggers and an army that wants to go on | Otho's road |
| **June** | **The seal** (S4): Vitellius lets anyone go who wants to | All, unless Otho holds |
| **July** | **The next oath** (S5): what Otho's survivors do now; the last chance to change sides | Otho's survivors; the patron's men |
| **October** | **Cremona**, the night, the engine (S6). Key fight | Vespasian's road |
| **December** | **Rome**, the Guard's camp (S7). Key fight | The patron's road |
| **The end of 69** | Who has the throne, who is alive, and where each of them went | All |

## 6. Recommendations

**R1. The candidate is chosen in January, by three letters.** Paulinus's household writes for Otho. Someone in the East
writes that there is a general in Judaea who pays his men and laughs at himself. Volusenus writes: wait, and be ready. The band
for each is shown in words, as now. A letter comes only from a man who knows you; the others are talk at the fire.

**R2. Bedriacum is fought by everyone.** The Fourteenth was Otho's, whatever its men privately thought. The section goes with
the advance party because the held men do. For Otho's men it is the key fight. For the rest it takes the
place of one of the year's drawn fights, so the year is not made deadlier.

**R3. Otho's road turns on the night after, not on the battle.** This is the hinge history leaves open: the war could have been
renewed, and the only man against it was Otho. The section crosses the lost field to Brixellum with the true news that
the rest of the Fourteenth is a day away. Three ways to say it: as a soldier who has not been beaten (presence); with
Paulinus's plan, day by day (letters, or the contact); or by bringing him the men, and saying nothing (the
section). It adds to the impact, small, on top of what the career built.
- **Enough:** he puts the dagger away. Coenus's lie turns out to be true.
- **Not enough:** he thanks you, asks your name, and sends you out for the night.

**R4. "The seal": the promise is paid.** Vitellius's clerks will seal any discharge. The men you told "you will walk out of that gate" have
come for it.
- **Let them go.** The promise is kept. They live, and count as men who lived. You go to the last fight without
  your best swords, and each is worth impact.
- **Ask them to stay** until it is finished. Trust decides, as at 25. A man you gave your word to and kept back
  remembers it, and so do the others if he falls.
- **Your own tablet is in the same box.** You may walk out too: see question 3.

This makes the three "No discharges" answers of 67, which now score within 0.5 of each other, matter.

**R5. After Otho, a second oath.** Otho's survivors choose: join Vespasian, as the beaten legions did (impact −1,
no shame in it), or go back to Britain with the legion (alive, out of it, no part played). The patron's men get today's
choice: go over to Vespasian, and be seen to (10% disgrace, less presence). This replaces the impossible switch
before April.

**R6. Vespasian's road is the deed nobody was named for.** At Cremona two soldiers cut the ropes of the great engine and
history lost their names. If he plays his part, he was one of them, and he is the reason the names are lost: he lived, and never told
anyone. History does not change. He has been inside it all along.

**R7. The patron's road: Volusenus.** His career, fiction beside real men: tribune in 43; quaestor under Claudius; in Rome and quiet under
Nero; nearly caught with Piso's friends in 65; given a Danube command by Galba. After April the beaten legions have no
emperor and a dead man's oath. He offers himself instead of Vespasian.
- He marches as Antonius did, and the key fight is the Guard's camp in Rome.
- **If he wins he has no son, and the East has an army.** So he makes terms: he keeps the throne, and adopts Titus. History
  has changed, and may bend back. It is the most believable way a nobody holds Rome against Mucianus.
- **If he falls,** it is the deadliest road in the game, as now.

**R8. The rival patron gets a name and a side.** Working name **Titus Cominius Secundus** (fictional; to be checked against
the known senators). He is Vitellius's man. He is the reason the rival's favour, which now does nothing in 69,
starts to count: when Vitellius's officers come for the bravest centurions, his word gets one name off the
list. Without it, a centurion who fought for Otho is in more danger than a soldier.

**R9. Favour alone does not make an emperor.** Two changes, measured together, aimed at the SPEC's 15–30%:
- **Cap** the patron's favour that counts in 69 at 10 points (3.5 of impact).
- **Raise** the marks. From the same 11,200 careers, moving only the threshold:

| Policy | Otho at 9.5 (now) | at 10 | at 10.5 | Patron at 12 (now) | at 13 | at 14 |
|---|---|---|---|---|---|---|
| specialist | 34.3 | **24.8** | 16.5 | 41.4 | 26.5 | **13.1** |
| generalist | 30.9 | **21.5** | 13.8 | 28.6 | 16.9 | **7.8** |
| climber | 25.6 | **18.1** | 11.7 | 43.0 | 35.1 | **23.6** |
| moneymaker | 28.9 | **21.0** | 14.0 | 37.2 | 24.3 | **12.2** |
| mates | 18.5 | **11.7** | 6.9 | 9.7 | 4.0 | **1.3** |
| loneblade | 4.3 | **2.2** | 1.1 | 43.4 | 26.7 | **13.0** |
| quiet | 13.6 | **8.5** | 5.0 | 7.3 | 2.5 | **0.7** |

I would aim for **about what Otho 10 and patron 14 give**: the specialist, generalist, climber and
moneymaker at 21–25% on their better road. The patron's road is then the rarer for five styles in seven; not for the
climber, whose whole career is patrons, nor the lone blade, whom the cap is aimed at. **Mates would fall to about 12%,
under the target**, and it is meant to be a strong style: S3's "bring him the men" and S4 are where I would win that back. The final marks are set after the
new scenes are in, since S3 and S4 move impact. The cap may allow a lower mark than 14.

**R10. Endings written, not listed.** One page each for: Otho holds; Otho falls and he goes on; Vespasian with a part, and
without; Volusenus holds; Volusenus falls; home to Britain; the gate. Each closes with a line for every named
man, living, retired or dead, then the household, then the record as now.

## 7. Moments and fights

| Id | What | Answers (reads) |
|---|---|---|
| S1 | **The Batavians leave** (68). Eight cohorts walk out of the camp singing. They swam the Medway for you | Block the gate (command); drink with the ones you know (Germanic; easier after the last evening in Britain); let them go |
| S2 | **Three letters** (January) | Otho; Vespasian; the patron |
| Bedriacum | The raised road, vines, ditches; faces you know across it | Key fight, line |
| S3 | **Brixellum** (that night) | As a soldier (presence); the plan (letters, or Paulinus's household); bring him the men (section) |
| S4 | **The seal** (June) | Let them go; ask them to stay (trust); walk out yourself |
| S5 | **The next oath** (July) | Vespasian; home with the legion. For the patron's men: go over, or stay |
| S6 | **Cremona** (October) | Key fight, line; the engine as its turn |
| S7 | **Rome** (December) | Key fight, close |

Turin and the Batavian's bill is told, not played: it belongs to the legion's march, and four moments between April
and October is enough.

## 8. Who is in it

- **Real:** Galba (told), Otho, Paulinus, Antonius Primus, Vitellius (seen once, on the Rostra or being dragged past it).
  What Otho says is kept close to Tacitus. Vespasian, Mucianus and Titus stay offstage.
- **Fictional:** Volusenus, Cominius, the section.
- **Vitellius** is an ordinary man in the wrong chair. The SPEC's rule holds.
- **Cremona's sack** is told by what the section does not do and cannot stop. No detail.

## 9. Words

DESIGN's budget is 54,000: a shared opening 8,000, three roads of 14,000, and 4,000 for changing sides. With a
shared April, less is needed: **about 40,000.** Shared scenes 12,000; Otho 7,000; Vespasian 8,000; the patron 8,000;
endings and named men's lines 5,000.

## 10. Build order and measurement

1. **Rules 25: the order of the year.** January's choice, Bedriacum for all, the second oath. Placeholder words. Gate
   against rules 24: alive at 69 should stay within 2 points for the styles on Vespasian's road.
2. **Rules 26: the seal, Brixellum, the rival, the cap and the marks.** Each answer forced, 800 careers a cell. No one answer
   best for every style. Then the marks are set to the SPEC target.
3. **Words**, shared scenes first, then the roads in the order Otho, Vespasian, the patron.
4. **Endings**, then a full playtest from January 69 on each road.

**Risks.**
- **A second oath makes Otho a free try.** If his survivors can still finish on the winning side, backing him first costs
  little. The price is the extra battle and the −1. If the gate shows Otho first is simply best, going over also costs
  the throne's grade (15 points, halved).
- **"Let them go" may be plainly best**, since a man who leaves counts as one who lived. His missing sword has to cost
  enough at Cremona and Rome. This is the balance I trust least.
- **The patron's bid has no history under it.** It has to be earned by the letter of 65 and by scenes, or it will read as a
  wish. If it does not hold up in the first draft, I will say so.
- **Changing the marks lowers grades** for the styles that change history most, about 25 points on each career that no longer
  does.

## 11. For the author

1. **R1–R3: the year in its real order: choose in January, everyone at Bedriacum, and Otho's fate decided the night after?**
   Recommended.
2. **R4: Vitellius's open discharge pays off the men held back in 67?** Recommended.
3. **May the hero walk out too, in June 69?** Recommended, as a quiet ending of its own: alive, with his men and his
   household, no throne and no part, graded lower than a part played. The alternative is that his own tablet is lost
   and he has to stay.
4. **R6: he is one of the two unnamed soldiers at Cremona?** Recommended. It is the one place the story steps into a real
   man's shoes, so it is yours to refuse.
5. **R7: Volusenus, if he wins, adopts Titus?** Recommended. The alternative is that he simply holds, and we do not
   explain Mucianus.
6. **R8: the rival is Titus Cominius Secundus, Vitellius's man?** Recommended; the name is yours to change.
7. **R9: aim for about 20–25% for strong play on its better road, by a cap on favour and higher marks?** Recommended.
