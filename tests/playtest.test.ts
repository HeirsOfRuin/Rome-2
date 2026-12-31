// The author's first playtest (2026-12-09), held: "It is rather difficult to follow fights",
// "Money was hard to follow", "Didn't know when section mates died". Every answer's results
// went only to the Journal, the rules' log reached the screen as "Tyou civic crown" and raw ids
// ("posted to gannascus"), and a mate's death had no name.
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { newGame, view, choose, playedOf, choiceIdFor, career as C, type GameState } from '../src/game/index';
import { newsWord, FIRST_DEATHS } from '../src/game/words';
import { told as toldLine, DUTY_WORDS, DUTY_PLACE_WORDS, NIGHT_WORDS, ORDERS, OBJECTIVES, BRIEF_WORDS, INTO_WORDS, STEP_WORDS, CLIMAX_WORDS, AFTER_WORDS, EDGE_WORDS, threadScene, WOMAN_MET } from '../src/game/beats';
import { exTold, CONTACT_NAMES } from '../src/game/words';
import { CONTACT_WANT, CONTACT_TEST, CONTACT_SHORT, MAN_WANT, MAN_TEST, RIVAL_TEST, type OwedScene } from '../src/game/owed';
import { WOMAN_WANT, WOMAN_TEST, WOMAN_MEET, WOMAN_HOME, WOMAN_NAMES, FOLLOWED, APART, womanOf, womanAt, takenLine, type WomanId } from '../src/game/women';
import { THEIRS, MINE } from '../src/game/fragments';
import { OPEN_WORDS, EVENT_WORDS, END_WORDS, OPEN_LINE, ordersFor } from '../src/game/beats';
import { CROSSING_WORDS, CROSSING_BG } from '../src/game/crossing';
import { MOMENT_WORDS } from '../src/game/beats';
import { MOMENT1_WORDS, riverAfter, shoulderOf } from '../src/game/chapter1';
import { raidersAfter, INTO_GERMANY, STEPS_GERMANY, TOLD_GERMANY, INTO_ROME, STEPS_ROME, TOLD_ROME } from '../src/game/chapter2';

const content = loadContent();

/** Play a policy scene by scene; `look` sees every view after an answer. */
function play(seed: number, policy: string, bg: string, look: (s: GameState, answered: string) => void | 'stop') {
  const p = C.POLICIES[policy]!;
  let s = newGame(content, { start: bg, seed, name: 'Test' });
  for (let i = 0; i < 6000 && !s.ended; i++) {
    const { run, pending } = playedOf(s.career);
    const asked = s.scene.startsWith('q_') && pending ? pending.q : '';
    const id = asked ? choiceIdFor(pending!, C.answerFor(p, pending!, run, true)) : view(content, s).choices.find((c) => c.available)!.id;
    s = choose(content, s, id).state;
    if (look(s, asked) === 'stop') break; // the years a test looks at are past: the rest of the career proves nothing
  }
  return s;
}

describe("the author's playtest", () => {
  it('every exchange answered shows what happened in it, under the next scene', () => {
    let moves = 0;
    play(7, 'generalist', 'gaul', (s, asked) => {
      if (asked !== 'move') return;
      moves++;
      const changes = view(content, s).outcome?.changes ?? [];
      // the image comes first where written (fragments.ts: the line, drill and spear), then the state line
      expect(changes.some((c) => /(^|[.!?] )\*\*Exchange \d+: (your|his) /.test(c))).toBe(true);
    });
    expect(moves).toBeGreaterThan(50);
  });

  it('every fight ends with won or lost said plainly, and every death names the man', () => {
    let ends = 0, deaths = 0;
    for (const [seed, bg] of [[3, 'farmer'], [11, 'camp'], [19, 'freedman']] as const) {
      play(seed, 'mates', bg, (s) => {
        for (const c of view(content, s).outcome?.changes ?? []) {
          if (/, (won|lost):|: you went down\./.test(c)) ends++;
          if (c.startsWith('θ')) { deaths++; expect(c).toMatch(/^θ [A-Z][a-z]+ is dead, /); }
        }
      });
    }
    expect(ends).toBeGreaterThan(60);
    expect(deaths).toBeGreaterThan(0);
  });

  it('a lost fight he walks away from costs one thing, said under its end (FRAME-experience-and-loss)', () => {
    let lost = 0;
    for (const [seed, bg] of [[2, 'gaul'], [8, 'farmer'], [14, 'camp']] as const) {
      play(seed, 'quiet', bg, (s) => {
        const ch = view(content, s).outcome?.changes ?? [];
        ch.forEach((c, i) => {
          if (!/, lost:/.test(c)) return;
          lost++;
          expect(ch[i + 1], c).toMatch(/^(The lads saw you give ground|Word goes round that you gave ground|A cut that will not close|Your shield was lost)/);
        });
      });
    }
    expect(lost).toBeGreaterThan(5);
  });

  it('the purse: every change has a reason and the balance after it', () => {
    let lines = 0;
    play(5, 'moneymaker', 'camp', (s) => {
      for (const c of view(content, s).outcome?.changes ?? []) if (/^[+−]\d/.test(c)) {
        lines++;
        expect(c).toMatch(/^[+−][\d,]+ sesterces: [a-z'].+\. Savings [\d,]+ sesterces\.$/);
      }
    });
    expect(lines).toBeGreaterThan(30);
  });

  it('news from the rules reads as words: no raw ids, no broken capitals, nothing undefined', () => {
    const ids = /\b(gannascus|messalina|bosporus|chatti|gorneae|cumanus|felix|artaxata|britain|rhine|germany|armenia|judaea|otho)\b/;
    let n = 0;
    for (const policy of Object.keys(C.POLICIES)) for (const bg of Object.keys(C.BACKGROUNDS)) for (let seed = 1; seed <= 6; seed++) {
      const run = C.playPolicy(seed, { policy, background: bg }, C.policySource(policy, true));
      for (const l of run.log) {
        const w = newsWord(l);
        if (w === null) continue;
        n++;
        expect(w, l).not.toMatch(ids);
        expect(w, l).toMatch(/^[A-Z]/);
        expect(w, l).not.toMatch(/Tyou|undefined|NaN/);
      }
      for (const t of run.told) {
        const w = toldLine(t);
        if (t.e === 'fight' || t.e === 'job') { expect(w).toBe(''); continue; } // marks to count tellings by (fights.ts), told to nobody
        expect(w, JSON.stringify(t)).not.toMatch(/undefined|NaN|: [^.]*: [^.]*: /); expect(w.length, JSON.stringify(t)).toBeGreaterThan(10);
      }
    }
    expect(n).toBeGreaterThan(500);
  });

  // The author's second playtest (2026-12-10): six men died in one career, every one "lost on
  // campaign" in the same words, a named man not marked; "promoted optio (winter)"; and covering a
  // mate always told the same way.
  it('the dead are told apart, named men marked; promotions and covers read as words', () => {
    const deaths = new Set<string>(), covers = new Set<string>();
    let named = 0, promos = 0;
    for (const policy of Object.keys(C.POLICIES)) for (const bg of Object.keys(C.BACKGROUNDS)) for (let seed = 1; seed <= 4; seed++) {
      const run = C.playPolicy(seed, { policy, background: bg }, C.policySource(policy, true));
      for (const t of run.told) {
        if (t.e === 'fallen') {
          const line = toldLine(t);
          deaths.add(line.replace(t.name, '').replace(' His story ends here.', ''));
          if (t.named) { named++; expect(line).toMatch(/His story ends here\.$|\. [A-Z].{80,}$/); } // the first deaths, 43-46, have their own line (words.ts FIRST_DEATHS)
          expect(line).not.toMatch(/lost on campaign\.$/);
        }
        if (t.e === 'cover') covers.add(toldLine(t).replace(new RegExp(t.name, 'g'), ''));
      }
      for (const l of run.log) if (/promoted/.test(l)) { promos++; expect(newsWord(l)).toMatch(/^Promoted to .+ (at the winter review|in the field, after the battle)\.$/); }
    }
    expect(named).toBeGreaterThan(5);
    expect(promos).toBeGreaterThan(20);
    expect(deaths.size).toBeGreaterThan(15);
    expect(covers.size).toBeGreaterThan(6);
  });

  // The author's second playtest: fights "too boring and too straight forward. Nothing changes
  // really." Rules 4 gave every fight an opening, a turn of events and, after a rout, what next;
  // every beat must be told, and the numbers kept off the player's words ("Don't add numbers").
  it('every beat of a fight is told in words, without numbers', () => {
    const seen = new Set<string>();
    for (const policy of Object.keys(C.POLICIES)) for (let seed = 1; seed <= 6; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'farmer' }, C.policySource(policy, true));
      for (const t of run.told) if (t.e === 'beat' || t.e === 'newman' || (t.e === 'cover' && t.how !== 'cover')) {
        const w = toldLine(t);
        expect(w, JSON.stringify(t)).not.toMatch(/\d|undefined/);
        seen.add(t.e === 'beat' ? `${t.q}:${t.id}` : t.e === 'cover' ? `cover:${t.how}` : t.e);
      }
    }
    for (const k of ['open:line', 'open:single', 'open:close', 'open:skirmish', 'end:end', 'newman', 'cover:strike', 'cover:shout']) expect(seen, k).toContain(k);
    expect([...seen].filter((k) => k.startsWith('event:')).length).toBeGreaterThan(8);
  });

  // Frame step 2 (rules 5): a season outside a posting was "its fights and nothing else". Every
  // duty and night has its words, every place its orders, and they are told without numbers.
  it('every duty and night in camp has its words, and is told as it fell', () => {
    for (const d of C.DUTIES) for (const a of d.answers) expect(DUTY_WORDS[d.id]?.answers[a.id], `${d.id}:${a.id}`).toBeTruthy();
    for (const d of C.NIGHTS) for (const a of d.answers) expect(NIGHT_WORDS[d.id]?.answers[a.id], `${d.id}:${a.id}`).toBeTruthy();
    for (const p of Object.keys(C.SEGMENTS)) expect(ORDERS[p], p).toBeTruthy();
    const seen = new Set<string>();
    for (const policy of Object.keys(C.POLICIES)) for (let seed = 1; seed <= 6; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'camp' }, C.policySource(policy, true));
      for (const t of run.told) if (t.e === 'duty') {
        const w = toldLine(t);
        expect(w, JSON.stringify(t)).not.toMatch(/\d|undefined|\{man\}/);
        seen.add(`${t.q}:${t.id}`);
      }
    }
    expect([...seen].filter((k) => k.startsWith('duty:')).length).toBe(C.DUTIES.length);
    expect([...seen].filter((k) => k.startsWith('camp:')).length).toBe(C.NIGHTS.length);
  });

  // Frame step 3 (rules 6): a posting was "a choice of way and then a number". Its plan is six beats,
  // each with its words, an official and a real objective, and the screens show them whole.
  it("every beat of a posting's plan has its words, and its screens show them whole", () => {
    for (const id of Object.keys(C.MISSIONS)) expect(OBJECTIVES[id], id).toBeTruthy();
    for (const a of C.BRIEF) expect(BRIEF_WORDS.answers[a.id], a.id).toBeTruthy();
    for (const a of C.INTO) expect(INTO_WORDS.answers[a.id], a.id).toBeTruthy();
    for (const w of Object.keys(C.STEPS) as C.Way[]) C.STEPS[w].forEach((list, n) => { for (const a of list) expect(STEP_WORDS[w][n]!.answers[a.id], `${w}${n}:${a.id}`).toBeTruthy(); });
    for (const c of Object.keys(C.CLIMAX)) expect(CLIMAX_WORDS[c], c).toBeTruthy();
    for (const c of Object.keys(C.AFTER)) expect(AFTER_WORDS[c], c).toBeTruthy();
    for (const [b, e] of Object.entries(C.EDGE)) { expect(C.BRIEF.some((a) => a.id === b), b).toBe(true); expect(EDGE_WORDS[e.id], e.id).toBeTruthy(); }
    const seen = new Set<string>();
    for (const policy of Object.keys(C.POLICIES)) for (let seed = 1; seed <= 6; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'gaul' }, C.policySource(policy, true));
      for (const t of run.told) if (t.e === 'plan') {
        const w = toldLine(t);
        expect(w, JSON.stringify(t)).not.toMatch(/\d|undefined|\{/);
        expect(w.length, JSON.stringify(t)).toBeGreaterThan(10);
        seen.add(`${t.q}:${t.way ?? ''}:${t.a}`);
      }
    }
    for (const q of ['brief', 'into', 'step', 'climax', 'after']) expect([...seen].some((k) => k.startsWith(`${q}:`)), q).toBe(true);
    for (const e of Object.values(C.EDGE)) expect([...seen].some((k) => k.startsWith('step:') && k.endsWith(`:${e.id}`)), `edge ${e.id} used`).toBe(true);
    const screens = new Set<string>();
    play(4, 'generalist', 'gaul', (s) => {
      if (!['q_brief', 'q_into', 'q_step', 'q_climax', 'q_after'].includes(s.scene)) return;
      screens.add(s.scene);
      const v = view(content, s);
      const all = [v.text, ...v.choices.filter((c) => c.available).map((c) => c.text)].join(' ');
      expect(all, s.scene).not.toMatch(/undefined|\{|NaN/);
      for (const c of v.choices.filter((c) => c.available)) expect(c.text.length, `${s.scene}:${c.id}`).toBeGreaterThan(8);
    });
    expect(screens.size).toBeGreaterThanOrEqual(4);
  });

  // Rules 8 (the author, 2026-12-10): each woman met in a scene of her own, by where he is; at a
  // change of posting she follows or makes her home; a posting met, met in part or failed.
  it('every woman is met in words of her place, and the household and a posting are told as they fell', () => {
    for (const post of Object.keys(C.SAFE_CITY)) expect(WOMAN_MET[post], post).toBeTruthy();
    for (const id of Object.keys(C.MISSIONS)) expect(C.SAFE_CITY[id], id).toBeTruthy();
    const seen = new Set<string>();
    for (const policy of Object.keys(C.POLICIES)) for (let seed = 1; seed <= 8; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'camp' }, C.policySource(policy, true));
      for (const t of run.told) if (t.e === 'woman' || t.e === 'mission') {
        const w = toldLine(t, run);
        expect(w, JSON.stringify(t)).not.toMatch(/\d|undefined|\{/);
        expect(w.length, JSON.stringify(t)).toBeGreaterThan(10);
        seen.add(t.e === 'woman' ? t.stage : t.result);
      }
    }
    expect([...seen].sort()).toEqual(['failed', 'follow', 'gone', 'home', 'met', 'part']);
    const screens = new Set<string>();
    for (const policy of ['mates', 'moneymaker']) play(6, policy, 'camp', (s) => {
      if (s.scene !== 'q_woman' && s.scene !== 'q_follow' && s.scene !== 'q_household') return;
      const v = view(content, s);
      screens.add(s.scene);
      const all = [v.text, ...v.choices.filter((c) => c.available).map((c) => c.text)].join(' ');
      expect(all, s.scene).not.toMatch(/undefined|\{|NaN/);
      for (const c of v.choices.filter((c) => c.available)) expect(c.text.length, `${s.scene}:${c.id}`).toBeGreaterThan(8);
    });
    expect([...screens].sort()).toEqual(['q_follow', 'q_household', 'q_woman']);
  });

  // A woman is known by the winter he met her, not by where she lives now: Velvinna in Byzantium is
  // still Velvinna; and a second woman of one place has the general words, not the first one's name.
  it('a woman keeps her name wherever she lives, and her namesake does not take it', () => {
    const run = C.playPolicy(3, { policy: 'mates', background: 'camp' }, C.policySource('mates', true));
    const met = (post: string, year: number) => ({ e: 'woman', stage: 'met', post, year }) as (typeof run.told)[number];
    run.told = [met('britain', 45)];
    run.pastHouseholds = []; run.household = { alive: true, since: 46, post: 'bosporus' } as typeof run.household;
    expect(womanOf(run, 'woman1')).toBe('velvinna');
    expect(takenLine(run)).toBe('You and Velvinna have a home in Byzantium. The army is not told, and knows.');
    run.told = [met('gorneae', 51), met('artaxata', 58)];
    expect(womanAt(run, 'gorneae', 51)).toBe('zosime');
    expect(womanAt(run, 'artaxata', 58)).toBeUndefined();
    for (const id of Object.keys(C.SAFE_CITY)) { run.told = []; expect(womanAt(run, id, 50), id).toBeTruthy(); }
  });

  // Frame step 4 (rules 7): the threads were marks the rules kept, never a decision. Each kind of
  // thread has a want and a test, with words for every answer, told without numbers.
  it("every thread's want and test has its words, and is told as it fell", () => {
    // each contact, named man, woman and the rival a scene of their own, and an outcome for every way an
    // answer can fall: a checked or section answer three ways, a plain one one way or three
    const full = (w: OwedScene | undefined, id: string, who: string) => {
      const b = C.THREADS.find((x) => x.id === id)!;
      expect(w?.title && w.text, `${id} ${who}`).toBeTruthy();
      expect(Object.keys(w!.answers).sort(), `${id} ${who}`).toEqual(b.answers.map((x) => x.id).sort());
      for (const x of b.answers) {
        const a = w!.answers[x.id]!, at = `${id} ${who} ${x.id}`;
        expect(a.label, at).toBeTruthy();
        expect('one' in a, at).toBe(x.reads === 'none'); // graded by the rules, or not
        for (const s of 'one' in a ? [a.one] : [a.clean, a.price, a.wrong]) { expect(s.length, at).toBeGreaterThan(20); expect(s, at).not.toMatch(/\d|undefined/); }
      }
    };
    for (const who of Object.keys(CONTACT_NAMES)) { full(CONTACT_WANT[who], 'contact_want', who); full(CONTACT_TEST[who], 'contact_test', who); expect(CONTACT_SHORT[who], who).toBeTruthy(); }
    full(CONTACT_WANT.britain_late, 'contact_want', 'britain, late');
    for (const who of ['Kaeso', 'Varro', 'Celer', 'Pudens', 'Fronto', 'Silvanus']) { full(MAN_WANT[who], 'man_want', who); full(MAN_TEST[who], 'man_test', who); }
    for (const who of Object.keys(WOMAN_NAMES) as WomanId[]) {
      full(WOMAN_WANT[who], 'woman_want', who); full(WOMAN_TEST[who], 'woman_test', who);
      if (who !== 'velvinna') expect(WOMAN_MEET[who] && WOMAN_HOME[who], who).toBeTruthy(); // hers are threads1.ts's
    }
    full(FOLLOWED.woman_want, 'woman_want', 'followed'); full(FOLLOWED.woman_test, 'woman_test', 'followed');
    expect(Object.keys(APART).sort()).toEqual(Object.keys(WOMAN_WANT.velvinna.answers).sort());
    full(RIVAL_TEST, 'rival_test', 'rival');
    const seen = new Set<string>();
    for (const policy of Object.keys(C.POLICIES)) for (let seed = 1; seed <= 8; seed++) {
      const run = C.playPolicy(seed, { policy, background: 'camp' }, C.policySource(policy, true));
      for (const t of run.told) if (t.e === 'thread') {
        const w = toldLine(t, run);
        expect(w, JSON.stringify(t)).not.toMatch(/\d|undefined|\{/);
        expect(w.length, JSON.stringify(t)).toBeGreaterThan(10);
        seen.add(t.id);
      }
    }
    expect([...seen].sort()).toEqual(C.THREADS.map((b) => b.id).sort());
    const screens = new Set<string>();
    play(6, 'mates', 'camp', (s) => {
      if (s.scene !== 'q_thread') return;
      const v = view(content, s);
      screens.add(playedOf(s.career).pending!.q === 'thread' ? (playedOf(s.career).pending as { id: string }).id : '');
      const all = [v.text, ...v.choices.filter((c) => c.available).map((c) => c.text)].join(' ');
      expect(all, s.scene).not.toMatch(/undefined|\{|NaN/);
    });
    expect(screens.size).toBeGreaterThanOrEqual(2);
  });
});

// Calibration prose, first batch (2026-12-14): the exchange image agrees with the state line, and
// the line's words name no people or ground (they are dealt in Britain, the East and Italy in 69).
describe('calibration prose, first batch', () => {
  it('an exchange in the line shows an image for drill and spear, and none when a mate took the blow', () => {
    const base = { e: 'ex', mine: 'guard', theirs: 'feint', won: true, big: false, saved: null, footing: 1, blood: 3, breath: 2, i: 0, n: 4 } as const;
    const line = exTold({ ...base, kind: 'line', style: 'drill' });
    expect(THEIRS.feint.some((x) => line.startsWith(x))).toBe(true);
    expect(line).toContain(MINE.line!.drill!.guard.won);
    expect(line).toContain('Exchange 1: his feint beat your guard, but you were the stronger');
    expect(exTold({ ...base, kind: 'line', style: 'knife' })).toMatch(/^\*\*Exchange 1: /);
    expect(exTold({ ...base, won: false, saved: 'Varro', kind: 'line', style: 'drill' })).toMatch(/^\*\*Exchange 1: /);
  });
  it("the line's openings, turns and endings name no people and no ground", () => {
    const words = [
      ...OPEN_LINE, ...['shields', 'volley', 'shoulder'].flatMap((id) => Object.values(OPEN_WORDS[id]!)),
      ...['gap', 'shield', 'centurion'].flatMap((id) => [EVENT_WORDS[id]!.text, ...Object.values(EVENT_WORDS[id]!.answers).flatMap((l) => Object.values(l))]),
      ...Object.values(END_WORDS).flatMap((l) => Object.values(l)),
      ...Object.values(THEIRS).flat(), ...Object.values(MINE.line!).flatMap((st) => Object.values(st!).flatMap((m) => Object.values(m))),
    ].join(' ');
    expect(words).not.toMatch(/\b(Briton|British|Britain|torc|woad|oak|reeds?|alders?|grass|German|Parthian|Jew)/i);
  });
});

// The crossing (FRAME-prologue P3-P6, rules 11): every career passes the four beats in order in
// the spring of 43, each told with its title, its background line and a man's name where it has
// one, and each answer told with what it did.
describe('the crossing', () => {
  it('four beats in order, every background, no token left, every outcome told with its effect', () => {
    for (const bg of ['gaul', 'farmer', 'camp', 'freedman']) {
      const seen: string[] = [];
      let toldN = 0;
      play(5, 'generalist', bg, (s, asked) => {
        const v = view(content, s);
        const q = playedOf(s.career).pending;
        if (s.scene === 'q_moment' && q?.q === 'moment' && q.id in CROSSING_WORDS) {
          seen.push(v.title ?? '');
          expect(v.text).not.toMatch(/\{[a-z_]+\}/);
          expect(v.choices.map((c) => c.text).join(' ')).not.toMatch(/\{[a-z_]+\}/);
          expect(v.text).toContain(CROSSING_BG[bg]![['road', 'refusal', 'ocean', 'beach'][seen.length - 1]!]!);
        }
        if (asked === 'moment') {
          const c = v.outcome?.changes ?? [];
          expect(c.some((x) => Object.values(MOMENT_WORDS).some((w) => Object.values(w.answers).some((a) => [a.clean, a.price, a.wrong].some((o) => x.startsWith(o.replace(/\{man\}.*$/, ''))))))).toBe(true);
          toldN++;
        }
      });
      expect(seen).toEqual(['The road to the sea', 'They will not sail', 'The Ocean', 'The beach']);
      expect(toldN).toBeGreaterThanOrEqual(4);
    }
  });
  it("the orders in 43 are the invasion's, not the push west", () => {
    expect(ordersFor('britannia', 43)).toMatch(/sons of Cunobelinus/);
    expect(ordersFor('britannia', 44)).toBe(ORDERS.britannia);
  });
});

// The river (FRAME-chapter1 C2-C5, rules 12): in 43, the night before, the river as a key fight
// with its own words on the fight's screens, its after told by result, the marsh, then Camulodunum.
describe('the river', () => {
  it('comes once in 43, in order, every screen filled, the after told', () => {
    for (const [seed, bg] of [[3, 'gaul'], [4, 'farmer'], [5, 'camp'], [6, 'freedman']] as const) {
      const order: string[] = [];
      let keyScreens = 0, afters = 0;
      play(seed, 'generalist', bg, (s, asked) => {
        const v = view(content, s), q = playedOf(s.career).pending, run = playedOf(s.career).run;
        if (q?.q === 'moment' && q.id in MOMENT1_WORDS && order.at(-1) !== q.id) { order.push(q.id); expect(run.year).toBe(43); }
        if (run.keyFight === 'river' && ['q_style', 'q_move', 'q_turn'].includes(s.scene)) {
          keyScreens++;
          if (s.scene === 'q_style') { expect(v.title).toBe('The river'); expect(v.text).toMatch(/The tide went out/); order.push('river'); }
        }
        if (s.scene.startsWith('q_')) {
          expect(v.text).not.toMatch(/\{[a-z_0-9]+\}/);
          expect(v.choices.map((c) => c.text).join(' ')).not.toMatch(/\{[a-z_0-9]+\}/);
        }
        if (asked) for (const c of v.outcome?.changes ?? []) if (/^(You come out of the reeds|When it is over, the centurion|You are back in the water|You do not remember falling)/.test(c)) afters++;
      });
      expect(order.slice(0, 2)).toEqual(['night', 'river']);
      expect(order.filter((x) => x === 'river')).toHaveLength(1);
      if (order.includes('marsh')) expect(order.indexOf('marsh')).toBe(2);
      expect(keyScreens).toBeGreaterThan(2);
      expect(afters).toBeLessThanOrEqual(1);
    }
  });
  it('the after has a telling for every result, and a dead man is never at your shoulder', () => {
    const all: (string | null)[] = ['Kaeso', 'Varro', 'Celer', 'Old', 'A', 'B', 'C'];
    for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) expect(riverAfter(r, rescued, all).length).toBeGreaterThan(100);
    expect(riverAfter('won', false, all)).toContain('Celer');
    const noCeler = [...all]; noCeler[2] = null;
    expect(riverAfter('won', false, noCeler)).not.toContain('Celer');
    expect(riverAfter('won', false, noCeler)).toContain('Old');
    expect(shoulderOf([null, null, null, null, null, null, null]).name).toBeNull();
    expect(riverAfter('won', false, [null, null, null, null, null, null, null])).not.toMatch(/null|undefined/);
  });
  it("Camulodunum: putting yourself forward needs the tribune's favour, and Kaeso alive to push him", () => {
    const s0 = newGame(content, { start: 'farmer', seed: 1, name: 'Test' });
    const run = playedOf(s0.career).run;
    const forward = C.MOMENTS.emperor!.answers.find((a) => a.id === 'forward')!;
    run.favour.patron = 0;
    expect(C.shutWhy(run, forward)).toMatch(/tribune/);
    run.favour.patron = 0.5;
    expect(C.shutWhy(run, forward)).toBeNull();
  });
});

// Britain's deck on British ground (FRAME-chapter1 C6): every duty dealt in Britain has its own
// words, with every answer the rules give it; a duty dealt elsewhere keeps the general words.
describe("Britain's duties", () => {
  it('every Britain duty is told on British ground, answer for answer', () => {
    for (const d of C.DUTIES.filter((x) => x.places.includes('britannia'))) {
      const w = DUTY_PLACE_WORDS[d.id]?.britannia;
      expect(w, d.id).toBeTruthy();
      expect(Object.keys(w!.answers).sort()).toEqual(d.answers.map((a) => a.id).sort());
      for (const l of Object.values(w!.answers)) for (const x of [l.label, l.clean, l.price, l.wrong]) expect(x).not.toMatch(/\{|Celer|Kaeso|Varro/);
    }
    for (const d of C.DUTIES.filter((x) => x.places.includes('revolt'))) {
      const w = DUTY_PLACE_WORDS[d.id]?.revolt;
      expect(w, d.id).toBeTruthy();
      expect(Object.keys(w!.answers).sort()).toEqual(d.answers.map((a) => a.id).sort());
      for (const l of Object.values(w!.answers)) for (const x of [l.label, l.clean, l.price, l.wrong]) expect(x).not.toMatch(/\{|Celer|Kaeso|Varro|Boudica|Mona/);
    }
    expect(DUTY_PLACE_WORDS.forage!.garrison).toBeUndefined();
  });
});

// The first deaths (FRAME-chapter1): Kaeso, Varro and Celer killed in 43-46 have their own line,
// by how they died; later, and for other men, the plain line stands.
describe('the first deaths', () => {
  it('a written line for the first named men killed in Britain, the plain one after', () => {
    const t = (name: string, how: 'uncovered' | 'campaign' | 'late', year: number, named = true) => toldLine({ e: 'fallen', name, named, how, kind: 'line', place: 'britannia', year });
    for (const n of ['Kaeso', 'Varro', 'Celer']) {
      expect(t(n, 'uncovered', 43)).toContain(FIRST_DEATHS[n]!.fight);
      expect(t(n, 'late', 46)).toContain(FIRST_DEATHS[n]!.fight);
      expect(t(n, 'campaign', 44)).toContain(FIRST_DEATHS[n]!.campaign);
      expect(t(n, 'campaign', 47)).toMatch(/His story ends here\.$/);
      for (const w of Object.values(FIRST_DEATHS[n]!)) for (const o of ['Kaeso', 'Celer'].filter((x) => x !== n)) expect(w).not.toContain(o);
    }
    expect(t('Pollio', 'campaign', 44, false)).not.toMatch(/His story/);
  });
});

// The first winter (FRAME-prologue P2): the room and the men in it, by name, before the first
// winter action of 42 only, with the background's line; never again.
describe('the first winter', () => {
  it('brings in the section by name once, in 42, with every token filled', () => {
    for (const bg of ['gaul', 'farmer', 'camp', 'freedman']) {
      let shown = 0;
      play(9, 'generalist', bg, (s) => {
        if (s.scene !== 'q_winter') return;
        const t = view(content, s).text;
        if (/Eight men to a room/.test(t)) {
          shown++;
          expect(playedOf(s.career).run.year).toBe(42);
          expect(t).not.toMatch(/\{[a-z_0-9]+\}/);
          for (const n of ['Celer', 'Kaeso', 'Varro']) expect(t).toContain(n);
          expect(t).not.toContain('whom you do not know yet');
        }
      });
      expect(shown).toBe(1);
    }
  });
});

// The section's first scenes (FRAME-section, rules 13): each told answer for answer, naming only
// its own man (any other may be dead); the second of a man's reads the first; a dead man's is skipped.
describe("the section's scenes", () => {
  const own: Record<string, string> = { friend: 'Kaeso', rival: 'Varro', vet: 'Celer' };
  it('every scene has its words, answer for answer, and names no other man', () => {
    for (const m of Object.values(C.SECTION_MOMENTS).flat()) {
      const w = MOMENT_WORDS[m.id as keyof typeof MOMENT_WORDS]!;
      expect(w, m.id).toBeTruthy();
      expect(Object.keys(w.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
      const others = Object.entries(own).filter(([k]) => k !== m.man).map(([, n]) => n);
      for (const x of [w.text, ...Object.values(w.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
        expect(x.replace('{back}', '')).not.toMatch(/\{/);
        for (const n of others) expect(x, `${m.id} names ${n}`).not.toContain(n);
      }
    }
  });
  it('the dice debt reads the letter, and the rampart reads the runner', () => {
    const dangers = (forced: Record<string, string>) => {
      const seen: Record<string, number> = {};
      const base = C.policySource('mates');
      C.playPolicy(3, { background: 'farmer', policy: 'mates', off: [] }, (q, s) => {
        if (q.q === 'moment') { seen[q.id] = q.danger; if (forced[q.id] && q.options.includes(forced[q.id]!)) return forced[q.id]; }
        return base(q, s);
      });
      return seen;
    };
    const a = dangers({ letter: 'says', runner: 'yield' }), b = dangers({ letter: 'truth', runner: 'expose' });
    expect(a.dice).toBeDefined(); expect(a.rampart).toBeDefined();
    expect(b.dice!).toBeLessThan(a.dice!);
    expect(b.rampart!).toBeGreaterThan(a.rampart!);
  });
  it("a dead man's scene is never asked", () => {
    let asked = 0, skipped = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const base = C.policySource('loneblade');
      const s = C.playPolicy(seed, { background: 'freedman', policy: 'loneblade', off: [] }, (q, r) => {
        if (q.q === 'moment' && q.id in { letter: 1, runner: 1, knife: 1, dice: 1, rampart: 1, knee: 1 }) { asked++; expect(r.lads[q.lad]?.alive, q.id).toBe(true); }
        return base(q, r);
      });
      for (const m of Object.values(C.SECTION_MOMENTS).flat()) if (!(m.id in s.said) && (s.endYear ?? 99) > 46) skipped++;
    }
    expect(asked).toBeGreaterThan(1000);
    expect(skipped).toBeGreaterThan(0);
  });
});

// Britain's nights (FRAME-chapter1 section 11): every night in camp of 44-46 told in winter
// quarters in Britain, answer for answer; any man may be the night's, so none is named.
describe("Britain's nights", () => {
  it('every night has British words, answer for answer, naming no man', async () => {
    const { BRITAIN_NIGHTS } = await import('../src/game/britain');
    for (const n of C.NIGHTS) {
      const w = BRITAIN_NIGHTS[n.id];
      expect(w, n.id).toBeTruthy();
      expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
      for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
        expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
      }
    }
  });
  it('a night in 44-46 is told in Britain, one in 62-66 in the peace, and one in 68 in the civil war', async () => {
    const { BRITAIN_NIGHTS } = await import('../src/game/britain');
    const { QUIET_NIGHTS } = await import('../src/game/quietnights');
    const { CIVILWAR_NIGHTS } = await import('../src/game/chapter7nights');
    const head = (x: string) => x.replace(/\{man\}/g, '').slice(0, 40);
    let britain = 0, general = 0;
    for (const seed of [5, 6, 7]) play(seed, 'mates', 'farmer', (s) => {
      if (s.scene !== 'q_camp') return;
      const { pending, run } = playedOf(s.career);
      if (pending?.q !== 'camp') return;
      const text = JSON.stringify(view(content, s));
      if (run.year > 46 && run.year <= 60) return; // chapters 2-6's and the garrison years' own nights (below)
      const own = run.year <= 46 ? BRITAIN_NIGHTS[pending.id]!.text : run.year <= 66 ? QUIET_NIGHTS[pending.id]!.text : CIVILWAR_NIGHTS[pending.id]!.text;
      expect(text, `${run.year} ${pending.id}`).toContain(JSON.stringify(head(own)).slice(1, -1));
      if (run.year <= 46) britain++; else general++;
    });
    expect(britain).toBeGreaterThan(0); expect(general).toBeGreaterThan(0);
  });
});

// Chapter 2's nights (FRAME-chapter2 section 5): the night of 48 told where the posting was, in
// Lower Germany or at Ostia, answer for answer; any man may be the night's, so none is named.
describe("Chapter 2's nights", () => {
  it('every night has words in both places, answer for answer, naming no man', async () => {
    const { CHAPTER2_NIGHTS } = await import('../src/game/chapter2nights');
    for (const place of ['gannascus', 'messalina']) for (const n of C.NIGHTS) {
      const w = CHAPTER2_NIGHTS[place]![n.id];
      expect(w, `${place} ${n.id}`).toBeTruthy();
      expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
      for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
        expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
      }
    }
  });
  it("a night in 48 is told in the posting's place, on its screen and in the record", async () => {
    const { CHAPTER2_NIGHTS } = await import('../src/game/chapter2nights');
    const head = (x: string) => JSON.stringify(x.replace(/\{man\}/g, '').slice(0, 40)).slice(1, -1);
    const seen = new Set<string>();
    for (let seed = 1; seed <= 30 && seen.size < 2; seed++) for (const policy of ['mates', 'generalist', 'specialist'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending, run } = playedOf(s.career);
      if (run.year > 48) return 'stop';
      if (s.scene !== 'q_camp') return;
      if (pending?.q !== 'camp' || run.year !== 48 || !run.where.mission) return;
      const own = CHAPTER2_NIGHTS[run.where.mission]![pending.id]!;
      expect(JSON.stringify(view(content, s)), `${seed} ${run.where.mission} ${pending.id}`).toContain(head(own.text));
      seen.add(run.where.mission);
    });
    expect([...seen].sort()).toEqual(['gannascus', 'messalina']);
  });
});

// Chapter 3's postings (FRAME-chapter3 B1, B4, B6, C1-C4, C6): the briefing, the footing, the
// ways, the climax and the end in each place's words, answer for answer, and shown in play.
describe("Chapter 3's postings", () => {
  it('the words cover every answer the rules offer in both places', async () => {
    const B = await import('../src/game/chapter3bosporus'), G = await import('../src/game/chapter3chatti');
    for (const [brief, edge, into, steps, told] of [[B.BRIEF_BOSPORUS, B.EDGE_BOSPORUS, B.INTO_BOSPORUS, B.STEPS_BOSPORUS, B.TOLD_BOSPORUS], [G.BRIEF_CHATTI, G.EDGE_CHATTI, G.INTO_CHATTI, G.STEPS_CHATTI, G.TOLD_CHATTI]] as const) {
      for (const a of C.BRIEF) expect(brief.answers[a.id], a.id).toBeTruthy();
      for (const e of Object.values(C.EDGE)) expect(edge[e.id], e.id).toBeTruthy();
      for (const a of C.INTO) expect(into.answers[a.id], a.id).toBeTruthy();
      for (const w of ['force', 'craft', 'people'] as const) for (const n of [0, 1]) for (const a of C.STEPS[w][n]!) {
        const l = steps[w][n]!.answers[a.id];
        expect(l, `${w} ${n} ${a.id}`).toBeTruthy();
        for (const g of ['label', 'clean', 'price', 'wrong'] as const) expect(l![g].length).toBeGreaterThan(5);
      }
      // the end comes before the moment (Uspe, the men of Varus): it must not tell what follows it
      for (const r of ['met', 'part', 'failed'] as const) { expect(told[r]).toMatch(/patron/); expect(told[r]).not.toMatch(/Zorsines|Tauri|triumph|Taunus|hostages/); }
    }
  });
  it('a friend who saves him from disgrace is told, and named', () => {
    const t = toldLine({ e: 'saved', contact: 'britain', why: 'uspe: seen doing it', year: 50 });
    expect(t).toMatch(/^It should have been the end of you\./);
    expect(t).toContain('Camulorix, the hide trader, heard of it in time');
    expect(toldLine({ e: 'saved', contact: 'bosporus', why: 'x', year: 50 })).toContain("Philon, the king's steward, heard");
  });
  it("each place's plan is told in its own words in play", async () => {
    const B = await import('../src/game/chapter3bosporus'), G = await import('../src/game/chapter3chatti');
    const steps: Record<string, typeof B.STEPS_BOSPORUS> = { bosporus: B.STEPS_BOSPORUS, chatti: G.STEPS_CHATTI };
    const seen = new Set<string>();
    for (let seed = 1; seed <= 20 && seen.size < 8; seed++) play(seed, 'generalist', 'farmer', (s) => {
      const { pending: q, run } = playedOf(s.career);
      if (run.year > 52) return 'stop'; // both postings are over by then
      if (!q || !('id' in q) || !steps[q.id as string]) return; // the screen is drawn only where it is checked
      const v = view(content, s), id = q.id as string;
      if (s.scene.startsWith('q_')) expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      if (q.q === 'brief') { expect(v.text).toMatch(id === 'bosporus' ? /Byzantium sits on its hill/ : /Mogontiacum is two legions/); seen.add(`${id} brief`); }
      if (q.q === 'into') { expect(v.text).toMatch(id === 'bosporus' ? /Bosporan kingdom is a string/ : /Vangiones and the Nemetes are Germans/); seen.add(`${id} into`); }
      if (q.q === 'step') { expect(v.text).toContain(steps[id]![q.way][q.n - 1]!.text.slice(0, 40)); seen.add(`${id} step`); }
      if (q.q === 'climax') { expect(v.text).toMatch(id === 'bosporus' ? /Uspe stands on its hill/ : /The clearing is below you/); seen.add(`${id} climax`); }
    });
    expect([...seen].sort()).toEqual(['bosporus brief', 'bosporus climax', 'bosporus into', 'bosporus step', 'chatti brief', 'chatti climax', 'chatti into', 'chatti step']);
  });
});

// Chapter 3's nights and winters: the nights of 49-50 told on the Bosporus or in Upper Germany,
// answer for answer, naming no man; the winters of 49-50 told in the posting's place.
describe("Chapter 3's nights and winters", () => {
  it('every night has words in both places, answer for answer, naming no man', async () => {
    const { CHAPTER3_NIGHTS, CHAPTER3_WINTERS } = await import('../src/game/chapter3nights');
    for (const place of ['bosporus', 'chatti']) {
      for (const n of C.NIGHTS) {
        const w = CHAPTER3_NIGHTS[place]![n.id];
        expect(w, `${place} ${n.id}`).toBeTruthy();
        expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
        for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
          expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
        }
      }
      for (const y of [49, 50]) expect(CHAPTER3_WINTERS[place]![y], `${place} ${y}`).toBeTruthy();
    }
  });
  it("a night and a winter in 49-50 are told in the posting's place", async () => {
    const { CHAPTER3_NIGHTS, CHAPTER3_WINTERS } = await import('../src/game/chapter3nights');
    const head = (x: string) => JSON.stringify(x.replace(/\{man\}/g, '').slice(0, 40)).slice(1, -1);
    const nights = new Set<string>(), winters = new Set<string>();
    for (let seed = 1; seed <= 30 && (nights.size < 2 || winters.size < 4); seed++) for (const policy of ['mates', 'generalist', 'specialist'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending, run } = playedOf(s.career);
      const post = run.where.mission;
      if (run.year > 50) return 'stop';
      if (run.year < 49 || !post || !CHAPTER3_NIGHTS[post]) return;
      const text = JSON.stringify(view(content, s));
      if (s.scene === 'q_camp' && pending?.q === 'camp') {
        expect(text, `${seed} ${post} ${pending.id}`).toContain(head(CHAPTER3_NIGHTS[post]![pending.id]!.text));
        nights.add(post);
      }
      if (pending?.q === 'winter' && pending.a === 0 && run.chosen[3] === post) {
        expect(text, `${seed} ${post} ${run.year}`).toContain(head(CHAPTER3_WINTERS[post]![run.year]!));
        winters.add(`${post} ${run.year}`);
      }
    });
    expect([...nights].sort()).toEqual(['bosporus', 'chatti']);
    expect(winters.size).toBeGreaterThan(1);
  });
});

// Chapter 4's postings (FRAME-chapter4 A2-A7, J2-J7): the briefing, the footing, the ways, the
// climax and the end in each place's words, answer for answer, and shown in play; the key fights
// and the moments told on their screens.
describe("Chapter 4's postings", () => {
  it('the words cover every answer the rules offer in both places', async () => {
    const A = await import('../src/game/chapter4armenia'), J = await import('../src/game/chapter4judaea');
    for (const [brief, edge, into, steps, told] of [[A.BRIEF_ARMENIA, A.EDGE_ARMENIA, A.INTO_ARMENIA, A.STEPS_ARMENIA, A.TOLD_ARMENIA], [J.BRIEF_JUDAEA, J.EDGE_JUDAEA, J.INTO_JUDAEA, J.STEPS_JUDAEA, J.TOLD_JUDAEA]] as const) {
      for (const a of C.BRIEF) expect(brief.answers[a.id], a.id).toBeTruthy();
      for (const e of Object.values(C.EDGE)) expect(edge[e.id], e.id).toBeTruthy();
      for (const a of C.INTO) expect(into.answers[a.id], a.id).toBeTruthy();
      for (const w of ['force', 'craft', 'people'] as const) for (const n of [0, 1]) for (const a of C.STEPS[w][n]!) {
        const l = steps[w][n]!.answers[a.id];
        expect(l, `${w} ${n} ${a.id}`).toBeTruthy();
        for (const g of ['label', 'clean', 'price', 'wrong'] as const) expect(l![g].length).toBeGreaterThan(5);
      }
      // the end comes before the silver and the winter of 52: it must not tell what follows it
      for (const r of ['met', 'part', 'failed'] as const) { expect(told[r]).toMatch(/patron/); expect(told[r]).not.toMatch(/grove|smother|Quadratus|crucif|Felix/); }
    }
  });
  it('the moments cover every answer, and the key fights every result', async () => {
    const W = await import('../src/game/chapter4');
    for (const m of Object.values(C.CHAPTER4)) {
      expect(Object.keys(W.CHAPTER4_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
    }
    for (const after of [W.wallAfter, W.cloistersAfter]) for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) {
      expect(after(r, rescued, [null, null, null] as never).length, r).toBeGreaterThan(50);
    }
    expect(W.wallExchange(5, 4)).toBe(W.wallExchange(3, 4));
  });
  it("each place's plan, key fight and moment are told in its own words in play", async () => {
    const A = await import('../src/game/chapter4armenia'), J = await import('../src/game/chapter4judaea');
    const steps: Record<string, typeof A.STEPS_ARMENIA> = { gorneae: A.STEPS_ARMENIA, cumanus: J.STEPS_JUDAEA };
    const seen = new Set<string>();
    for (let seed = 1; seed <= 12 && seen.size < 12; seed++) for (const policy of ['generalist', 'mates'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending: q, run } = playedOf(s.career);
      if (run.year > 52) return 'stop';
      if (run.year < 50) return;
      const v = view(content, s);
      if (run.keyFight === 'wall' && q?.q === 'style') { expect(v.text).toMatch(/Gorneae stands on a rock/); seen.add('wall'); }
      if (run.keyFight === 'cloisters' && q?.q === 'style') { expect(v.text).toMatch(/fourth day of the feast/); seen.add('cloisters'); }
      if (q?.q === 'moment' && (q.id === 'silver' || q.id === 'scroll')) { expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/); expect(v.text).toMatch(q.id === 'silver' ? /Casperius went out under the truce/ : /servant of Caesar/); seen.add(q.id); }
      if (!q || !('id' in q) || !steps[q.id as string]) return;
      const id = q.id as string;
      if (s.scene.startsWith('q_')) expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      if (q.q === 'brief') { expect(v.text).toMatch(id === 'gorneae' ? /Antioch is the biggest city/ : /Caesarea is a Greek city/); seen.add(`${id} brief`); }
      if (q.q === 'into') { expect(v.text).toMatch(id === 'gorneae' ? /After the wall the Iberians/ : /After the Passover nothing/); seen.add(`${id} into`); }
      if (q.q === 'step') { expect(v.text).toContain(steps[id]![q.way][q.n - 1]!.text.slice(0, 40)); seen.add(`${id} step`); }
      if (q.q === 'climax') { expect(v.text).toMatch(id === 'gorneae' ? /last night before Casperius/ : /Eleazar's camp is in the hills/); seen.add(`${id} climax`); }
    });
    expect([...seen].sort()).toEqual(['cloisters', 'cumanus brief', 'cumanus climax', 'cumanus into', 'cumanus step', 'gorneae brief', 'gorneae climax', 'gorneae into', 'gorneae step', 'scroll', 'silver', 'wall']);
  });
});

// Chapter 4's nights and winters: the nights of 51-52 told in Gorneae or in Judaea, answer for
// answer, naming no man; the winters of 51-52 told in the posting's place.
describe("Chapter 4's nights and winters", () => {
  it('every night has words in both places, answer for answer, naming no man', async () => {
    const { CHAPTER4_NIGHTS, CHAPTER4_WINTERS } = await import('../src/game/chapter4nights');
    for (const place of ['gorneae', 'cumanus']) {
      for (const n of C.NIGHTS) {
        const w = CHAPTER4_NIGHTS[place]![n.id];
        expect(w, `${place} ${n.id}`).toBeTruthy();
        expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
        for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
          expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
        }
      }
      for (const y of [51, 52]) expect(CHAPTER4_WINTERS[place]![y], `${place} ${y}`).toBeTruthy();
    }
  });
  it("a night and a winter in 51-52 are told in the posting's place", async () => {
    const { CHAPTER4_NIGHTS, CHAPTER4_WINTERS } = await import('../src/game/chapter4nights');
    const head = (x: string) => JSON.stringify(x.split('{man}')[0]!.slice(0, 40)).slice(1, -1);
    const nights = new Set<string>(), winters = new Set<string>();
    for (let seed = 1; seed <= 40 && (nights.size < 2 || winters.size < 4); seed++) for (const policy of ['mates', 'generalist', 'specialist'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending, run } = playedOf(s.career);
      const post = run.where.mission;
      if (run.year > 52) return 'stop';
      if (run.year < 51) return;
      const text = JSON.stringify(view(content, s));
      if (post && CHAPTER4_NIGHTS[post] && s.scene === 'q_camp' && pending?.q === 'camp') {
        expect(text, `${seed} ${post} ${pending.id}`).toContain(head(CHAPTER4_NIGHTS[post]![pending.id]!.text));
        nights.add(post);
      }
      const ch = run.chosen[4];
      if (ch && pending?.q === 'winter' && pending.a === 0) {
        expect(text, `${seed} ${ch} ${run.year}`).toContain(head(CHAPTER4_WINTERS[ch]![run.year]!));
        winters.add(`${ch} ${run.year}`);
      }
    });
    expect([...nights].sort()).toEqual(['cumanus', 'gorneae']);
    expect(winters.size).toBeGreaterThan(1);
  });
});

// Chapter 5 (FRAME-chapter5, rules 20): both postings' plans, the Mount of Olives and Volandum, the
// four moments, the nights of 58 and the winters of 57-59, each in its own place's words.
describe("Chapter 5's postings", () => {
  it('the words cover every answer, every result, every night and every winter', async () => {
    const A = await import('../src/game/chapter5armenia'), J = await import('../src/game/chapter5judaea'), W = await import('../src/game/chapter5'), N = await import('../src/game/chapter5nights');
    for (const [brief, edge, into, steps, told] of [[A.BRIEF_ARTAXATA, A.EDGE_ARTAXATA, A.INTO_ARTAXATA, A.STEPS_ARTAXATA, A.TOLD_ARTAXATA], [J.BRIEF_FELIX, J.EDGE_FELIX, J.INTO_FELIX, J.STEPS_FELIX, J.TOLD_FELIX]] as const) {
      for (const a of C.BRIEF) expect(brief.answers[a.id], a.id).toBeTruthy();
      for (const e of Object.values(C.EDGE)) expect(edge[e.id], e.id).toBeTruthy();
      for (const a of C.INTO) expect(into.answers[a.id], a.id).toBeTruthy();
      for (const w of ['force', 'craft', 'people'] as const) for (const n of [0, 1]) for (const a of C.STEPS[w][n]!) {
        const l = steps[w][n]!.answers[a.id];
        expect(l, `${w} ${n} ${a.id}`).toBeTruthy();
        for (const g of ['label', 'clean', 'price', 'wrong'] as const) expect(l![g].length).toBeGreaterThan(5);
      }
      // the end comes before the winter of 59: it must not tell what follows it
      for (const r of ['met', 'part', 'failed'] as const) { expect(told[r]).toMatch(/patron/); expect(told[r]).not.toMatch(/Festus|Tigranes|citadel|mother/); }
    }
    for (const m of Object.values(C.CHAPTER5)) expect(Object.keys(W.CHAPTER5_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
    for (const after of [W.olivesAfter, W.volandumAfter]) for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) {
      expect(after(r, rescued, [null, null, null] as never).length, r).toBeGreaterThan(50);
    }
    for (const place of ['felix', 'artaxata']) {
      for (const n of C.NIGHTS) {
        const w = N.CHAPTER5_NIGHTS[place]![n.id];
        expect(w, `${place} ${n.id}`).toBeTruthy();
        expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
        for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
      }
      for (const y of [57, 58, 59]) expect(N.CHAPTER5_WINTERS[place]![y], `${place} ${y}`).toBeTruthy();
    }
  });
  it("each place's plan, key fight, moments, night and winters are told in its own words in play", async () => {
    const A = await import('../src/game/chapter5armenia'), J = await import('../src/game/chapter5judaea'), N = await import('../src/game/chapter5nights');
    const steps: Record<string, typeof A.STEPS_ARTAXATA> = { artaxata: A.STEPS_ARTAXATA, felix: J.STEPS_FELIX };
    const head = (x: string) => JSON.stringify(x.split('{man}')[0]!.slice(0, 40)).slice(1, -1);
    const moments: Record<string, RegExp> = { prisoner: /third hour of the night/, caesarea: /whose city it is/, deserter: /under canvas all winter/, caves: /The general's order for the caves/ };
    const seen = new Set<string>();
    for (let seed = 1; seed <= 12 && seen.size < 18; seed++) for (const policy of ['mates', 'quiet'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending: q, run } = playedOf(s.career);
      if (run.year > 59) return 'stop';
      if (run.year < 56) return;
      const v = view(content, s), text = JSON.stringify(v);
      if (s.scene.startsWith('q_')) expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      if (run.keyFight === 'olives' && q?.q === 'style') { expect(v.text).toMatch(/Mount of Olives, the hill/); seen.add('olives'); }
      if (run.keyFight === 'volandum' && q?.q === 'style') { expect(v.text).toMatch(/Volandum is the strongest fort/); seen.add('volandum'); }
      if (q?.q === 'moment' && moments[q.id]) { expect(v.text).toMatch(moments[q.id]!); seen.add(q.id); }
      const post = run.where.mission;
      if (post && N.CHAPTER5_NIGHTS[post] && s.scene === 'q_camp' && q?.q === 'camp') { expect(text).toContain(head(N.CHAPTER5_NIGHTS[post]![q.id]!.text)); seen.add(`${post} night`); }
      const ch = run.chosen[5];
      if (ch && run.year >= 57 && q?.q === 'winter' && q.a === 0) { expect(text).toContain(head(N.CHAPTER5_WINTERS[ch]![run.year]!)); seen.add(`${ch} winter`); }
      if (!q || !('id' in q) || !steps[q.id as string]) return;
      const id = q.id as string;
      if (q.q === 'brief') { expect(v.text).toMatch(id === 'artaxata' ? /high plain of Cappadocia/ : /freedman's brother/); seen.add(`${id} brief`); }
      if (q.q === 'into') { expect(v.text).toMatch(id === 'artaxata' ? /marching like an army/ : /After the Egyptian/); seen.add(`${id} into`); }
      if (q.q === 'step') { expect(v.text).toContain(steps[id]![q.way][q.n - 1]!.text.slice(0, 40)); seen.add(`${id} step`); }
      if (q.q === 'climax') { expect(v.text).toMatch(id === 'artaxata' ? /in sight of Tigranocerta/ : /feast of Tabernacles/); seen.add(`${id} climax`); }
    });
    expect([...seen].sort()).toEqual(['artaxata brief', 'artaxata climax', 'artaxata into', 'artaxata night', 'artaxata step', 'artaxata winter', 'caesarea', 'caves', 'deserter', 'felix brief', 'felix climax', 'felix into', 'felix night', 'felix step', 'felix winter', 'olives', 'prisoner', 'volandum']);
  }, 120000); // a dozen careers played scene by scene to 59
});

// Chapter 6 (FRAME-chapter6, rules 22): the war of 60 in order, the reckoning of 61.
describe('Chapter 6, the revolt', () => {
  it('the words cover every answer, every result, every night and both winters', async () => {
    const W = await import('../src/game/chapter6'), N = await import('../src/game/chapter6nights');
    for (const m of Object.values(C.CHAPTER6)) expect(Object.keys(W.CHAPTER6_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
    for (const after of [W.monaAfter, W.battleAfter]) for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) expect(after(r, rescued, [null, null, null] as never).length, r).toBeGreaterThan(50);
    for (const n of C.NIGHTS) {
      const w = N.REVOLT_NIGHTS[n.id];
      expect(Object.keys(w!.answers).sort(), n.id).toEqual(n.answers.map((a) => a.id).sort());
      for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
    }
    for (const y of [60, 61]) expect(N.CHAPTER6_WINTERS[y], `${y}`).toBeTruthy();
    expect(ordersFor('revolt', 61)).not.toBe(ordersFor('revolt', 60));
  });
  it('60 runs from Mona to the battle in order; 61 has Camulorix and no battle; every screen is filled', () => {
    const seen = new Set<string>();
    const all = ['battle', 'family', 'groves', 'hunted', 'londinium', 'mona', 'night', 'roads', 'strait', 'wagons', 'warning', 'winter 60', 'winter 61'];
    for (let seed = 1; seed <= 12 && seen.size < all.length; seed++) for (const policy of ['mates', 'quiet'] as const) {
      const order: string[] = [];
      play(seed, policy, 'farmer', (s, asked) => {
        const { pending: q, run } = playedOf(s.career);
        if (run.year > 61) return 'stop';
        if (run.year < 60 || !s.scene.startsWith('q_')) return;
        const v = view(content, s);
        expect(v.text, s.scene).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
        for (const c of v.choices) expect(c.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
        if (asked) for (const c of v.outcome?.changes ?? []) expect(c).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
        const at = (k: string, re: RegExp) => { expect(v.text).toMatch(re); seen.add(k); if (run.year === 60) order.push(k); };
        if (q?.q === 'style' && run.keyFight === 'mona') at('mona', /top of the beach/);
        if (q?.q === 'style' && run.keyFight === 'battle') at('battle', /cork in a bottle/);
        if (q?.q === 'style' && asked === 'family') at('roads', /a dead man's horse/);
        if (q?.q === 'family') at('family', /Camulodunum has no wall/);
        if (q?.q === 'moment') at(q.id, { warning: /only talk/, strait: /end of the land/i, groves: /wood is oak/, londinium: /rang bells/, wagons: /wagons stopped them/, hunted: /buy a hide/ }[q.id]!);
        if (q?.q === 'camp') at('night', /./);
        if (q?.q === 'winter' && q.a === 0) at(`winter ${run.year}`, run.year === 60 ? /Martia Victrix/ : /Polyclitus/);
        if (run.year === 61) expect(run.keyFight).toBeNull();
      });
      const want = ['warning', 'strait', 'mona', 'groves', 'family', 'roads', 'londinium', 'battle', 'wagons', 'night', 'winter 60'];
      expect(order).toEqual(want.filter((k) => order.includes(k)));
    }
    expect([...seen].sort()).toEqual(all);
  }, 120000);
});

// The garrison years (FRAME-garrison, rules 19): the queen's war, the oath and the farm in their
// own words; the nights and winters of 53-56 on the Welsh march; the homecoming in place of a
// posting's household line.
describe('The garrison years', () => {
  it('the words cover every answer, every result, every night and every winter', async () => {
    const W = await import('../src/game/garrison'), N = await import('../src/game/garrisonnights');
    for (const m of Object.values(C.GARRISON)) expect(Object.keys(W.GARRISON_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
    for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) expect(W.queenAfter(r, rescued, [null, null, null] as never).length, r).toBeGreaterThan(50);
    for (const n of C.NIGHTS) {
      const w = N.GARRISON_NIGHTS[n.id];
      expect(w, n.id).toBeTruthy();
      expect(Object.keys(w!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
      for (const x of [w!.text, ...Object.values(w!.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) expect(x.replace(/\{man\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
    }
    for (const y of [53, 54, 55, 56]) { expect(N.GARRISON_WINTERS[y], `${y}`).toBeTruthy(); expect(W.GARRISON_ORDERS[y], `${y}`).toBeTruthy(); }
  });
  it('the key fight, the moments, the nights, the winters and the orders are told in play', async () => {
    const W = await import('../src/game/garrison'), N = await import('../src/game/garrisonnights');
    const head = (x: string) => JSON.stringify(x.split('{man}')[0]!.slice(0, 40)).slice(1, -1);
    const seen = new Set<string>();
    for (let seed = 1; seed <= 20 && seen.size < 7; seed++) for (const policy of ['generalist', 'mates'] as const) play(seed, policy, 'farmer', (s) => {
      const { pending: q, run } = playedOf(s.career);
      if (run.year > 56) return 'stop';
      if (run.year < 53) return;
      const v = view(content, s), text = JSON.stringify(v);
      if (s.scene.startsWith('q_')) expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      if (run.keyFight === 'queen' && q?.q === 'style') { expect(v.text).toMatch(/The queen's country is moor/); seen.add('queen'); }
      if (q?.q === 'moment' && q.id === 'oath') { expect(v.text).toMatch(/swears its oath again/); seen.add('oath'); }
      if (q?.q === 'moment' && q.id === 'farm') { expect(v.text).toMatch(/In the autumn of 56/); seen.add('farm'); }
      if (q?.q === 'duty') { expect(v.text).toContain(W.GARRISON_ORDERS[run.year]!.slice(0, 40)); seen.add('orders'); }
      if (s.scene === 'q_camp' && q?.q === 'camp') { expect(text).toContain(head(N.GARRISON_NIGHTS[q.id]!.text)); seen.add('night'); }
      if (q?.q === 'winter' && q.a === 0) { expect(text).toContain(head(N.GARRISON_WINTERS[run.year]!)); seen.add('winter'); }
      if (q?.q === 'follow') { expect(v.text).toMatch(/comes home from the East/); seen.add('home'); }
    });
    expect([...seen].sort()).toEqual(['farm', 'home', 'night', 'oath', 'orders', 'queen', 'winter']);
  });
});

// The slice's last threads (FRAME-britain-threads, rules 14): the tribune's errand, Camulorix at
// the market, Velvinna's want; their words answer for answer, naming no man of the section.
describe("Britain's threads", () => {
  it('every scene has its words, answer for answer, naming no man of the section', () => {
    for (const m of Object.values(C.BRITAIN_MOMENTS).flat()) {
      const w = MOMENT_WORDS[m.id as keyof typeof MOMENT_WORDS]!;
      expect(w, m.id).toBeTruthy();
      expect(Object.keys(w.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
      for (const x of [w.text, ...Object.values(w.answers).flatMap((l) => [l.label, l.clean, l.price, l.wrong])]) {
        expect(x.replace('{back}', '')).not.toMatch(/\{|Celer|Kaeso|Varro/);
      }
    }
  });
  const run = (seed: number, policy: string, forced: Record<string, string> = {}) => {
    const base = C.policySource(policy);
    return C.playPolicy(seed, { background: 'farmer', policy, off: [] }, (q, s) => (q.q === 'moment' && forced[q.id] && q.options.includes(forced[q.id]!) ? forced[q.id] : base(q, s)));
  };
  it("the centurion's errand gives no favour, the tribune's can", () => {
    let unknown = 0, known = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const s = run(seed, 'mates');
      const t = s.told.find((x) => x.e === 'duty' && x.q === 'moment' && x.id === 'errand') as { nofavour?: boolean } | undefined;
      if (!t) continue;
      if (s.said['errand:known'] === 'no') { unknown++; expect(t.nofavour).toBe(true); } else { known++; expect(t.nofavour).toBeUndefined(); }
    }
    expect(unknown).toBeGreaterThan(0); expect(known).toBeGreaterThan(0);
  });
  it('refusing Velvinna ends it; helping her brother makes him a friend', () => {
    let refused = 0, helped = 0;
    for (let seed = 1; seed <= 40; seed++) {
      const a = run(seed, 'mates', { cattle: 'refuse' }), b = run(seed, 'mates', { cattle: 'pay' });
      if (a.said.cattle === 'refuse') { refused++; expect([a.household, ...a.pastHouseholds].some((h) => h && h.since === 46)).toBe(false); }
      if (b.said.cattle === 'pay') { helped++; expect(b.contacts).toContain('britain'); }
    }
    expect(refused).toBeGreaterThan(0); expect(helped).toBeGreaterThan(0);
  });
});

// Chapter 2 (FRAME-chapter2, approved 2026-12-19; rules 16): the raiders at dawn in Lower Germany
// in 47, the talks in 48; in Rome, which master in 48, before the climax. Seeds chosen for their
// posting: generalist, gaul 1 Lower Germany; farmer 6 Rome by Geta, freedman 5 Rome by Narcissus.
describe('chapter 2', () => {
  it('Lower Germany: the raiders once in 47 with their own words, the talks once in 48, every screen filled', () => {
    const order: string[] = [];
    let after = 0;
    play(1, 'generalist', 'gaul', (s, asked) => {
      const v = view(content, s), q = playedOf(s.career).pending, run = playedOf(s.career).run;
      if (run.keyFight === 'raiders' && s.scene === 'q_style') { expect(v.title).toBe('The raiders at dawn'); expect(v.text).toMatch(/fourth dawn/); expect(run.year).toBe(47); order.push('raiders'); }
      if (q?.q === 'moment' && q.id === 'talks' && order.at(-1) !== 'talks') { expect(run.year).toBe(48); expect(v.text).toMatch(/green branch/); order.push('talks'); }
      if (s.scene.startsWith('q_')) {
        expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
        expect(v.choices.map((c) => c.text).join(' ')).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      }
      if (asked) for (const c of v.outcome?.changes ?? []) if (/^(When it is over two of the boats|They get one boat off|The tide comes in faster|You go down in the shallows)/.test(c)) after++;
    });
    expect(order).toEqual(['raiders', 'talks']);
    expect(after).toBe(1);
  });
  it("Lower Germany's plan is told in its own words: the footing, the way's steps, the talks, the halt", () => {
    const seen = new Set<string>();
    let halt = 0;
    play(1, 'generalist', 'gaul', (s, asked) => {
      const v = view(content, s), q = playedOf(s.career).pending;
      if (q?.q === 'into' && q.id === 'gannascus') { expect(v.text).toMatch(/Frisii come in/); seen.add('into'); }
      if (q?.q === 'step' && q.id === 'gannascus') { expect(v.text).toBe(v.text.replace(/\{[a-z_]+\}/g, '')); expect(v.text).toContain(STEPS_GERMANY[q.way][q.n - 1]!.text.slice(0, 40)); seen.add(`step${q.n}`); }
      if (q?.q === 'climax' && q.id === 'gannascus') { expect(v.text).toMatch(/Aldgisl's hall/); seen.add('climax'); }
      // the halt is a scene of its own: the winter of 48 opens with it, and the posting's end stops at the letter
      if (asked) for (const c of v.outcome?.changes ?? []) expect(c).not.toMatch(/Happy the Roman generals of old/);
      if (q?.q === 'winter' && q.a === 0 && playedOf(s.career).run.year === 48 && /Happy the Roman generals of old/.test(v.text)) halt++;
      if (q?.q === 'winter' && q.a === 0 && playedOf(s.career).run.year === 47) { expect(v.text).toMatch(/Winter on the coast of the Frisii/); seen.add('winter47'); }
    });
    expect([...seen].sort()).toEqual(['climax', 'into', 'step1', 'step2', 'winter47']);
    expect(halt).toBe(1);
  });
  it("Lower Germany's words cover every answer the rules offer there", () => {
    for (const a of C.INTO) expect(INTO_GERMANY.answers[a.id], a.id).toBeTruthy();
    for (const w of ['force', 'craft', 'people'] as const) for (const n of [0, 1]) for (const a of C.STEPS[w][n]!) {
      const l = STEPS_GERMANY[w][n]!.answers[a.id];
      expect(l, `${w} ${n} ${a.id}`).toBeTruthy();
      for (const g of ['label', 'clean', 'price', 'wrong'] as const) expect(l![g].length).toBeGreaterThan(5);
    }
    for (const r of ['met', 'part', 'failed'] as const) expect(TOLD_GERMANY[r]).toMatch(/a letter comes up the river from Rome\.$/);
  });
  it("Rome's words cover every answer, and its plan is told in them from the footing to the gardens", () => {
    for (const a of C.INTO) expect(INTO_ROME.answers[a.id], a.id).toBeTruthy();
    for (const w of ['force', 'craft', 'people'] as const) for (const n of [0, 1]) for (const a of C.STEPS[w][n]!) expect(STEPS_ROME[w][n]!.answers[a.id], `${w} ${n} ${a.id}`).toBeTruthy();
    for (const r of ['met', 'part', 'failed'] as const) expect(TOLD_ROME[r]).toMatch(/gardens of Lucullus/);
    const seen = new Set<string>();
    let end = 0;
    play(6, 'generalist', 'farmer', (s, asked) => {
      const v = view(content, s), q = playedOf(s.career).pending;
      if (q?.q === 'into' && q.id === 'messalina') { expect(v.text).toMatch(/eight-hundredth year/); seen.add('into'); }
      if (q?.q === 'step' && q.id === 'messalina') { expect(v.text).toContain(STEPS_ROME[q.way][q.n - 1]!.text.slice(0, 40)); seen.add(`step${q.n}`); }
      if (q?.q === 'climax' && q.id === 'messalina') { expect(v.text).toMatch(/Dawn at Ostia/); seen.add('climax'); }
      if (s.scene.startsWith('q_')) expect(v.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
      if (asked) for (const c of v.outcome?.changes ?? []) if (/gardens of Lucullus/.test(c)) end++;
      if (q?.q === 'winter' && q.a === 0) {
        const y = playedOf(s.career).run.year;
        if (y === 47) { expect(v.text).toMatch(/Winter at Ostia/); seen.add('winter47'); }
        if (y === 48) { expect(v.text).toMatch(/Rome is very quiet this winter/); seen.add('winter48'); }
      }
    });
    expect([...seen].sort()).toEqual(['climax', 'into', 'step1', 'step2', 'winter47', 'winter48']);
    expect(end).toBe(1);
  });
  it('Rome: which master once in 48, before the climax, read back from the refusal; the objective is the harbour', () => {
    expect(OBJECTIVES.messalina!.official).toMatch(/harbour at Ostia/);
    for (const [seed, bg] of [[6, 'farmer'], [5, 'freedman']] as const) {
      let seen = 0, climaxAfter = false;
      play(seed, 'generalist', bg, (s) => {
        const v = view(content, s), q = playedOf(s.career).pending, run = playedOf(s.career).run;
        if (q?.q === 'moment' && q.id === 'master' && !seen) { seen++; expect(run.year).toBe(48); expect(v.text).toMatch(/Narcissus once before/); expect(v.text).not.toMatch(/\{[a-z_0-9]+\}/); }
        if (q?.q === 'climax' && q.id === 'messalina') climaxAfter = seen > 0;
      });
      expect(seen).toBe(1);
      expect(climaxAfter).toBe(true);
    }
  });
  it("the raiders' after has a telling for every result, and names no dead man", () => {
    const all: (string | null)[] = ['Kaeso', 'Varro', 'Celer', 'Old', 'A', 'B', 'C'];
    for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) expect(raidersAfter(r, rescued, all).length).toBeGreaterThan(100);
    const none = [null, null, null, null, null, null, null];
    for (const r of ['decisive', 'won']) expect(raidersAfter(r, false, none)).not.toMatch(/null|undefined/);
    const noCeler = [...all]; noCeler[2] = null;
    expect(raidersAfter('won', false, noCeler)).not.toContain('Celer');
  });
});

// The quiet years (rules 24, FRAME-quiet): 62, 66 and 67 played, 63-65 told.
describe('Chapter 6 to 7, the quiet years', () => {
  it('every duty, night and moment of them has words for every answer', async () => {
    const Q = await import('../src/game/quietnights'), W = await import('../src/game/quiet');
    const { DUTIES, NIGHTS, QUIET } = await import('../src/game/career/data');
    const clean = (x: string) => expect(x.replace(/\{(man|back|JUDAEA)\}/g, '')).not.toMatch(/\{|Celer|Kaeso|Varro|undefined/);
    for (const [place, words] of [['quiet', Q.QUIET_DUTIES], ['transit', Q.TRANSIT_DUTIES]] as const) {
      const deck = DUTIES.filter((d) => d.places.includes(place));
      expect(Object.keys(words).sort()).toEqual(deck.map((d) => d.id).sort());
      for (const d of deck) {
        expect(Object.keys(words[d.id]!.answers).sort()).toEqual(d.answers.map((a) => a.id).sort());
        for (const x of [words[d.id]!.text, ...Object.values(words[d.id]!.answers).flatMap((l) => Object.values(l))]) clean(x);
      }
    }
    for (const n of NIGHTS) expect(Object.keys(Q.QUIET_NIGHTS[n.id]!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
    for (const m of Object.values(QUIET)) {
      expect(Object.keys(W.QUIET_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
      clean(W.QUIET_WORDS[m.id]!.text);
    }
  });
  it('a button that can lose him the man says so (it said "If not: nothing lost")', async () => {
    const { MOMENTS } = await import('../src/game/career/data');
    const { seasonFxWords } = await import('../src/game/beats');
    for (const m of Object.values(MOMENTS)) for (const a of m.answers) for (const fx of [a.clean, a.price, a.wrong])
      if (fx.manGone) expect(seasonFxWords(fx).join(', '), `${m.id}.${a.id}`).toMatch(/gone by morning|dies for it/);
  });
  it('63-65 ask no duty and no fight; the letter, the leaving, Corbulo and the held men come in order; every screen is filled', () => {
    const seen = new Set<string>(), all = ['corbulo', 'evening', 'held', 'night', 'patronletter', 'winter 62', 'winter 63', 'winter 64', 'winter 65', 'winter 66', 'winter 67'];
    const say: Record<string, RegExp> = { patronletter: /letter from Volusenus/, evening: /marches in the morning/, corbulo: /Axios/, held: /there's no seal/ };
    const winter: Record<number, RegExp> = { 62: /Euphrates/, 63: /eleven miles/, 64: /burns down/, 65: /Subrius Flavus/, 66: /Caspian Gates/, 67: /river country/ };
    for (let seed = 1; seed <= 14 && seen.size < all.length; seed++) for (const policy of ['mates', 'specialist'] as const) {
      const order: string[] = [];
      play(seed, policy, 'farmer', (s, asked) => {
        const { pending: q, run } = playedOf(s.career);
        if (run.year > 67) return 'stop';
        if (run.year < 62 || !s.scene.startsWith('q_')) return;
        const v = view(content, s);
        expect(v.text, s.scene).not.toMatch(/\{[A-Za-z_0-9]+\}|undefined/);
        for (const c of v.choices) expect(c.text).not.toMatch(/\{[a-z_0-9]+\}|undefined/);
        if (asked) for (const c of v.outcome?.changes ?? []) expect(c).not.toMatch(/\{[a-z_0-9]+\}|undefined|seen doing it/);
        if (run.year >= 63 && run.year <= 65) expect(['duty', 'style', 'move', 'camp']).not.toContain(q?.q);
        if (q?.q === 'moment') { expect(v.text).toMatch(say[q.id]!); seen.add(q.id); order.push(q.id); if (q.id === 'held') expect(run.year).toBe(67); }
        if (q?.q === 'camp') seen.add('night');
        if (q?.q === 'winter' && q.a === 0) { expect(v.text).toMatch(winter[run.year]!); seen.add(`winter ${run.year}`); }
      });
      expect(order).toEqual(['patronletter', 'evening', 'corbulo', 'held'].filter((k) => order.includes(k)));
    }
    expect([...seen].sort()).toEqual(all);
  }, 120000);
});

// Chapter 7 (FRAME-chapter7, rules 25 and 26): the year 69 in its own words, by road, and the endings.
describe('Chapter 7, the year 69', () => {
  const clean = (x: string) => expect(x.replace(/\{(man|back)\}/g, '')).not.toMatch(/\{|undefined|null|NaN/);
  it('every duty, night and moment of 68 and 69 has words for every answer', async () => {
    const N = await import('../src/game/chapter7nights'), W = await import('../src/game/chapter7');
    const { DUTIES, NIGHTS, CHAPTER7 } = await import('../src/game/career/data');
    const deck = DUTIES.filter((d) => d.places.includes('civilwar'));
    for (const words of [N.DUTIES_68, N.DUTIES_69]) {
      expect(Object.keys(words).sort()).toEqual(deck.map((d) => d.id).sort());
      for (const d of deck) {
        expect(Object.keys(words[d.id]!.answers).sort()).toEqual(d.answers.map((a) => a.id).sort());
        for (const x of [words[d.id]!.text, ...Object.values(words[d.id]!.answers).flatMap((l) => Object.values(l))]) clean(x);
      }
    }
    for (const n of NIGHTS) expect(Object.keys(N.CIVILWAR_NIGHTS[n.id]!.answers).sort()).toEqual(n.answers.map((a) => a.id).sort());
    for (const m of Object.values(CHAPTER7)) expect(Object.keys(W.CHAPTER7_WORDS[m.id]!.answers).sort()).toEqual(m.answers.map((a) => a.id).sort());
  });
  it('the three key fights are told for every result, with men and with none', async () => {
    const W = await import('../src/game/chapter7'), R = await import('../src/game/chapter7roads');
    for (const after of [W.bedriacumAfter, R.cremonaAfter, R.guardAfter]) for (const r of ['decisive', 'won', 'lost', 'down']) for (const rescued of [true, false]) for (const m of [['Aper', null, 'Verus', null], [null, null, null, null]]) {
      const x = after(r, rescued, m as never);
      expect(x.length, r).toBeGreaterThan(200); clean(x);
    }
  });
  it('each road is told in its order, and every ending closes with the named men and the household', async () => {
    const { NAMED } = await import('../src/game/career/names');
    const ENDS: Record<string, RegExp> = { othoHolds: /Vitellius went home in July/, part: /story about that night at Cremona/, noPart: /Vespasian was going to win/, patronHolds: /adopt Titus/, patronFalls: /fortieth milestone/, home: /Graian Alps/, gate: /brings the seal down/ };
    const seen = new Set<string>(), screens = new Set<string>(), walked = new Set<string>();
    const roads = [['otho', 'vespasian', ''], ['otho', 'home', ''], ['vespasian', '', ''], ['patron', '', 'stay'], ['patron', '', 'switch'], ['vespasian', 'walk', '']] as const;
    for (let seed = 1; seed <= 24 && (seen.size < 7 || seed <= 2); seed++) for (const [cand, oath, sw] of roads) for (const policy of ['specialist'] as const) {
      const p = C.POLICIES[policy]!;
      const force = (q: C.Query) => (q.q === 'candidate' ? cand : q.q === 'switch' ? sw || null : q.q === 'oath' ? oath : q.q === 'seal' && oath === 'walk' ? 'walk' : null);
      // past the first two seeds, the career layer (hundreds of times faster; career-bot holds that the two agree) says who lives
      // to 69: walking the dead through the story engine took this test past its three minutes under rules 28
      const told = C.playPolicy(seed * 13, { background: 'farmer', policy }, (q, r) => force(q) ?? C.answerFor(p, q, r, true));
      const key = JSON.stringify([cand, oath, sw, told.ending, { ...told.finale, impact: 0, spoke: 0 }]);
      if (seed > 2 && (told.year < 69 || walked.has(key))) continue; // nor the same ending on the same road twice
      walked.add(key);
      let s = newGame(content, { start: 'farmer', seed: seed * 13, name: 'Test' });
      for (let i = 0; i < 6000 && !s.ended; i++) {
        const { run, pending: q } = playedOf(s.career);
        if (run.year >= 68 && s.scene.startsWith('q_')) {
          const v = view(content, s);
          for (const x of [v.text, ...v.choices.map((c) => c.text), ...(v.outcome?.changes ?? [])]) expect(x, s.scene).not.toMatch(/\{[A-Za-z_0-9]+\}|undefined|impact|\d\.\d{4}/);
          if (q && ['candidate', 'switch', 'oath', 'seal'].includes(q.q)) screens.add(q.q);
          if (q?.q === 'style' && run.keyFight) screens.add(run.keyFight);
        }
        const forced = q && force(q);
        const id = s.scene.startsWith('q_') && q ? choiceIdFor(q, forced ?? C.answerFor(p, q, run, true)) : view(content, s).choices.find((c) => c.available)!.id;
        s = choose(content, s, id).state;
      }
      const v = view(content, s), { run } = playedOf(s.career);
      expect(v.text).not.toMatch(/\{[A-Za-z_0-9]+\}|undefined/);
      for (const [k, re] of Object.entries(ENDS)) if (re.test(v.text)) seen.add(k);
      if (run.ending === 'alive') for (const n of NAMED) {
        const was = run.lads.some((l) => l.name === n) || run.retired.some((r) => r.name === n) || run.fallen.some((f) => f.name === n);
        expect(v.text.includes(`**${n}**`), `${n}, seed ${seed}`).toBe(was);
      }
      expect(v.text).toMatch(/woman|anyone, outside the gate|Nobody had to be told|a house, at Camulodunum/);
      expect(v.text).toMatch(/Grade [\d.]+\./);
    }
    expect([...screens].sort()).toEqual(['bedriacum', 'candidate', 'cremona', 'guardcamp', 'oath', 'seal', 'switch']);
    expect([...seen].sort()).toEqual(Object.keys(ENDS).sort());
  }, 180000);
  it('among Romans no answer is shut for want of the tongue, and nobody is talked out of the Guard\'s camp (rules 27)', async () => {
    const { shutWhy, readsHere } = await import('../src/game/career/fight');
    const { DUTIES, OPENINGS, EVENTS } = await import('../src/game/career/data');
    const { run } = C.play(C.newCareer(1, { policy: 'specialist', background: 'farmer', off: [] } as never));
    const at = (seg: string, lang: string | null, keyFight: string | null = null, off: string[] = []) => ({ ...run, lang, keyFight, off, money: 9999, where: { ...run.where, seg, mission: null } }) as never;
    const tongue = [...DUTIES.flatMap((d) => d.answers), ...Object.values(OPENINGS).flat(), ...EVENTS.flatMap((e) => e.answers)].filter((a) => a.reads === 'lang');
    expect(tongue.length).toBeGreaterThan(4);
    for (const seg of ['transit', 'civilwar']) for (const a of tongue) { expect(shutWhy(at(seg, null), a), a.id).toBeNull(); expect(readsHere(at(seg, null), a.reads)).toBe('presence'); }
    expect(readsHere(at('britannia', 'celtic'), 'lang')).toBe('lang');
    expect(shutWhy(at('civilwar', null, 'guardcamp'), tongue.find((a) => a.id === 'talk')!)).toMatch(/nobody in there/);
  });
  it('no ending cause is without words', async () => {
    const { endingText } = await import('../src/game/ending');
    const { run } = C.play(C.newCareer(1, { policy: 'specialist', background: 'farmer', off: [] } as never));
    const pages = new Set<string>();
    for (const [ending, cause] of [['killed', "killed on otho's losing side"], ['killed', "killed on patron's losing side"], ['killed', 'down in a line fight; no man of the section trusted him enough to come for him'], ['killed', 'down in a line fight; the one man of the section who would have come for him was not near enough'], ['broken', 'discharged unfit'],
      ...['groves', 'corbulo', 'hunted', 'caves', 'patronletter', 'uspe', 'silver'].map((x) => ['disgraced', `${x}: seen doing it`]), ['disgraced', 'a turncoat, and seen to be one'], ['disgraced', 'ruined with otho'], ['disgraced', 'ruined with patron'], ['disgraced', 'a jealous officer broke him']] as const) {
      const x = endingText({ ...run, ending: ending as never, log: [`50 | ENDING ${ending}: ${cause}`] });
      clean(x); expect(x).not.toMatch(/wrong side of something/); pages.add(x);
    }
    expect(pages.size).toBe(16);
  });
});
