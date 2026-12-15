# Calibration round, first batch (2026-12-14)

The calibration round (DESIGN Phase 2; FRAME-decisions-and-prose 12, step 5) writes a few pieces
at full polish for the author's verdict on the voice before the rest of the prose is written. The
first batch was drafted by the Claude Duet session on 2026-12-13 against commit de3700a. It was
reviewed here on 2026-12-14 and wired in, with its faults fixed. All of it is words: no rule
changed, and the golden set is unchanged.

## Where it plays

| Piece | Where | Shows |
|---|---|---|
| The paragraph before a line fight | `beats.ts` `OPEN_LINE`, `{open_line}` in `q_open` | every line fight |
| The line's three openings | `beats.ts` `OPEN_WORDS` shields, volley, shoulder | every line fight |
| Three turns: the gap, the split shield, a centurion down | `beats.ts` `EVENT_WORDS` | the line (the shield in close work too) |
| The endings: pursue, tend, strip | `beats.ts` `END_WORDS` | after a decisive win of any kind |
| Exchange images, the line, drill and spear | `fragments.ts`, read by `words.ts` `exTold` | each exchange's outcome |
| The ford in Britain | `beats.ts` `DUTY_PLACE_WORDS` | the ford duty in Britain and the revolt |
| The letter home | `beats.ts` `NIGHT_WORDS.letter` | a night in camp |
| Lower Germany, 47: the offer, the briefing, its three edges | `words.ts` `POSTING_STORY`; `beats.ts` `BRIEF_POSTING`, `EDGE_POSTING` | the Gannascus posting |
| The Medway, the key fight | `docs/calibration/medway-crossing.yaml` | parked: see its header |

## What the review changed, and why

- **Words dealt everywhere named Britain.** The openings, turns and endings come up wherever the
  line is fought: Britain, the Bosporus, Armenia, Judaea and Italy in 69. The draft met "the
  Briton", stripped a torc and silver stamped with a horse from the dead, and ran into "an oak"
  and "wet grass". They are neutral now. A test holds it (`tests/playtest.test.ts`), and so does
  a rule in the style guide.
- **The exchange image contradicted the state line.** The draft keyed one image on the hero's
  own move. The state line can say "his feint beat your guard, but you were the stronger" under
  "He comes in hard and you take it on the shield". The image is now two halves. The first is
  what the man in front did, by his move (`THEIRS`). The second is what the hero did and how it
  went, by style, move and result (`MINE`). Each half is true whatever the other did. No image is
  shown when a mate took the blow.
- **The briefing's guide gone wrong was a spy.** Before a way is chosen, a complication is always
  a man hurt (`PLAN.complication`), and the screen adds "A man of the section is hurt in it." It
  is a knife drawn over the bill now.
- **The ford was proposed as a new duty.** That would change the deck, the golden set and the
  gate. The same words come in by place instead (`DUTY_PLACE_WORDS`): the deck is unchanged.
- **"The centurion is down"** read wrong once the hero is a centurion. It is "A centurion" now,
  which holds at every rank.
- **The split shield comes in close work too.** Its "drop back" answer no longer talks of ranks
  and files.
- **The Medway down always had a man drag him out.** Since rules 9, only a man at "would drag
  you out" comes for him, and a recruit has none. It has two tellings now, and "seven of you"
  is eight.
- **The voice's own rule was broken.** The draft ended paragraphs on a neat closing line ("He
  sounds surprised." "Neither of you meant to.") and on "says nothing". It also leaned on chains
  of "and" clauses. Those are cut. The style guide's watch list now catches the closing "says
  nothing".
- **Gannascus's real objective.** The placeholder put him among the Frisii. Tacitus has him lead
  the Chauci and die by a trap of Corbulo's. The draft's objective is in: find him among the
  Chauci, and make sure he does not come home from Corbulo's talks. The author took it
  (2026-12-15).

## Waiting for the author

1. **The voice.** Does this read right, and is it the right density on a phone? Openings run
   35-70 words an outcome and turns 25-45. The beat table says 60-120; on a phone the shorter
   ones read better.
2. **The Voice section of the style guide.** The draft's proposal is below. The style guide
   says the Voice section is written from the author's own sample pages; this waits for his word
   or his pages. The period units are already in the style guide.

## Decided (SPEC, 2026-12-15)

- Gannascus's real objective, as above: "Yes, that's good."
- The named men: Kaeso the friend (he was Rufus), Varro the rival, Celer the veteran. In the
  Medway draft `{friend.name}` is Kaeso and `{mentor.name}` is Celer.

## Not done in this batch

- **The road to the river.** the story of the invasion before the river is not written at all (the author, 2026-12-15:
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

- The other three styles' images in the line, and more than one image a slot, so a career of
  60 fights does not repeat to the ear.
- The other kinds' opening paragraphs; the other duties and nights.
- The Medway's three missing builds (its header).

## The draft's proposed Voice section (for the author)

- **The other senses carry the scene.** Every scene has at least two senses that are not
  sight: wet wool and wool fat, tar on the quay, river mud, crushed mint, mail dragging at the
  shoulders, the shield grip cutting the palm, the cornu's note.
- **Rhythm follows the moment.** In the fight: short, hard sentences, in the order he perceives
  things. In camp and winter: longer sentences, a small domestic thing noticed. On the postings'
  quiet jobs: short, plain, watchful.
- **The men talk like soldiers:** swearing, bad jokes because they are frightened.
- **His comparisons come from his own life:** the farm, the market, the drill ground, the mule
  lines.
- **Feeling arrives through a thing, and is allowed to land.** A man holding a wax tablet
  without looking at it. Do not explain what it meant.
- **Latin words only where a soldier would use them** and the reader can follow: the cornu, the
  vine stick, the pilum, the optio.
- **Cut what reads as machine-written:** a neat line to end a paragraph; lists of three and
  balanced pairs; summary words in place of things ("the weight of it"); every paragraph the
  same length and temperature.
