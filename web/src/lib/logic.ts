import { TOPICS, byId } from '../data/topics';
import { themeOf, type ThemeId } from '../data/themes';
import { addDays, asDate, dayKey, daysBetween } from './dates';

/** Keep asking every few hours between two times, until the day's topic is done. */
export interface Nag { on: boolean; every: number; from: string; to: string }
/** Hours between reminders you can pick. */
export const EVERY = [1, 2, 3, 4];
export interface Settings {
  /** Follow the phone, or stay with your day or night theme. */
  theme: 'system' | 'light' | 'dark';
  day: ThemeId;
  night: ThemeId;
  /** How much of a lesson the model takes up, from 0 to 1. */
  split: number;
  nag: Nag;
  /** A last nudge at night, only when the day isn't done. */
  rescue: boolean;
  haptics: boolean;
}
export interface Done {
  date: string;
  /** How well you thought you understood it, 1 to 7. */
  before: number;
  /** What you decided it really was, after seeing how it works. */
  after: number;
  text: string;
  ticks: number[];
  quiz: boolean;
  /** Times it has stuck in review, and when it's next due. */
  rev: number;
  due: string;
}
export type Stage = 'rate' | 'explain' | 'explore' | 'compare' | 'rerate' | 'quiz' | 'build' | 'done';
export const STAGES: Stage[] = ['rate', 'explain', 'explore', 'compare', 'rerate', 'quiz', 'build', 'done'];
export interface Draft { id: string; stage: Stage; before: number; after: number; text: string; ticks: number[]; pick: number; idea: string; step: number }
export interface Idea { topic: string; date: string; text: string }
export interface State {
  v: 1;
  ready: boolean;
  done: Record<string, Done>;
  days: Record<string, 'done' | 'frozen'>;
  freezes: number;
  ideas: Idea[];
  draft: Draft | null;
  settings: Settings;
}

export const fresh = (): State => ({
  v: 1, ready: false, done: {}, days: {}, freezes: 1, ideas: [], draft: null,
  settings: { theme: 'system', day: 'mist', night: 'void', split: 0.5, nag: { on: true, every: 2, from: '14:15', to: '21:00' }, rescue: true, haptics: true },
});
export const draft = (id: string): Draft => ({ id, stage: 'rate', before: 0, after: 0, text: '', ticks: [], pick: -1, idea: '', step: 0 });

const obj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const isDay = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
const num = (x: unknown, a: number, b: number, or: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(b, Math.max(a, Math.round(x))) : or);
const str = (x: unknown, max = 20000) => (typeof x === 'string' ? x.slice(0, max) : '');
const ints = (x: unknown) => (Array.isArray(x) ? x.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 20) : []);

/** Read saved data, keeping whatever makes sense. Null if it isn't Stark data at all. */
export function parse(raw: string): State | null {
  let j: unknown;
  try { j = JSON.parse(raw); } catch { return null; }
  if (!obj(j) || j.v !== 1 || !obj(j.done) || !obj(j.days)) return null;
  const s = fresh();
  s.ready = j.ready === true;
  for (const [id, d] of Object.entries(j.done)) if (byId[id] && obj(d) && isDay(d.date)) s.done[id] = { date: d.date, before: num(d.before, 1, 7, 4), after: num(d.after, 1, 7, 4), text: str(d.text), ticks: ints(d.ticks), quiz: d.quiz === true, rev: num(d.rev, 0, 20, 0), due: isDay(d.due) ? d.due : addDays(d.date, GAPS[0]) };
  for (const [k, d] of Object.entries(j.days)) if (isDay(k) && (d === 'done' || d === 'frozen')) s.days[k] = d;
  s.freezes = num(j.freezes, 0, MAX_FREEZES, 1);
  if (Array.isArray(j.ideas)) s.ideas = j.ideas.filter(obj).filter((i) => byId[str(i.topic)] && isDay(i.date)).map((i) => ({ topic: str(i.topic), date: i.date as string, text: str(i.text) }));
  if (obj(j.draft) && byId[str(j.draft.id)] && STAGES.includes(j.draft.stage as Stage)) { const d = j.draft; s.draft = { id: str(d.id), stage: d.stage as Stage, before: num(d.before, 0, 7, 0), after: num(d.after, 0, 7, 0), text: str(d.text), ticks: ints(d.ticks), pick: num(d.pick, -1, 3, -1), idea: str(d.idea), step: num(d.step, 0, byId[str(d.id)].steps.length - 1, 0) }; }
  const t = obj(j.settings) ? j.settings : {};
  if (t.theme === 'light' || t.theme === 'dark') s.settings.theme = t.theme;
  s.settings.day = themeOf(t.day, false)?.id ?? s.settings.day;
  s.settings.night = themeOf(t.night, true)?.id ?? s.settings.night;
  if (typeof t.split === 'number' && t.split >= SPLIT[0] && t.split <= SPLIT[1]) s.settings.split = t.split;
  if (typeof t.rescue === 'boolean') s.settings.rescue = t.rescue;
  if (typeof t.haptics === 'boolean') s.settings.haptics = t.haptics;
  const time = (x: unknown): x is string => typeof x === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(x), n = s.settings.nag;
  if (obj(t.nag)) { const g = t.nag; if (typeof g.on === 'boolean') n.on = g.on; if (EVERY.includes(g.every as number)) n.every = g.every as number; if (time(g.from)) n.from = g.from; if (time(g.to)) n.to = g.to; }
  // before 1.2 there were three fixed times: start from the earliest one that was on
  else if (obj(t.slots)) { const on = Object.values(t.slots).filter(obj).filter((x) => x.on === true && time(x.time)).map((x) => x.time as string).sort(); if (on.length) n.from = on[0]; else if (Object.values(t.slots).some((x) => obj(x) && x.on === false)) n.on = false; }
  return s;
}

/** The smallest and largest the model can be made. */
export const SPLIT = [0.25, 0.8];
const MAX_FREEZES = 2;
/** Days until a topic comes back, each time it sticks. */
export const GAPS = [3, 10, 30, 90];

/** Days in a row up to today. Today not being done yet doesn't break it. */
export function streak(days: State['days'], today = dayKey()) {
  let k = days[today] ? today : addDays(today, -1), n = 0;
  while (days[k]) { if (days[k] === 'done') n++; k = addDays(k, -1); }
  return n;
}
export function best(days: State['days']) {
  let top = 0, run = 0, last = '';
  for (const k of Object.keys(days).sort()) { if (!last || daysBetween(last, k) !== 1) run = 0; if (days[k] === 'done') run++; top = Math.max(top, run); last = k; }
  return top;
}
/** Cover missed days with streak freezes, but only if that saves the whole gap. */
export function roll(s: State, today = dayKey()): State {
  const last = Object.keys(s.days).filter((k) => k < today).sort().at(-1);
  if (!last) return s;
  const missed = daysBetween(last, today) - 1;
  if (missed < 1 || missed > s.freezes) return s;
  const days = { ...s.days };
  for (let i = 1; i <= missed; i++) days[addDays(last, i)] = 'frozen';
  return { ...s, days, freezes: s.freezes - missed };
}
/** Count today. Every seventh day in a row earns a freeze. */
export function mark(s: State, today = dayKey()): State {
  if (s.days[today] === 'done') return s;
  const days = { ...s.days, [today]: 'done' as const }, n = streak(days, today);
  return { ...s, days, freezes: n % 7 === 0 ? Math.min(MAX_FREEZES, s.freezes + 1) : s.freezes };
}

export const nextTopic = (s: State) => TOPICS.find((t) => !s.done[t.id]) ?? null;
/** What Today offers: an unfinished session, else the next new topic, else the one seen longest ago. */
export const todays = (s: State) => (s.draft && byId[s.draft.id]) || nextTopic(s) || byId[Object.entries(s.done).sort(([, a], [, b]) => a.date.localeCompare(b.date))[0][0]];
export const dueList = (s: State, today = dayKey()) => TOPICS.filter((t) => s.done[t.id] && s.done[t.id].due <= today).sort((a, b) => s.done[a.id].due.localeCompare(s.done[b.id].due));

export function finish(s: State, d: Draft, today = dayKey()): State {
  const t = byId[d.id], done: Done = { date: today, before: d.before, after: d.after, text: d.text.trim(), ticks: d.ticks, quiz: d.pick === t.quiz.right, rev: 0, due: addDays(today, GAPS[0]) };
  const ideas = d.idea.trim() ? [{ topic: d.id, date: today, text: d.idea.trim() }, ...s.ideas] : s.ideas;
  return mark({ ...s, done: { ...s.done, [d.id]: done }, ideas, draft: null }, today);
}
export function review(s: State, id: string, kept: boolean, today = dayKey()): State {
  const d = s.done[id];
  if (!d) return s;
  if (kept && d.due > today) return mark(s, today); // early practice is fine, but it doesn't prove it lasted
  const rev = kept ? d.rev + 1 : 0;
  return mark({ ...s, done: { ...s.done, [id]: { ...d, rev, due: addDays(today, kept ? GAPS[Math.min(rev, GAPS.length - 1)] : 2) } } }, today);
}

/** How far off your first guesses are, on average. */
export function illusion(s: State) {
  const d = Object.values(s.done);
  return d.length ? d.reduce((n, x) => n + x.before - x.after, 0) / d.length : 0;
}
/** A blunt note on an explanation, before any AI sees it. */
export function nudge(text: string) {
  const n = text.trim().split(/\s+/).filter(Boolean).length;
  if (!n) return 'One step at a time. What happens first?';
  if (n < 12) return 'That names it. Now say how it works.';
  if (!/\b(because|so|then|when|which|until|makes?|causes?|pushe?s?|pulls?|after|if)\b/i.test(text)) return 'You’re listing parts. What makes what happen?';
  if (n < 30) return 'Good start. What happens next, and why?';
  return 'That’s a real attempt. Any step you skipped?';
}

/** The times of day to ask. Ends before it starts means one reminder only. */
export function times({ on, every, from, to }: Nag) {
  const mins = (x: string) => +x.slice(0, 2) * 60 + +x.slice(3), out: string[] = [];
  if (on) for (let m = mins(from); !out.length || m <= mins(to); m += every * 60) out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  return out;
}
export interface Plan { slots: string[]; rescue: string | null; doneOn: string; streak: number; freezes: number; dark: boolean | null; teasers: { title: string; text: string }[] }
/** What the phone needs to remind you without opening the app. */
export function plan(s: State, today = dayKey()): Plan {
  const first = s.draft ? [byId[s.draft.id]] : [], rest = TOPICS.filter((t) => !s.done[t.id] && t.id !== s.draft?.id);
  const list = [...first, ...rest].slice(0, 14), back = dueList(s, addDays(today, 1))[0];
  const teasers = list.map((t) => ({ title: `Do you know ${t.ask}?`, text: t.hook }));
  if (!teasers.length) teasers.push({ title: back ? `Can you still explain ${back.ask}?` : 'Can you still explain it?', text: 'One minute from memory keeps your streak.' });
  return {
    slots: times(s.settings.nag), rescue: s.settings.rescue ? '21:00' : null,
    doneOn: Object.keys(s.days).filter((k) => s.days[k] === 'done').sort().at(-1) ?? '', streak: streak(s.days, today), freezes: s.freezes,
    dark: s.settings.theme === 'system' ? null : s.settings.theme === 'dark', teasers,
  };
}
export const niceDate = (k: string) => asDate(k).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
