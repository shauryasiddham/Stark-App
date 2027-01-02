import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Hammer, Library as Books, Sun, UserRound } from 'lucide-react';
import { useStore } from './lib/store';
import { native } from './lib/native';
import { dueList, nextTopic, todays } from './lib/logic';
import { Library, Reminders, SettingsPage, ThemesPage, Today, Workshop, You, type Nav } from './views/Tabs';
import { Session, backStack } from './views/Session';
import { TopicPage } from './views/Topic';
import { Scene } from './views/Scene';
import { Mark } from './views/bits';
import { byId } from './data/topics';

type Over = { at: 'session'; id: string; key: number } | { at: 'topic'; id: string; recall?: boolean } | { at: 'settings' } | { at: 'themes'; from: Over } | null;
const TABS = [['today', 'Today', Sun], ['library', 'Library', Books], ['workshop', 'Workshop', Hammer], ['you', 'You', UserRound]] as const;

function Welcome() {
  const { update } = useStore();
  const [n, setN] = useState(0), z = byId.zip.steps[2];
  useEffect(() => { backStack.fn = n ? () => setN(0) : null; return () => { backStack.fn = null; }; }, [n]);
  return (
    <div className="session">
      {n === 0 ? <>
        <div className="view" style={{ paddingTop: 'calc(var(--top) + 24px)' }}>
          <div className="brand"><Mark /><b>Stark</b></div>
          <h1 className="display" style={{ marginTop: 22 }}>You know less than <em>you think you do.</em></h1>
          <div className="card hero"><Scene id="zip" cam={z.cam} set={z.set} still label="Inside a zip" /></div>
          <p className="lede mt">Everyone thinks they know how a zip works, until someone says “explain it”. That’s the <b>illusion of explanatory depth</b>.</p>
          <p className="lede" style={{ marginTop: 12 }}>Each day, Stark picks one thing. You rate yourself, explain it, then take it apart and see what you missed.</p>
        </div>
        <div className="foot"><button className="btn primary wide" onClick={() => setN(1)}>Sounds fair<ArrowRight /></button></div>
      </> : <>
        <div className="view" style={{ paddingTop: 'calc(var(--top) + 24px)' }}>
          <p className="eyebrow">One thing a day</p>
          <h1 className="display">When should I <em>bother you?</em></h1>
          <p className="lede" style={{ marginBottom: 18 }}>A topic takes about five minutes. Stark asks again every few hours, and stops the moment you’ve done it.</p>
          <div className="card"><Reminders /></div>
        </div>
        <div className="foot"><button className="btn primary wide" onClick={() => { if (native.alerts() !== 'on') native.askAlerts(); update((s) => ({ ...s, ready: true })); }}>Start<ArrowRight /></button></div>
      </>}
    </div>
  );
}

export function App() {
  const { s, today } = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('today'), [over, setOver] = useState<Over>(null);
  const nav: Nav = { start: (id) => setOver({ at: 'session', id, key: Date.now() }), open: (id, recall) => setOver(s.done[id] ? { at: 'topic', id, recall } : { at: 'session', id, key: Date.now() }), settings: () => setOver({ at: 'settings' }), themes: () => setOver({ at: 'themes', from: over }) };
  const close = () => setOver(over?.at === 'themes' ? over.from : null), due = dueList(s, today).length;

  // returns true when the app dealt with the back button itself
  useEffect(() => {
    (window as unknown as { starkBack(): boolean }).starkBack = () => {
      if (over?.at === 'settings' || over?.at === 'themes') return close(), true;
      if (backStack.fn) return backStack.fn(), true;
      if (tab !== 'today') return setTab('today'), true;
      return false;
    };
  }, [over, tab]);

  if (!s.ready) return <Welcome />;
  return (
    <div className="app">
      {/* the page underneath goes away while a 3D session is open, so the phone only draws one model */}
      {over?.at === 'session' || over?.at === 'topic' ? <div className="page" /> : tab === 'today' ? <Today nav={nav} /> : tab === 'library' ? <Library nav={nav} /> : tab === 'workshop' ? <Workshop nav={nav} /> : <You nav={nav} />}
      <nav className="tabs">{TABS.map(([id, name, I]) => <button key={id} className={`tab ${tab === id ? 'on' : ''}`} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}><I />{name}{id === 'today' && !!due && <span className="badge" aria-label={`${due} to review`}>{due}</span>}</button>)}</nav>
      {over?.at === 'session' && <Session key={over.key} id={over.id} onClose={close} onNext={() => nav.start((nextTopic(s) ?? todays(s)).id)} />}
      {over?.at === 'topic' && <TopicPage key={over.id} id={over.id} recall={over.recall} onClose={close} onRedo={() => nav.start(over.id)} />}
      {(over?.at === 'settings' || over?.at === 'themes') && <div className="session" role="dialog" aria-modal="true" aria-label={over.at === 'themes' ? 'Themes' : 'Settings'}><div className="bar"><button className="icon-btn" aria-label="Back" onClick={close}><ArrowLeft /></button></div>{over.at === 'themes' ? <ThemesPage /> : <SettingsPage nav={nav} />}</div>}
    </div>
  );
}
