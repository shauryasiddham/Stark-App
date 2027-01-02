// A contact sheet of what every tapped sentence ends up showing: node scripts/lines.mjs <outdir> <part>/<parts> [id,id] (needs vite on 5199)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, part = '1/1', only] = process.argv.slice(2), [k, n] = part.split('/').map(Number);
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1320, height: 800 } });
p.on('pageerror', (e) => console.log('PROBLEM', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('PROBLEM', m.text()));
await p.goto('http://localhost:5199/');
let ids = await p.evaluate(async () => (await import('/src/data/topics.ts')).TOPICS.map((t) => t.id));
if (only) ids = only.split(',');
for (const [i, id] of ids.entries()) {
  if (i % n !== k - 1) continue;
  await p.evaluate(async (id) => {
    const { SCENES } = await import('/src/three/scenes/index.ts'), { Stage } = await import('/src/three/stage.ts'), { byId } = await import('/src/data/topics.ts'), no = () => {};
    document.body.style.cssText = 'overflow:auto;height:auto'; document.documentElement.style.height = 'auto';
    document.body.innerHTML = '<div id=s style="position:fixed;left:-900px;width:300px;height:275px"></div><div id=g style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;font:11px/1.25 sans-serif;color:#fff;background:#1b1d21"></div>';
    const s = new Stage(document.getElementById('s'), await SCENES[id](), { onPart: no, onReadout: no, onValues: no, onTouch: no }, true), g = document.getElementById('g');
    for (const st of byId[id].steps) for (const l of st.say) { s.look(l.cam ?? st.cam, true); s.play(l, st.set); for (let q = 0; q < 25; q++) s.built.tick(s.now, (s.time += 0.05), 0.05); s.advance(0.016); const d = document.createElement('div'); d.innerHTML = `<img width=216 src="${s.renderer.domElement.toDataURL('image/jpeg', 0.8)}"><br>${l.at ? `<b style="color:#8cf">${l.at}</b> ` : ''}${l.x.replaceAll('*', '').slice(0, 95)}`; g.append(d); }
    s.dispose();
  }, id);
  await p.locator('#g').screenshot({ path: `${out}/${id}.jpg`, quality: 70, type: 'jpeg' });
}
await b.close(); console.log('drawn');
