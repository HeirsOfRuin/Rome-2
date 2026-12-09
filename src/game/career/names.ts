// Every man in the section has a name and a voice (the author, 2026-12-09). The six named men
// carry stories of their own; the others share the section's scenes and speak in them in their
// own voice. Names and voices are story, not rules: they are drawn from their own stream
// (`names`), which no rule reads, so the fight and section numbers are the kill gate's.
//
// Placeholders. Cognomina common in the first century, chosen from memory: tuned, not sourced.
// None is a character of the Eagles of the Empire novels (SPEC section 1): Cato, Macro and
// Figulus are left out on purpose. So are the cognomina of real men the player meets or hears of,
// so a generated legionary is never mistaken for them: Felix, Florus, Gallus, Paetus, Paulinus,
// Primus, Proculus, Sabinus, Valens, Celsus. (Rufus, a placeholder named man, shares a name with
// Verginius Rufus of 68-69: settle when the named men are written.)

/** The named men: the three he starts with, then the three who may join after they fall. */
export const NAMED = ['Rufus', 'Varro', 'Celer', 'Pudens', 'Fronto', 'Silvanus'] as const;
/** The first three are named men from the start; the last three join later. */
export const NAMED_START = 3;
/** A newcomer joins at a replacement at least this many years after the death that made room. */
export const NAMED_DELAY = 1;

export const NAME_POOL = [
  'Novellus', 'Pansa', 'Pollio', 'Quietus', 'Restitutus', 'Lucanus', 'Optatus',
  'Albanus', 'Aper', 'Atticus', 'Avitus', 'Bassus', 'Blandus', 'Calvus', 'Candidus',
  'Capito', 'Carus', 'Clemens', 'Crispus', 'Dexter', 'Faustus', 'Firmus', 'Flaccus',
  'Fuscus', 'Gemellus', 'Lentulus', 'Longinus', 'Lupus', 'Macer', 'Marinus',
  'Martialis', 'Maximus', 'Modestus', 'Montanus', 'Naso', 'Nepos', 'Niger',
  'Priscus', 'Quartus', 'Rusticus', 'Saturninus',
  'Secundus', 'Senecio', 'Severus', 'Taurus', 'Tertius', 'Tuscus', 'Urbicus',
  'Verecundus', 'Verus', 'Vitalis',
] as const;

/** How a man who is not a named man speaks in the shared scenes. */
export const VOICES = [
  'the joker', 'the grumbler', 'the gambler', 'the pious one', 'the quiet one', 'the boaster',
  'the old hand', 'the homesick one', 'the hard man', 'the kind one', 'the schemer', 'the singer',
] as const;
export type Voice = (typeof VOICES)[number];
