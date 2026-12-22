# FRAME: the battle strip (small animated soldiers in the header during fights)

> Written 2026-12-19, before any code, for the author's approval. Status: **approved 2026-12-19** ("Go with
> recommendations and continue"), every recommendation: about 20 px, every fight, the named men
> distinct, built after chapter 2's words.
> The author: "small animated legionaries fighting various countries of warriors in the header
> space during battles, acting out the actions taking place. Very fine pixels, like the art,
> almost cute in their proportions, but not silly."

## 1. What it is for

A fight is read in words, exchange by exchange, and the author's first playtest found fights
hard to follow ("It is rather difficult to follow fights", 2026-12-09). The strip shows the
same exchange as a few seconds of movement: who struck, who gave ground, who went down. It
helps the reader keep track of the fight. It is not a second source of information.

## 2. Decisions already made

| Decision | Source |
|---|---|
| Scene art is a 400 × 160 band, wide pixel art, one master palette, no dithering | DESIGN §11; ART.md |
| The screens compute nothing: every word and number comes from the game | CLAUDE.md; game-building rule 7 |
| Every art key has a fallback; a missing image never blocks the game | ART.md |
| Reduced motion is respected | styles.css |
| Fights: five kinds (line, single, close, skirmish, mounted), each turning to another; the section is seven named men | SPEC 6–7; DESIGN 6.1–6.2 |

## 3. How it works

**Recommendation: drawn in code, as sprites, in the 400 × 160 band. It acts out what the fight
already told, and it reads the told records only.**
- **The band.** On the fight's screens (the opening, each exchange, the turn, the cover, the
  end) the band above the text shows the strip. Scene art stays on the story screens.
- **The figures.** Each figure is about 20 px tall in the 400 × 160 band, about three heads
  high: big helmet, short body, readable kit. This is the "almost cute". The "not silly" comes
  from three rules:
  - kit drawn right (scutum, galea with cheek pieces, mail, gladius, pilum);
  - weight in the poses (feet planted, shields up);
  - a man who goes down lies still. No bounce, no blood spray, no comic effects.
- **Drawn in code.** Each pose is a small pixel map in TypeScript (`src/ui/strip/`),
  recoloured from the master palette. This needs no image generation and no conversion step,
  and stays exact at every phone size, drawn at whole pixels like the art.
- **What it acts out.** It reads the told records of the exchange the screen is showing
  (`beat`, the exchange's result, `cover`, `newman`, the turn, the end) and plays one short
  clip for each: about 1.5 seconds, then the figures hold their last pose until the next
  screen. Mapping a told record to a clip is presentation, not rules: nothing new is computed.
- **The scene by kind.**
  - line: three of the section against three, shields locked;
  - close: knots of two;
  - single: two men alone;
  - skirmish: loose, with slingers and javelins;
  - mounted: riders.
  - The turn of a key fight changes the scene (the river: the line, then the reeds).
- **The section.** Your man is always the one in the centre, marked by a crest-holder or a
  bronze shield boss. Celer is grey-bearded; Varro and Kaeso each carry one mark of their own.
  A dead man is never drawn.
- **Off switch.** In settings, and off by default under reduced motion, where a still pose
  replaces the clip.

## 4. The enemies, by place

Seven sets, recoloured and re-kitted from one body:

| Set | Where, when | Kit (to check, section 7) |
|---|---|---|
| Britons | 43–46, 60–61 | long sword, oval or long shield, bare chest or tunic, no armour for most, chariots shown only at a distance |
| Chauci and Frisii | 47–48 | spear and small round shield, axe, light boats on the mud |
| The Chatti | 50 | spear (framea), shield, a few swords |
| The steppe | 49 (Bosporus) | horse archers and lancers; scale on the few |
| Armenians and Iberians | 51, 58–59 | bow, lance, mail on the nobles |
| Judaea | 51–52, 56–57 | the crowd, knives, sling stones; the daggermen as men in cloaks |
| Romans | 48 (the streets of Rome), 69 | legionaries against legionaries, told apart by shield colour and blazon |

## 5. What will be measured

| Question | How | Target |
|---|---|---|
| It never blocks a fight | the slice and the phone smoke with the strip on | no fault, no screen waiting on an animation |
| It shows what happened | a test: every told result has a clip, and the clip's outcome matches it (who strikes, who falls) | no told record without a clip |
| It is cheap on a phone | the smoke on a mid phone profile | drawing under 2 ms a frame; stops when idle |
| It reads at phone size | contact sheet of every set and pose, at 1× and 3× | the author's eye |

## 6. Calibration round

The river first, the chapter's existing key fight:
1. The section against the Britons. The line in the water, then the reeds.
2. Six poses: stand, step, strike, block, hit, down.
3. A contact sheet and one recorded clip for the author, before the other sets are drawn.

The author's verdict on size and proportion is folded in here before the rest.

## 7. History to check before drawing

- **Woad.** Caesar says the Britons dyed themselves with vitrum. Whether that was woad, and
  how much, is disputed, so the strip draws none or very little.
- **Germanic kit in 47.** Few swords, the framea, shields painted (Tacitus, Germania 6). No
  "Suebian knot" for the Chauci.
- **Legionary kit in the 40s.** Mail for some, segmented plate for some. The helmet types of
  the period.
- **The East.** Armenian and Parthian horse, and the shapes of their bows.

## 8. For the author

1. **Approve the frame**, or say what to change.
2. **Figure size:** about 20 px tall, three heads high (recommended), or smaller (14–16 px,
   more figures, less detail).
3. **Every fight, or key fights only?** Every fight is recommended, because the playtest's
   complaint was about all fights. Key fights get their own backdrop.
4. **The named men drawn distinct** (recommended), or the section as one look.
5. **Where it sits in the build order:** after chapter 2's words (recommended), or now.

## 9. Cost

- **Code:** about two days. The canvas, the clip player, the told-to-clip map, the settings
  switch and the tests.
- **Sprites:** about one day for the Romans and the first set. Then about half a day for each
  further set.
- **Total for all seven sets:** about six days.

## 10. As built: the calibration round (2026-12-19)

- **Built:** the Romans and the Britons, six poses, the four layouts by kind, the three grounds
  (field, river, reeds), the clip for every told event, the settings switch, reduced motion,
  the tests. DESIGN, "The battle strip, calibration round", has the detail.
- **Changed from the frame:**
  - The strip sits at the top of a fight's screens, above the outcome block, not where the
    scene art sits (under it). On a phone the outcome block pushed the art below the fold, so
    the clip played out of sight.
  - His man needed more than the bronze helmet: in the line's crowd it read as a blond Briton.
    He has a small blue pointer above the head as well.
  - Mounted fights are drawn as a skirmish until riders are drawn.
  - Frames hold 250 ms; an event is four to six frames (1.0–1.5 s), the end up to four.
- **Not yet:** the other six sets; riders; javelins and sling stones in the skirmish; a
  measurement on a mid phone profile (the desktop paints a frame in 0.46 ms).
- **For the author:** the contact sheet (every pose, at 1× and 3×) and the river fight as a
  clip, frame-exact and as recorded in the game on a phone-sized screen.

## 11. As built: the other six sets (2026-12-19)

The author accepted the sample: "It looks so good! Amazing! Keep going!"
- **One body, eight kits** (`figure.ts` `kitOf`). A kit is what is on the legs, the body, the
  head, in the hand and on the arm: trousers or bare legs, a tunic's skirt to the knee or shin, mail
  or scale, a helmet, hair, a headcloth, a soft cap or a conical cap, a gladius, a long sword, a
  spear, a knife or a cudgel, and a scutum, an oval, a painted board, a small round shield, a
  cloak wound round the arm, or nothing.
- **The sets** (four variants each; HISTORY has the sources and what is judgement):
  - the other legion (69): the section's kit with a blue scutum, every third man in a bronze helmet;
  - Germans (Chauci 47–48, Chatti 49–50): the framea and a painted board, bare or in a short
    cloak, long hair and beards; every fourth man a deserter in mail with a sword;
  - toughs (Rome, 48): tunics, cudgels and knives, a cloak wound round the arm;
  - Judaeans (51–52, 57–59): long tunics, headcloths, knives and cudgels; the daggerman hooded
    and cloaked;
  - Armenians and Iberians (51–52, 57–59): trousers, belted tunics, soft caps, spears and swords,
    a few round shields; the nobles in bronze scale and a conical helmet;
  - the steppe (49–50): long coats of scale, conical caps or helmets, the long lance, on foot.
- **The grounds, by place:** the Frisian mud flats with the tide in the channels (the men wade,
  as in the river); the Chatti's firs; a street of Rome by the river; the flat roofs of a Judaean
  town; Armenia's snow-capped mountains over dry upland; the steppe's dry grass to a low horizon.
  Britain and the civil war keep the field.
- **The buffer** grew four rows (30 × 34) so a spear held upright stands clear above the head.
- **Not yet:** riders. A mounted fight (Britain's alae, the Bosporus, Artaxata) is drawn as a
  skirmish on foot until horses are drawn. Bows and slings are carried by no one yet.

## 12. As built: riders, bows and slings (2026-12-22)

The author: "Do 1, then 2" (riders and missiles first, then chapter 2's nights).
- **Riders** (`rider.ts`): a horse drawn part by part (four coats: bay, chestnut, grey, black),
  with the man's upper body on the saddle and his leg down its side. The six poses: standing, the
  gallop (step and strike), checked (block), shying with its head up (hit), and down, where the man
  lies on the ground and the horse has gone. A mounted fight puts everyone on a horse: the section
  with the ala, with the cavalry's flat oval shield and a spear in place of the scutum (the
  Colchester tombstone of Longinus Sdapeze), and the enemy's horse, archers among them in the East
  and on the steppe. A mounted fight is no longer drawn as a skirmish.
- **Missiles** (`figure.ts` `MISSILE`): a skirmisher throws or shoots by people. Britons, Judaeans
  and the streets the sling (stones, for the streets); the East and the steppe the bow; Germans the
  spear thrown; legionaries the pilum. A man who shoots carries no shield.
- **Volleys** (`scene.ts` `act`): in a skirmish or on horseback the men behind loose at each
  exchange and each cover; the shots fly across and fall between the lines. Nothing is hit by
  them: the words do not say so. The frame the screen holds has nothing in the air.
- Chariots: built in section 13.

## 13. As built: British chariots (2026-12-22)

The author: "Chariots, then finish chapter 2".
- **The chariot** (`chariot.ts`): two ponies under a yoke (the riders' horse without a saddle, the
  far one a shade darker), a low wicker car on two spoked wheels, a driver in front holding the
  reins and a warrior behind with a javelin, held upright or drawn back to throw.
- **Where:** Britons only (43-46 and 60-61). On horseback, two of their horse are chariots; in a
  skirmish, one; in a battle line, one stands off behind their crowd. Caesar's account (Gallic
  War 4.33) is the model: they drive about throwing javelins, and the driver keeps the car near
  for the warrior's retreat. So a chariot throws a javelin in the volleys, is never the man in
  front of you, and is never drawn down: no told event says a chariot was taken.
- **Not used:** the warriors leaping down to fight on foot (Caesar), and Tacitus's note that the
  driver was the nobler man (Agricola 12): neither shows at this size.
