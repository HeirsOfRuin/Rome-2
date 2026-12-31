// The words of an ordinary fight (fights.ts, fightscenes.ts). Of 46 a career, 32 opened with no words at all
// until 2026-12-31, and the commonest answer, taken seventeen times, had three outcomes in all.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { career as C } from '../src/game/index';
import { SCENES, REGION } from '../src/game/fightscenes';
import { OPEN_MORE, EVENT_MORE, END_MORE, BREAK, JOBS, breakLine, eventTelling, fightScene, jobLine } from '../src/game/fights';
import { OPEN_WORDS, EVENT_WORDS, END_WORDS, OPEN_LINE, beatVar, told } from '../src/game/beats';

const OUT = ['clean', 'price', 'wrong'] as const;
describe('the words of an ordinary fight', () => {
  it('has every telling whole: each opening, turn and ending, each answer, each way it can go', () => {
    for (const list of Object.values(C.OPENINGS)) for (const a of list) { expect(OPEN_WORDS[a.id], a.id).toBeTruthy(); expect(OPEN_MORE[a.id]!.length, a.id).toBeGreaterThanOrEqual(2); }
    for (const ev of C.EVENTS) {
      const all = [EVENT_WORDS[ev.id]!, ...EVENT_MORE[ev.id]!];
      expect(all.length, ev.id).toBeGreaterThanOrEqual(3);
      for (const t of all) {
        expect(Object.keys(t.answers).sort(), ev.id).toEqual(ev.answers.map((a) => a.id).sort());
        for (const a of ev.answers) for (const g of OUT) expect(t.answers[a.id]![g].length, `${ev.id} ${a.id} ${g}`).toBeGreaterThan(10);
      }
    }
    for (const a of C.ENDINGS) expect(END_MORE[a.id]!.length + (END_WORDS[a.id] ? 1 : 0), a.id).toBe(3);
  });
  it('names no people, no ground and no man, for the same words come in every province', () => {
    const words = JSON.stringify([OPEN_WORDS, OPEN_MORE, EVENT_WORDS, EVENT_MORE, END_WORDS, END_MORE, BREAK, JOBS, OPEN_LINE]);
    expect(words).not.toMatch(/\b(Briton|British|Britain|Celtic|German|Frisian|Chatti|Parthian|Armenian|Jew|Judaea|Fourteenth|Kaeso|Varro|Celer|Pudens|Fronto|Silvanus)/);
    expect(words + JSON.stringify(SCENES)).not.toMatch(/\d|stirrup|chimney|\bbutton/); // no numbers; and things Rome did not have
  });
  it('knows where every fight is: no place without its people and ground', () => {
    const strip = readFileSync('src/game/strip.ts', 'utf8');
    for (const id of Object.keys(REGION)) expect(strip, id).toMatch(new RegExp(`\\b${id}: \\[`));
    for (const id of Object.keys(C.MISSIONS)) expect(REGION[id], id).toBeTruthy();
  });
  it('opens every ordinary fight with a scene, and tells nothing again until its fellows have been told', () => {
    let scenes = 0, turns = 0;
    for (const policy of ['generalist', 'mates', 'quiet', 'climber']) for (let seed = 1; seed <= 6; seed++) {
      const src = C.policySource(policy, true), seen: Record<string, string[]> = {};
      const fresh = (key: string, text: string, size: number) => {
        const l = (seen[key] ??= []);
        expect(size > 1 ? l.slice(-(size - 1)) : [], `${policy} ${seed} ${key}`).not.toContain(text);
        l.push(text);
      };
      const run = C.playPolicy(seed, { policy, background: 'camp' }, (q, s) => {
        if (q.q === 'style' && !s.keyFight) {
          const f = [...s.told].reverse().find((t) => t.e === 'fight')!, text = beatVar(s, q, 'fight_scene')!;
          const place = f.e === 'fight' ? f.place : '', list = SCENES[REGION[place]!]?.[q.kind];
          expect(list, `${place} ${q.kind}`).toBeTruthy();
          fresh(`scene ${REGION[place]} ${q.kind}`, fightScene(s), list!.length);
          if (text) scenes++; else expect(s.year).toBe(60); // the roads out of the colony have their own opening
        }
        if (q.q === 'style' && s.keyFight) expect(fightScene(s)).toBe('');
        if (q.q === 'event') { turns++; const first = EVENT_WORDS[q.id]!; if (s.keyFight) expect(eventTelling(q.id, first, s, s.told.length)).toBe(first); }
        if (q.q === 'end') fresh(`break ${q.kind}`, breakLine(s, q.kind), 2);
        if (q.q === 'extras') fresh('job', jobLine(s), JOBS.length);
        return src(q, s);
      });
      // what an answer is told as belongs to the turn it answered
      run.told.forEach((t, i) => {
        if (t.e !== 'beat') return;
        const line = told(t, run);
        expect(line).not.toMatch(/undefined|\{/);
        if (t.q === 'event' && !t.latin) expect(line.startsWith(eventTelling(t.id, EVENT_WORDS[t.id]!, run, i).answers[t.a]![t.grade])).toBe(true);
      });
    }
    expect(scenes).toBeGreaterThan(500); expect(turns).toBeGreaterThan(200);
  }, 60_000);
  it('keeps what needs a foreigner out of Italy and Rome', () => {
    const run = C.playPolicy(3, { policy: 'mates', background: 'camp' }, C.policySource('mates', true));
    const beat = { e: 'beat', q: 'event', kind: 'close', id: 'begs', a: 'kill', grade: 'clean' } as const;
    for (const place of ['civilwar', 'transit', 'messalina']) for (let n = 0; n < 6; n++) {
      run.told = [{ e: 'fight', kind: 'close', key: null, place }, ...Array(n).fill(beat)];
      expect(eventTelling('begs', EVENT_WORDS.begs!, run, run.told.length).foreign, place).toBeUndefined();
    }
  });
});
