// The battle strip (docs/FRAME-battle-strip.md): it shows what the fight told and nothing else.
// Held here: every told event has a clip and the clip's outcome matches it (who strikes, who
// gives ground, who goes down); a dead man is never drawn; it shows on every fight's screens,
// with the set and ground of the place, and nowhere else; every colour it paints is the master
// palette's.
import { describe, it, expect } from 'vitest';
import { loadContent } from '../tools/content-loader';
import { newGame, view, choose, playedOf, choiceIdFor, career as C, stripFor, type GameState, type Strip, type StripEvent } from '../src/game/index';
import { clip, act, opening, paint, STRIP_COLOURS, FOE_BODY, type Frame } from '../src/ui/strip/scene';
import { figure, BODIES } from '../src/ui/strip/figure';
import { rider } from '../src/ui/strip/rider';
import { chariot } from '../src/ui/strip/chariot';
import { MASTER } from '../src/ui/scene/palette';

const content = loadContent();
const mates = (n = 7) => Array.from({ length: n }, (_, i) => ({ mark: (['kaeso', 'varro', 'celer'] as const)[i] ?? null, alive: true }));
const strip = (events: StripEvent[], kind: Strip['kind'] = 'line', m = mates()): Strip => ({ kind, foe: 'britons', ground: 'river', mates: m, events });
const last = (fs: Frame[]) => fs[fs.length - 1]!;
const me = (f: Frame) => f.find((a) => a.id === 'you')!;
const poses = (fs: Frame[], id: string) => fs.map((f) => f.find((a) => a.id === id)?.pose);
const foeOf = (f: Frame) => f.filter((a) => !a.shot && a.look.body !== 'roman' && a.y === me(f).y && a.x > me(f).x).sort((a, b) => a.x - b.x)[0]!;

describe('the battle strip', () => {
  const ex = (won: boolean, big = false, saved: number | null = null): StripEvent => ({ t: 'ex', won, big, mine: 'press', theirs: 'press', saved });
  for (const kind of ['line', 'close', 'single', 'skirmish', 'mounted'] as const) {
    it(`acts out each told event, ${kind}`, () => {
      const f0 = opening(strip([], kind));
      expect(f0.filter((a) => a.id === 'you')).toHaveLength(1);
      const foe = foeOf(f0);
      // he wins: he strikes, the man in front is hit and gives ground
      const won = act(f0, ex(true));
      expect(poses(won, 'you')).toContain('strike');
      expect(poses(won, foe.id)).toContain('hit');
      expect(me(last(won)).x).toBeGreaterThan(me(f0).x);
      // he loses: the man in front strikes, he is hit and gives ground
      const lost = act(f0, ex(false));
      expect(poses(lost, foe.id)).toContain('strike');
      expect(poses(lost, 'you')).toContain('hit');
      expect(me(last(lost)).x).toBeLessThan(me(f0).x);
      // a mate takes the blow for him: he is not hit, the mate strikes
      const saved = act(f0, ex(false, false, 1));
      expect(poses(saved, 'you')).not.toContain('hit');
      expect(poses(saved, 'm1')).toContain('strike');
      // a mate falls and lies still
      const fell = act(f0, { t: 'fallen', who: 2 });
      expect(last(fell).find((a) => a.id === 'm2')!.pose).toBe('down');
      // a cover that cost the man his life; one that held
      expect(last(act(f0, { t: 'cover', who: 0, ok: false, died: true })).find((a) => a.id === 'm0')!.pose).toBe('down');
      expect(last(act(f0, { t: 'cover', who: 0, ok: true, died: false })).find((a) => a.id === 'm0')!.pose).not.toBe('down');
      // a new man in front
      const nm = last(act(f0, { t: 'newman' }));
      expect(nm.find((a) => a.id === foe.id)!.gone).toBe(true);
      expect(foeOf(nm).id).not.toBe(foe.id);
      // the ends
      expect(last(act(f0, { t: 'end', result: 'decisive' })).filter((a) => a.look.body === 'briton' && !a.gone)).toHaveLength(0);
      expect(me(last(act(f0, { t: 'end', result: 'down' }))).pose).toBe('down');
      expect(me(last(act(f0, { t: 'end', result: 'lost' }))).x).toBeLessThan(me(f0).x);
      for (const r of ['won', 'quiet'] as const) expect(act(f0, { t: 'end', result: r }).length).toBeGreaterThan(0);
    });
  }

  it('puts everyone on a horse in a mounted fight, and the volleys of a skirmish are over when it holds', () => {
    const evs: StripEvent[] = [{ t: 'ex', won: true, big: false, mine: 'press', theirs: 'press', saved: null }, { t: 'cover', who: 1, ok: true, died: false }, { t: 'ex', won: false, big: true, mine: 'guard', theirs: 'press', saved: null }];
    for (const foe of ['britons', 'steppe', 'easterns'] as const) {
      const m = clip({ ...strip(evs, 'mounted'), foe });
      expect(m[0]!.every((a) => a.look.ride)).toBe(true);
      if (foe !== 'britons') expect(m[0]!.some((a) => a.look.missile)).toBe(true); // horse archers
    }
    for (const foe of ['britons', 'germans', 'judaeans', 'easterns'] as const) {
      const st = { ...strip(evs, 'skirmish'), foe };
      const fs = clip(st);
      expect(fs.some((f) => f.some((a) => a.shot))).toBe(true); // something flies
      let f = opening(st);
      for (const e of st.events) {
        const n = act(f, e);
        expect(last(n).some((a) => a.shot)).toBe(false);
        expect(last(n).some((a) => a.look.missile && a.pose === 'strike')).toBe(false);
        f = last(n);
      }
    }
    // no volley in a line or a close fight
    for (const kind of ['line', 'close', 'single'] as const) expect(clip(strip(evs, kind)).some((f) => f.some((a) => a.shot))).toBe(false);
  });

  it('gives Britons chariots, which throw and stand off and are never cut down', () => {
    const evs: StripEvent[] = [{ t: 'ex', won: true, big: false, mine: 'press', theirs: 'press', saved: null }, { t: 'cover', who: 1, ok: true, died: true }, { t: 'fallen', who: 2 }, { t: 'newman' }, { t: 'end', result: 'decisive' }];
    for (const kind of ['line', 'skirmish', 'mounted'] as const) {
      const fs = clip({ ...strip(evs, kind), foe: 'britons' });
      expect(fs[0]!.some((a) => a.look.chariot), kind).toBe(true);
      for (const f of fs) for (const a of f) if (a.look.chariot) expect(a.pose, kind).not.toBe('down');
      if (kind !== 'line') expect(fs.some((f) => f.some((a) => a.shot === 'spear' && a.look.chariot))).toBe(true);
      for (const foe of ['germans', 'easterns', 'steppe'] as const) expect(clip({ ...strip(evs, kind), foe })[0]!.some((a) => a.look.chariot)).toBe(false);
    }
  });

  it('never draws a dead man, and puts the men the events name on the ground', () => {
    const m = mates();
    m[1]!.alive = false; m[4]!.alive = false;
    for (const kind of ['line', 'close', 'single', 'skirmish', 'mounted'] as const) {
      const f = opening(strip([{ t: 'fallen', who: 6 }, { t: 'cover', who: 5, ok: true, died: false }], kind, m));
      const ids = f.map((a) => a.id);
      expect(ids).not.toContain('m1');
      expect(ids).not.toContain('m4');
      expect(ids).toContain('m6');
      expect(ids).toContain('m5');
    }
  });

  it('paints in the master palette only', () => {
    // the colours are gathered first and each checked once: an expect a pixel took 13 seconds
    const master = new Set<string>(MASTER), used = new Set<string>();
    for (const c of STRIP_COLOURS) expect(master.has(c), c).toBe(true);
    for (const body of BODIES) for (const mark of ['you', 'kaeso', 'varro', 'celer', null] as const) for (let v = 0; v < 4; v++)
      for (const pose of ['stand', 'step', 'strike', 'block', 'hit', 'down'] as const) {
        for (const c of chariot({ body, mark, v }, pose).c) if (c) used.add(c);
        for (const extra of [{}, { ride: true }, { missile: true }, { ride: true, missile: true }])
          for (const c of (('ride' in extra) ? rider : figure)({ body, mark, v, ...extra }, pose).c) if (c) used.add(c);
      }
    expect(used.size).toBeGreaterThan(5);
    for (const c of used) expect(master.has(c), c).toBe(true);
    const s = strip([{ t: 'ex', won: true, big: true, mine: 'press', theirs: 'guard', saved: null }, { t: 'end', result: 'decisive' }]);
    for (const g of ['field', 'river', 'reeds', 'mud', 'forest', 'street', 'town', 'hills', 'steppe'] as const) {
      const c = paint({ ...s, ground: g }, clip(s)[3]!);
      const hex = new Set<string>();
      for (let i = 0; i < c.data.length; i += 4) hex.add('#' + [0, 1, 2].map((k) => c.data[i + k]!.toString(16).padStart(2, '0')).join(''));
      for (const h of hex) expect(master.has(h), h).toBe(true);
    }
  });

  // one test a career: all five under one limit ran out of time on a busy machine (2027-01-01)
  const foes = new Set<string>();
  it.each([[3, 'gaul', 'generalist'], [6, 'freedman', 'mates'], [5, 'camp', 'loneblade'], [1, 'farmer', 'climber'], [2, 'gaul', 'specialist']] as const)('shows on every fight, with the set of the place, on its screens only, each event with a clip: %i %s %s', (seed, bg, policy) => {
    const PLACE: Record<string, Strip['foe']> = {
      britannia: 'britons', garrison: 'britons', revolt: 'britons', quiet: 'britons', civilwar: 'legion', transit: 'legion', gannascus: 'germans', chatti: 'germans',
      messalina: 'toughs', cumanus: 'judaeans', felix: 'judaeans', gorneae: 'easterns', artaxata: 'easterns', bosporus: 'steppe',
    };
    const p = C.POLICIES[policy]!;
    let s: GameState = newGame(content, { start: bg, seed, name: 'Test' });
    let shown = 0, river = 0, events = 0;
    const kinds = new Set<string>();
    for (let i = 0; i < 6000 && !s.ended; i++) {
      const { run, pending } = playedOf(s.career);
      const asked = s.scene.startsWith('q_') && pending ? pending.q : '';
      const id = asked ? choiceIdFor(pending!, C.answerFor(p, pending!, run, true)) : view(content, s).choices.find((c) => c.available)!.id;
      const was = playedOf(s.career).run.where;
      s = choose(content, s, id).state;
      const st = stripFor(s, !!view(content, s).outcome);
      const now = playedOf(s.career), q = now.pending;
      const onFight = !!q && ['style', 'move', 'turn', 'cover', 'end', 'open', 'event'].includes(q.q);
      const place = now.run.where.mission ?? now.run.where.seg ?? '';
      if (onFight) { expect(st, `${seed} ${s.scene}`).not.toBeNull(); expect(st!.foe).toBe(PLACE[place]); }
      else if (st) expect(st.events.length).toBeGreaterThan(0); // the screen after a fight acts out its end
      if (st) {
        // the set is the place's: where he is now, or where the fight that just ended was
        expect([PLACE[place], PLACE[was.mission ?? was.seg ?? '']]).toContain(st.foe);
        foes.add(st.foe);
        shown++;
        if (st.ground !== 'field') river++;
        for (const e of st.events) { kinds.add(e.t); events++; }
        const fs = clip(st);
        let f = opening(st);
        expect(f.filter((a) => a.look.body !== 'roman').every((a) => a.look.body === FOE_BODY[st.foe])).toBe(true);
        for (const e of st.events) { const n = act(f, e); expect(n.length, e.t).toBeGreaterThan(0); f = last(n); }
        // the clip is short: about a second and a half an event (FRAME section 3)
        expect(fs.length).toBeLessThanOrEqual(1 + st.events.length * 6);
      }
    }
    expect(shown).toBeGreaterThan(10);
    expect(river).toBeGreaterThan(0);
    expect(events).toBeGreaterThan(5);
    expect(kinds.has('ex')).toBe(true);
  });
  it('reaches more than Britain between those careers', () => {
    expect(foes.size).toBeGreaterThan(2);
  });
});
