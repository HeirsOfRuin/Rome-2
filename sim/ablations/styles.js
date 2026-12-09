// Is every style best somewhere (DESIGN 9)? The specialist policy with each focus, by kind of
// fight (r_<kind>: the share of that kind's fights won, averaged over careers): a style is best
// somewhere when its trained man wins some kind of fight more often than any other style's, and it changes the end of the career on some background.
//   npm run styles
export default {
  runs: 200, by: ['background'], pool: [], fixed: { policy: 'specialist', reader: true },
  base: { focus: 'drill' },
  variants: { spear: { focus: 'spear' }, knife: { focus: 'knife' }, sling: { focus: 'sling' }, horse: { focus: 'horse' } },
  metrics: ['alive69', 'grade', 'r_line', 'r_single', 'r_close', 'r_skirmish', 'r_mounted', 'centurion'],
};
