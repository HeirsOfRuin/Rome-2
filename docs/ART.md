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
