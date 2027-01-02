// Walks through the whole app on a phone-sized screen: node scripts/walk.mjs <outdir> <light|dark>
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out = 'shots', theme = 'light'] = process.argv.slice(2), base = process.env.BASE ?? 'http://localhost:5198/';
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const c = await b.newContext({ viewport: { width: 392, height: 850 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, colorScheme: theme, reducedMotion: 'no-preference' });
const p = await c.newPage(), bad = [];
p.on('pageerror', (e) => bad.push(`page: ${e.message}`));
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && bad.push(m.text()));
p.setDefaultTimeout(20000);
let n = 0;
const shot = async (name, wait = 900) => {
  await p.waitForTimeout(wait);
  await p.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` });
  const wide = await p.evaluate(() => [...document.querySelectorAll('.page,.view,.panel')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.className));
  if (wide.length) bad.push(`${name}: sideways scroll in ${wide}`);
  const small = await p.evaluate(() => [...document.querySelectorAll('button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 30 || r.width < 30); }).map((e) => e.textContent || e.ariaLabel));
  if (small.length) bad.push(`${name}: small buttons ${small}`);
};
const tap = (t, exact = false) => p.getByRole('button', { name: t, exact }).first().click();
await p.goto(base);
await p.waitForSelector('canvas'); await shot('welcome', 1500);
await tap('Sounds fair'); await shot('reminders');
await p.getByRole('button', { name: 'Start' }).click();
await p.waitForSelector('canvas'); await shot('today', 1500);
await tap('Start, about'); await shot('rate');
await p.getByRole('radio', { name: /^6/ }).click(); await tap('Prove it'); await shot('explain-empty');
await p.locator('#explain').fill('The slider pushes the two sides together and the teeth lock somehow.'); await shot('explain');
await tap('Show me how'); await p.waitForSelector('canvas'); await shot('explore-1', 2500);
for (let i = 2; i < 9; i++) { const next = p.getByRole('button', { name: 'Next', exact: true }); if (!(await next.count())) break; await next.click(); await shot(`explore-${i}`, 1800); }
const canvas = () => p.locator('.stage canvas').boundingBox();
await p.locator('.lines button').first().click(); await shot('line', 1500);
const g = await p.locator('.grip').boundingBox(), before = (await canvas()).height;
await p.mouse.move(g.x + g.width / 2, g.y + 12); await p.mouse.down(); await p.mouse.move(g.x + g.width / 2, g.y + 130, { steps: 6 }); await p.mouse.up(); await shot('bigger');
if ((await canvas()).height < before + 80) bad.push('dragging did not make the model bigger');
await tap('Make the model fill'); await shot('full');
if (await p.evaluate(() => [window.starkBack(), 0][0]) !== true || (await p.waitForTimeout(300), await p.locator('.explore.big').count())) bad.push('back did not leave full screen');
const box = await canvas();
await p.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await shot('part');
await p.mouse.move(box.x + 100, box.y + 100); await p.mouse.down(); await p.mouse.move(box.x + 220, box.y + 130, { steps: 5 }); await p.mouse.up(); await shot('turned');
await tap('Compare'); await shot('compare'); await p.getByRole('checkbox').first().click(); await p.locator('.view').evaluate((e) => e.scrollTo(0, 9999)); await shot('compare-end');
await tap('I had 1'); await p.getByRole('radio', { name: /^2/ }).click(); await shot('rerate');
// leave halfway and come back: nothing is lost
await p.reload(); await p.waitForSelector('canvas'); await tap('Carry on'); await p.getByRole('radio', { name: /^2/, checked: true }).waitFor();
await tap('Be honest'); await p.locator('.opt').first().click(); await shot('quiz');
await tap('Continue'); await p.locator('#idea').fill('A slider that warns you before fabric gets caught.'); await shot('build');
await tap('Save it'); await shot('done', 1200);
await tap('Done for today'); await p.waitForSelector('canvas'); await shot('today-done', 1500);
await p.locator('.page').evaluate((e) => e.scrollTo(0, 9999)); await shot('today-end');
await tap('Library'); await shot('library');
await p.locator('.topic').first().click(); await p.waitForSelector('canvas'); await shot('topic', 2000);
await p.locator('.panel').evaluate((e) => e.scrollTo(0, 9999)); await shot('topic-end');
await tap('Test myself'); await shot('recall'); await tap('Check myself'); await shot('recall-show'); await tap('Still got it');
await tap('Workshop'); await shot('workshop');
await tap('You', true); await shot('you');
await tap('Settings'); await shot('settings'); await p.locator('.view').evaluate((e) => e.scrollTo(0, 9999)); await shot('settings-end');
if (await p.evaluate(() => [window.starkBack(), 0][0]) !== true) bad.push('back did not close settings');
await p.waitForTimeout(200); if (await p.evaluate(() => window.starkBack()) !== true) bad.push('back did not go to Today');
await p.waitForTimeout(200); if (await p.evaluate(() => window.starkBack()) !== false) bad.push('back did not leave the app');
await tap('Themes'); await shot('themes');
for (const t of (process.env.THEMES ?? 'Arc,Graphite,Dusk,Lamplight,Mist,Studio,Sage,Paper,Void').split(',')) { await p.locator('.theme', { hasText: t }).first().click(); await p.evaluate(() => document.fonts.ready); await shot(`theme-${t}`, 400); }
await p.evaluate(() => window.starkBack());
// a month in: fuller charts
const month = () => {
  const k = Object.keys(localStorage)[0], s = JSON.parse(localStorage[k]), ids = ['plane', 'moon', 'bank', 'lock', 'monty', 'sleep', 'qr', 'traffic', 'fridge', 'llm', 'seasons'];
  ids.forEach((id, i) => { const d = new Date(Date.now() - (i + 1) * 864e5), key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; s.done[id] = { ...s.done.zip, date: key, due: key, before: 3 + (i % 5), after: 1 + (i % 4) }; s.days[key] = i === 4 ? 'frozen' : 'done'; });
  return JSON.stringify(s);
};
const full = await p.evaluate(month);
await p.addInitScript((x) => { localStorage.stark = x; }, full);
await p.reload(); await p.waitForSelector('canvas'); await p.locator('.page').evaluate((e) => e.scrollTo(0, 9999)); await shot('today-month', 1500);
await tap('You', true); await shot('you-month'); await p.locator('.page').evaluate((e) => e.scrollTo(0, 9999)); await shot('you-month-end');
console.log(bad.length ? `PROBLEMS\n${[...new Set(bad)].join('\n')}` : `clean, ${n} screens`);
await b.close();
