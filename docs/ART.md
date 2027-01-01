# ART: the shot list

DESIGN §11 sets the method: one source image per key scene, converted by a committed tool to
wide pixel art in one master palette, with no dithering. The tool is Vikingr's `tools/art.ts`
(400 × 160, a 2.5:1 band, nearest colour in OKLab), to be copied when the first images arrive.
Every key has a code-drawn fallback, so a missing image never blocks the game.

What Vikingr learned about sources that survive the conversion:
- **Big, simple shapes and strong silhouettes.** Fine detail turns to noise at 400 × 160.
- **Not too dark.** A night scene needs one clear light source, or it converts to mud.
- **The subject in the middle band.** Generate at 2:1; the converter crops to 2.5:1 around the
  centre (a per-key centre can be set in `art/art.json`).
- **Painterly, not photographic.** Painted sources snap to the palette cleanly; photographic
  grain turns to speckle.

## Prompt template

> *[Subject], Roman army, AD [year], historically accurate, [time of day and light], cinematic
> wide shot, 2:1 aspect, painterly realism, palette of Egyptian blue, bronze, limestone, iron
> grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes,
> no text*

**Add-on for every image with soldiers in it** (the shot-list details, DESIGN §11):

> *legionaries with curved rectangular scutum shields painted plain red with bronze bosses,
> Imperial Gallic helmets with cheek guards and neck guards, a mix of segmented plate armour
> and mail shirts, hobnailed caligae sandals, short gladius on the right hip, pilum javelins;
> auxiliaries with flat oval shields; horses with four-horned saddles. No stirrups, no long red
> capes, no plumes on ordinary soldiers, no medieval armour, no shield emblems of wings and
> thunderbolts*

**Add-on for Britain:** *cold grey-green Channel light, wet ground, timber and thatch only, no
stone buildings*.

History in these prompts is from memory until checked (SPEC §15): the Fourteenth at
Mogontiacum in 42, the army's refusal to sail and Narcissus's speech (Cassius Dio), and the
river battle traditionally placed on the Medway, with the auxiliaries swimming across to
attack the chariot horses.

## Priority 1: the title and the calibration round

| Key | Scene | Prompt |
|---|---|---|
| `title` | The title screen | *A single Roman legionary seen from behind and slightly to one side, standing on a low ridge at dawn, shield grounded, pilum upright, looking out over a wide misty river valley in Britain where a long column of the legion marches toward the far hills; the eagle standard catches the first sun far down the column; a large calm band of pale sky across the upper third for the game's title. Roman army, AD 43, historically accurate, dawn, low gold light through mist, cinematic wide shot, 2:1 aspect, painterly realism, palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, no text* + soldier add-on + Britain add-on |
| `prologue_rhine` | The depot on the Rhine, 42: the recruits | *The legionary fortress at Mogontiacum on the Rhine: a parade ground of beaten earth inside a timber-and-earth rampart with wooden towers, recruits in plain off-white tunics hacking at waist-high wooden posts with wooden swords and wicker shields, a centurion with a vine stick watching, a veteran correcting a recruit's stance, the broad grey river and forested far bank beyond. Roman army, AD 42, historically accurate, overcast morning, flat cool light, cinematic wide shot, 2:1 aspect, painterly realism, palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, no text* + soldier add-on |
| `channel_beach` | Gesoriacum, 43: the army will not sail | *A wide beach on the coast of Gaul crowded with legionaries standing still in sullen groups, not boarding; a line of broad-beamed transport ships and a few warships drawn up in the shallows with their sails furled; on a timber platform a small man in a civilian toga, a freedman, addresses the soldiers, some of whom laugh and jeer; a grey sea and a low cloud bank hiding Britain. Roman army, AD 43, historically accurate, grey afternoon, wind and blown sand, cinematic wide shot, 2:1 aspect, painterly realism, palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, no text* + soldier add-on |
| `medway` | The Medway, 43: the crossing | *A wide brown tidal river; in the foreground legionaries wade chest-deep in a ragged line with shields held up over their heads; upstream, auxiliary cavalrymen swim beside their horses; on the far muddy bank British warriors with long hexagonal shields and limed hair, and two light two-wheeled war chariots with their ponies rearing; reeds, churned water, a low wooded ridge behind. Roman army, AD 43, historically accurate, late morning under heavy cloud with a break of light on the water, cinematic wide shot, 2:1 aspect, painterly realism, palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, no text* + soldier add-on + Britain add-on |

Notes on each:
- `title`: the calm sky is where the tabula ansata title sits. Keep the man small enough
  that the column and the valley read. A second version at night (a camp's fires along the
  valley) could serve the Vigilia look later, but the art is meant to be the same in both
  looks (DESIGN §11), so make it only if the day one fails.
- `prologue_rhine`: this is every background's first image, so no one in it should look like
  the hero. If an image generator keeps adding armour to the recruits, add "the recruits wear
  no armour".
- `channel_beach`: the freedman is Narcissus, Claudius's secretary. The soldiers shouted
  "Io Saturnalia" at him, because a slave was giving orders, and then embarked. The scene is
  the moment before the laughter turns.
- `medway`: the hardest image to convert (water and crowds). Ask for "fewer, larger figures"
  if it comes back busy.

## Priority 2: asked for by the author, 2026-12-31

`medway` was wanted then too (used since: see below). Three more, each complete as written (paste it whole). Details from
Tacitus are in HISTORY.md; the rest is judgement.

**`winter_camp`** (every winter: the picture seen most often)

> *Inside a Roman army winter camp in Britain, AD 45, historically accurate, blue winter dusk, cinematic wide shot, 2:1 aspect, painterly realism. Long low timber barrack huts with thatched roofs under snow on both sides, a muddy lane between them. In the middle, eight soldiers in plain red-brown tunics and heavy wool cloaks sit close around one bright cooking fire, faces lit orange, one stirring an iron pot, one mending a boot. Helmets and curved rectangular shields with plain red faces lean against the hut wall. A timber watchtower small in the distance. Palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no stone buildings, no chimneys, no glass windows, no medieval clothing*

**`mona`** (chapter 6, AD 60: the landing)

> *The shore of the island of Mona, Wales, AD 60, historically accurate, grey stormy daylight with torch fire as the bright accent, cinematic wide shot, 2:1 aspect, painterly realism. Seen from behind a few large figures of Roman legionaries standing knee-deep in shallow water beside flat-bottomed boats, frozen, not advancing. Facing them on the beach, a dense dark line of British warriors with long oval shields; among them women in black robes with loose hair hold up burning torches, and robed Druids raise their hands to the sky. Dark oak trees on the slope behind. Legionaries with curved rectangular scutum shields painted plain red with bronze bosses, Imperial Gallic helmets with cheek and neck guards, mail shirts, hobnailed sandals. Palette of cold sea grey-green, iron grey, limestone and ochre with small touches of madder red, strong silhouettes, clear simple shapes. No text, no stone circles, no plumes, no long red capes, no horned helmets, no shield emblems*

**`cremona`** (chapter 7, October 69: the battle by night)

> *A night battle between two Roman armies outside Cremona, northern Italy, AD 69, historically accurate, a large low full moon behind the nearer line, cinematic wide shot, 2:1 aspect, painterly realism. Two lines of legionaries in the same armour face each other a few paces apart on a raised road between flat fields with ditches and rows of vines; long moon shadows fall forward from the nearer men. A few large figures in the foreground seen from behind, one lowering his sword as he looks at the man opposite. A big wooden stone-throwing engine stands on the road, dark against the sky. Curved rectangular scutum shields, plain red on one side and plain blue on the other, bronze bosses, helmets with cheek and neck guards, mail and segmented plate armour. Palette of deep Egyptian blue, iron grey, bronze and limestone moonlight with small touches of madder red, strong silhouettes, clear simple shapes, moonlight bright enough to read every figure. No text, no plumes, no long capes, no wing or thunderbolt emblems, no castles*

**`medway`, second prompt.** The first image (2026-12-31) was not used: shields held flat overhead read as
upturned canoes, and only one horse drew each chariot. The new prompt keeps the shields upright.

> *Roman legionaries wading across a wide brown river in Britain, AD 43, historically accurate, late morning under heavy cloud with a break of light on the water, cinematic wide shot, 2:1 aspect, painterly realism. Seen from behind and slightly to one side: four large figures of legionaries in the foreground, waist-deep, leaning into the current, each holding his tall curved rectangular shield upright in front of him on his left arm, facing the far bank, short sword in his right hand. Beyond them, across open water, a low muddy bank with a line of British warriors with long oval shields and spears, and one light two-wheeled war chariot drawn by a pair of small ponies. A low wooded ridge behind. Legionaries in Imperial Gallic helmets with neck guards, mail shirts, red tunics; shields plain red with bronze bosses. Palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No shields held overhead, no shields lying flat, no boats, no text, no buildings, no stirrups, no plumes, no long red capes, no shield emblems*

**Used, 2026-12-31:** `winter_camp` (the first screen of each winter in the north; not in Judaea, Armenia, the
Bosporus, Rome or Italy), `mona` (the shore, in the battle strip's place on the fight's first screen) and
`channel_beach` (They will not sail). `src/game/looks.ts` `artFor` says which screen shows which.

**Used, 2026-12-31, second batch:** `medway` (from the second prompt; the river, first screen), `cremona` (Cremona by night,
first screen) and a second image from the `mona` prompt, kept as `strait`. The first Mona stays on the fight itself, because the
scene says the old men are in white and the men stand frozen, and it shows both. The second shows men landing from boats with
the Druids in brown, so it goes on "The strait", the crossing before the fight.

## Third batch: asked for by the author, 2027-01-01 ("Give me 3 more prompts for images")

Chosen by how many careers see the fight (84 bot careers) and to get out of the grey north: `battle` 79%,
`cloisters` 68%, `volandum` 45%. Each goes on its key fight's first screen (`looks.ts` `FIGHT_ART`). The `queen`
(92%) and the `raiders` (67%) have no picture yet either; both are more mud and rain, so they wait.

**`battle`** (chapter 6, AD 60: the last battle of the revolt)

> *The last battle of the revolt in Britain, AD 60, historically accurate, bright cold morning under broken cloud, cinematic wide shot, 2:1 aspect, painterly realism. Seen from behind and slightly above: four large figures of Roman legionaries in the front rank, standing still, shoulder to shoulder, each with his tall curved rectangular shield grounded in front of him and one javelin upright in his right hand. They stand at the mouth of a narrow gap between two wooded slopes that frame the picture left and right. Before them the ground falls to a wide pale green plain, filled by one huge dark mass of British warriors. In front of that mass, small but clear in the centre, one light two-wheeled war chariot drawn by a pair of ponies, with a tall red-haired woman standing in it. Along the far edge of the plain, a long curved line of wooden wagons. Legionaries in Imperial Gallic helmets with neck guards, a mix of mail shirts and segmented plate armour, red tunics; shields plain red with bronze bosses. Palette of Egyptian blue, bronze, limestone, iron grey and ochre with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no buildings, no stirrups, no plumes, no long red capes, no horned helmets, no scythes on the chariot wheels, no shield emblems*

**`cloisters`** (chapter 4, the Passover under Cumanus: the roof, before the first stone)

> *The Temple courts in Jerusalem at Passover, about AD 50, historically accurate, hot clear midday sun with hard blue shadows, cinematic wide shot, 2:1 aspect, painterly realism. Seen from the flat roof of a long colonnade: on the left, three large figures of Roman auxiliary soldiers stand in a row on the roof edge, seen from behind, looking down, with flat oval shields and spears. Below them a vast open paved court of pale limestone is filled from wall to wall by a calm crowd of pilgrims in cream, ochre and blue robes, painted as one simple mass of small shapes, not as separate people. Across the court, large and simple in the centre, the tall white stone front of the Temple with touches of gold, under a deep blue sky. A long row of tall white columns runs away down the right side. Soldiers in plain bronze helmets with cheek guards and mail shirts. Palette of limestone white, Egyptian blue, bronze and ochre with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no domes, no minarets, no crosses, no fighting, no plumes, no long red capes, no rectangular shields, no shield emblems*

**`volandum`** (chapter 5, AD 58: the fort taken in a day)

> *Roman legionaries storming a hill fort in Armenia, AD 58, historically accurate, dry late summer, low golden afternoon light through smoke, cinematic wide shot, 2:1 aspect, painterly realism. In the centre, a tall rampart of rough stone and tan mud brick with one square tower. Two long wooden ladders lean against it with a few legionaries climbing, dark against the pale wall. At the foot of the wall on the left, one compact block of soldiers under locked shields, with a wall of curved red shields in front and a sloping roof of overlapping shields above. In the foreground on the right, two large figures of slingers in plain tunics, seen from behind, one with his sling arm raised. Orange fire and a broad column of grey smoke rise behind the wall. Bare brown hills and one far snow-capped mountain beyond. Legionaries in Imperial Gallic helmets with neck guards, mail shirts; curved rectangular shields plain red with bronze bosses. Palette of ochre, limestone, bronze and iron grey, with Egyptian blue sky and small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no medieval castle, no battlemented stone towers, no cannon, no plumes, no long red capes, no shield emblems*

What to look for: in `battle`, the chariot must read as one shape at phone size. In `cloisters`, a busy crowd
turns to speckle. In `volandum`, the shield roof is the risk, as it was in the first `medway`.
The ground, the dress and the look of Volandum's walls are judgement or memory, not checked.

**Used, 2027-01-01, third batch:** `battle`, `cloisters` and `volandum`, all three at the first try, each on its key
fight's first screen. The source of `cloisters` has a small dome on the skyline at the far left that Jerusalem did not
have; at 400 × 160 it cannot be made out. The playtest menu goes straight to each (`playtest.ts`; a jump can now name
the posting it needs, `post`, because most premade men never choose Armenia).

## Fourth batch: asked for by the author, 2027-01-01 ("Give me the prompts for the queen's war and Rhine raiders")

The two most-seen key fights without a picture (92% and 67% of 84 bot careers).

**`queen`** (the garrison years, AD 55)

> *A British war chariot charging along the front of a Roman shield line, northern Britain, AD 55, historically accurate, steady rain under low dark cloud with one band of pale light along the horizon, cinematic wide shot, 2:1 aspect, painterly realism. Seen from the side at ground level. In the centre, large and clear, one light two-wheeled war chariot with open sides, drawn at full gallop from right to left by a pair of small shaggy ponies, mud and water flying from the wheels; a crouching driver holds the reins, and a bare-chested warrior with blue painted patterns on his skin stands behind him with his arm drawn back to throw a spear. On the left, three large figures of Roman soldiers, shoulder to shoulder, braced behind tall curved rectangular shields, facing right toward the chariot. On the right in the distance, a dark mass of British warriors with long oval shields and long swords runs forward across the wet valley floor. Bare green moorland hills behind, half lost in rain. Roman soldiers in Imperial Gallic helmets with cheek and neck guards, mail shirts, red tunics; shields plain red with bronze bosses. Palette of wet green, iron grey, limestone and bronze, with Egyptian blue shadows and small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no trees, no buildings, no stirrups, no plumes, no long red capes, no horned helmets, no scythes on the chariot wheels, no four-wheeled wagon, no shield emblems*

**`raiders`** (chapter 2, AD 47)

> *Germanic sea raiders landing at dawn on a muddy creek near the mouth of the Rhine, AD 47, historically accurate, cold pewter dawn with thick white mist on the water and a pale yellow glow low in the sky, cinematic wide shot, 2:1 aspect, painterly realism. In the centre, one long low open wooden rowing boat, pointed at both ends, has just run up on the grey mud, and five raiders are climbing over its side into knee-deep water, short axes in their hands, round and oval wooden shields on their backs, in rough wool tunics and trousers, bareheaded. Behind it two more boats of the same kind come out of the mist as simple dark shapes, oars out. In the near foreground on the left, three large figures of Roman legionaries seen from behind, crouched low in tall tan reeds, curved rectangular shields held upright, short swords drawn, still hidden and about to rise. Flat empty mudbanks and shining pools to the horizon. Legionaries in Imperial Gallic helmets with neck guards, mail shirts, red tunics; shields plain red with bronze bosses. Palette of pewter grey, limestone mist and ochre reeds, with Egyptian blue shadows, bronze and small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no Viking ships, no dragon heads, no masts, no sails, no rows of shields on the boats, no horned helmets, no buildings, no hills, no plumes, no long red capes, no shield emblems*

**Used, the same day:** both at the first try, each on its key fight's first screen, with a playtest jump. In `queen`
the soldiers wear greaves, which the prompt did not ask for and ordinary legionaries seldom had (memory, unchecked);
at 400 × 160 they are a few grey pixels, and it stays. Still without a picture after the fifth batch: `olives` (46%),
`aorsi` (35%), `wall` (30%), `guardcamp` (7%).

## Fifth batch: asked for by the author, 2027-01-01 ("the prompt for Bedriacum, and 3 more around non action scenes, like city, camp, or traveling")

Seen in 68%, 100%, 99% and 68% of 84 bot careers.

**`bedriacum`** (chapter 7, April 69)

> *Two Roman armies meeting on a raised road near Cremona, northern Italy, April AD 69, historically accurate, bright mild spring daylight with soft haze, cinematic wide shot, 2:1 aspect, painterly realism. A straight earth road on a high bank runs from the foreground to the centre distance, with a water-filled ditch on each side and rows of young green vines strung between small trees beyond the ditches. In the foreground, seen from behind, three large figures of Roman legionaries standing at ease on the road: one has taken off his helmet and raises it in the air in greeting, one has lowered his shield to the ground, one waves. Coming toward them along the top of the bank, clear in the centre, a solid column of legionaries in the same armour, shields up, silent, not waving back, with one golden eagle standard above them. An abandoned two-wheeled baggage cart tilts at the roadside. Curved rectangular scutum shields, plain red on the near men and plain blue on the column, bronze bosses; Imperial Gallic helmets with cheek and neck guards, mail and segmented plate armour. Palette of spring green, limestone, ochre earth, bronze and Egyptian blue with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no fighting, no blood, no plumes, no long red capes, no castles, no paved modern road, no wing or thunderbolt emblems*

**`road`** (the crossing, spring 43: "The road to the sea")

> *A Roman legion on the march through northern Gaul at the end of winter, AD 43, historically accurate, cold grey rain clearing with a pale break of light low in the sky, cinematic wide shot, 2:1 aspect, painterly realism. Seen from the roadside: four large figures of legionaries walk from left to right along a muddy road, leaning forward under their loads, each with a long pole over his shoulder carrying a pack, a bronze cooking pot and a rolled cloak, and his curved shield in a plain brown leather cover on his back. Three walk together; the last one, a young man, limps a few steps behind, his foot wrapped in cloth. A tired mule loaded with a rolled leather tent walks beside them. Behind them the column winds away over low bare hills as one long dark ribbon until it disappears. Leafless trees, puddles shining with sky. Soldiers in mail shirts, red-brown tunics, wool cloaks and hobnailed sandals, helmets hung on their chests. Palette of iron grey, wet ochre, limestone and bronze with Egyptian blue shadows and small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no fighting, no buildings, no horses with stirrups, no plumes, no long red capes, no modern backpacks, no shield emblems*

**`market`** (chapter 1, 46: "The market at the gate")

> *A small market outside the gate of a Roman timber fort in Britain, AD 44, historically accurate, fresh morning light after rain, cinematic wide shot, 2:1 aspect, painterly realism. In the centre, large and clear, a big British hide trader with a long drooping moustache and blue tattooed forearms sits on a stool beside a tall stack of brown cattle hides, arms folded, looking up with an unimpressed face at two Roman soldiers who stand over his goods, off duty in plain red-brown tunics, belts and cloaks, without armour or shields. A grinning boy leans on the hides. To the right, a woman in a checked wool cloak sells eels from a wicker basket; to the left, round clay pots and a small cart with a pony. Behind them, the fort: an earth rampart with a timber palisade and a square wooden gate tower, one sentry on top, thin cooking smoke rising beyond. Muddy trampled grass, green low hills. Palette of wet green, warm brown, ochre, limestone and bronze with Egyptian blue and small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no stone buildings, no fighting, no striped awnings, no glass, no stirrups, no medieval clothing, no horned helmets*

**`caesarea`** (every winter in Judaea, 51 to 59)

> *The harbour city of Caesarea in Judaea in winter, AD 51, historically accurate, mild golden late afternoon light, calm sea, cinematic wide shot, 2:1 aspect, painterly realism. In the foreground, on a flat barrack roof, a few large figures of off-duty Roman soldiers in plain red-brown tunics: two sit on the low wall playing dice, one leans on the parapet looking out to sea, one mends a sandal; a mail shirt and a plain bronze helmet lie beside them. Below, a simple sweep of pale flat-roofed houses runs down to a great round harbour enclosed by two long stone breakwaters, with a square stone lighthouse tower at the entrance and three broad merchant ships, each with one square sail. In the centre, on a raised platform facing the harbour, one white temple with columns. Deep blue sea to the horizon. Palette of limestone white, Egyptian blue, warm ochre and bronze with small touches of madder red, strong silhouettes, clear simple shapes, few large figures. No text, no domes, no minarets, no palm-tree resort look, no fighting, no plumes, no long red capes, no medieval ships, no modern buildings*

**Used, the same day:** all four at the first try. `road` and `market` stand over their moments, `caesarea` over the first
evening of each winter in Judaea, which had no picture, and `bedriacum` on its key fight's first screen. In `caesarea` the
far ships are more like later ones, and the marching loads, the tattoos and the harbour's shape are from memory, unchecked.
Next worth having: `londinium` (65%), the day the army leaves it.

## Delivery

Put files in `art/src/` named by key (for example `art/src/medway.png`), or send them in the
chat. I will copy the converter, run it, and show a contact sheet before anything goes into
the game. An image that does not survive conversion (too busy, too dark) is said so with the
contact sheet, and can be regenerated.

## The rest (about 40 keys, DESIGN §11)

Written into this file as each chapter is framed: the prologue × 4 (one a background), chapter
1 × 6, the postings × 8 × 2, the revolt × 5, chapter 7 × 6, a winter camp, the household.

## Calibration, 2026-12-10

The author generated `title`, `prologue_rhine` and `channel_beach` from the prompts above.
`tools/art.ts` (copied from Vikingr, the browser taken from `tools/browser.mjs`) converted all
three to 400 × 160 against the master palette in `src/ui/scene/palette.ts` (65 colours inside
Caeruleum, settled on these three): 44, 34 and 32 colours used. All three survive at phone
size. Each crop was raised (`art/art.json`, cy 0.4 to 0.45) so the helmets and the freedman's
head are not cut off.

- `title` is on the title screen, above the tablet. `prologue_rhine` heads the four oath scenes
  (a scene's `art` field). `channel_beach` waits for the Channel scene, which comes with the
  prologue's prose (Phase 3).
- **To watch in `channel_beach`:** two ships have curved, dragon-like stem posts, and one at the
  right has a tower like a later ship. At 400 × 160 they read as ships, so it stays, but a
  regenerated image should say "Roman merchant ships with a single square sail and a
  goose-neck stern post, no dragon heads, no towers".
