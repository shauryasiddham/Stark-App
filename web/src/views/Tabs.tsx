import { useRef, useState } from 'react';
import { ArrowRight, Atom, Banknote, Bell, Box, Brain, Check, ChevronRight, EyeOff, History, Lightbulb, MessageCircle, Palette, Play, Settings2, Trash2 } from 'lucide-react';
import { AREAS, type Area, type Topic } from '../data/types';
import { TOPICS, byId } from '../data/topics';
import { THEMES } from '../data/themes';
import { addDays, asDate, dayKey } from '../lib/dates';
import { best, dueList, fresh, illusion, niceDate, parse, roll, streak, times, todays, EVERY, type Nag, type State } from '../lib/logic';
import { native } from '../lib/native';
import { useStore } from '../lib/store';
import { Scene } from './Scene';
import { FlameChip, Mark, Week } from './bits';

export const AREA_ICON: Record<Area, typeof Box> = { things: Box, living: Atom, society: Banknote, ideas: Brain };
const hue = (a: Area) => ({ '--hue': AREAS[a].hue }) as React.CSSProperties;
export interface Nav { start(id: string): void; open(id: string, recall?: boolean): void; settings(): void; themes(): void }

export function Today({ nav }: { nav: Nav }) {
  const { s, today } = useStore();
  const h = new Date().getHours(), hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const did = Object.keys(s.done).filter((id) => s.done[id].date === today), due = dueList(s, today), isDone = s.days[today] === 'done';
  const t = todays(s), again = !!s.done[t.id] && !s.draft, last = did.at(-1), show = isDone && last && !s.draft ? byId[last] : t, seen = !!s.done[show.id] && !s.draft;
  const A = AREA_ICON[show.area];
  return (
    <div className="page">
      <div className="row between"><div className="brand"><Mark /><b>Stark</b></div><div className="row" style={{ gap: 4 }}><button className="icon-btn" aria-label="Themes" onClick={nav.themes}><Palette /></button><FlameChip s={s} today={today} /></div></div>
      <p className="eyebrow" style={{ marginTop: 26 }}>{hello} · {asDate(today).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h1 className="display">{isDone && !s.draft ? <>Today, you got <em>a bit harder to fool.</em></> : again ? <>You’ve done all thirty. <em>Do they still hold?</em></> : <>Do you know <em>{t.ask}?</em></>}</h1>
      <div className={`card hero ${seen ? '' : 'veiled'}`}>
        <div style={{ position: 'relative' }}>
          <Scene key={show.id} id={show.id} cam={show.steps[0].cam} set={show.steps[0].set} still label={seen ? show.name : 'A hidden 3D model'} />
          {!seen && <div className="veil"><span><EyeOff />Explain it first, then look inside</span></div>}
        </div>
        <div className="body">
          <span className="chip"><A size={15} style={{ color: AREAS[show.area].hue }} />{AREAS[show.area].name}</span>
          <p className="lede" style={{ margin: '12px 0 18px' }}>{seen ? `You covered ${show.ask}. Turn the model, test yourself, or ask Claude something harder.` : show.hook}</p>
          {seen ? <button className="btn primary wide" onClick={() => nav.open(show.id)}>Play with the model<ArrowRight /></button> : <button className="btn primary wide" onClick={() => nav.start(t.id)}><Play fill="currentColor" />{s.draft ? 'Carry on' : 'Start, about 5 minutes'}</button>}
          {isDone && !s.draft && !again && <button className="btn ghost wide" style={{ marginTop: 6 }} onClick={() => nav.start(t.id)}>One more: {t.name}</button>}
        </div>
      </div>
      {!!due.length && <button className="card row mt" style={{ display: 'flex' }} onClick={() => nav.open(due[0].id, true)}><span className="tile"><History /></span><span className="grow"><b className="h3">{due.length === 1 ? 'One to remember' : `${due.length} to remember`}</b><span className="small soft" style={{ display: 'block' }}>Can you still explain {due[0].ask}?</span></span><ChevronRight className="muted" /></button>}
      <div className="card mt"><Week s={s} today={today} /><p className="small muted" style={{ marginTop: 13, textAlign: 'center' }}>{s.freezes ? `${s.freezes} streak freeze${s.freezes > 1 ? 's' : ''} ready. Miss a day and you’re covered.` : 'No streak freezes. Seven days in a row earns one.'}</p></div>
    </div>
  );
}

export function Library({ nav }: { nav: Nav }) {
  const { s } = useStore();
  const [f, setF] = useState<Area | 'all'>('all');
  const [q, setQ] = useState(''), words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = TOPICS.filter((t) => (f === 'all' || t.area === f) && words.every((w) => `${t.name} ${t.ask} ${t.hook}`.toLowerCase().includes(w))), n = Object.keys(s.done).length;
  const row = (t: Topic) => {
    const d = s.done[t.id], gap = d ? d.before - d.after : 0;
    return (
      <button key={t.id} className="card topic" style={{ ...hue(t.area), display: 'flex', padding: '15px 16px 15px 12px' }} onClick={() => (d ? nav.open(t.id) : nav.start(t.id))}>
        <span className="n">{TOPICS.indexOf(t) + 1}</span>
        <span className="grow"><b className="h3">{t.name}</b><span className="small soft" style={{ display: 'block' }}>{d ? `You thought ${d.before}, really ${d.after}${gap > 2 ? '. Big gap' : ''}` : t.hook}</span></span>
        {d ? <span className="tick on" role="img" aria-label="Done"><Check strokeWidth={3} /></span> : <ChevronRight size={20} className="muted" />}
      </button>
    );
  };
  return (
    <div className="page">
      <p className="eyebrow">Library · {n} of {TOPICS.length}</p>
      <h1 className="display">How things <em>actually work.</em></h1>
      <div className="seg" style={{ margin: 0, padding: 0 }} role="group" aria-label="Filter">{(['all', 'things', 'living', 'society', 'ideas'] as const).map((a) => <button key={a} aria-pressed={f === a} className={f === a ? 'on' : ''} onClick={() => setF(a)}>{a === 'all' ? 'All' : AREAS[a].short}</button>)}</div>
      <input type="search" className="find" aria-label="Search topics" placeholder="Search topics" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="stack" style={{ gap: 10 }}>{list.map(row)}{!list.length && <p className="soft" style={{ padding: '18px 4px' }}>Nothing matches “{q}”{f !== 'all' && ` in ${AREAS[f].short}`}.</p>}</div>
    </div>
  );
}

export function Workshop({ nav }: { nav: Nav }) {
  const { s, update } = useStore();
  const [gone, setGone] = useState<{ i: number; idea: State['ideas'][0] } | null>(null);
  return (
    <div className="page">
      <p className="eyebrow">Workshop</p>
      <h1 className="display">Things you could <em>make better.</em></h1>
      <p className="lede">Every topic ends by asking what you’d improve. Your answers collect here.</p>
      {gone && <div className="note row between mt"><span>Idea deleted</span><button className="btn sm" onClick={() => { update((x) => ({ ...x, ideas: [...x.ideas.slice(0, gone.i), gone.idea, ...x.ideas.slice(gone.i)] })); setGone(null); }}>Undo</button></div>}
      <div className="stack mt">
        {s.ideas.map((x, i) => (
          <article key={`${x.topic}${x.date}${i}`} className="card">
            <div className="row between"><button className="chip" onClick={() => nav.open(x.topic)}><Lightbulb size={14} style={{ color: 'var(--accent)' }} />{byId[x.topic].name} · {niceDate(x.date)}</button><button className="icon-btn" aria-label="Delete this idea" style={{ margin: '-8px -10px -8px 0' }} onClick={() => { setGone({ i, idea: x }); update((y) => ({ ...y, ideas: y.ideas.filter((_, n) => n !== i) })); }}><Trash2 style={{ width: 18 }} /></button></div>
            <p style={{ marginTop: 11, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text' }}>{x.text}</p>
          </article>
        ))}
        {!s.ideas.length && !gone && <div className="card" style={{ textAlign: 'center', padding: '38px 24px' }}><Lightbulb size={30} style={{ color: 'var(--accent)' }} /><h2 className="h3" style={{ margin: '10px 0 5px' }}>Empty bench</h2><p className="soft">Finish today’s topic and write one rough idea. It doesn’t have to be good.</p></div>}
      </div>
    </div>
  );
}

export function You({ nav }: { nav: Nav }) {
  const { s, today } = useStore();
  const all = TOPICS.filter((t) => s.done[t.id]).sort((a, b) => s.done[b.id].date.localeCompare(s.done[a.id].date)), gap = illusion(s), now = streak(s.days, today);
  const start = addDays(today, -((asDate(today).getDay() + 6) % 7) - 28), x = (n: number) => `${((n - 1) / 6) * 100}%`, quiz = all.filter((t) => s.done[t.id].quiz).length;
  return (
    <div className="page">
      <div className="row between"><p className="eyebrow">You</p><button className="icon-btn" aria-label="Settings" style={{ margin: '-12px -10px' }} onClick={nav.settings}><Settings2 /></button></div>
      <h1 className="display">{!all.length ? <>You don’t know what you <em>don’t know. Yet.</em></> : gap >= 0.5 ? <>You overrate yourself by <em>{gap.toFixed(1)} points.</em></> : gap > -0.5 ? <>You know <em>what you know.</em></> : <>You <em>underrate</em> yourself by {(-gap).toFixed(1)}.</>}</h1>
      <div className="stats">
        <div className="card stat"><div className="num">{now}</div><span>day streak</span></div>
        <div className="card stat"><div className="num">{best(s.days)}</div><span>best streak</span></div>
        <div className="card stat"><div className="num">{all.length}</div><span>of {TOPICS.length} topics</span></div>
      </div>
      <section className="card mt">
        <h2 className="h3">Last five weeks</h2>
        <div className="cal" style={{ marginTop: 13 }}>{Array.from({ length: 35 }, (_, i) => addDays(start, i)).map((k) => <i key={k} className={`${s.days[k] ?? ''} ${k === today ? 'now' : ''} ${k > today ? 'later' : ''}`} aria-label={`${niceDate(k)}${s.days[k] ? `, ${s.days[k]}` : ''}`}>{asDate(k).getDate()}</i>)}</div>
      </section>
      <section className="card mt">
        <h2 className="h3">The illusion, topic by topic</h2>
        {all.length ? <>
          <div className="key" style={{ margin: '9px 0 8px' }}><span><i className="was" />What you thought</span><span><i />What you really had</span></div>
          <div className="gap-row small muted" aria-hidden="true" style={{ minHeight: 20 }}><span /><span className="row between"><span>1 no idea</span><span>7 every step</span></span></div>
          {all.map((t) => { const d = s.done[t.id]; return <button key={t.id} className="gap-row" aria-label={`${t.name}: thought ${d.before}, really ${d.after}`} onClick={() => nav.open(t.id)}><span className="nm">{t.name}</span><span className="track" style={{ margin: '0 7px' }}><u style={{ left: x(Math.min(d.before, d.after)), width: `${(Math.abs(d.before - d.after) / 6) * 100}%` }} /><b className="was" style={{ left: x(d.before) }} /><b style={{ left: x(d.after) }} /></span></button>; })}
          <p className="small muted" style={{ marginTop: 10 }}>{all.length < 5 ? 'After about five topics, watch whether your first guesses move closer to the truth.' : `You got ${quiz} of ${all.length} “use it” questions right first time.`}</p>
        </> : <p className="soft" style={{ marginTop: 6 }}>Finish one topic, and you’ll see the distance between what you thought you knew and what you did.</p>}
      </section>
    </div>
  );
}

const Switch = ({ on, label, flip }: { on: boolean; label: string; flip(): void }) => <button className="switch" role="switch" aria-checked={on} aria-label={label} onClick={flip} />;

export function Reminders() {
  const { s, update, buzz } = useStore(), n = s.settings.nag, all = times(n), last = all.at(-1);
  const put = (x: Partial<Nag>) => update((o) => ({ ...o, settings: { ...o.settings, nag: { ...o.settings.nag, ...x } } }));
  return <>
    <div className="set"><div className="grow"><b>Keep reminding me</b><span>Until today’s topic is done, then silence</span></div><Switch on={n.on} label="Keep reminding me" flip={() => { buzz('tick'); put({ on: !n.on }); if (!n.on && native.alerts() !== 'on') native.askAlerts(); }} /></div>
    {n.on && <>
      <div className="set"><div className="grow"><b>Every</b></div><div className="seg" style={{ margin: 0, padding: 0 }} role="group" aria-label="Hours between reminders">{EVERY.map((h) => <button key={h} className={h === n.every ? 'on' : undefined} aria-pressed={h === n.every} aria-label={`Every ${h} hour${h > 1 ? 's' : ''}`} onClick={() => { buzz('tick'); put({ every: h }); }}>{h}h</button>)}</div></div>
      <div className="set"><div className="grow"><b>From</b></div><input className="time" type="time" aria-label="First reminder" value={n.from} onChange={(e) => e.target.value && put({ from: e.target.value })} /></div>
      <div className="set"><div className="grow"><b>Until</b></div><input className="time" type="time" aria-label="No reminders after" value={n.to} onChange={(e) => e.target.value && put({ to: e.target.value })} /></div>
      <p className="small muted" style={{ margin: '4px 0 6px' }}>{all.length === 1 ? `One reminder, at ${last}.` : `That’s ${all.slice(0, -1).join(', ')} and ${last}.`}</p>
    </>}
  </>;
}

/** Every theme, each drawn in its own colours and font. */
export function Themes() {
  const { s, dark, update, buzz } = useStore(), set = s.settings, now = dark ? set.night : set.day;
  const put = (x: Partial<State['settings']>) => { buzz('tick'); update((o) => ({ ...o, settings: { ...o.settings, ...x } })); };
  return <>
    <div className="themes">{THEMES.map((t) => (
      <button key={t.id} data-theme={t.id} data-dark={t.dark ? '' : undefined} className={`theme ${t.id === now ? 'on' : ''}`} aria-pressed={t.id === now}
        onClick={() => put({ [t.dark ? 'night' : 'day']: t.id, ...(t.dark !== dark ? { theme: t.dark ? 'dark' : 'light' } : {}) })}>
        <b>{t.name}</b><small>{t.about}</small><span className="bits"><u /><u /></span>{t.id === now && <span className="tick"><Check strokeWidth={3} /></span>}
      </button>
    ))}</div>
    <section className="card mt"><div className="set"><div className="grow"><b>Follow my phone</b><span>{THEMES.find((t) => t.id === set.day)!.name} by day, {THEMES.find((t) => t.id === set.night)!.name} in dark mode</span></div><Switch on={set.theme === 'system'} label="Follow my phone’s dark mode" flip={() => put({ theme: set.theme === 'system' ? (dark ? 'dark' : 'light') : 'system' })} /></div></section>
  </>;
}

export function ThemesPage() {
  return (
    <div className="view" style={{ paddingTop: 4 }}>
      <h1 className="display">Themes</h1>
      <p className="lede" style={{ marginBottom: 18 }}>Tap one to wear it. Your last light and last dark pick are remembered.</p>
      <Themes />
    </div>
  );
}

export function SettingsPage({ nav }: { nav: Nav }) {
  const { s, dark, update, buzz } = useStore();
  const [say, setSay] = useState(''), [sure, setSure] = useState<State | 'reset' | null>(null), file = useRef<HTMLInputElement>(null), alerts = native.alerts();
  const put = (x: Partial<State['settings']>) => { buzz('tick'); update((o) => ({ ...o, settings: { ...o.settings, ...x } })); };
  return (
    <div className="view" style={{ paddingTop: 4 }}>
      <h1 className="display">Settings</h1>
      <h2 className="eyebrow" style={{ margin: '8px 2px 9px' }}>Theme</h2>
      <button className="card row" style={{ display: 'flex' }} onClick={nav.themes}><span className="tile"><Palette /></span><span className="grow"><b className="h3">{THEMES.find((t) => t.id === (dark ? s.settings.night : s.settings.day))!.name}</b><span className="small soft" style={{ display: 'block' }}>{THEMES.length} to choose from. Also behind the palette on Today.</span></span><ChevronRight className="muted" /></button>
      <h2 className="eyebrow" style={{ margin: '26px 2px 9px' }}>Remind me</h2>
      <section className="card">
        {alerts !== 'on' && <button className="note warn row" style={{ width: '100%', marginBottom: 12 }} onClick={native.askAlerts}><Bell size={19} /><span className="grow">Notifications are off, so reminders can’t reach you. Tap to turn them on.</span></button>}
        <Reminders />
        <div className="set"><div className="grow"><b>Save my streak</b><span>One last nudge at 9pm, only if the day isn’t done</span></div><Switch on={s.settings.rescue} label="Save my streak" flip={() => put({ rescue: !s.settings.rescue })} /></div>
      </section>
      <h2 className="eyebrow" style={{ margin: '26px 2px 9px' }}>Claude</h2>
      <button className="card row" style={{ display: 'flex' }} onClick={() => native.claude('start', dark)}><span className="tile"><MessageCircle /></span><span className="grow"><b className="h3">Open your tutor</b><span className="small soft" style={{ display: 'block' }}>A private page in Claude that uses your own plan. Stark never sees your login.</span></span><ChevronRight className="muted" /></button>
      <h2 className="eyebrow" style={{ margin: '26px 2px 9px' }}>Feel</h2>
      <section className="card">
        <div className="set"><div className="grow"><b>Vibration</b><span>Small taps when you choose things</span></div><Switch on={s.settings.haptics} label="Vibration" flip={() => put({ haptics: !s.settings.haptics })} /></div>
      </section>
      <h2 className="eyebrow" style={{ margin: '26px 2px 9px' }}>Your data</h2>
      <section className="card">
        <p className="small soft">Everything stays on this phone. Save a copy before you switch phones.</p>
        <div className="row mt"><button className="btn sm grow" onClick={() => native.share(`stark-${dayKey()}.json`, JSON.stringify(s))}>Save a copy</button><button className="btn sm grow" onClick={() => file.current?.click()}>Bring one back</button></div>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; const x = parse(await f.text()); setSay(x ? '' : 'That isn’t a Stark copy, so nothing changed.'); if (x) setSure(x); }} />
        {say && <p className="note bad mt" role="status">{say}</p>}
        {sure ? <div className="note warn mt"><b>{sure === 'reset' ? 'Delete everything and start again?' : `Replace what’s here with this copy (${Object.keys(sure.done).length} topics)?`}</b><div className="row mt"><button className="btn sm grow" onClick={() => setSure(null)}>Cancel</button><button className="btn sm grow primary" onClick={() => { const x = sure === 'reset' ? { ...fresh(), ready: true, settings: s.settings } : roll({ ...sure, ready: true }); update(() => x); setSure(null); }}>{sure === 'reset' ? 'Delete' : 'Replace'}</button></div></div> : <button className="btn ghost sm wide" style={{ marginTop: 8, color: 'var(--bad)' }} onClick={() => setSure('reset')}>Start again from zero</button>}
      </section>
      <p className="small muted" style={{ margin: '24px 4px', textAlign: 'center' }}>Stark {native.version()} · The method comes from Rozenblit and Keil’s 2002 study of the illusion of explanatory depth.</p>
    </div>
  );
}
