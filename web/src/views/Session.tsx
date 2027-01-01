import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Flame, MessageCircle, Sparkles, X } from 'lucide-react';
import { answerOrder, byId } from '../data/topics';
import { STAGES, draft as blank, finish, nudge, streak, type Draft } from '../lib/logic';
import { native } from '../lib/native';
import { useStore } from '../lib/store';
import { Controls, Scene, type Api } from './Scene';
import { Rich, Week } from './bits';

const LEVELS = ['', 'No idea', 'I know what it’s for', 'I know a part or two', 'I get the gist', 'I know most steps', 'I’d only miss a detail', 'I could build one'];

function Scale({ value, onPick }: { value: number; onPick(n: number): void }) {
  return (
    <>
      <div className="scale" role="radiogroup" aria-label="From 1, no idea, to 7, every step">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => <button key={n} role="radio" aria-checked={n === value} aria-label={`${n}: ${LEVELS[n]}`} className={n === value ? 'on' : n < value ? 'in' : ''} onClick={() => onPick(n)}>{n}</button>)}
      </div>
      <p className="soft mt" style={{ textAlign: 'center', minHeight: 26 }} aria-live="polite">{value ? LEVELS[value] : 'Tap a number'}</p>
    </>
  );
}

export function Session({ id, onClose, onNext }: { id: string; onClose(): void; onNext(): void }) {
  const { s, today, dark, update, buzz } = useStore();
  const t = byId[id];
  const [d, setD] = useState<Draft>(() => (s.draft?.id === id ? s.draft : blank(id)));
  const [api, setApi] = useState<Api | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const at = STAGES.indexOf(d.stage), put = (x: Partial<Draft>) => setD((o) => ({ ...o, ...x }));
  const go = (n: number) => { buzz('tick'); put({ stage: STAGES[at + n] }); };
  const step = t.steps[d.step];

  // keep unfinished work, so leaving halfway loses nothing
  useEffect(() => {
    if (d.stage === 'done' || (d.stage === 'rate' && !d.before)) return;
    const h = setTimeout(() => update((x) => ({ ...x, draft: d })), 250);
    return () => clearTimeout(h);
  }, [d, update]);
  useEffect(() => void view.current?.scrollTo(0, 0), [d.stage, d.step]);

  const back = () => {
    if (d.stage === 'done' || at === 0) return onClose();
    if (d.stage === 'explore' && d.step > 0) return put({ step: d.step - 1 });
    // once you've seen how it works, you can't go back and improve your first answer
    if (d.stage === 'explore') return onClose();
    put({ stage: STAGES[at - 1] });
  };
  useEffect(() => { backStack.fn = back; return () => { if (backStack.fn === back) backStack.fn = null; }; });
  const close = () => { if (d.stage !== 'done' && d.before) update((x) => ({ ...x, draft: d })); onClose(); };
  const claude = (check = false) => {
    if (check) native.copy(`Stark check: ${t.name}\n\n${d.text.trim()}`);
    native.claude(`${check ? 'check' : 'topic'}-${id}`, dark);
  };
  const end = () => { buzz('good'); update((x) => finish(x, d)); put({ stage: 'done' }); };

  const ask = at >= 2 && d.stage !== 'done' && <button className="ask" onClick={() => claude()}><MessageCircle />Ask</button>;
  const gap = d.before - d.after;
  return (
    <div className="session" role="dialog" aria-modal="true" aria-label={t.name}>
      <div className="bar">
        <button className="icon-btn" aria-label="Close. Your progress is saved" onClick={close}><X /></button>
        <ol aria-label={`Step ${Math.min(at + 1, 7)} of 7`}>{STAGES.slice(0, 7).map((x, i) => <li key={x} className={i <= at ? 'on' : ''} />)}</ol>
        {ask || <span style={{ width: 44 }} />}
      </div>

      {d.stage === 'rate' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">First, a guess</p>
          <h1 className="display">How well do you understand <em>{t.ask}?</em></h1>
          <p className="lede">Answer quickly, from your gut. Don’t work it out yet.</p>
          <div style={{ height: 34 }} />
          <Scale value={d.before} onPick={(n) => { buzz('tick'); put({ before: n }); }} />
        </div>
        <div className="foot"><button className="btn primary wide" disabled={!d.before} onClick={() => go(1)}>Prove it<ArrowRight /></button></div>
      </>}

      {d.stage === 'explain' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">You said {d.before} out of 7</p>
          <h1 className="display sm">Now explain <em>{t.ask}.</em></h1>
          <p className="soft">{t.nudge}</p>
          <textarea id="explain" className="field mt" rows={7} autoFocus aria-label="Your explanation" placeholder="Every step, in your own words. Use your keyboard’s mic if you’d rather talk." value={d.text} onChange={(e) => put({ text: e.target.value })} />
          <p className="small soft" style={{ marginTop: 10 }} aria-live="polite">{nudge(d.text)}</p>
        </div>
        <div className="foot"><button className="btn primary wide" onClick={() => go(1)}>{d.text.trim() ? 'Show me how it really works' : 'I can’t. Show me'}<ArrowRight /></button></div>
      </>}

      {d.stage === 'explore' && <div className="explore">
        <Scene id={t.id} cam={step.cam} set={step.set} label={`3D model: ${t.name}`} onControls={setApi} />
        <div className="panel" ref={view}>
          <div key={d.step} style={{ animation: 'rise .35s var(--ease)' }}>
            <p className="eyebrow">{d.step + 1} of {t.steps.length}</p>
            <h2 className="h2" style={{ margin: '3px 0 7px' }}>{step.t}</h2>
            <p className="prose soft"><Rich>{step.x}</Rich></p>
          </div>
          {api && !!api.controls.length && <div className="card mt" style={{ padding: '8px 16px 12px' }}><Controls api={api} /></div>}
          {d.step === t.steps.length - 1 && t.fine && <p className="small muted mt">{t.fine}</p>}
        </div>
        <div className="foot">
          <button className="btn" aria-label="Previous step" disabled={!d.step} onClick={() => { buzz('tick'); put({ step: d.step - 1 }); }}><ArrowLeft /></button>
          <button className="btn primary" onClick={() => (d.step < t.steps.length - 1 ? (buzz('tick'), put({ step: d.step + 1 })) : go(1))}>{d.step < t.steps.length - 1 ? 'Next' : 'Compare with mine'}<ArrowRight /></button>
        </div>
      </div>}

      {d.stage === 'compare' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">What you wrote</p>
          <p className="quote" style={{ margin: '8px 0 0' }}>{d.text.trim() || 'Nothing, and that’s honest.'}</p>
          <h1 className="display sm mt-l">Which of these did you <em>actually say?</em></h1>
          <p className="soft">Be strict. “I meant that” doesn’t count.</p>
          <ul className="card pts mt" style={{ padding: '4px 16px' }}>
            {t.points.map((p, i) => { const on = d.ticks.includes(i); return <li key={p}><button role="checkbox" aria-checked={on} onClick={() => { buzz('tick'); put({ ticks: on ? d.ticks.filter((x) => x !== i) : [...d.ticks, i] }); }}><span className={`tick ${on ? 'on' : ''}`}><Check strokeWidth={3} /></span><span>{p}</span></button></li>; })}
          </ul>
          {d.text.trim() && <div className="note mt"><b>Not sure you’re being fair?</b><p className="small soft" style={{ margin: '3px 0 11px' }}>Your explanation gets copied. In Claude, hold the box and tap Paste.</p><button className="btn sm" onClick={() => claude(true)}><Sparkles />Have Claude mark it</button></div>}
        </div>
        <div className="foot"><button className="btn primary wide" onClick={() => go(1)}>I had {d.ticks.length} of {t.points.length}<ArrowRight /></button></div>
      </>}

      {d.stage === 'rerate' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">You had {d.ticks.length} of {t.points.length} steps</p>
          <h1 className="display">So how well did you understand it <em>before today?</em></h1>
          <p className="lede">Not now. Back when you gave yourself a {d.before}.</p>
          <div style={{ height: 34 }} />
          <Scale value={d.after} onPick={(n) => { buzz('tick'); put({ after: n }); }} />
        </div>
        <div className="foot"><button className="btn primary wide" disabled={!d.after} onClick={() => go(1)}>Be honest, then continue<ArrowRight /></button></div>
      </>}

      {d.stage === 'quiz' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">Use it on something new</p>
          <h1 className="h2" style={{ margin: '8px 0 20px', fontSize: 26 }}>{t.quiz.q}</h1>
          <div className="stack">
            {answerOrder(t).map((i, n) => { const open = d.pick >= 0, right = i === t.quiz.right; return <button key={i} disabled={open} className={`opt ${open ? (right ? 'right' : i === d.pick ? 'wrong' : 'rest') : ''}`} onClick={() => { buzz(right ? 'good' : 'bad'); put({ pick: i }); }}><i>{open && right ? <Check strokeWidth={3} /> : open && i === d.pick ? <X strokeWidth={3} /> : 'ABCD'[n]}</i><span>{t.quiz.a[i]}</span></button>; })}
          </div>
          {d.pick >= 0 && <div className={`note mt ${d.pick === t.quiz.right ? 'good' : 'bad'}`} role="status"><b>{d.pick === t.quiz.right ? 'Right.' : 'Not quite.'}</b> {t.quiz.why}</div>}
        </div>
        <div className="foot"><button className="btn primary wide" disabled={d.pick < 0} onClick={() => go(1)}>Continue<ArrowRight /></button></div>
      </>}

      {d.stage === 'build' && <>
        <div className="view" ref={view}>
          <p className="eyebrow">The workshop</p>
          <h1 className="display sm">You know how it works. <em>Make it better.</em></h1>
          <p className="soft">{t.build}</p>
          <textarea id="idea" className="field mt" rows={6} aria-label="Your idea" placeholder="Rough is fine. Bad ideas lead to good ones." value={d.idea} onChange={(e) => put({ idea: e.target.value })} />
        </div>
        <div className="foot"><button className="btn primary wide" onClick={end}>{d.idea.trim() ? 'Save it and finish' : 'Finish without an idea'}<Check /></button></div>
      </>}

      {d.stage === 'done' && <>
        <div className="view" ref={view}>
          <div className="burst" style={{ display: 'grid', justifyItems: 'center', gap: 2, padding: '10px 0 20px', color: 'var(--accent)' }}><Flame size={54} fill="color-mix(in oklab, var(--accent) 25%, transparent)" strokeWidth={1.6} /><span className="num" style={{ fontSize: 50, lineHeight: 1.1, color: 'var(--ink)' }}>{streak(s.days, today)}</span><span className="soft">{streak(s.days, today) === 1 ? 'day. It starts here' : 'days in a row'}</span></div>
          <div className="card"><Week s={s} today={today} /></div>
          <div className="card mt">
            <p className="eyebrow" style={{ textAlign: 'center' }}>Your illusion today</p>
            <div className="duo" style={{ margin: '14px 0 12px' }}><div><div className="num">{d.before}</div><span>you thought</span></div><ArrowRight size={26} /><div><div className="num" style={{ color: 'var(--accent)' }}>{d.after}</div><span>you really had</span></div></div>
            <p className="soft" style={{ textAlign: 'center' }}>{gap > 2 ? 'A big gap. That’s the illusion of explanatory depth, and you just caught it.' : gap > 0 ? 'A gap, and now you can see it. Most people never check.' : gap === 0 ? 'No gap. You knew exactly how much you knew, which is rare.' : 'You knew more than you thought. That’s worth noticing too.'}</p>
          </div>
          <p className="small muted mt" style={{ textAlign: 'center' }}>It comes back in 3 days, to see if it stuck.</p>
        </div>
        <div className="foot"><button className="btn primary wide" onClick={onClose}>Done for today</button><div className="row"><button className="btn grow" onClick={() => claude()}><MessageCircle />Ask Claude</button><button className="btn grow" onClick={onNext}>One more</button></div></div>
      </>}
    </div>
  );
}

/** The phone's back button goes to whoever is on top. */
export const backStack: { fn: (() => void) | null } = { fn: null };
