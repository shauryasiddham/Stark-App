// Contact sheets of every scene: node scripts/shots.mjs <out dir> [ids]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], only = process.argv[3]?.split(',');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 390, height: 420 } });
p.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text()));
p.on('pageerror', (e) => console.log('PAGEERR', e.message));
await p.goto('http://localhost:5199/lab.html');
await p.waitForFunction(() => window.show);
const ids = only ?? (await p.evaluate(async () => Object.keys((await import('/src/data/topics.ts')).byId)));
for (const id of ids) {
  const n = await p.evaluate(async (id) => (await import('/src/data/topics.ts')).byId[id].steps.length, id);
  for (let s = 0; s < n; s++) { await p.evaluate(([id, s]) => window.show(id, s), [id, s]); await p.screenshot({ path: `${out}/${id}-${s}.png` }); }
}
await b.close();
