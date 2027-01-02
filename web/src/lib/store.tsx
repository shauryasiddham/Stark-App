import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { dayKey } from './dates';
import { fresh, parse, plan, roll, type State } from './logic';
import { native } from './native';

interface Store { s: State; today: string; dark: boolean; update(f: (s: State) => State): void; buzz(k: 'tick' | 'good' | 'bad'): void }
const Ctx = createContext<Store>(null!);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(() => roll(parse(native.load()) ?? fresh()));
  const [today, setToday] = useState(dayKey);
  const [system, setSystem] = useState(native.night);
  const dark = s.settings.theme === 'system' ? system : s.settings.theme === 'dark';
  const [asked, setAsked] = useState(0);
  const live = useRef(s);
  live.current = s;

  useEffect(() => {
    const m = matchMedia('(prefers-color-scheme: dark)'), on = () => setSystem(native.night());
    m.addEventListener('change', on);
    // the app can stay open past midnight
    const check = () => {
      if (document.hidden) return native.save(JSON.stringify(live.current));
      setToday((t) => { const n = dayKey(); if (n !== t) setS((x) => roll(x, n)); return n; });
    };
    document.addEventListener('visibilitychange', check);
    // Android says when you come back from its permission screens
    const back = () => { setAsked((n) => n + 1); check(); };
    window.addEventListener('stark-back', back);
    const timer = setInterval(check, 60_000);
    return () => { m.removeEventListener('change', on); document.removeEventListener('visibilitychange', check); window.removeEventListener('stark-back', back); clearInterval(timer); };
  }, []);
  const look = dark ? s.settings.night : s.settings.day;
  useLayoutEffect(() => {
    const e = document.documentElement;
    e.dataset.theme = look;
    e.toggleAttribute('data-dark', dark);
    native.bars(dark, getComputedStyle(e).getPropertyValue('--bg').trim());
  }, [dark, look]);
  useEffect(() => {
    native.save(JSON.stringify(s));
    native.plan(plan(s, today));
  }, [s, today]);

  const update = useCallback((f: (s: State) => State) => setS(f), []);
  const buzz = useCallback((k: 'tick' | 'good' | 'bad') => { if (live.current.settings.haptics) native.haptic(k); }, []);
  const value = useMemo(() => ({ s, today, dark, update, buzz }), [s, today, dark, update, buzz, asked]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
