import { Check, Flame, Snowflake } from 'lucide-react';
import type { ReactNode } from 'react';
import { addDays, asDate } from '../lib/dates';
import { streak, type State } from '../lib/logic';

/** An arc reactor, drawn as simply as Keystone's arch. */
export const Mark = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="16" cy="16" r="13" opacity=".45" />
    {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M16 5.6v4" transform={`rotate(${a} 16 16)`} />)}
    <path d="M16 11.4l4.3 7.4h-8.6z" fill="currentColor" strokeLinejoin="round" />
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
