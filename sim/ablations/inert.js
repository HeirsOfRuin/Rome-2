// Nothing declared is decoration: each style, skill and language switched off, and each
// mechanism (covering, rescue, the fame burden, envy, the household, trade), must change
// some end states. Every policy and background pooled, so each is reachable by someone.
//   npm run inert
import { STYLES, SKILLS, LANGS } from '../../src/game/career/data';
const keys = [...STYLES, ...SKILLS, ...LANGS, 'cover', 'rescue', 'fameBurden', 'envy', 'household', 'trade', 'turns', 'kindx', 'loss', 'open', 'event', 'newman', 'end', 'coverways', 'duty', 'camp', 'crossing', 'river', 'section', 'service', 'quietyears', 'threads1', 'chapter2', 'chapter3', 'chapter4', 'garrison', 'chapter5', 'chapter6', 'chapter7', 'roads', 'latin', 'equipment', 'plan', 'thread'];
export default {
  runs: 4, by: [], pool: ['policy', 'background', 'focus'], inert: true,
  base: {},
  variants: Object.fromEntries(keys.map((k) => [`no_${k}`, { off: [k] }])),
  metrics: ['alive69', 'grade'],
};
