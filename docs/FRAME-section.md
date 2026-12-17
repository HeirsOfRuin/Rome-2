# FRAME: the section's first scenes (Kaeso, Varro, Celer, AD 44-46)

> Written 2026-12-17 for the author's approval, before any words. Status: **approved
> 2026-12-17** ("Approved"), as rules (rules 13); built as drafted, words in `src/game/section.ts`.
> DESIGN 13 Phase 3 asks for "each written lad's first two scenes" in the slice. Chapter 1's
> frame left them out (its section 11: "the section's first scenes (Kaeso, Varro, Celer)").
> Nothing here depends on the chapter 2 frame or on what the tribune becomes.

## 1. What the scenes are for

By 47 the player should know three men as people, not as names in the Section tab: the friend
he can lean on, the rival he has to measure himself against, the veteran who knows more than he
says. Each man gets two scenes in 44-46. The second reads the first. What the player decides in
them is what the section is to him, before the postings take him away from it.

## 2. Decisions already made

| Decision | Source (the author's words, date) |
|---|---|
| Kaeso the friend, Varro the rival, Celer the veteran; Celer and the old hand start as veterans; Varro starts cool | SPEC 2026-12-15 |
| The mentor is not a gruff centurion; no Macro, no Cato, no plots or devices from the novels | SPEC section 1 |
| Every decision is a beat with odds in words, never numbers | FRAME-decisions-and-prose (2026-12-10) |
| A turn is never a couple of buttons and "next" | SPEC |
| A man of the section can die from 43; a dead man is never in a scene | FRAME-chapter1 section 5 |

## 3. The scenes

Six moments, two a man, one a season, at the season's end as Camulodunum is (after the fights,
before the winter). A dead man's scene is skipped; his death line (words.ts `FIRST_DEATHS`)
has already told it.

| # | Year | Man | The situation | The answers (what each leans on) | What it sets |
|---|---|---|---|---|---|
| K1 | 44 | Kaeso | He cannot write. He asks you to write to his mother, and to say he is well. He is not: a wound from the summer has not closed | Write it as he says (letters) / write the truth, gently (letters, harder) / send him to the clerk (none) | his trust; letters learned |
| V1 | 44 | Varro | The centurion wants one man as his runner for the winter, excused fatigues. It is between you and Varro, and Varro has been making sure the centurion sees your mistakes | Beat him at the drill ground (drill) / let him have it and keep the section's goodwill (section) / show the centurion what he has been doing (command: it can go wrong) | his trust (down or, if you yield, a grudging up); fame; the section's trust |
| C1 | 45 | Celer | He offers to teach you something the drill ground does not: how to fight when the line has broken (the knife, close work). His price is your free evenings all winter | Learn it (the knife: learned) / ask him about the Rhine instead (his trust: he talks, once) / thank him and say no (none) | a style learned, or his trust |
| K2 | 45 | Kaeso | He has lost his pay at dice to a man in another century, who means to collect it with friends | Pay it (money) / stand beside him when they come (close work: a wound is possible) / let him take what comes (none) | his trust; money; a wound. Reads K1: if you wrote the truth, he tells you before the men come, not after |
| V2 | 46 | Varro | Varro is found asleep on the rampart on a night the camp is attacked, or would be found: you see him first | Wake him and say nothing (his trust: a lot) / report it (fame; his trust gone) / leave it to the centurion's rounds (none) | his trust, fame. Reads V1: if you exposed him, he believes you will report him and waits for it |
| C2 | 46 | Celer | His knee is going. He hides it on the march. You are the one who notices | Carry his kit at the halts, quietly (drill) / tell the surgeon (medicine: he may not forgive it) / say nothing (none) | his trust; whether he marches on hurt (his skill falls, as a man hurt does) |

**What reads what.** K2 reads K1, V2 reads V1, through the man's trust and one remembered
answer. Every effect is one the rules already have: a man's trust, the section's trust, fame,
a skill learned, a man hurt, a wound, money. Nothing new in the engine but the six moments and
their places.

## 4. How it plays

**The recommendation: rules, like the crossing and the river.** Six moments, asked once each,
measured by the gate. They move trust and a skill at the start of the career, and trust is what
decides who drags him out when he goes down (DOWN.rescueBond), so they belong in the numbers.
The cost is a rules version (13), a gate run, the golden set, a fixture.

**The alternative: words only.** Written versions of the existing night-in-camp beats when the
drawn man is one of the three. Cheaper, but the nights come every second year and draw a man at
random: most careers would see one of the three men once, and none twice.

## 5. Distance from the novels

The veteran who teaches the recruit is the novels' central pair. The frame keeps clear: Celer
is a ranker, not the hero's officer; he never outranks him; he teaches once, for a price, and
the hero can refuse. His knee (C2) makes him the one who needs help. No scene puts the hero
under Celer's protection in a fight.

## 6. What will be measured

| Question | Tool | Target |
|---|---|---|
| The moments do not move survival | `npm run gate`, paired with them off | alive in 69 within ±2 for every policy |
| No answer is always best | `best` on their own variants | best in no cell, or the cause read |
| The read-backs work | a test | K2 and V2 change with K1 and V1 |
| A dead man is never in a scene | a test; `npm run slice` | no scene for a dead man; no faults |

## 7. Words

Six scenes at about 700 words each (the situation, three answers, three outcomes each), about
4,200, toward chapter 1's remaining 16,500.

## 8. For the author

1. **Approve the frame**, or say what to change.
2. **Rules or words only** (section 4). Rules recommended.
3. **The six situations** (section 3): keep, change or replace any of them. They are the part of
   this frame that is most yours to decide.
4. **Celer's knee** (C2) means the veteran starts to fail in 46. If you have plans for Celer
   later (his discharge, his death, his part in 69), say so before it is written.
