import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lightbulb, MessageCircle, RotateCcw } from 'lucide-react';
import { byId } from '../data/topics';
import { niceDate, review } from '../lib/logic';
import { native } from '../lib/native';
import { useStore } from '../lib/store';
import { Controls, Scene, type Api } from './Scene';
import { Rich } from './bits';
import { backStack } from './Session';

/** A topic you've done: play with the model, reread it, or test your memory. */
export function TopicPage({ id, recall, onClose, onRedo }: { id: string; recall?: boolean; onClose(): void; onRedo(): void }) {
  const { s, dark, update, buzz } = useStore();
  const t = byId[id], d = s.done[id];
  const [n, setN] = useState(0), [api, setApi] = useState<Api | null>(null), [test, setTest] = useState<'no' | 'ask' | 'show'>(recall ? 'ask' : 'no');
  useEffect(() => { backStack.fn = onClose; return () => { if (backStack.fn === onClose) backStack.fn = null; }; });
  const step = t.steps[n];
  const mark = (kept: boolean) => { buzz(kept ? 'good' : 'tick'); update((x) => review(x, id, kept)); onClose(); };

  if (test !== 'no') return (
    <div className="session" role="dialog" aria-modal="true" aria-label={`Review: ${t.name}`}>
      <div className="bar"><button className="icon-btn" aria-label="Close" onClick={onClose}><ArrowLeft /></button></div>
      <div className="view">
        <p className="eyebrow">Did it stick?</p>
        <h1 className="display">Explain <em>{t.ask}</em>, out loud or in your head.</h1>
        {test === 'ask' ? <p className="lede">Every step, in order. If you’re stuck, that’s the useful part. Push for ten more seconds.</p> : (
          <ul className="card pts mt" style={{ padding: '4px 16px' }}>{t.points.map((p) => <li key={p} style={{ padding: '13px 0' }}>{p}</li>)}</ul>
        )}
      </div>
      <div className="foot">{test === 'ask' ? <button className="btn primary wide" onClick={() => setTest('show')}>Check myself</button> : <div className="row"><button className="btn grow" onClick={() => mark(false)}>It faded</button><button className="btn primary grow" onClick={() => mark(true)}><Check />Still got it</button></div>}</div>
    </div>
  );
  return (
    <div className="session" role="dialog" aria-modal="true" aria-label={t.name}>
      <div className="bar"><button className="icon-btn" aria-label="Back" onClick={onClose}><ArrowLeft /></button><b className="h3 grow">{t.name}</b><button className="ask" onClick={() => native.claude(`topic-${id}`, dark)}><MessageCircle />Ask</button></div>
      <div className="view" style={{ padding: 0 }}>
        <div style={{ paddingBottom: 18 }}>
        <div style={{ height: '44vh', display: 'grid', position: 'sticky', top: 0, zIndex: 2 }}><Scene id={t.id} cam={step.cam} set={step.set} label={`3D model: ${t.name}`} onControls={setApi} /></div>
        <div style={{ padding: '18px 20px 0' }}>
          <div className="row between"><p className="eyebrow">{n + 1} of {t.steps.length}</p><div className="row" style={{ gap: 2 }}><button className="icon-btn" aria-label="Previous step" disabled={!n} style={{ opacity: n ? 1 : 0.35 }} onClick={() => setN(n - 1)}><ArrowLeft /></button><button className="icon-btn" aria-label="Next step" disabled={n === t.steps.length - 1} style={{ opacity: n < t.steps.length - 1 ? 1 : 0.35 }} onClick={() => setN(n + 1)}><ArrowRight /></button></div></div>
          <h2 className="h2" style={{ marginBottom: 7 }}>{step.t}</h2>
          <p className="prose soft"><Rich>{step.x}</Rich></p>
          {api && !!api.controls.length && <div className="card mt" style={{ padding: '8px 16px 12px' }}><Controls api={api} /></div>}
        </div></div>
        <div style={{ padding: '0 20px 30px' }}>
          <h3 className="h3">The five steps</h3>
          <ul className="card pts" style={{ marginTop: 10, padding: '4px 16px' }}>{t.points.map((p, i) => <li key={p} className="row" style={{ padding: '12px 0', alignItems: 'flex-start' }}><span className={`tick ${d?.ticks.includes(i) ? 'on' : ''}`} role="img" aria-label={d?.ticks.includes(i) ? 'You said this' : 'You missed this'}><Check strokeWidth={3} /></span>{p}</li>)}</ul>
          {d?.text && <><h3 className="h3 mt-l">What you wrote on {niceDate(d.date)}</h3><p className="quote" style={{ marginTop: 10 }}>{d.text}</p></>}
          <h3 className="h3 mt-l">Ask Claude about it</h3>
          <div className="stack" style={{ marginTop: 10, gap: 8 }}>{t.more.map((q, i) => <button key={q} className="card row" style={{ display: 'flex', padding: '14px 16px' }} onClick={() => native.claude(`q${i + 1}-${id}`, dark)}><span className="grow">{q}</span><ArrowRight size={18} className="muted" /></button>)}</div>
          <div className="note mt-l row" style={{ alignItems: 'flex-start' }}><Lightbulb size={20} style={{ color: 'var(--accent)', marginTop: 2 }} /><span>{t.build}</span></div>
          {t.fine && <p className="small muted mt">{t.fine}</p>}
          <div className="row mt-l"><button className="btn grow" onClick={() => setTest('ask')}><Check />Test myself</button><button className="btn grow" onClick={onRedo}><RotateCcw />Redo it</button></div>
        </div>
      </div>
    </div>
  );
}
