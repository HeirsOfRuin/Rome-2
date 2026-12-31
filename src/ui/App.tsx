// The screens. Reads the engine's view(), computes nothing. Same hooks as every scaffolded game,
// so tools/smoke.mjs drives it unchanged: [data-act] for title and menu actions, .hud .turn for
// the clock, [data-action] for choices, [data-tab] for tabs.
import { useState } from 'preact/hooks';
import type { ContentBundle } from '../content/schema';
import { newGame, view, choose, startsOf, stripFor, type GameState, type SceneView } from '../game/index';
import { Strip, stripOn, setStripOn } from './strip/Strip';
import { sheet, type Block } from '../game/sheet';
import { packOf } from '../game/keepsakes';
import {
  toSave, fromSave, encodeSaveCode, decodeSaveCode, SAVE_KEY, AUTO_KEY, SLOT_KEYS,
  makeSlot, loadSlot, autosaveDue, type Slot,
} from '../game/save';
import { STORAGE_OK, lsGet, lsSet } from './storage.js';
import { lookPref, setLook } from './look.js';
import { artUrl } from './art';
import { Portrait, PackGrid, PartRows } from './portrait/Portrait';
import { smallOf } from './portrait/portrait';
import { rollLooks, portrayalOf, artFor, beardNote, laterAt, RECRUIT, PART_LIST, LATER_PARTS, type Looks } from '../game/looks';
import { PLAYTEST_MENU, JUMPS, PREMADES, rollWho, whoLine, jumpTo, type Who } from '../game/playtest';

/** The live game, or why it cannot be continued (a save from other rules says so, F35). */
function load(content: ContentBundle): { state: GameState | null; why?: string } {
  const raw = lsGet(SAVE_KEY);
  if (!raw) return { state: null };
  try { return { state: fromSave(JSON.parse(raw), content).state }; } catch (e) { return { state: null, why: (e as Error).message }; }
}
function readSlot(key: string): Slot | null {
  const raw = lsGet(key);
  if (!raw) return null;
  try { return JSON.parse(raw) as Slot; } catch { return null; }
}
/** A choice's numeral, as a list cut on a monument: I, II, III ... */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
  'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX'];
/** How a result line is set (the words are the career's, words.ts): the dead, a loss, money. */
const tone = (line: string) => (line.startsWith('θ') ? 'dead' : /, lost:|: you went down|^Promoted|^The section's name|, won:/.test(line)
  ? (/, won:|^Promoted|^The section's name/.test(line) ? 'won' : 'lost') : /^[+−]\d/.test(line) ? 'coin' : '');
/** A scene image (src/ui/art.ts), drawn at whole pixels; a key with no image shows nothing. */
const Art = ({ k, alt }: { k?: string; alt: string }) => {
  const src = artUrl(k);
  return src ? <figure class="scene-art"><img src={src} alt={alt} width={400} height={160} /></figure> : null;
};
/** A told line with its outcome in bold: the words layer marks it `**...**` (beats.ts `strong`). */
const rich = (t: string) => t.split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? <strong>{x}</strong> : x));
const paras = (t: string) => t.trim().split(/\n\s*\n/).map((p) => <p>{rich(p)}</p>);
const blocks = (bs: Block[]) => bs.map((b) => (
  <section class="block"><h3>{b.title}</h3>
    <dl>{b.rows.map(([k, v]) => <><dt>{k}</dt><dd>{v}</dd></>)}</dl>
    {b.note && <p class="hint">{b.note}</p>}</section>
));
type Tab = 'story' | 'section' | 'soldier' | 'home' | 'journal' | 'menu';
const TAB_NAMES: Record<Tab, string> = { story: 'Story', section: 'Section', soldier: 'Soldier', home: 'Home', journal: 'Journal', menu: 'Menu' };
/** The look switch: day, night (Vigilia), or whatever the device is set to (DESIGN 11). */
const LOOKS = [['day', 'Day'], ['night', 'Night'], ['auto', 'Device']] as const;

export function App({ content }: { content: ContentBundle }) {
  const [state, setState] = useState<GameState | null>(null);
  const [tab, setTab] = useState<Tab>('story');
  const [page, setPage] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [, setSlotsSeen] = useState(0); // re-render after a slot is written
  const [look, setLookState] = useState(lookPref());
  const [strip, setStrip] = useState(stripOn());
  const [pt, setPt] = useState(false); // the playtest page (src/game/playtest.ts)
  const [who, setWho] = useState<Who | null>(null);
  // The live game is written after every choice; the autosave at each season and before each fight.
  const commit = (s: GameState | null, prev: GameState | null = state) => {
    setState(s); setPage(0);
    if (!s) return;
    lsSet(SAVE_KEY, JSON.stringify(toSave(s, content)));
    const label = autosaveDue(s, prev, readSlot(AUTO_KEY));
    if (label) lsSet(AUTO_KEY, JSON.stringify(makeSlot(s, content, label)));
  };
  // A save to go back to gives new luck from where it was made (DESIGN 8).
  const loadFrom = (key: string) => {
    const slot = readSlot(key);
    if (!slot) return;
    try {
      const out = loadSlot(slot, content);
      lsSet(key, JSON.stringify(out.slot));
      commit(out.state, out.state); setTab('story');
      setNote(`Loaded: ${slot.label}. The luck from here is new.`);
    } catch (e) { setNote(`That save did not load: ${(e as Error).message}`); }
  };
  const slotList = () => [['Autosave', AUTO_KEY] as const, ...SLOT_KEYS.map((k, i) => [`Slot ${i + 1}`, k] as const)]
    .map(([name, key]) => ({ name, key, slot: readSlot(key) }));
  const newSeed = () => (Math.random() * 2 ** 31) >>> 0;
  const [draft, setDraft] = useState<{ start: string; seed: number; looks: Looks } | null>(null); // the man being made
  const [edit, setEdit] = useState(false); // changing his hair or beard, in service
  const open = (start: string) => { const seed = newSeed(); setDraft({ start, seed, looks: rollLooks(seed, start) }); window.scrollTo(0, 0); };
  const begin = (d: { start: string; seed: number; looks: Looks }) => { commit(newGame(content, { start: d.start, seed: d.seed, name: 'Marcus', looks: d.looks }), null); setDraft(null); setTab('story'); window.scrollTo(0, 0); };
  // looks are not an answer: they are saved with the game, and the career never hears of them
  const relook = (looks: Looks) => { if (!state) return; const s = { ...state, looks }; setState(s); lsSet(SAVE_KEY, JSON.stringify(toSave(s, content))); };

  // The playtest page: pick a man, pick a point; a bot plays him there, then the game is yours.
  if (pt) {
    const man = who ?? PREMADES[0]!;
    const go = (id: string, label: string) => {
      setNote(`Getting ${man.name} to: ${label}...`);
      setTimeout(() => {
        const out = jumpTo(content, id, man);
        if (!out) { setNote(`${man.name} never lived to reach "${label}" in 25 tries, or his play style never goes there. Try another man.`); return; }
        commit(out.state, null); setPt(false); setTab('story');
        setNote(`Playtest: ${whoLine(content, man)}. A bot played him to "${label}"${out.tries > 1 ? ` (the first ${out.tries - 1} of him died on the way)` : ''}; from here it is yours. See Section and Soldier for what he is.`);
      }, 30);
    };
    const groups = [...new Set(JUMPS.map((j) => j.group))];
    return (
      <main class="panel playtest"><div class="leaf">
        {note && <p class="banner">{note} <button onClick={() => setNote(null)}>OK</button></p>}
        <h2>Playtest</h2>
        <p class="hint">Start at a chosen part of the story. A bot plays the way there in the man's style; from the point you pick, you play. It replaces the game in progress; the save slots are kept.</p>
        <section class="block"><h3>Who</h3><div class="stack">
          <button data-act="pt-roll" aria-pressed={!!who && !who.premade} onClick={() => setWho(rollWho(content))}>
            <strong>Roll a new man</strong><br /><small>{who && !who.premade ? whoLine(content, who) : 'A background, a play style and luck, at random.'}</small></button>
          {PREMADES.map((w) => <button data-act={`pt-who-${w.premade}`} aria-pressed={man.premade === w.premade} onClick={() => setWho(w)}>
            <strong>{w.name}</strong><br /><small>{whoLine(content, w).slice(w.name.length + 2)}</small></button>)}
        </div></section>
        {groups.map((g) => <section class="block"><h3>{g}</h3><div class="stack">
          {JUMPS.filter((j) => j.group === g).map((j) => <button data-act={`pt-${j.id}`} onClick={() => go(j.id, j.label)}>{j.label}</button>)}
        </div></section>)}
        <div class="stack"><button data-act="pt-back" onClick={() => { setPt(false); setNote(null); }}>Back</button></div>
      </div></main>
    );
  }

  if (!state && draft) {
    const set = (looks: Looks) => setDraft({ ...draft, looks });
    const note = beardNote(draft.looks, RECRUIT.age);
    return (
      <main class="panel editor"><div class="leaf">
        <h2>{content.starts[draft.start]!.label}</h2>
        <div class="maker">
          <Portrait looks={draft.looks} life={RECRUIT} scale={1.5} alt="The recruit at seventeen, in a plain tunic" />
          <div class="years">{[17, 30, 44].map((y) => <figure><Portrait looks={draft.looks} life={y === 17 ? RECRUIT : laterAt(y)} face scale={1.75} alt={`His face at ${y}`} /><figcaption>At {y}</figcaption></figure>)}</div>
        </div>
        <PartRows parts={PART_LIST} looks={draft.looks} set={set} />
        <p class="hint">{note ? `${note} ` : ''}Looks change nothing but the picture. He ages as the years pass, and his hair and beard can be changed later, on the Soldier page.</p>
        <div class="stack">
          <button class="primary" data-act="enlist" onClick={() => begin(draft)}>Enlist</button>
          <button data-act="reroll" onClick={() => set(rollLooks(newSeed(), draft.start))}>Another face</button>
          <button data-act="editor-back" onClick={() => setDraft(null)}>Back</button>
        </div>
      </div></main>
    );
  }

  if (!state) {
    const { state: saved, why } = load(content);
    return (
      <main class="title leaf">
        <Art k="title" alt="A legionary on a ridge at dawn, the legion's column marching down the valley below" />
        <div class="ansata" aria-label="Legio XIIII Gemina">LEG<i>·</i>XIIII<i>·</i>GEMINA</div>
        <h1>{content.config.title}</h1>
        <p class="years">AD XLIII – LXIX</p>
        <p class="lede">{document.querySelector('meta[name="description"]')?.getAttribute('content')}</p>
        {!STORAGE_OK && <p class="warn">This browser is refusing to store anything for this page, so progress will not be kept. Menu &gt; Save code still works.</p>}
        {why && <p class="warn">Your last game cannot be continued: {why}.</p>}
        <div class="stack">
          {saved && <button class="primary" data-act="continue" onClick={() => setState(saved)}>Continue</button>}
          {slotList().filter((x) => x.slot).map((x) => (
            <button data-act={`load-${x.key.split('.')[1]}`} onClick={() => loadFrom(x.key)}>Load {x.name.toLowerCase()}<br /><small>{x.slot!.label}</small></button>
          ))}
          {startsOf(content).map((id, i) => (
            <button class={!saved && i === 0 ? 'primary' : ''} data-act={i === 0 ? 'new' : `new-${id}`} onClick={() => open(id)}>
              <strong>{content.starts[id]!.label}</strong><br /><small>{content.starts[id]!.summary}</small>
            </button>
          ))}
          {PLAYTEST_MENU && <button data-act="playtest" onClick={() => setPt(true)}><strong>Playtest</strong><br /><small>Start at a chosen part of the story, with a rolled or a premade man.</small></button>}
        </div>
      </main>
    );
  }

  const v: SceneView = view(content, state);
  const sh = sheet(state);
  const pages = v.text.split(/^\s*\[break\]\s*$/m).map((t) => t.trim()).filter(Boolean);
  const last = page >= pages.length - 1;
  // on a fight's screens the battle strip takes the scene art's place, at the top, above what the
  // last answer did, so it plays where the eye starts (FRAME-battle-strip)
  const me = portrayalOf(state), pic = artFor(state), pack = packOf(state);
  const clip = strip && !(pic?.first) ? stripFor(state, !!v.outcome) : null;
  const fight = clip && { ...clip, me: smallOf(me.looks, me.life) };
  const act = (id: string) => {
    try { commit(choose(content, state, id).state); window.scrollTo(0, 0); } catch (e) { setNote((e as Error).message); }
  };
  return (
    <>
      <header class="hud"><button class="face" data-act="face" aria-label="Your soldier" onClick={() => { setTab('soldier'); window.scrollTo(0, 0); }}><Portrait looks={me.looks} life={me.life} face alt="" /></button><span class="turn">{v.date}</span><span>{v.title}</span></header>
      {note && <p class="banner">{note} <button onClick={() => setNote(null)}>OK</button></p>}
      <main class="panel">
        {tab === 'story' && <div class="leaf" key={`${state.scene}:${state.journal.length}:${page}`}>
          {page === 0 && fight && <Strip strip={fight} />}
          {v.card && page === 0 && <section class="card"><h2>{v.card.title}</h2>{v.card.subtitle && <p>{v.card.subtitle}</p>}{v.card.epigraph && <p class="hint">{v.card.epigraph}</p>}</section>}
          {v.outcome && (v.outcome.text || v.outcome.changes.length > 0) && page === 0 && <section class="outcome">
            {v.outcome.text && paras(v.outcome.text)}
            {v.outcome.changes.length > 0 && <ul class="told">{v.outcome.changes.map((c) => <li class={tone(c)}>{rich(c)}</li>)}</ul>}
          </section>}
          {page === 0 && pack.fresh.length > 0 && <p class="hint">You keep something: <em>{pack.fresh.join('; ')}</em>. It is on the Soldier page.</p>}
          {v.cause && <p class="hint">Because: {v.cause.text}</p>}
          {page === 0 && !fight && <Art k={pic?.key ?? content.scenes[state.scene]?.art} alt={pic?.alt ?? ''} />}
          <h2>{v.title}</h2>
          {paras(pages[Math.min(page, pages.length - 1)] ?? '')}
          {v.ended
            ? <>{(content.registry.endings[v.ended.ending]?.label ?? 'The end') !== v.title && <h2>{content.registry.endings[v.ended.ending]?.label ?? 'The end'}</h2>}{v.ended.cause && <p>{v.ended.cause}</p>}
                <div class="then-now">
                  <figure><Portrait looks={me.looks} life={RECRUIT} scale={1.25} alt="The recruit he was" /><figcaption>AD 42</figcaption></figure>
                  <figure><Portrait looks={me.looks} life={me.life} scale={1.25} alt={me.caption} /><figcaption>AD {me.year}</figcaption></figure>
                </div>
                <PackGrid items={pack.items} />
                {sh.record && blocks(sh.record)}
                <button class="primary" data-act="new" onClick={() => setState(null)}>Play again</button></>
            : !last
              ? <div class="stack"><button data-action="continue" onClick={() => setPage(page + 1)}>Continue ({page + 1} / {pages.length})</button></div>
              : <div class="stack">{v.deadEnd && <p class="warn">No choice is open here: this is a content bug. Menu &gt; Save code, and send it with a note.</p>}
                  {v.choices.map((c, i) => (
                    <button data-action={c.id} disabled={!c.available} class={c.lethal ? 'danger' : ''} onClick={() => act(c.id)}>
                      <span class="nr" aria-hidden="true">{ROMAN[i] ?? i + 1}</span>{c.text}
                      {c.band && <small> · {c.band}{c.test ? `, ${c.test}` : ''}</small>}
                      {c.warn && <><br /><small class="warn">{c.warn}</small></>}
                      {!c.available && c.lockReason && <><br /><small>{c.lockReason}</small></>}
                      {c.available && c.stakes.length > 0 && <><br /><small class="hint">{c.stakes.join(' · ')}</small></>}
                    </button>
                  ))}</div>}
        </div>}
        {tab === 'section' && <div class="leaf" key="section">{blocks(sh.section)}</div>}
        {tab === 'soldier' && <div class="leaf" key="soldier">
          <figure class="stand"><Portrait looks={me.looks} life={me.life} scale={1.75} alt={me.caption} /><figcaption>{me.caption}</figcaption></figure>
          {edit ? <><PartRows parts={LATER_PARTS} looks={me.looks} set={relook} />{me.beardNote && <p class="hint">{me.beardNote}</p>}</> : null}
          <div class="stack"><button data-act="barber" aria-expanded={edit} onClick={() => setEdit(!edit)}>{edit ? 'Done' : 'Change his hair or beard'}</button></div>
          <PackGrid items={pack.items} />
          {blocks(sh.soldier)}</div>}
        {tab === 'home' && <div class="leaf" key="home">{blocks(sh.home)}</div>}
        {tab === 'journal' && <div class="leaf" key="journal"><h2>Journal</h2>{state.journal.length
          ? <ol class="journal">{[...state.journal].reverse().map((j) => <li><strong>{j.sceneTitle ?? j.scene}</strong>: {j.choice}{j.changes.length > 0 && <small> ({rich(j.changes.join(' · '))})</small>}</li>)}</ol>
          : <p class="empty">Empty so far: every choice you make is written here.</p>}</div>}
        {tab === 'menu' && <div class="leaf" key="menu"><h2>Menu</h2><div class="stack">
          {slotList().map((x) => x.key === AUTO_KEY
            ? <button data-act="load-auto" disabled={!x.slot} onClick={() => loadFrom(x.key)}>Load the autosave<br /><small>{x.slot ? x.slot.label : 'None yet: one is made at each season and before each fight.'}</small></button>
            : <div class="row">
                <button data-act={`save-${x.key.split('.')[1]}`} onClick={() => { lsSet(x.key, JSON.stringify(makeSlot(state, content, `${v.date}: ${v.title}`))); setSlotsSeen((n) => n + 1); setNote(`Saved to ${x.name.toLowerCase()}.`); }}>Save to {x.name.toLowerCase()}</button>
                <button data-act={`load-${x.key.split('.')[1]}`} disabled={!x.slot} onClick={() => loadFrom(x.key)}>Load<br /><small>{x.slot ? x.slot.label : 'empty'}</small></button>
              </div>)}
          <button data-act="file" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(toSave(state, content))], { type: 'application/json' })); a.download = 'martial-victorious-save.json'; a.click(); }}>Save to a file</button>
          <button data-act="code" onClick={async () => { const c = await encodeSaveCode(toSave(state, content)); try { await navigator.clipboard.writeText(c); setNote('Save code copied.'); } catch { setNote(c); } }}>Save code (copy)</button>
          <button data-act="load-code" onClick={async () => { const t = prompt('Paste a save code'); if (!t) return; try { commit(fromSave(await decodeSaveCode(t.trim()), content).state); setTab('story'); } catch (e) { setNote(`That code did not load: ${(e as Error).message}`); } }}>Load a save code</button>
          {PLAYTEST_MENU && <button data-act="playtest" onClick={() => { setPt(true); setNote(null); }}>Playtest: start at a chosen part of the story</button>}
          <button data-act="quit" onClick={() => setState(null)}>Back to the title</button></div>
          <section class="block look"><h3>The screen</h3>
            <div class="seg" role="group" aria-label="The screen">
              {LOOKS.map(([k, name]) => <button data-act={`look-${k}`} aria-pressed={look === k} onClick={() => { setLook(k); setLookState(k); }}>{name}</button>)}
            </div>
            <p class="hint">Night is the same game by lamplight. Device follows the phone's own day and night setting.</p>
            <div class="seg two" role="group" aria-label="The battle strip">
              {([[true, 'Soldiers on'], [false, 'Soldiers off']] as const).map(([on, name]) => <button data-act={`strip-${on ? 'on' : 'off'}`} aria-pressed={strip === on} onClick={() => { setStripOn(on); setStrip(on); }}>{name}</button>)}
            </div>
            <p class="hint">In a fight, small soldiers above the words act out each exchange. A phone set to reduce motion shows them still.</p>
          </section>
          <p class="hint">Saves live in this browser on this device. Loading a save gives new luck from where it was made; Continue on the title picks up exactly where you left. A save code moves a game to another device.</p></div>}
      </main>
      <nav class="tabs">
        {(Object.keys(TAB_NAMES) as Tab[]).map((t) => <button data-tab={t} class={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{TAB_NAMES[t]}</button>)}
      </nav>
    </>
  );
}
