# FRAME: chapter 4, Rome's own hand (AD 51–52: Armenia, or Judaea)

> Written 2026-12-22, before the chapter's scenes, for the author's approval. It follows
> chapter 3 (`docs/FRAME-chapter3.md`, built 2026-12-22). The author, 2026-12-22: "Do all 3, yes"
> (the third named was "chapter 4 framing (51 onward)").
> Status: **waiting for the author.**

## 1. What the chapter is for

In chapter 2 the section learned it is a tool; in chapter 3 it was used far from home, among
people who were not its own. In chapter 4 the danger is Rome. At Gorneae in Armenia the
garrison's own prefect sells the king he is there to protect, and when the governor of Syria
hears of it, his council decides the crime suits Rome. In Judaea a Roman soldier's obscenity on
the Temple cloister starts a crush that kills thousands, another tears up the Law in a village,
and the procurator is bought by one side of a feud. The question the player answers is **what
the section does when its own officers are in the wrong**: obey, report, or act.

The history decides the ends: Mithridates of Armenia is murdered whatever the section does, and
Cumanus is condemned at Rome. What the section can change is who knew, who was saved on the way,
and what it cost the section to know.

## 2. Decisions already made

| Decision | Source (author's words, date) |
|---|---|
| Chapter 4 is 51–52. Two postings, one taken: "Armenia, 51. A small Roman garrison in a fortress (Gorneae) is besieged and then betrayed by its own commander's dealing with the usurper Radamistus. Inserted into the garrison with a secret objective"; or "Judaea, 51–52. Unrest under the governor Cumanus; Galileans against Samaritans. A secret objective inside a riot-control posting; languages decide it" | SPEC section 4 (2026-12-08) |
| Each posting has an official objective and a real one, reached by force, by craft or through people; the ways rejoin at the climax | SPEC 2026-12-09 |
| The objectives as written (`beats.ts` OBJECTIVES): Gorneae "Reinforce the garrison of Gorneae" / real "Keep the prefect from selling the fortress, and the king who has taken refuge in it"; Judaea "Keep order in Jerusalem at the Passover" / real "Find who is buying blades for the Galileans before the feud becomes a massacre" | rules 6 (approved 2026-12-09) |
| A posting has 16,000 words; a night in camp in each place; the winters told | DESIGN 7.1; FRAME-chapter2 section 5 |
| 53–56 are the garrison years, told not played in full ("one scene of garrison years") | DESIGN, time skips |
| Content is fiction inside history: real campaigns and commanders, fictional men | CLAUDE.md, SPEC section 1 |

## 3. What the career already does in 51–52

As chapters 2 and 3 did before their words, the posting plays fully as rules; only the words are
generic.
- **Winter 50/51:** the posting question (chapter 4).
- **Season 51:** the briefing, the fights, the footing.
  - Gorneae (`data.ts` MISSIONS.gorneae): 3 fights (line 0.5, close 0.3, single 0.2; danger 1.3,
    the hardest posting so far), a wall (`wall`), the contact `armenia` ("an Armenian lord"), the
    posting's `intrigue` 0.08 (a chance of disgrace if it fails).
  - Judaea (MISSIONS.cumanus): 2 fights (close 0.7, line 0.3; danger 1.0), Aramaic and Greek, the
    contact `judaea` ("a merchant of Caesarea").
- **Season 52:** the objective shown, the way, two steps, the climax, the result, the credit.
- **Threads:** a woman at Antioch (a tavern singer) or Caesarea (an oil seller at the harbour).
- **The battle strip** already has a set for each: easterns in the hills, Judaeans in the town.

What is missing is the words (about 34,000, none written) and the gaps in section 5.

## 4. The history (checked 2026-12-22)

Read in the Perseus translations (Tacitus, Church and Brodribb; Josephus, Whiston) through
raw.githubusercontent.com. Rows go into docs/HISTORY.md when the chapter is approved.

**Armenia, 51 (Annals 12.44–51).**
- Pharasmanes of Iberia sets his son Radamistus ("tall and handsome, of singular bodily strength")
  on Armenia, held by his own brother Mithridates "with our powerful support". Radamistus first
  lives at his uncle's court as a son and turns the Armenian nobles, then invades.
- Mithridates is driven into "the fortress of Gorneas", garrisoned by "some soldiers under the
  command of Caelius Pollio, a camp-prefect, and Casperius, a centurion". The Iberians try the
  walls "in vain or with loss", then blockade, then try to bribe the prefect.
- Casperius protests, gets a truce, and leaves to stop Pharasmanes or report to Ummidius
  Quadratus, governor of Syria. With him gone Pollio urges the king to treat; the king suspects
  him ("he had seduced one of the king's concubines and was reputed a man who could be bribed into
  any wickedness"); then "Pollio by secret corruption induced the soldiers to demand peace and to
  threaten that they would abandon the garrison". The king goes out to treat.
- At the grove, the oath sealed in blood from bound thumbs; the knot "fell off", the king is
  thrown down and chained. He, his wife (Radamistus's own sister) and their little children are
  smothered under heavy clothes, so the oath against sword and poison is kept; "even the sons of
  Mithridates were butchered for having shed tears over their parent's murder".
- Quadratus's council: "few cared for the honour of the State"; any crime abroad is welcome, and
  Radamistus hated is better for Rome than Radamistus glorious. Envoys tell Pharasmanes to
  withdraw. Julius Pelignus, procurator of Cappadocia, a friend of Claudius's jesting days, is
  bribed into crowning Radamistus. Helvidius Priscus is sent with a legion, restores order "more
  by moderation than by force", and is recalled.
- Vologeses of Parthia invades for his brother Tiridates; a hard winter and pestilence drive him
  out; the Armenians rise against Radamistus, who flees with his pregnant wife Zenobia, stabs her
  at her plea and gives her to the Araxes; shepherds find her alive.

**Judaea under Cumanus (Josephus, Jewish War 2.223–246 and Antiquities 20.105–136; Annals 12.54).**
- At the Passover a cohort stands on the Temple cloisters, as at every festival. On the fourth
  day a soldier exposes himself to the crowd. Stones are thrown; Cumanus brings up the whole force
  to the Antonia; the crowd flees and crushes itself in the narrow ways: ten thousand dead in the
  War, twenty thousand in the Antiquities.
- Robbers rob Stephen, a servant of Caesar, on the road near Beth-horon; Cumanus has the
  villages round it plundered and their leading men brought in bound; a soldier finds a scroll of
  the Law, tears it and burns it "with reproachful language". The crowd goes to Cumanus at
  Caesarea; he has the soldier beheaded.
- At Ginea (Geman), on the edge of Samaria and the great plain, Galileans going up to a feast are
  attacked and one or many killed. Cumanus does nothing (the Antiquities: he was bribed by the
  Samaritans). The Galileans call in Eleazar son of Dinaeus, "a robber who had many years made
  his abode in the mountains", and burn Samaritan villages in the Acrabatene. Cumanus takes the
  horse "of Sebaste" and four units of foot, arms the Samaritans, kills many and takes many alive.
  The leaders of Jerusalem go out in sackcloth and ashes and turn the crowd home.
- Quadratus, governor of Syria, hears both sides at Tyre, crucifies the prisoners at Caesarea,
  beheads eighteen at Lydda, sends the high priests and the Samaritan leaders to Rome, and sends
  Cumanus and "Celer the tribune" to Claudius. Claudius (Agrippa speaking for the Jews) condemns
  the Samaritans, banishes Cumanus, and sends the tribune back to be dragged round Jerusalem and
  beheaded. Felix follows as procurator.
- Tacitus (12.54) has it differently: Galilee under Cumanus and Samaria under Felix at once, both
  taking the robbers' spoil, an armed force of theirs cut to pieces, Quadratus saving the
  province, Felix put on the bench to judge, and Cumanus alone condemned.

**Dates.** Tacitus tells Gorneae under 51. Josephus gives no years for the Passover crush or the
scroll; Cumanus governed about 48–52, and the trial is 52. The game puts the Passover in 51 and
Ginea and the march in 52, as chapter 3 spread the Bosporan war (question 2).

## 5. The spine

**Armenia (A).**
- **A1, winter 50/51, the offer.** The posting screen, as in chapters 2 and 3.
- **A2, spring 51, the briefing at Antioch.** Quadratus's staff, a prefect's name nobody trusts,
  and a king who has asked for more men. The section goes up through Cappadocia.
- **A3, 51, the wall (key fight, recommended).** The Iberians come at the walls of Gorneae and
  fail; "there is nothing of which barbarians are so ignorant as military engines". The first
  fight on a wall, defending. Written by exchange.
- **A4, 51, the footing:** inside a fortress under blockade: the king's household, the garrison,
  Pollio.
- **A5, 52, the ways.** By force (sallies against the blockade; the section makes Radamistus pay
  for the siege), by craft (Pollio's dealings: letters, a go-between, the silver), through people
  (the king's men, Casperius, the contact). The climax: the night Casperius leaves under truce.
- **A6, 52, the prefect's silver (moment, recommended).** Pollio's men go round the garrison with
  silver for the soldiers who will shout for peace. The section is offered it.
- **A7, after the climax: the grove.** History holds: the king goes out. The posting's end tells
  the murder plainly and what the section knew; the winter of 52 tells Quadratus's council.

**Judaea (J).**
- **J1, winter 50/51, the offer.**
- **J2, spring 51, the briefing at Caesarea.** Cumanus's staff; the cohorts of the province are
  raised locally from Sebaste and Caesarea, and the section is a handful of legionaries among
  them (judgement; the auxiliaries of Judaea are the province's own, checked before writing).
- **J3, Passover 51, the cloisters (key fight, recommended).** On the fourth day, on the roof
  of the colonnade, a man of the cohort does what Josephus says. The stones come; the cohort is
  ordered down; the crowd breaks for the narrow ways. A close fight in a crush, where winning is
  getting people out alive. Written by exchange.
- **J4, 51, the footing:** Caesarea and Jerusalem; who hates whom; the Galileans on the road
  through Samaria.
- **J5, 51, the scroll (moment, recommended).** In a village near Beth-horon, during the
  punishment, a man of the cohort finds a scroll of the Law and tears it. The section is there.
- **J6, 52, the ways.** By force (the road through Samaria), by craft (whose silver is reaching
  the Galileans' blades, and whose is reaching the procurator), through people (the merchant,
  the priests, the Galileans' own headmen). The climax: Ginea, and the night before Eleazar comes
  down from the mountains.
- **J7, after the climax:** the march with the horse of Sebaste and the armed Samaritans; the
  leaders in sackcloth turn the crowd; the winter of 52 tells Quadratus, the crosses at Caesarea
  and the trial in Rome.

## 6. Recommendations

**R1. Rules 18: four additions, the pattern of chapter 3.**
- The wall at Gorneae (A3), a key fight of kind `line`, at the posting's danger less a step as the
  Aorsi were (measured, not assumed): the posting's first fight of 51.
- The prefect's silver (A6), a moment after Gorneae's climax: refuse it (section: the garrison
  sees a man refuse), take it and take it to Casperius's men (craft: favour if it lands, disgrace
  risk if Pollio learns first), take it and keep quiet (money; the lads' trust falls). No answer
  saves the king.
- The cloisters (J3), a key fight of kind `close`, Judaea's first fight of 51.
- The scroll (J5), a moment in 51: stop him (knife or presence; a fight with your own side is a
  real risk), take it to the centurion (command; the man is beheaded at Caesarea, and the section
  knows who brought it), or look away (nothing, and the village saw).

**R2. Reword Gorneae's real objective** so that meeting it does not contradict history: "Get
word of the prefect's dealing to the governor of Syria before the fortress is sold." Met means the
word reaches Quadratus; the winter of 52 then shows his council deciding that the crime suits
Rome (12.48). Failing means nobody outside knew. Words only; the rules do not read the text.

**R3. Keep Judaea's real objective.** "Find who is buying blades for the Galileans" fits
Eleazar's band; the Antiquities' bribe to Cumanus is the other silver the craft way can find.

**R4. Spread Judaea over 51–52** (section 4, Dates): the Passover and the scroll in 51, Ginea
and the march in 52.

**R5. Leave the tribune unnamed.** Josephus's tribune is called Celer; so is a man of the
section. The game says "a tribune of the cohort" and nothing more.

**R6. The crush's numbers are what was said.** Josephus's ten thousand and twenty thousand are
told as rumour ("they say ten thousand"), never as the game's own count.

## 7. Who is alive, and what they are called

As chapter 3: no man of the section is named by the posting's words except through `{man}` and
the moments' own man. The new real men: Caelius Pollio, Casperius, Mithridates of Armenia,
Radamistus, Pharasmanes (named, never met), Ummidius Quadratus, Julius Pelignus (winter only);
Ventidius Cumanus, Eleazar son of Dinaeus (named, never met unless the force way), the high
priests Jonathan and Ananias (named once), Felix (winter only, ahead of chapter 5).

## 8. Words

About 34,000: two postings of about 16,000 each (briefing and edges, footing, six steps, climax,
credit, end, two moments and a key fight), six nights and two winters in each place. Every new
history claim goes into docs/HISTORY.md before it is written.

## 9. What will be measured

As chapter 3: the gate and gate:check; paired on and off (switch `chapter4`); each key fight's
results by policy (target 70–90% won or decisive, as the frame for chapter 3 set); each moment's
answers in the choices table (none best in every cell); the disgrace rate of the silver's craft
answer; inert; career-bot; slice.

## 10. For the author

1. Approve the four rules additions (R1)?
2. Reword Gorneae's real objective (R2)? This is the one change to approved text.
3. Spread Judaea over 51–52 (R4)?
4. Leave the tribune Celer unnamed (R5)?
5. The garrison years 53–56 stay as they are (one told scene) and get their own frame later?

## 11. Status

Approved 2026-12-22 with every recommendation ("1. i agree. 2. sure 3. ok 4. sure 5. yes";
SPEC row of that date). Built as rules 18 the same day.

## 12. As built (rules 18, 2026-12-22)

- **Rules** (`career/data.ts`, `season.ts`): KEYFIGHTS `wall` (line, danger 1.0) and `cloisters`
  (close, danger 1.5) take the place of the first fight of each posting's first mission year
  (51); CHAPTER4 `silver` (after Gorneae's climax and the men of Varus, autumn 52, contact
  armenia) and `scroll` (after the steps of Judaea's first mission year, autumn 51, contact
  judaea). Switch: `chapter4`.
- **Danger, measured** (scratch, 40 seeds x 28 cells, about 340 Gorneae and 690 Judaea
  postings): the wall at 1.1 was won or decisive 69%, at 1.0 72.5% (245/338), down 4.4%; the
  cloisters at 0.9 were 97.5%, at 1.2 94.8%, at 1.5 80% (555/690), down 4.3%. Both are kept
  inside the 70-90% the key fights aim at.
- **Words:** `src/game/chapter4.ts` (the two fights by exchange, their turns and endings, the
  two moments and the silver's opening by the posting's result); `chapter4armenia.ts` and
  `chapter4judaea.ts` (briefing, edges, footing, ways, climax, credit, end: the end stops before
  the silver and before the winter's history); `chapter4nights.ts` (six nights in each place,
  the winters of 51 and 52: Gorneae's grove and Quadratus's council told in the winter of 52, in
  Cappadocia; Judaea's crosses, Lydda, the trial in Rome, Cumanus banished, the tribune unnamed
  and Felix).
- **Invented:** Vahan, the governor's tribune and the procurator's secretary as the men who
  brief, the clerk, the goat path and the shepherd, the Syrian with loaded bones, the merchant
  of Caesarea's cousin, the dealer at Ptolemais, the village of the scroll, the steward's seal,
  the garrison marching out to Cappadocia, and Pollio afterwards in Antioch.
- **Read through** (one generalist career in each posting, 51-52): Casperius rides for Iberia
  first, then Syria (the silver said "south"); the silver's proof is sent after Casperius, who has
  gone; the king's thanks after the wall no longer hand over a gold ring the purse never sees;
  the winter of 52 in Judaea no longer runs into the spring, and no longer names Tyre, which is
  unchecked. A briefing done in part now shows in each key fight's opening.
