// Opens every topic and pushes every control to its limits: node scripts/play.mjs <outdir> <light|dark> <part>/<parts>
// ONLY=zip,lock checks just those topics
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, theme = 'dark', part = '1/1'] = process.argv.slice(2), [k, n] = part.split('/').map(Number);
mkdirSync(out, { recursive: true });
const ids = [...readFileSync('src/data/topics.ts', 'utf8').match(/const ORDER = \[([\s\S]*?)\]/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]), only = process.env.ONLY?.split(',') ?? ids;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 340, height: 700 }, colorScheme: theme, hasTouch: true });
let now = ''; const bad = [];
p.on('pageerror', (e) => bad.push(`${now}: ${e.message}`));
p.on('console', (m) => m.type() === 'error' && bad.push(`${now}: ${m.text()}`));
const day = '2026-01-01', done = Object.fromEntries(ids.map((id) => [id, { date: day, before: 6, after: 2, text: 'x', ticks: [0], quiz: true, rev: 0, due: '2099-01-01' }]));
await p.addInitScript((s) => { localStorage.stark = s; }, JSON.stringify({ v: 1, ready: true, done, days: { [day]: 'done' } }));
await p.goto(process.env.BASE ?? 'http://localhost:5198/');
await p.getByRole('button', { name: 'Library' }).click();
for (const [i, id] of only.entries()) {
  if (i % n !== k - 1) continue;
  now = id;
  await p.locator('.topic').nth(ids.indexOf(id)).click();
  await p.waitForSelector('.stage canvas', { timeout: 15000 }); await p.waitForTimeout(500);
  const next = p.getByRole('button', { name: 'Next step' });
  for (;;) {
    for (const l of await p.locator('.lines button').all()) { await l.click(); await p.waitForTimeout(90); }
    if (!(await next.isEnabled())) break;
    await next.click(); await p.waitForTimeout(60);
  }
  await p.waitForTimeout(700);
  const said = async (what) => { await p.waitForTimeout(450); return `${what} → ${(await p.locator('.said').textContent({ timeout: 300 }).catch(() => '')) || '-'}`; };
  const log = [];
  const ranges = p.locator('.ctl input[type=range]'), sw = p.locator('.ctl .switch'), taps = p.locator('.taps .btn');
  for (let r = 0; r < (await ranges.count()); r++) for (const end of ['min', 'max', 'mid']) {
    await ranges.nth(r).evaluate((e, end) => { const v = end === 'mid' ? (Number(e.min) + Number(e.max)) / 2 : e[end]; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, end);
    log.push(await said(`${await ranges.nth(r).locator('..').locator('span').textContent()} ${end}`));
  }
  for (let r = 0; r < (await sw.count()); r++) { await sw.nth(r).click(); log.push(await said('switch')); }
  for (let r = 0; r < (await taps.count()); r++) { const t = await taps.nth(r).textContent(); await taps.nth(r).click(); log.push(await said(t)); }
  p.setDefaultTimeout(15000);
  await p.screenshot({ path: `${out}/${id}.png`, clip: { x: 0, y: 0, width: 392, height: 450 } });
  if (/NaN|Infinity|undefined/.test(log.join())) bad.push(`${id}: bad number`);
  console.log(`${id}\n  ${log.join('\n  ')}`);
  await p.getByRole('button', { name: 'Back', exact: true }).click();
}
console.log(bad.length ? `PROBLEMS\n${[...new Set(bad)].join('\n')}` : 'clean');
await b.close();
