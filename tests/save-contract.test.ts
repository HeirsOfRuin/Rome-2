// The save contract: every save version that ever shipped has a fixture in tests/fixtures/
// (v<N>-save.json), and each must load through fromSave (with its migrations) and play on.
// When SAVE_VERSION rises, commit a fixture saved by the old build FIRST.
// Make one: npx tsx tools/make-fixture.ts (a save a few choices in, from the current build).
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { loadContent } from '../tools/content-loader';
import { SAVE_VERSION, fromSave } from '../src/game/save';
import { RULES } from '../src/game/career/index';
import { view, choose } from '../src/game/index';

const content = loadContent();
const dir = new URL('./fixtures/', import.meta.url);
const fixtures = readdirSync(dir).filter((f) => /^v\d+-save\.json$/.test(f)).sort();

describe('save contract', () => {
  it('has a fixture for every save version', () => {
    for (let v = 1; v <= SAVE_VERSION; v++) expect(fixtures).toContain(`v${v}-save.json`);
  });
  // a career begun under earlier rules is refused with its reason (src/game/save.ts); one
  // under the current rules loads and plays on. v1-rules2: 98 answers in, past a way question
  // (refused since rules 3); v1-rules3: past a way question, at a winter, the lost-fight costs in it;
  // v1-rules4: 157 answers in, at a fight's turn of events (refused since rules 5); v1-rules5: 156
  // answers in, at a season's duty, past a night in camp (refused since rules 6); v1-rules6: 107
  // answers in, at a step of a posting's plan, past its briefing and footing (refused since rules 7);
  // v1-rules7: 280 answers in, at a thread's beat, past a posting's climax (refused since rules 8);
  // v1-rules8: 165 answers in, at a change of posting with a woman, past her meeting and the
  // winter he took her (refused since rules 9); v1-rules9: 78 answers in, at a change of posting (refused since rules 10)
  // with a woman; v1-rules10: 19 answers in, at the first duty of 43, where the crossing now comes
  // first (refused since rules 11); v1-rules11: 26 answers in, at a duty of 43, before the river
  // (refused since rules 12); v1-rules12: 19 answers in, at a duty of 43 (refused since rules 13);
  // v1-rules13: the same, under rules 13 (refused since rules 14); v1-rules14: the same, under
  // rules 14 (refused since rules 15); v1-rules15: the same, under rules 15 (refused since rules 16).
  // Each later fixture (to v1-rules22) is the same place under its own rules.
  for (const f of [...fixtures, ...readdirSync(dir).filter((x) => /^v\d+-rules\d+-save\.json$/.test(x)).sort()]) {
    const raw = JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
    if ((raw.state?.career?.rules ?? 1) < RULES) {
      it(`${f}, from earlier rules, is refused with its reason`, () => {
        expect(() => fromSave(raw, content)).toThrow(/earlier build's rules/);
      });
      continue;
    }
    it(`${f} loads and plays on`, () => {
      const { state } = fromSave(raw, content);
      expect(content.scenes[state.scene], `scene ${state.scene} from ${f} no longer exists`).toBeTruthy();
      const c = view(content, state).choices.find((x) => x.available);
      if (c) expect(choose(content, state, c.id).state.journal.length).toBeGreaterThan(state.journal.length);
    });
  }
});
