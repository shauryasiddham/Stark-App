import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { Stage, type Cam } from '../three/stage';
import { SCENES, type SceneId } from '../three/scenes';
import type { Control, V } from '../three/kit';
import { useStore } from '../lib/store';

/** You've touched a model before, so you don't need telling how. */
let knows = false;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A 3D model. Without `children` it's just a still picture. */
export function Scene({ id, cam, set, still, label, onControls }: { id: SceneId; cam: Cam; set: V; still?: boolean; label: string; onControls?(c: Api | null): void }) {
  const host = useRef<HTMLDivElement>(null), stage = useRef<Stage | null>(null), tell = useRef(onControls);
  const [part, setPart] = useState<{ name: string; info: string } | null>(null), [said, setSaid] = useState(''), [touched, setTouched] = useState(false), [state, setState] = useState<'load' | 'ok' | 'bad'>('load');
  const { buzz } = useStore();
  tell.current = onControls;
  const first = useRef({ cam, set });
  first.current = { cam, set };

  useEffect(() => {
    let gone = false;
    setState('load');
    SCENES[id]().then(async (build) => {
      // labels are drawn with this font, but a slow one shouldn't hold up the model
      await Promise.race([document.fonts.load('600 44px "Inter Variable"').catch(() => null), new Promise((r) => setTimeout(r, 1500))]);
      if (gone || !host.current) return;
      try {
        const s = new Stage(host.current, build, {
          onPart: (p) => { setPart(p); if (p) buzz('tick'); },
          onReadout: setSaid,
          onValues: (v) => tell.current?.({ controls: s0()?.built.controls ?? [], values: v, set: (x) => s0()?.set(x, true), act: (a) => s0()?.act(a) }),
          onTouch: () => { knows = true; setTouched(true); },
        }, calm() || still);
        stage.current = s;
        s.look(first.current.cam, true);
        s.set(first.current.set, still);
        if (still) s.freeze();
        setState('ok');
      } catch { setState('bad'); }
    }, () => !gone && setState('bad'));
    const s0 = () => stage.current;
    return () => { gone = true; stage.current?.dispose(); stage.current = null; };
  }, [id, still, buzz]);

  const key = JSON.stringify([cam, set]);
  useEffect(() => {
    const s = stage.current;
    if (!s || still) return;
    s.clearPart();
    s.look(cam);
    s.set(set);
  }, [key]); // eslint-disable-line

  return (
    <div className="stage" ref={host} role="group" aria-label={label}>
      {state === 'load' && <div className="load">Building the model…</div>}
      {state === 'bad' && <div className="load">This phone couldn’t draw the 3D model. The steps still work.</div>}
      {!still && state === 'ok' && !touched && !knows && !part && <div className="tip">Drag to turn · pinch to zoom · tap a part</div>}
      {!still && touched && <button className="icon-btn reset" aria-label="Reset the view" onClick={() => { stage.current?.reset(); setTouched(false); }}><RotateCcw /></button>}
      {!still && said && !part && <div className="said" aria-live="polite"><span>{said}</span></div>}
      {part && <div className="part" role="status"><b>{part.name}</b>{part.info && <p>{part.info}</p>}<button className="icon-btn" aria-label="Close" onClick={() => stage.current?.clearPart()}><X /></button></div>}
    </div>
  );
}

export interface Api { controls: Control[]; values: V; set(v: V): void; act(id: string): void }

export function Controls({ api }: { api: Api }) {
  const { buzz } = useStore();
  const taps = api.controls.filter((c) => c.kind === 'tap');
  return (
    <div className="controls">
      {api.controls.map((c) => {
        const v = api.values[c.id] ?? 0;
        if (c.kind === 'slider') {
          const a = c.min ?? 0, b = c.max ?? 1;
          return (
            <label className="ctl" key={c.id}>
              <span>{c.label}</span><output>{c.fmt?.(v) ?? ''}</output>
              <input type="range" min={a} max={b} step={c.step} value={v} style={{ '--at': `${((v - a) / (b - a)) * 100}%` } as CSSProperties} onChange={(e) => api.set({ [c.id]: Number(e.target.value) })} />
            </label>
          );
        }
        if (c.kind === 'toggle') return (
          <div className="ctl" key={c.id}><span id={`c-${c.id}`}>{c.label}</span><button className="switch" role="switch" aria-labelledby={`c-${c.id}`} aria-checked={v > 0.5} onClick={() => { buzz('tick'); api.set({ [c.id]: v > 0.5 ? 0 : 1 }); }} /></div>
        );
        return null;
      })}
      {!!taps.length && <div className="taps">{taps.map((c) => <button key={c.id} className="btn sm" onClick={() => { buzz('tick'); api.act(c.id); }}>{c.label}</button>)}</div>}
    </div>
  );
}
