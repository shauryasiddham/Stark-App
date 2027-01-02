import { Check, Flame, Snowflake } from 'lucide-react';
import type { ReactNode } from 'react';
import { addDays, asDate } from '../lib/dates';
import { streak, type State } from '../lib/logic';

/** An S pulled apart, with its core showing. The same shape as the app icon. */
export const Mark = () => (
  <svg viewBox="34 31.5 40 45" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
    <path d="M68,37.5H49a9,9 0 0 0 -9,9v1M40,70.5H59a9,9 0 0 0 9,-9v-1" />
    <circle cx="54" cy="54" r="5.2" fill="currentColor" stroke="none" />
  </svg>
);

/** **bold** in text, nothing else. */
export const Rich = ({ children }: { children: string }) => <>{children.split(/\*\*?(.+?)\*\*?/g).map((x, i): ReactNode => (i % 2 ? <strong key={i}>{x}</strong> : x))}</>;

export const FlameChip = ({ s, today }: { s: State; today: string }) => {
  const n = streak(s.days, today);
  return <span className={`flame ${s.days[today] ? 'lit' : ''}`} aria-label={`${n} day streak${s.days[today] ? '' : ', today not done yet'}`}><Flame /><span className="num">{n}</span></span>;
};

export function Week({ s, today }: { s: State; today: string }) {
  const monday = addDays(today, -((asDate(today).getDay() + 6) % 7));
  return (
    <div className="week">
      {Array.from({ length: 7 }, (_, i) => addDays(monday, i)).map((k) => {
        const d = s.days[k];
        return (
          <div key={k} className={k === today ? 'now' : ''}>
            {asDate(k).toLocaleDateString('en', { weekday: 'narrow' })}
            <span className={`pip ${d ?? ''} ${k === today && !d ? 'today' : ''}`} role="img" aria-label={`${asDate(k).toLocaleDateString(undefined, { weekday: 'long' })}: ${d === 'done' ? 'done' : d === 'frozen' ? 'covered by a streak freeze' : 'not done'}`}>{d === 'done' ? <Check strokeWidth={3} /> : d === 'frozen' ? <Snowflake /> : null}</span>
          </div>
        );
      })}
    </div>
  );
}
