# FRAME: the slice's last threads (the first woman, the patron, a Briton, the winters, 43-46)

> Written 2026-12-18 for the author's approval, before any words. Status: **approved 2026-12-18**
> ("I agree, continue"), every recommendation; built as rules 14 (see Status).
> The author, 2026-12-18: "Now keep going?" DESIGN 13 Phase 3 asks for "the first threads, at
> full depth: the first woman (Britain), each written lad's first two scenes, the patron's first
> scenes, and one contact made in Britain". The lads' scenes are built (rules 13). This frame is
> the rest, and the winters of 43-46, the last of chapter 1's words.

## 1. What exists, and why it falls short

| Piece | What the game does now | The gap |
|---|---|---|
| The first woman | Met in the winter of 45 if he is free: one sentence ("a woman who keeps the bread oven by the gate"), speak or pass. In the winter of 46 he can make a home with her, or not; after that she is gone | One sentence and two buttons. She has no name, no people, no scene. Her thread beats (`woman_want`, `woman_test`) come only in garrison and quiet seasons, so a Britain woman never has one |
| The patron | Volusenus sees him at the refusal (43), may pick him at Camulodunum (43), and asks for the section in 47 (one line, by his favour) | Nothing between autumn 43 and 47. The favour earned at the river goes unread for three years |
| A contact in Britain | The rules make contacts only on postings (Corbulo, Rome, the Bosporus...) | None in Britain. Chapter 6 (the rumours of 60, the revolt) has nobody British for him to know |
| The winters 43-46 | One line: "Winter quarters. Action 1 of 2" | No words. The winter of 42 has its own (`first_winter`) |

## 2. Decisions already made

| Decision | Source |
|---|---|
| No woman in the first three years; each is met in a scene first, can be tied only later, in two winters; then she is gone | SPEC 2026-12-10 |
| Soldiers cannot marry; a household is unofficial | SPEC (DESIGN 6) |
| Camulodunum is Britain's safe city, and was not safe in 60 | data.ts SAFE_CITY |
| The rumours of 60 are heard by Celtic, fieldcraft and presence | data.ts RUMOURS |
| Every decision is a beat with odds in words, never numbers | FRAME-decisions-and-prose |

## 3. The design rule

Each thread begun in Britain must be able to come back in 60. The revolt is the war that kills
the households of Camulodunum; a man who made his life in Britain should have something to lose
there, and someone who might warn him.

## 4. The pieces, and the recommendation for each

**A. The first woman (winter 45 met; winter 46 the home, or not).** Recommended: she is British,
of the people round the fort, with a name and a brother. Three scenes:
1. *Met* (winter 45, about 800 words): the bread oven by the gate, as now, at full length. Speak
   or pass, as now.
2. *Her want* (winter 46, before the home question, about 600 words): something she needs from a
   soldier (her brother's cattle taken for the army's tax in kind; a debt to a trader from the
   fort). The existing `woman_want` beat, asked once in Britain. **A rules change:** the
   beat is allowed in the winter of 46 when he has spoken to her.
3. *The home* (winter 46, about 600 words): take her or not, as now, with words.

Her name, her people and her brother are the author's to choose (5.2). I have not offered names:
attested British women's names are few, and I would check any before offering it.

**B. The patron's first scene (autumn 45, about 1,200 words).** Recommended: a moment, like
Camulodunum. Volusenus sends for him with an errand that a tribune gives a soldier he remembers:
carry his letters to the governor's headquarters and bring back the answers, three days on a
road the Britons watch. Answers: ride hard and alone (fieldcraft), go with an escort and take
longer (command), read the letters on the way (letters: favour if it goes well, lost if seen).
It is open only if he knows his face (favour, as at Camulodunum). A man the tribune does not
know gets the same errand from the centurion and no favour. Rules: one moment, the patron's
favour as the effect, as the refusal's.

**C. One contact in Britain (made in 46).** Recommended: the woman's brother. Even a man who
passed her by can make the contact, in a scene of its own: a trader in hides at the fort's
market, who speaks Latin badly and Celtic fast, and sells the legion what it cannot take.
**A rules change:** a contact `britain` (warmth 0-3, as every contact): written to in winter
like the others; **in 60 its warmth adds to the chance of hearing the rumours in time**
(RUMOURS). It ties chapter 1 to chapter 6 in the numbers, not only in words.

**D. The winters of 43-46 (words only, about 300 words each).** The winter screen's opening,
by year: 43 the first winter in Britain after Camulodunum; 44 the half-built fort (the section
scenes' fort); 45 the second winter, the woman met; 46 the last winter in Britain, the tribune's
men already asking about the section. Each names no place (the Fourteenth's winters in 44-46
are not known).

## 5. For the author

1. **Approve the frame**, or say what to change.
2. **The woman:** British (recommended), or a woman from the Gaulish traders who followed the
   army. Her name and her brother's, or leave them to me to propose from checked names.
3. **The contact is her brother** (recommended), or a man with no tie to her.
4. **A, B, C as rules** (recommended: one rules version, 14, measured), and D as words.

## 6. What will be measured

| Claim | Instrument | Pass |
|---|---|---|
| The new beats do not move survival | `npm run gate`, paired with them off | alive in 69 within ±2 for every policy |
| No answer is always best | `best` on their own variants | best in no cell, or the cause read |
| The Briton is worth knowing in 60 | the rumours heard in time, with the contact against without | a real gap, under the camp-born's Celtic |
| The threads are reached | `npm run reach`, `npm run slice` | every new step reached by some policy, none by all; no faults |

## 7. Words

A 2,000; B 1,200; C 1,000; D 1,200: about 5,400. With what is built, chapter 1 comes to about
25,000 of its 28,000.

## Status

Built 2026-12-18 as rules 14, as framed (KILLGATE round 16, DESIGN Rules 14). The names are
Velvinna and Camulorix, both attested in Roman Britain. Differences from the frame:
- Her want is a moment in the autumn of 46 (`cattle`), not the `woman_want` thread beat, which
  belongs to a household; refusing her ends it.
- The winters' words open the winter screen's first action, 43-46.
- Measured: survival unmoved overall; the rumours of 60 heard in time 91.6% against 79.0%.
- The author halved the contact's weight, "Halve it, then keep going" (rules 15): heard in time
  86.7% against 79.0% (KILLGATE round 17).
