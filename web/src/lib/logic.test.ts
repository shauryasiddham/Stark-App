import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { THEMES } from '../data/themes';
import { TOPICS, answerOrder, byId } from '../data/topics';
import { addDays, dayKey, daysBetween } from './dates';
import { best, draft, dueList, finish, fresh, mark, nextTopic, nudge, parse, plan, review, roll, streak, times, type State } from './logic';
import { isRed, mapCells, seats } from '../three/scenes/society';

const D = '2027-01-10';
const run = (n: number, end = D) => Object.fromEntries(Array.from({ length: n }, (_, i) => [addDays(end, -i), 'done' as const]));
const withDays = (days: State['days'], freezes = 0): State => ({ ...fresh(), days, freezes });

describe('streaks', () => {
  it('counts back from today, or yesterday if today is still open', () => {
    expect(streak(run(4), D)).toBe(4);
    expect(streak(run(4, addDays(D, -1)), D)).toBe(4);
    expect(streak(run(4, addDays(D, -2)), D)).toBe(0);
  });
  it('uses freezes to cover a gap, and keeps them if they are not enough', () => {
    const a = roll(withDays(run(5, addDays(D, -3)), 2), D);
    expect([streak(a.days, D), a.freezes]).toEqual([5, 0]);
    const b = roll(withDays(run(5, addDays(D, -4)), 2), D);
    expect([streak(b.days, D), b.freezes]).toEqual([0, 2]);
  });
  it('earns a freeze every seventh day, up to two', () => {
    expect(mark(withDays(run(6, addDays(D, -1)), 0), D).freezes).toBe(1);
    expect(mark(withDays(run(6, addDays(D, -1)), 2), D).freezes).toBe(2);
    expect(mark(withDays(run(5, addDays(D, -1)), 0), D).freezes).toBe(0);
  });
  it('counts a day once and remembers the best run', () => {
    const a = mark(withDays({}), D);
    expect(mark(a, D)).toBe(a);
    expect(best({ ...run(3), ...run(6, '2026-12-01') })).toBe(6);
  });
  it('crosses months, years and leap days', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3);
    expect(dayKey(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
  });
});

describe('sessions and reviews', () => {
  const first = TOPICS[0], go = (s: State) => finish(s, { ...draft(first.id), before: 6, after: 2, pick: first.quiz.right, idea: ' A better zip ' }, D);
  it('saves the topic, the idea and the day, then moves on', () => {
    const s = go(fresh());
    expect(s.done[first.id]).toMatchObject({ before: 6, after: 2, quiz: true, due: addDays(D, 3) });
    expect(s.ideas[0].text).toBe('A better zip');
    expect(s.days[D]).toBe('done');
    expect(nextTopic(s)!.id).toBe(TOPICS[1].id);
  });
  it('spaces reviews out when they stick and brings them back soon when they don’t', () => {
    let s = go(fresh());
    expect(dueList(s, addDays(D, 2))).toHaveLength(0);
    expect(dueList(s, addDays(D, 3))).toHaveLength(1);
    s = review(s, first.id, true, addDays(D, 3));
    expect(s.done[first.id].due).toBe(addDays(D, 13));
    s = review(s, first.id, false, addDays(D, 13));
    expect(s.done[first.id].due).toBe(addDays(D, 15));
  });
  it('still has something to offer when every topic is done', () => {
    let s = fresh();
    for (const t of TOPICS) s = finish(s, { ...draft(t.id), before: 4, after: 4 }, D);
    expect(nextTopic(s)).toBeNull();
    expect(plan(s, D).teasers.length).toBe(1);
  });
});

describe('saved data', () => {
  it('survives a round trip', () => {
    const s = finish(fresh(), { ...draft('zip'), before: 5, after: 2, text: 'teeth' }, D);
    expect(parse(JSON.stringify(s))).toEqual(s);
  });
  it('refuses other files and repairs odd values', () => {
    expect(parse('nope')).toBeNull();
    expect(parse('{"v":2}')).toBeNull();
    const s = parse('{"v":1,"done":{"zip":{"date":"2027-01-01","before":99},"gone":{}},"days":{"x":"done"},"draft":{"id":"zip","stage":"explore","step":99},"settings":{"nag":{"from":"99:99","every":7}}}')!;
    expect(s.done.zip.before).toBe(7);
    expect(Object.keys(s.done)).toEqual(['zip']);
    expect(s.days).toEqual({});
    expect(s.draft!.step).toBe(byId.zip.steps.length - 1);
    expect(s.settings.nag).toEqual({ on: true, every: 2, from: '14:15', to: '21:00' });
  });
});

describe('topics', () => {
  it('has 120, 30 in each area, each complete, each taught once', () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(120);
    for (const a of ['things', 'living', 'society', 'ideas']) expect(TOPICS.filter((t) => t.area === a).length, a).toBe(30);
    for (const t of TOPICS) {
      expect(t.steps.length, t.id).toBeGreaterThanOrEqual(4);
      expect(t.points.length, t.id).toBe(5);
      expect(t.quiz.a.length, t.id).toBe(4);
      expect(t.quiz.a[t.quiz.right], t.id).toBeTruthy();
      expect(new Set(t.quiz.a).size, t.id).toBe(4);
      expect(t.more.length, t.id).toBe(3);
    }
  });
  it('never gives away answers by position', () => {
    const n = [0, 0, 0, 0];
    TOPICS.forEach((t) => n[answerOrder(t).indexOf(t.quiz.right)]++);
    expect(Math.min(...n)).toBeGreaterThan(15);
  });
  it('doesn’t teach the same area two days running', () => TOPICS.forEach((t, i) => i && expect(t.area, t.id).not.toBe(TOPICS[i - 1].area)));
  it('draws election maps that are fair to count: five districts of ten', () => {
    for (const m of mapCells) for (let d = 0; d < 5; d++) expect(m.filter((x) => x === d)).toHaveLength(10);
    expect(Array.from({ length: 50 }, (_, i) => isRed(i)).filter(Boolean)).toHaveLength(20);
    expect([0, 1, 2].map((m) => seats(m).filter(Boolean).length)).toEqual([2, 0, 3]);
  });
});

it('tells a label from an explanation', () => {
  expect(nudge('')).toContain('first');
  expect(nudge('It has teeth')).toContain('names it');
  expect(nudge('There is a slider and teeth and cloth and a tab and a stopper and some thread too')).toContain('listing parts');
});

describe('lessons', () => {
  it('gives every topic a summary, short sentences to tap and a worked example', () => {
    for (const t of TOPICS) {
      expect(t.gist.length, t.id).toBeGreaterThan(60);
      expect(t.steps.filter((x) => x.ex).length, t.id).toBeGreaterThan(0);
      for (const x of t.steps) {
        expect(x.say.length, `${t.id}: ${x.t}`).toBeGreaterThan(1);
        for (const l of x.say) expect(l.x.split(' ').length, `${t.id}: ${l.x}`).toBeLessThan(46);
      }
    }
  });
});

describe('themes', () => {
  const css = ['app', 'themes'].map((f) => readFileSync(`src/styles/${f}.css`, 'utf8')).join('\n');
  const block = (sel: string) => Object.fromEntries([...css.slice(css.indexOf(`\n${sel} {`)).split('}')[0].matchAll(/--([\w-]+): (#[0-9a-f]{3,6})/g)].map((m) => [m[1], m[2]]));
  const lum = (h: string) => { const f = h.length === 4 ? [...h.slice(1)].map((c) => c + c) : h.slice(1).match(/../g)!; const [r, g, b] = f.map((x) => { const v = parseInt(x, 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  it.each(THEMES.map((t) => [t.id, t.dark] as const))('%s is easy to read', (id, dark) => {
    const c = { ...block(':root, [data-theme]'), ...(dark ? block('[data-dark]') : {}), ...block(`[data-theme='${id}']`) };
    for (const [a, b] of [['ink', 'bg'], ['ink-2', 'surface-2'], ['ink-3', 'bg'], ['ink-3', 'surface'], ['accent', 'bg'], ['accent', 'surface'], ['accent-ink', 'accent'], ['good', 'surface'], ['bad', 'surface']]) expect(ratio(c[a], c[b]), `${a} on ${b}`).toBeGreaterThanOrEqual(4.5);
  });
  it('remembers picks, and ignores ones that don’t exist', () => {
    const s = fresh();
    s.settings = { ...s.settings, theme: 'dark', night: 'arc', day: 'sage', split: 0.7 };
    expect(parse(JSON.stringify(s))!.settings).toMatchObject({ theme: 'dark', night: 'arc', day: 'sage', split: 0.7 });
    const old = JSON.parse(JSON.stringify(fresh()));
    Object.assign(old.settings, { night: 'sage', day: 'nope', split: 9 });
    expect(parse(JSON.stringify(old))!.settings).toMatchObject({ night: 'void', day: 'mist', split: 0.5 });
  });
});

describe('reminders', () => {
  it('repeat through the day and stop at the end time', () => {
    expect(times({ on: true, every: 2, from: '14:15', to: '21:00' })).toEqual(['14:15', '16:15', '18:15', '20:15']);
    expect(times({ on: false, every: 2, from: '14:15', to: '21:00' })).toEqual([]);
  });
});
