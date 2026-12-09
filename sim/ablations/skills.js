// No skill or language is decoration (DESIGN 9): each switched off for every policy and
// background, with the end-state digest compared (--inert: a key the rules never read leaves
// every game byte-identical). Narrower and longer than `npm run inert`, which also switches
// off the styles and the mechanisms.
//   npm run skills
import { SKILLS, LANGS } from '../../src/game/career/data';
export default {
  runs: 25, by: [], pool: ['policy', 'background'], inert: true, fixed: { reader: true },
  base: {},
  variants: Object.fromEntries([...SKILLS, ...LANGS].map((k) => [`no_${k}`, { off: [k] }])),
  metrics: ['alive69', 'grade', 'missionsWon', 'rank'],
};
