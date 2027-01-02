import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import type { Example, Line, Topic } from '../data/types';
import { SPLIT } from '../lib/logic';
import { useStore } from '../lib/store';
import { Controls, Scene, type Api } from './Scene';
import { Rich } from './bits';

/** You've tapped a sentence before, so you don't need telling. */
let knows = false;

/** The model on top, its explanation below, and a handle between them to share out the screen. */
export function Lesson({ t, n, big, onBig, extra, children }: { t: Topic; n: number; big: boolean; onBig(): void; extra?: ReactNode; children?: ReactNode }) {
  const { s, update, buzz } = useStore();
  const [api, setApi] = useState<Api | null>(null), [line, setLine] = useState<{ n: number; i: number; say: Line } | null>(null), [drag, setDrag] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null), panel = useRef<HTMLDivElement>(null);
  const step = t.steps[n], size = drag ?? s.settings.split, on = line?.n === n ? line : null;
  useEffect(() => void panel.current?.scrollTo(0, 0), [n, big]);

  const keep = (x: number) => update((o) => ({ ...o, settings: { ...o.settings, split: Math.min(SPLIT[1], Math.max(SPLIT[0], x)) } }));
  const at = (e: PointerEvent) => { const b = box.current!.getBoundingClientRect(); return Math.min(SPLIT[1], Math.max(SPLIT[0], (e.clientY - b.top) / b.height)); };
  // the finger can be ahead of what's been drawn, so go by the finger
  const hand = useRef<number | null>(null);
  const move = (e: PointerEvent) => { if (hand.current !== null) setDrag((hand.current = at(e))); };
  const drop = () => { if (hand.current !== null) keep(hand.current); hand.current = null; setDrag(null); };
  return (
    <div className={`explore ${big ? 'big' : ''}`} ref={box} style={{ '--split': `${size * 100}%` } as CSSProperties}>
      <Scene id={t.id} cam={step.cam} set={step.set} label={`3D model: ${t.name}`} onControls={setApi} line={on} big={big} onBig={onBig} />
      {!big && <div className="grip" role="separator" aria-orientation="horizontal" aria-label="Size of the model. Drag, or use the arrow keys" aria-valuemin={SPLIT[0] * 100} aria-valuemax={SPLIT[1] * 100} aria-valuenow={Math.round(size * 100)} tabIndex={0}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); buzz('tick'); setDrag((hand.current = size)); }} onPointerMove={move} onPointerUp={(e) => { move(e); drop(); }} onPointerCancel={drop}
        onKeyDown={(e) => { const d = e.key === 'ArrowDown' ? 0.05 : e.key === 'ArrowUp' ? -0.05 : 0; if (d) { e.preventDefault(); keep(size + d); } }}><i /></div>}
      <div className="panel" ref={panel}>
        {big ? on && <p className="small soft caption"><Rich>{on.say.x}</Rich></p> : (
          <div key={n} style={{ animation: 'rise .35s var(--ease)' }}>
            {extra ?? <p className="eyebrow">{n + 1} of {t.steps.length}</p>}
            {n === 0 && <p className="gist"><b>In short</b>{t.gist}</p>}
            <h2 className="h2" style={{ margin: '3px 0 4px' }}>{step.t}</h2>
            {!knows && !on && <p className="small muted">Tap a line to watch it happen.</p>}
            <ol className="lines">{step.say.map((x, i) => (
              <li key={i}><button className={on?.i === i ? 'on' : ''} aria-pressed={on?.i === i} onClick={() => { knows = true; buzz('tick'); setLine({ n, i, say: x }); }}><i><Play fill="currentColor" /></i><span><Rich>{x.x}</Rich></span></button></li>
            ))}</ol>
          </div>
        )}
        {api && !!api.controls.length && <div className="card mt" style={{ padding: '8px 16px 12px' }}><Controls api={api} /></div>}
        {!big && step.ex && <Worked ex={step.ex} />}
        {!big && children}
      </div>
    </div>
  );
}

const Worked = ({ ex }: { ex: Example }) => (
  <section className="card worked mt">
    <p className="eyebrow">Worked example</p>
    <h3 className="h3">{ex.q}</h3>
    <ol>{ex.a.map((x) => <li key={x}>{x}</li>)}</ol>
    <p className="so">{ex.so}</p>
  </section>
);
