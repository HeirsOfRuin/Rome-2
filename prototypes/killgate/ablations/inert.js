// Nothing declared is decoration: each style, skill and language switched off, and each
// mechanism (covering, rescue, the fame burden, envy, the household, trade), must change
// some end states. Every policy and background pooled, so each is reachable by someone.
//   node prototypes/killgate/ablate.js prototypes/killgate/ablations/inert.js --adapter=prototypes/killgate/adapter.js
import { STYLES, SKILLS, LANGS } from '../data.js';
const keys = [...STYLES, ...SKILLS, ...LANGS, 'cover', 'rescue', 'fameBurden', 'envy', 'household', 'trade', 'turns'];
export default {
  runs: 4, by: [], pool: ['policy', 'background', 'focus'], inert: true,
  base: {},
  variants: Object.fromEntries(keys.map((k) => [`no_${k}`, { off: [k] }])),
  metrics: ['alive69', 'grade'],
};
