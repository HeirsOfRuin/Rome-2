# FRAME: chapter 5, the knife and the general (AD 57–59: Judaea, or Armenia)

> Written 2026-12-23, before the chapter's scenes, for the author's approval. It follows the
> garrison years (`docs/FRAME-garrison.md`, built 2026-12-23 as rules 19). The author,
> 2026-12-23: "Keep the farm as built, then frame chapter 5".
> Status: **approved 2026-12-23** ("1. yes 2. yes 3. escort as a moment 4. yes"); built as rules 20 (section 12).

## 1. What the chapter is for

Chapter 4 asked what the section does when its own officers are in the wrong. Chapter 5 gives
it two answers to choose between, the worst governor in the East and the best general in it.

- **Judaea under Felix.** A procurator who, Tacitus says, "exercised the power of a king in the
  spirit of a slave". The knife-men kill in the feast crowds, and Josephus says the first of
  them was paid by Felix himself.
- **Armenia under Corbulo.** A general who keeps his army in tents through a winter that takes
  men's hands off, kills deserters on the first offence, and takes a kingdom with almost no
  losses in battle.

The question the player answers is **what kind of master the section wants to be known to**,
because both masters reach 69. The rules already count it. In the 69 tally (`data.ts`,
`contacts`), the Judaean contact counts for Vespasian, and Corbulo's household counts for the
patron's bid.

History decides how each posting ends:
- **Judaea:** Felix is recalled and goes unpunished, saved by his brother Pallas.
- **Armenia:** Artaxata opens its gates and is burned, and Tigranocerta opens its gates and is
  spared.

The section can change only what it knew and who it saved along the way, and with that, whose
name it carries into the 60s.

## 2. Decisions already made

| Decision | Source (author's words, date) |
|---|---|
| Chapter 5 is 57–59 ("56–59" in the SPEC until the garrison years were kept as four played seasons). Two postings, one taken: "Judaea, under Felix. The knife-men in the crowds, and the Egyptian prophet. Close work; a contact made here matters in 69"; or "Armenia, 58–59. Corbulo takes Artaxata and Tigranocerta. The section scouts and takes a fortress by a way no one else would try, and becomes known to a man the whole army respects" | SPEC section 4 (2026-12-08); SPEC 2026-12-23 ("4 played seasons") |
| "Corbulo is a recurring patron for those who serve him (47, 58)"; his death in 67 is the hinge before 69 | SPEC section 4 |
| Contacts made on the missions count in 69: "a Judaean contact, Corbulo's men" | SPEC section 11 |
| Each posting has an official objective and a real one, reached by force, by craft or through people; the ways rejoin at the climax | SPEC 2026-12-09 |
| The objectives as written (`beats.ts` OBJECTIVES). Felix: official "Hunt the bandits in the hills of Judaea", real "Find the daggermen inside the city before they kill again at a feast". Artaxata: official "March with Corbulo on Artaxata", real "Take the city without a siege the army cannot afford" | rules 6 (approved 2026-12-09) |
| The chapter 5 postings re-centred (the calibration fix) | SPEC 2026-12-09 |
| A posting has 16,000 words, with a night in camp in each place and the winters told | DESIGN 7.1; FRAME-chapter2 section 5 |
| Content is fiction inside history: real campaigns and commanders, fictional men | CLAUDE.md, SPEC section 1 |

## 3. What the career already does in 57–59

As chapters 2 to 4 did before their words, both postings play fully as rules. Only the words
are generic. This is the only chapter with three mission seasons (`TIMELINE`: 57 is mission 1,
58 is mission 2, 59 is mission 3, and the climax comes in 59).

- **Judaea** (`MISSIONS.felix`):
  - danger 1.3, 3 fights (close 0.8, single 0.2)
  - objective skills: Aramaic, fieldcraft, knife
  - contact `judaea` (the merchant of Caesarea, shared with chapter 4); 4,000 sesterces, fame 8
- **Armenia** (`MISSIONS.artaxata`):
  - danger 1.1, 3 fights (line 0.4, skirmish 0.3, single 0.1, mounted 0.2), with an ala and a wall
  - objective skills: fieldcraft, engineering, swimming, command
  - contact `corbulo` (his household); the patron is Corbulo; 12,000 sesterces, fame 18
- **Threads:** a woman at Caesarea (the oil seller at the harbour) or at Antioch (the tavern
  singer), the same as chapter 4's.

Measured on 1,680 careers (60 seeds, 4 backgrounds, 7 policies; scratch, `tools/_ch5.mjs`):

| Policy | Reach 57 | Judaea / Armenia | Met (part): Judaea | Met (part): Armenia | Career ends 57–59 (killed) | Questions (57, 58, 59) | Fights | Section men fallen |
|---|---|---|---|---|---|---|---|---|
| specialist | 92% | 98% / 2% | 77% (10%) | 60% (0%) | 4% (0%) | 76 (27, 23, 26) | 8.4 | 0.77 |
| generalist | 85% | 100% / 0% | 45% (23%) | — | 4% (3%) | 71 (25, 21, 26) | 9.6 | 1.18 |
| mates | 90% | 100% / 0% | 44% (22%) | — | 5% (3%) | 79 (28, 24, 27) | 9.8 | 1.16 |
| loneblade | 93% | 55% / 45% | 80% (7%) | 82% (4%) | 6% (3%) | 71 (24, 21, 26) | 10.4 | 1.21 |
| climber | 81% | 0% / 100% | — | 46% (22%) | 9% (4%) | 65 (24, 18, 23) | 7.9 | 0.73 |
| quiet | 89% | 0% / 100% | — | 80% (7%) | 5% (2%) | 66 (24, 19, 23) | 7.5 | 0.75 |
| moneymaker | 85% | 0% / 100% | — | 65% (10%) | 9% (4%) | 64 (23, 18, 23) | 7.3 | 0.81 |

Read:
- The chapter is long, about 70 questions a career and the most of any chapter.
- It is the deadliest stretch for the section: about one man of the section falls in 57–59 on
  the policies that go to Judaea.
- The bots split by temperament: the fighters go to Judaea and the climbers and money men to
  Corbulo. That is the bots' policy, not a fault. The player chooses.

What is missing is the words (about 36,000, none written) and the gaps in section 6.

## 4. The history (checked 2026-12-23)

Read in the Perseus translations (Tacitus, Church and Brodribb; Josephus, Whiston) and in the
King James Acts, through raw.githubusercontent.com. Rows go into docs/HISTORY.md when the
chapter is approved.

**Armenia (Annals 13.34–41, under AD 58; 14.23–26, told under AD 60).**
- **13.34–35, the army and the winter.**
  - Vologeses will not let his brother Tiridates lose Armenia, and Corbulo thinks it "due to the
    grandeur of Rome" to recover it.
  - Corbulo's legions from Syria are "demoralised by a long peace". The army has veterans "who
    had never been on piquet duty or on night guard", "sleek money-making traders, who had
    served all their time in towns".
  - He discharges the old and sick, levies in Galatia and Cappadocia, and is sent "a legion
    from Germany with its auxiliary cavalry and light infantry".
  - The whole army is kept under canvas through a winter when the ice must be dug up to pitch a
    tent. Men lose limbs to frostbite; one soldier's hands "dropped off from his arms" as he
    carried wood. Corbulo goes "lightly clad, with head uncovered".
  - Deserters: "not, as in other armies, was a first or second offense condoned, but the
    soldier, who had quitted his colours, instantly paid the penalty with his life."
- **13.36, Paccius Orfitus.** A former first-rank centurion, set over the forward posts with
  orders not to engage. He fights anyway, with "a few cavalry squadrons ... who in their
  inexperience insisted on fighting", and is routed. Corbulo puts him and his men outside the
  lines in disgrace until the whole army asks for them back.
- **13.37–38, Tiridates and the parley.**
  - Tiridates raids and will not stand. Corbulo divides the army; the Moschi come over to Rome.
  - At the parley Tiridates asks Corbulo to come without breastplates and helmets. Corbulo brings
    the whole army instead, "three thousand men of the third, brought up in the night ... with
    one eagle, so as to look like a single legion". Tiridates looks from a distance and goes.
- **13.39, Volandum.**
  - Corbulo storms "the strongest of all in that province named Volandum" in four divisions:
    testudo to the rampart, ladders, brands and javelins from engines, slingers.
  - "Within a third part of one day" it falls, "all the adult inhabitants massacred, without
    the loss of a soldier"; the rest are sold by auction.
  - His lieutenant Cornelius Flaccus and his camp prefect Insteius Capito storm three forts in
    one day.
  - The army crosses the Araxes away from the bridge, "where it was broad and shallow", to stay
    out of missile range of Artaxata.
- **13.40, the attack on the march.** Tiridates attacks the column in skirmishing order to loosen
  it. "Only one cavalry officer advanced too boldly, and ... falling pierced with arrows,
  confirmed the rest in obedience."
- **13.41, Artaxata.**
  - Tiridates goes off on a long march; the inhabitants open the gates.
  - The city is "fired, demolished and levelled to the ground", because the army cannot both
    hold it and fight the war.
  - A black cloud seamed with lightning over the walls while the country round is in sunlight.
  - Nero is hailed imperator.
- **14.23, the march to Tigranocerta.**
  - Corbulo is "merciful to suppliants, swift in pursuit of fugitives, pitiless towards those who
    had crept into hiding-places, burning them out after filling up the entrances and exits with
    brushwood and bushes".
  - The Mardi harry the march; Corbulo turns the Iberians on them.
- **14.24, hunger and the plot.**
  - Hunger, thirst and a burning summer: "the flesh of cattle" alone.
  - Two fortresses: one stormed, one blockaded.
  - In the country of the Tauraunites, "near his tent, a barbarian of no mean rank was
    discovered with a dagger".
  - Tigranocerta opens its walls and sends a golden crown, and is left unharmed.
- **14.25, the citadel.** Tigranocerta's citadel, "closed by an intrepid band of youths", is taken
  by siege-works "and the swords of furious assailants".
- **14.26, Tigranes.** Nero's king, "from having long been a hostage at Rome, he had sunk into
  servile submissiveness", is given a thousand legionaries. Corbulo goes to Syria as governor
  on Ummidius Quadratus's death.

**Judaea under Felix (Josephus, Jewish War 2.252–270; Antiquities 20.160–188; Acts 21–24;
Tacitus, Histories 5.9, Annals 12.54).**
- **Eleazar.** Felix takes Eleazar son of Dinaeus (chapter 4's robber chief) "by treachery",
  with a promise that he would come to no harm, and sends him to Rome bound (Ant 20.161). The
  robbers he crucified were "a multitude not to be enumerated" (War 2.253).
- **The Sicarii.** They kill "in the day time, and in the midst of the city ... chiefly at the
  festivals ... and concealed daggers under their garments", and then join the crowd's outrage
  (War 2.254–257).
  - The first killed is Jonathan the high priest.
  - The Antiquities (20.162–164) says Felix arranged it, bribing Jonathan's friend Doras to
    bring the robbers on him, because Jonathan kept telling him to govern better.
  - Their knives were "not much different in length from the Persian acinacae, but somewhat
    crooked, and like the Roman sicae" (Ant 20.186).
- **The prophets in the wilderness** (War 2.258–260). Felix sends horse and foot against them.
- **The Egyptian.** He leads a crowd round from the wilderness to the Mount of Olives,
  promising that the walls of Jerusalem will fall at his command.
  - Felix meets him with horse and foot from Jerusalem, "while all the people assisted him".
  - The Egyptian escapes and "did not appear any more".
  - The numbers differ by source:

    | Source | Number given |
    |---|---|
    | War 2.261 | thirty thousand followers |
    | Ant 20.169–171 | four hundred killed and two hundred taken |
    | Acts 21:38 | "four thousand men that were murderers" |

- **Paul** (Acts 21–24).
  - At a feast in Jerusalem, a mob drags Paul out of the Temple; the tribune Claudius Lysias's
    soldiers carry him up the stairs to the fortress. The tribune asks him: "Art not thou that
    Egyptian ...?"
  - More than forty men swear not to eat until they have killed him.
  - The tribune sends him to Felix at Caesarea "at the third hour of the night" with "two
    hundred soldiers ... and horsemen threescore and ten, and spearmen two hundred", by way of
    Antipatris.
  - Felix keeps him two years, hoping "that money should have been given him of Paul", and
    leaves him bound for Festus.
- **Caesarea** (War 2.266–270; Ant 20.173–178).
  - The Jews and the Syrians of Caesarea fight over whose city it is. "The greatest part of the
    Roman garrison was raised out of Syria", from Caesarea and Sebaste, and sides with the
    Syrians.
  - Felix orders the Jews off the market-place; they refuse; he sends the soldiers in, "and
    permitted his soldiers to plunder some of the houses of the citizens, which were full of
    riches".
  - The leading Jews ask him to sound the retreat, and he does.
  - Envoys of both sides go to Nero. When Festus succeeds him, the Jews of Caesarea accuse Felix
    at Rome; Pallas saves him (Ant 20.182).
- **Tacitus.**
  - Histories 5.9: Felix, "indulging in every kind of barbarity and lust, exercised the power of
    a king in the spirit of a slave".
  - He married Drusilla, granddaughter of Antony and Cleopatra (Tacitus; Josephus makes her
    Agrippa's sister, taken from the king of Emesa by a magician's persuasion, Ant 20.141–143).

**Dates.**
- **Artaxata:** Tacitus puts it under 58.
- **Tigranocerta:** he tells the march under 60, after Artaxata's fall, with no seam between
  them, and modern accounts date it 59 or 60. The game needs the section back in Britain for 60,
  so it puts Tigranocerta in 59. That is judgement, and it is said so.
- **Judaea:** Josephus gives no years for any of it.
  - Felix governs from about 52 to about 59/60.
  - Acts has the Egyptian "before these days" at Paul's arrest, and Paul held two years before
    Festus.
  - The game puts Jonathan's murder before the section comes (it is the briefing's news), the
    Egyptian in 57, Paul's arrest and the escort in 58, and the Caesarea riot in 59. All of
    these are judgement, within what the sources allow.

## 5. The spine

**Judaea (J).**
- **J1, winter 56/57, the offer.** The posting screen, as in chapters 2 to 4. A chapter 4
  Judaea veteran is told that the merchant of Caesarea remembers him.
- **J2, spring 57, the briefing at Caesarea.**
  - The procurator's staff: Eleazar taken by a broken promise, crosses on the roads, and the
    high priest Jonathan stabbed in the Temple court at the last feast by a man nobody saw.
  - The official work is the hills; the real work is in the crowds.
- **J3, 57, the Mount of Olives (key fight, recommended).**
  - The Egyptian's crowd comes round from the wilderness to the hill over the city, waiting for
    the walls to fall.
  - Felix's horse and foot go out from Jerusalem, and the people of the city go with them.
  - A line fight against men who mostly have no arms, where the deciding question is how many
    the section takes alive.
- **J4, 57, the footing.** Jerusalem at the feasts: who carries a knife, who pays, whom the
  procurator has made an enemy.
- **J5, 58, the escort (moment, recommended if Q3 is yes).** A prisoner is carried up the
  fortress stairs, forty men have sworn to kill him, and the section is told off with the 470
  who take him to Caesarea by night.
- **J6, 58–59, the ways.**
  - By force: the hills, the roads, the robbers.
  - By craft: who paid for Jonathan, and the trail that leads to the procurator's own house.
  - Through people: the merchant, the priests' men, a Sicarius who wants out.
  - The climax, at a feast in 59: the knife-men's next killing, stopped or not.
- **J7, 59, Caesarea's market (moment, recommended).**
  - The garrison, Syrians of Caesarea and Sebaste, is sent in against the Jews in the
    market-place and allowed to plunder.
  - The houses are rich, and one of them belongs to the people of the section's own contact.
- **J8, the end.** Felix recalled, Festus coming, the Jews of Caesarea gone to Rome to accuse
  him, and Pallas. The winter of 59 tells it, and the section sails for Britain.

**Armenia (A).**
- **A1, winter 56/57, the offer.**
- **A2, 57, the briefing in Cappadocia, and the winter under canvas.**
  - Corbulo's army is being made out of soft legions from Syria, the section lent as men who
    know how it is done.
  - The winter of 57/58 is the one in 13.35: frostbite, the man whose hands come off with the
    wood, the general bareheaded.
- **A3, winter 57/58, the deserter (moment, recommended).**
  - A man of the section, one of the soft ones taken in or a lad of its own, means to go over the
    snow in the night.
  - Corbulo kills deserters on the first offence.
- **A4, 58, the footing.** Paccius Orfitus's rout and the disgraced men camped outside the lines.
  The parley that never happens, with three thousand men of the Third marching under one eagle.
- **A5, 58, Volandum (key fight, recommended).** Four divisions, the testudo, ladders, engines.
  "Within a third part of one day." A line fight going up a wall; the after-text tells what the
  army did inside.
- **A6, 58, Artaxata.** The march, the ford away from the bridge, the gates opened, the burning,
  the black cloud. A step, told; not the climax (R2).
- **A7, 59, the caves (moment, recommended).** On the march to Tigranocerta, families hiding in
  caves with "all that they held dearest", and the order to fill the mouths with brushwood.
- **A8, 59, the ways.**
  - By force: the Mardi on the march, and the blockaded fort.
  - By craft: the scouts' way to Tigranocerta. This is the SPEC's "a way no one else would try",
    by the river (the posting reads swimming), and the place for the man with the dagger near
    the general's tent (14.24).
  - Through people: Corbulo's household, the Armenian lords who come in.
  - The climax: Tigranocerta, whose walls open, and its citadel of young men who will not.
- **A9, the end.** Tigranes the hostage king and his thousand legionaries. Corbulo to Syria. The
  section sails for Britain known to the general, if it earned it.

## 6. Recommendations

**R1. Rules 20: two key fights and three moments (four with the escort, Q3), the pattern of chapters 3 and 4.**
- **The Mount of Olives (J3).** A key fight of kind `line`, Judaea's first fight of 57. Its
  danger is measured, not assumed. The target is 70–90% won or decisive, as before. Felix's
  posting has no line fights now; this gives it one.
- **Caesarea's market (J7),** a moment in 59, contact `judaea`. Three answers:
  - Take what the others take: money; the contact cools.
  - Stand in a house's door: presence, hard. The contact warms, and a fight with your own side
    is a real risk.
  - Get word to the leading Jews to ask for the retreat: Aramaic. Josephus says they did ask
    for it and Felix did sound it, so this answer can work.
- **Volandum (A5).** A key fight of kind `line`, Armenia's first fight of 58 (the first fight
  of 57 is a march, before the war begins).
- **The deserter (A3) and the caves (A7).** Two moments, so that Armenia matches Judaea's two
  (the market and the escort). If the escort is left out (Q3), Armenia keeps the caves alone and
  the deserter goes into the winter's words. The answers:
  - The deserter: stop him on the snow (section); report him (command; he is killed and the
    section knows); let him go (he may be caught, and the section may be blamed).
  - The caves: obey; leave a mouth open in the dark (fieldcraft: lives saved, disgrace if
    seen); refuse (the centurion's notice, favour lost).
  - No answer to either changes the history.

**R2. Move Armenia's climax to Tigranocerta.**
- The chapter's climax falls in 59 (mission 3), but the approved objective is Artaxata, which
  fell in 58.
- Reword the objectives:
  - official: "March with Corbulo on Artaxata and Tigranocerta"
  - real: "Take Tigranocerta without a siege the army cannot afford"
- Met means the walls open, which they did; the citadel is the last fight either way.
- Artaxata becomes a told step in 58.
- This changes approved text; words only, and the rules do not read the text.

**R3. Keep Judaea's real objective**, "Find the daggermen inside the city before they kill again
at a feast". Met stops one killing, not the Sicarii; history holds, and they are worse under
Festus. The craft way can find what Antiquities 20.162–164 says: that the first knife was the
procurator's. That is the chapter's secret and chapter 4's theme carried on.

**R4. Spread the postings as section 4, Dates** sets out:
- Judaea: Jonathan before the section arrives, the Egyptian in 57, the escort in 58, Caesarea in
  59.
- Armenia: the winter 57/58, Volandum and Artaxata in 58, Tigranocerta in 59.

**R5. Name the Judaean contact's tie to 69 now, spend it later.** The merchant of Caesarea
stays the contact, shared with chapter 4. Chapter 5's words make him a man Vespasian's
headquarters will know: Vespasian wintered his army at Caesarea in 67–69 (to check before
writing; from memory). How he is spent in 69 belongs to the chapter 7 frame.

**R6. The numbers are what was said.** Each number is told as a claim:
- the Egyptian's thirty thousand, four thousand, or four hundred dead
- the 470 of the escort
- Volandum's "without the loss of a soldier"

The game never gives its own count.

## 7. Who is alive, and what they are called

As in chapters 3 and 4, no man of the section is named by the posting's words except through
`{man}` and each moment's own man.

New real men:
- **Judaea:**
  - Felix.
  - Drusilla, named once.
  - Jonathan the high priest, dead before the section comes.
  - Doras, named only by the craft way.
  - The tribune Claudius Lysias (Acts).
  - The prisoner (Q3).
  - Festus and Pallas, winter only.
- **Armenia:**
  - Corbulo, met in person.
  - Paccius Orfitus.
  - Cornelius Flaccus and Insteius Capito, named once.
  - Tiridates, seen from a distance.
  - Tigranes, winter only.

Recommendation: **Leave the Egyptian unnamed.** None of the sources give a name.

## 8. Words

About 36,000:
- two postings of about 17,000 each, a season longer than chapter 4's (briefing and edges,
  footing, the told steps, six steps of the ways, climax, credit, end, the moments and a key
  fight)
- six nights and three winters in each place

Every new history claim goes into docs/HISTORY.md before it is written.

## 9. What will be measured

As in chapter 4:
- the gate and gate:check
- paired on and off (switch `chapter5`)
- each key fight's results by policy (target 70–90% won or decisive)
- each moment's answers in the choices table (none best in every cell)
- the disgrace rate of the caves' fieldcraft answer
- the market's effect on the contact's warmth, and through it on the 69 tally
- inert, career-bot, slice, reach

## 10. For the author

1. Approve the rules additions (R1): the Mount of Olives and Volandum as key fights;
   Caesarea's market, the deserter and the caves as moments?
2. Move Armenia's climax and objective to Tigranocerta (R2)? This is the one change to approved
   text.
3. **Paul.** He is real, checkable, and the best-documented escort in the Roman East. Three ways
   to handle him:
   - (a) The escort is a moment (J5), the prisoner named once as "a Jew of Tarsus, a citizen",
     never as a figure of faith.
   - (b) He appears only in the winter of 58, unnamed, as the man Felix keeps hoping to be paid
     for.
   - (c) He is left out.

   I recommend (a). The escort is a soldier's job with forty sworn men waiting on the road, and
   it shows Felix's price better than anything invented. The game says nothing about what Paul
   taught.
4. Put Tigranocerta in 59 (section 4, Dates), against Tacitus's 60, so the section is home for
   the revolt?

## 11. Status

Approved 2026-12-23: "1. yes 2. yes 3. escort as a moment 4. yes". R1 and R2 as recommended;
the prisoner from Tarsus is a moment (the escort), named once as "a Jew of Tarsus, a citizen";
Tigranocerta falls in 59. Built as rules 20.

## 12. As built (rules 20)

See DESIGN, "Rules 20". The fights, moments and words are as section 5 and 6 set them out, with
one change met in the building: the moment ids are `prisoner` and `caesarea`, because `market` was
already a Britain moment and `escort` an answer id, and the bots crashed on the collision.
