// Puts the topics into the tutor page: node scripts/tutor.mjs  ->  ../tutor/out/index.html
import { createServer } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const v = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const { TOPICS } = await v.ssrLoadModule('/src/data/topics.ts');
const list = TOPICS.map(({ id, area, name, ask, steps, points, more, fine }) => ({ id, area, name, ask, steps: steps.map((s) => `${s.t}: ${s.say.map((l) => l.x).join(' ').replaceAll('*', '')}${s.ex ? ` Worked example: ${s.ex.q}. ${s.ex.a.join(' ')} ${s.ex.so}` : ''}`), points, more, fine }));
mkdirSync('../tutor/out', { recursive: true });
writeFileSync('../tutor/out/index.html', readFileSync('../tutor/page.html', 'utf8').replace('__TOPICS__', () => `[\n${list.map((t) => JSON.stringify(t).replaceAll('<', '\\u003c')).join(',\n')}\n]`));
await v.close();
