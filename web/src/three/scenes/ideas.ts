import { C, THREE, Many, arrow, ball, beads, box, clamp, curve, cyl, geo, group, label, lerp, mat, metal, mix, rng, show, slider, tapper, toggle, tube, type Build } from '../kit';

/* --------------------------------------------------------- Monty Hall */
export const monty: Build = ({ root, part }) => {
  root.position.y = -0.7;
  root.add(box(6, 0.16, 2.4, mat('#7c2f24', { rough: 0.9 }), [0, -0.1, 0.3]), box(6, 3.5, 0.14, mat('#e8dcc4'), [0, 1.6, -0.75]));
  const doors = [0, 1, 2].map((i) => {
    const g = group([(i - 1) * 1.85, 0, -0.5]), hinge = group([-0.62, 0, 0.12]), leaf = part(box(1.24, 2.3, 0.1, mat(C.clay, { rough: 0.45 }), [0.62, 1.15, 0]), `Door ${i + 1}`, ''), knob = ball(0.07, metal(C.brass), [1.08, 1.1, 0.1]), m = leaf.material as THREE.MeshStandardMaterial;
    leaf.userData.door = i; hinge.add(leaf, knob);
    g.add(box(1.5, 0.12, 0.2, mat('#f7f1e5'), [0, 2.42, 0.05]), box(0.12, 2.4, 0.2, mat('#f7f1e5'), [-0.7, 1.2, 0.05]), box(0.12, 2.4, 0.2, mat('#f7f1e5'), [0.7, 1.2, 0.05]), box(1.25, 2.3, 0.02, mat('#2a2521'), [0, 1.15, -0.05]), hinge, label(`${i + 1}`, [0, 2.8, 0.1], 0.34));
    const car = group([0, 0.3, 0.06]); car.add(box(0.95, 0.24, 0.4, mat('#e0a92e', { metal: 0.4, rough: 0.25 }), [0, 0, 0]), box(0.5, 0.22, 0.36, mat('#e0a92e', { metal: 0.4, rough: 0.25 }), [-0.03, 0.2, 0]), ...[-0.28, 0.28].map((x) => cyl(0.11, 0.11, 0.44, mat('#26221e'), [x, -0.12, 0], [Math.PI / 2, 0, 0])));
    const goat = group([0, 0.48, 0.06]), w = mat('#f4efe4', { rough: 0.9 }); goat.add(box(0.55, 0.3, 0.26, w, undefined, undefined, 0.12), box(0.22, 0.22, 0.18, w, [0.34, 0.24, 0], undefined, 0.07), cyl(0, 0.03, 0.18, mat('#8d8272'), [0.3, 0.42, 0.05], [0, 0, 0.5]), cyl(0, 0.03, 0.18, mat('#8d8272'), [0.3, 0.42, -0.05], [0, 0, 0.5]), ...[-0.2, 0.2].map((x) => box(0.07, 0.35, 0.2, w, [x, -0.28, 0])));
    g.add(car, goat); root.add(g);
    return { g, hinge, car, goat, m, o: 0 };
  });
  const tok = part(geo(new THREE.ConeGeometry(0.2, 0.4, 24), mat(C.blue), undefined, [Math.PI, 0, 0]), 'Your choice', 'The door you’re holding on to.'); root.add(tok);
  let prize = 1, pick = -1, shown = -1, done = false, msg = 'Tap a door to choose it', stay = [0, 0], sw = [0, 0];
  const host = () => { const o = [0, 1, 2].filter((d) => d !== pick && d !== prize); return o[Math.floor(Math.random() * o.length)]; };
  const fresh = () => { prize = Math.floor(Math.random() * 3); pick = shown = -1; done = false; msg = 'Tap a door to choose it'; };
  const choose = (i: number) => { if (pick >= 0) return; pick = i; shown = host(); msg = `The host, who knows, opens door ${shown + 1}. Stay or switch?`; };
  const end = (change: boolean) => { if (pick < 0 || done) return; if (change) pick = 3 - pick - shown; done = true; const won = pick === prize, s = change ? sw : stay; s[1]++; if (won) s[0]++; msg = `${change ? 'Switched' : 'Stayed'}: ${won ? 'you win the car!' : 'goat.'} ${score()}`; };
  const score = () => `Staying won ${stay[0]}/${stay[1]}, switching ${sw[0]}/${sw[1]}`;
  return {
    init: {},
    controls: [tapper('stay', 'Stay'), tapper('switch', 'Switch'), tapper('again', 'New game'), tapper('many', 'Play 1,000')],
    act(id) {
      if (id === 'again') fresh(); else if (id === 'many') { fresh(); stay = [0, 0]; sw = [0, 0]; for (let i = 0; i < 1000; i++) { const p = Math.floor(Math.random() * 3), q = Math.floor(Math.random() * 3); stay[1]++; sw[1]++; if (p === q) stay[0]++; else sw[0]++; } msg = score(); }
      else if (pick < 0 || done) { fresh(); choose(0); } else end(id === 'switch');
    },
    tap(h) { const i = h.object.userData.door; if (i === undefined) return false; if (done) fresh(); else choose(i); return true; },
    tick(_v, t, dt) {
      doors.forEach((d, i) => { const open = i === shown || done; d.o += ((open ? 1 : 0) - d.o) * Math.min(1, dt * 5); d.hinge.rotation.y = -d.o * 1.9; show(d.car, d.o > 0.03 && i === prize); show(d.goat, d.o > 0.03 && i !== prize); d.m.color.set(i === pick ? C.blue : C.clay); });
      show(tok, pick >= 0); if (pick >= 0) tok.position.set(lerp(tok.position.x, (pick - 1) * 1.85, Math.min(1, dt * 6)), 3.35 + Math.sin(t * 3) * 0.06, 0);
    },
    readout: () => msg,
  };
};

/* ---------------------------------------------------------- birthdays */
export const birthday: Build = ({ root, part }) => {
  root.position.y = -0.55;
  const MAX = 50, body = new THREE.CapsuleGeometry(0.11, 0.24, 6, 14); body.translate(0, 0.24, 0); const hd = new THREE.SphereGeometry(0.1, 14, 10); hd.translate(0, 0.58, 0);
  const bs = new Many(body, mat('#ffffff'), MAX), hs = new Many(hd, mat('#d9a27f'), MAX); root.add(cyl(2.9, 2.85, 0.14, mat(C.bone), [0, -0.08, 0], undefined, 64), part(bs.mesh, 'People in the room', 'Each one has a random birthday.'), hs.mesh);
  const P = (MAX * (MAX - 1)) / 2, pos = new Float32Array(P * 6), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: C.blue, transparent: true, opacity: 0.3 })); lines.frustumCulled = false; root.add(lines);
  const hot = Array.from({ length: 8 }, () => { const m = cyl(0.035, 0.035, 1, mat(C.clay, { glow: 0.8 }), undefined, [0, 0, Math.PI / 2], 10), w = group(); w.add(m); root.add(w); return { w, m }; });
  const r = rng(41); let b = Array.from({ length: MAX }, () => Math.floor(r() * 365)), last = '', matches = 0;
  const prob = (n: number) => { let p = 1; for (let i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; }, date = (d: number) => new Date(2025, 0, d + 1).toLocaleDateString('en', { day: 'numeric', month: 'short' }); let day = '';
  return {
    init: { n: 5 },
    controls: [slider('n', 'People in the room', 2, 50, 1, (n) => `${Math.round(n)}`, true), tapper('new', 'Different people')],
    act: () => { b = b.map(() => Math.floor(Math.random() * 365)); last = ''; },
    tick(v) {
      const n = Math.round(v.n), key = n + b.join(); if (key === last) return; last = key;
      const at = (i: number) => { const a = (i / n) * Math.PI * 2; return [Math.cos(a) * 2.45, Math.sin(a) * 2.45]; };
      let k = 0, h = 0; matches = 0; day = ''; const lit = new Set<number>();
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [x, z] = at(i), [p, q] = at(j); pos.set([x, 0.3, z, p, 0.3, q], k); k += 6; if (b[i] === b[j]) { matches++; lit.add(i).add(j); day = date(b[i]); if (h < hot.length) { const o = hot[h++], d = Math.hypot(p - x, q - z); o.w.position.set((x + p) / 2, 0.32, (z + q) / 2); o.w.rotation.y = -Math.atan2(q - z, p - x); o.m.scale.y = d; show(o.w, true); } } }
      for (; h < hot.length; h++) show(hot[h].w, false);
      g.setDrawRange(0, k / 3); (lines.material as THREE.LineBasicMaterial).opacity = clamp(1.6 / Math.sqrt(n * 1.6), 0.16, 0.6); g.attributes.position.needsUpdate = true;
      for (let i = 0; i < MAX; i++) if (i < n) { const [x, z] = at(i); bs.put(i, x, 0, z).color(i, lit.has(i) ? C.clay : '#8fa9c6'); hs.put(i, x, 0, z); } else { bs.hide(i); hs.hide(i); }
    },
    readout: (v) => { const n = Math.round(v.n); return `${(n * (n - 1)) / 2} pairs · ${Math.round(prob(n) * 100)}% chance of a match · ${matches ? `here: yes, ${day}` : 'here: none'}`; },
  };
};

/* -------------------------------------------------------- survivorship */
export const plane: Build = ({ root, part }) => {
  root.rotation.x = 0.1;
  const skin = mat('#8c9a7c', { rough: 0.55, metal: 0.2 }), dark = mat('#3f4438', { metal: 0.4, rough: 0.4 }), g = group(); root.add(g);
  const fus = part(geo(new THREE.CapsuleGeometry(0.42, 3.9, 12, 32), skin, undefined, [Math.PI / 2, 0, 0]), 'Fuselage', 'Mostly empty space. A hole here often changes nothing.'); fus.scale.set(1, 1, 1.05);
  const wing = new THREE.Shape(); wing.moveTo(-3, -0.1).quadraticCurveTo(-3.1, 0.25, -2.8, 0.35).lineTo(0, 0.75).lineTo(2.8, 0.35).quadraticCurveTo(3.1, 0.25, 3, -0.1).lineTo(0, -0.55).lineTo(-3, -0.1);
  const ex = (s: THREE.Shape, d: number) => new THREE.ExtrudeGeometry(s, { depth: d, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
  g.add(fus, part(geo(ex(wing, 0.08), skin, [0, 0.06, 0.25], [-Math.PI / 2, 0, 0]), 'Wings', 'Big and easy to hit, but they can lose a lot and still fly.'));
  const tail = new THREE.Shape(); tail.moveTo(-1.1, -0.2).lineTo(-1, 0.15).lineTo(0, 0.3).lineTo(1, 0.15).lineTo(1.1, -0.2).lineTo(-1.1, -0.2); g.add(geo(ex(tail, 0.05), skin, [0, 0.1, 2.1], [-Math.PI / 2, 0, 0]), box(0.07, 0.9, 0.55, skin, [0, 0.6, 2.1], [0.2, 0, 0]));
  g.add(part(ball(0.34, mat('#bcd4e6', { opacity: 0.6, rough: 0.05 }), [0, 0.27, -1.25]), 'Cockpit', 'Very few returning planes had holes here. That’s the clue, not good news.'));
  const props: THREE.Group[] = []; for (const x of [-1.3, 1.3]) { g.add(part(geo(new THREE.CapsuleGeometry(0.24, 0.8, 10, 24), dark, [x, 0.05, -0.55], [Math.PI / 2, 0, 0]), 'Engine', 'Almost no returning planes had been hit here.')); const p = group([x, 0.05, -1.25]); for (let i = 0; i < 3; i++) { const b = group(undefined, [0, 0, (i * Math.PI * 2) / 3]); b.add(box(0.08, 0.62, 0.03, dark, [0, 0.33, 0])); p.add(b); } g.add(p); props.push(p); }
  const r = rng(12), safe: number[][] = [], lost: number[][] = [];
  const shell = (z: number, a: number) => [Math.sin(a) * 0.43, Math.cos(a) * 0.43, z]; for (let i = 0; i < 34; i++) safe.push(shell(-0.5 + r() * 2.3, (r() - 0.5) * 2)); for (let i = 0; i < 62; i++) { const x = (0.55 + r() * 2.2) * (r() < 0.5 ? -1 : 1); if (Math.abs(Math.abs(x) - 1.3) < 0.34) { i--; continue; } safe.push([x, 0.19, 0.25 - (r() - 0.45) * (0.75 - Math.abs(x) * 0.14)]); } for (let i = 0; i < 14; i++) safe.push([(r() - 0.5) * 1.8, 0.2, 2.05 + (r() - 0.5) * 0.25]);
  for (let i = 0; i < 46; i++) { const a = (r() - 0.5) * 2.4; lost.push([(i % 2 ? 1 : -1) * 1.3 + Math.sin(a) * 0.25, 0.05 + Math.cos(a) * 0.25, -0.95 + r() * 0.8]); } for (let i = 0; i < 20; i++) { const a = (r() - 0.5) * 1.8, b = (r() - 0.5) * 1.2; lost.push([Math.sin(a) * 0.35, 0.27 + Math.cos(a) * Math.cos(b) * 0.35, -1.25 + Math.sin(b) * 0.34]); }
  const A = beads(safe.length, 0.055, mat('#1d1a17')), B = beads(lost.length, 0.065, mat(C.red, { glow: 0.7 })); g.add(part(A.mesh, 'Holes in planes that came back', 'All the data anyone could see.'), part(B.mesh, 'Hits on planes that didn’t', 'Nobody could measure these. You have to work out that they exist.'));
  return {
    init: { back: 1, lost: 0 },
    controls: [toggle('back', 'Planes that came back'), toggle('lost', 'Planes that didn’t')],
    tick(v, t) { safe.forEach((p, i) => (v.back * safe.length * 1.02 > i ? A.put(i, p[0], p[1], p[2]) : A.hide(i))); lost.forEach((p, i) => (v.lost * lost.length * 1.02 > i ? B.put(i, p[0], p[1], p[2]) : B.hide(i))); g.position.y = Math.sin(t * 0.9) * 0.08; g.rotation.z = Math.sin(t * 0.7) * 0.03; props.forEach((p) => (p.rotation.z = t * 14)); },
    readout: (v) => (v.lost > 0.5 && v.back > 0.5 ? 'The full picture: engines and cockpit were the deadly spots' : v.lost > 0.5 ? 'The planes missing from the data' : v.back > 0.5 ? 'Where would you add armour?' : 'Turn on a group to see its hits'),
  };
};

/* ------------------------------------------------------ language model */
type Next = [string, number][];
const LM: Record<string, Next> = {
  '': [['cat', 3], ['dog', 2.6], ['robot', 1.6], ['moon', 0.9], ['idea', 0.2]], cat: [['sat', 3], ['slept', 2.2], ['ran', 1.6], ['ate', 1.2], ['sang', -0.8]], dog: [['barked', 3], ['ran', 2.5], ['slept', 1.8], ['sat', 1.5], ['sang', -1]], robot: [['moved', 2.4], ['spoke', 2.1], ['stopped', 1.9], ['sat', 0.6], ['sang', 0.3]], moon: [['rose', 2.8], ['shone', 2.6], ['hid', 1.1], ['moved', 0.8], ['spoke', -1.2]], idea: [['grew', 2.5], ['stopped', 1.2], ['ran', 0.4], ['slept', -0.7], ['rose', 0.9]],
  '*': [['on the', 2.4], ['near the', 2], ['under the', 1.7], ['quietly.', 1.5], ['inside the', 0.8]], 'the': [['mat.', 2.8], ['table.', 1.9], ['tree.', 1.8], ['house.', 1.7], ['volcano.', -1]],
};
export const llm: Build = ({ root, part }) => {
  root.position.y = -1.35; root.add(box(6, 0.12, 2.6, mat(C.bone), [0, -0.07, 0]));
  const bars = Array.from({ length: 5 }, (_, i) => { const x = -2.2 + i * 1.1, m = mat(C.blue, { rough: 0.35 }), b = part(box(0.7, 1, 0.7, m, [x, 0.5, 0], undefined, 0.05), 'One possible next word', 'Its height is the chance of being picked. A real model scores every word-piece it knows, often 100,000 or more.'), t = label('', [x, 0, 0], 0.3), q = label('', [x, -0.02, 0.95], 0.27); root.add(b, t, q); return { b, m, t, q, h: 0.1, x }; });
  const said = label('The …', [0, 3.5, 0], 0.42); root.add(said);
  const dart = part(arrow(0.9, C.clay, [0, 0, 0], [Math.PI, 0, 0]), 'The dice roll', 'The model doesn’t always take the tallest bar. It rolls weighted dice.'); root.add(dart);
  let words: string[] = [], hit = -1, flash = 0;
  const opts = () => { const w = words.at(-1) ?? ''; return LM[w] ?? (w.endsWith('the') ? LM.the : w.endsWith('.') ? [] : LM['*']); };
  const soft = (o: Next, T: number) => { const e = o.map(([, s]) => Math.exp(s / Math.max(T, 0.05) - 3 / Math.max(T, 0.05))), z = e.reduce((a, b) => a + b, 0); return e.map((x) => x / z); };
  let shownOpts = opts(), T = 0.8;
  return {
    init: { temp: 0.8 },
    controls: [slider('temp', 'Temperature', 0.1, 3, 0.05, (n) => n.toFixed(1)), tapper('next', 'Pick the next word'), tapper('again', 'Start again')],
    act(id) { if (flash > 0) return; if (id === 'again' || !opts().length) { words = []; shownOpts = opts(); hit = -1; return; } shownOpts = opts(); const p = soft(shownOpts, T); let x = Math.random(); hit = p.findIndex((q) => (x -= q) <= 0); if (hit < 0) hit = 0; flash = 1.1; },
    tick(v, _t, dt) {
      T = v.temp; if (flash > 0 && (flash -= dt) <= 0) { words.push(shownOpts[hit][0]); hit = -1; if (opts().length) shownOpts = opts(); }
      const p = soft(shownOpts, v.temp), over = !opts().length;
      bars.forEach((b, i) => { b.h = lerp(b.h, over ? 0.03 : 0.04 + p[i] * 3, Math.min(1, dt * 7)); b.b.scale.y = b.h; b.b.position.y = b.h / 2; b.t.position.y = b.h + 0.28; b.t.set(over ? '' : `${p[i] < 0.01 ? '<1' : Math.round(p[i] * 100)}%`); show(b.t, !over); b.q.set(shownOpts[i][0]); show(b.q, !over); b.m.color.set(i === hit ? C.clay : C.blue); });
      show(dart, hit >= 0); if (hit >= 0) dart.position.set(bars[hit].x, bars[hit].h + 1.5 + Math.sin(flash * 9) * 0.08, 0);
      said.set(`The ${words.join(' ')}${over ? '' : ' …'}`);
    },
    readout: (v) => (!opts().length ? 'Finished. Start again and you may get a different sentence' : v.temp < 0.35 ? 'Low temperature: nearly always the safest word' : v.temp > 1.8 ? 'High temperature: odd words get a real chance' : 'Scores become chances, then the dice are rolled'),
  };
};

/* -------------------------------------------------------- Galton board */
export const galton: Build = ({ root, part }) => {
  root.position.y = 0.1; const ROWS = 10, S = 0.4, TOP = 2.35, RH = 0.27, N = 340, FLOOR = -2.9;
  root.add(box(5, 6.2, 0.12, mat('#e9dec8'), [0, -0.15, -0.24]), part(box(5, 6.2, 0.05, mat('#dbe8f0', { opacity: 0.12 }), [0, -0.15, 0.24]), 'Glass front', 'Keeps the balls in one layer.'));
  const pegs = new Many(new THREE.CylinderGeometry(0.045, 0.045, 0.36, 14), metal(C.brass), 66); let k = 0; for (let r = 0; r < ROWS; r++) for (let i = 0; i <= r; i++) pegs.put(k++, (i - r / 2) * S, TOP - r * RH - 0.14, 0, 1, [Math.PI / 2, 0, 0]); root.add(part(pegs.mesh, 'Pegs', 'At each one, a ball goes left or right. It’s a coin flip.'));
  for (let i = 0; i <= ROWS + 1; i++) root.add(box(0.03, 2.5, 0.36, mat('#b9a684'), [(i - (ROWS + 1) / 2) * S, -1.68, 0]));
  const d = beads(N, 0.075, mat('#ffffff', { rough: 0.3 })); root.add(part(d.mesh, 'Balls', 'You can’t predict one. You can predict a thousand.')); for (let i = 0; i < N; i++) d.color(i, C.clay);
  type B = { t: number; path: number[]; bin: number; slot: number }; let balls: B[] = [], bins = new Array(ROWS + 1).fill(0), wait = 0, bias = 0.5;
  const add = () => { if (balls.length >= N) return; const path = [0]; let x = 0; for (let i = 0; i < ROWS; i++) { x += Math.random() < bias ? 0.5 : -0.5; path.push(x); } const bin = Math.round(x + ROWS / 2); balls.push({ t: 0, path, bin, slot: bins[bin]++ }); };
  return {
    init: { bias: 0.5, rate: 0.5 },
    controls: [slider('bias', 'Chance of going right', 0.1, 0.9, 0.01, (n) => `${Math.round(n * 100)}%`), slider('rate', 'Pour speed'), tapper('clear', 'Empty it')],
    act: () => { balls = []; bins = bins.map(() => 0); for (let i = 0; i < N; i++) d.hide(i); },
    tick(v, _t, dt) {
      bias = v.bias; wait -= dt * (1 + v.rate * 45); while (wait < 0) { wait += 1; add(); }
      balls.forEach((b, i) => {
        if (b.t > 99) return; b.t += dt * 7; const r = Math.floor(b.t), u = b.t - r; let x: number, y: number;
        const cols = 4, sy = FLOOR + 0.02 + Math.floor(b.slot / cols) * 0.1, sx = (b.bin - ROWS / 2) * S + ((b.slot % cols) - 1.5) * 0.085;
        if (r < ROWS) { x = lerp(b.path[r], b.path[r + 1], u) * S; y = TOP - (r + u) * RH + Math.sin(u * Math.PI) * 0.1; } else { const f = b.t - ROWS, y0 = TOP - ROWS * RH; x = lerp(b.path[ROWS] * S, sx, clamp(f)); y = y0 - f * f * 0.3; if (y <= sy) { y = sy; x = sx; b.t = 100; } }
        d.put(i, x, y, (b.slot % 2 ? 0.05 : -0.05));
      });
    },
    readout: () => { const n = balls.length, m = bins.slice(4, 7).reduce((a, b) => a + b, 0); return n < N ? `${n} balls${n > 30 ? ` · ${Math.round((m / n) * 100)}% landed in the middle three slots` : ''}` : `Full: ${Math.round((m / n) * 100)}% are in the middle three slots. Empty it to go again`; },
  };
};

/* ---------------------------------------------------- Simpson's paradox */
export const simpson: Build = ({ root, part }) => {
  const r = rng(6), G = 4, K = 26, cols = [C.clay, C.blue, C.ochre, C.green], d = beads(G * K, 0.085, mat('#ffffff', { rough: 0.35 })), names = ['Teens', '20s and 30s', '40s and 50s', '60 plus'];
  root.add(box(5, 0.08, 5, mat(C.bone), [0, -2, 0]), arrow(4.9, C.ink, [-2.5, -1.95, 2.5], [0, 0, -Math.PI / 2]), arrow(4.2, C.ink, [-2.5, -1.95, 2.5]), arrow(4.9, C.ink, [-2.5, -1.95, 2.5], [-Math.PI / 2, 0, 0]));
  root.add(label('More exercise', [1.5, -2.35, 2.6], 0.27), label('Cholesterol', [-2.5, 2.55, 2.5], 0.27), label('Older', [-2.6, -1.6, -2.5], 0.27)); root.add(part(d.mesh, 'One person', 'Made-up people, to show the trap. Each has an age, an amount of exercise and a cholesterol level.'));
  for (let g = 0; g < G; g++) for (let i = 0; i < K; i++) { const u = (r() - 0.5) * 2, x = -1.35 + g * 0.9 + u * 0.72, y = -1.05 + g * 0.72 - u * 0.5 + (r() - 0.5) * 0.35; d.put(g * K + i, x, y, 1.8 - g * 1.2 + (r() - 0.5) * 0.3); d.color(g * K + i, cols[g]); }
  const fit = part(tube(curve([[-2.1, -1.35, 0], [0, 0.03, 0], [2.1, 1.41, 0]]), 0.045, mat(C.ink)), 'Everyone together', 'Seems to say exercise raises cholesterol.'); fit.position.z = 0; root.add(fit);
  const own = Array.from({ length: G }, (_, g) => { const x = -1.35 + g * 0.9, y = -1.05 + g * 0.72, z = 1.8 - g * 1.2, a = group(); a.add(tube(curve([[x - 0.8, y + 0.55, z], [x, y, z], [x + 0.8, y - 0.55, z]]), 0.05, mat(cols[g], { glow: 0.25 })), label(names[g], [x + 1.25, y - 0.62, z], 0.24)); root.add(part(a, names[g], 'Inside one age group, more exercise goes with lower cholesterol.')); return a; });
  return {
    init: { col: 0, each: 0, all: 1 },
    controls: [toggle('col', 'Colour by age'), toggle('all', 'Trend for everyone'), toggle('each', 'Trend inside each age group')],
    tick(v) { for (let g = 0; g < G; g++) { const c = mix('#8d857a', cols[g], v.col); for (let i = 0; i < K; i++) d.color(g * K + i, c); show(own[g], v.each > 0.5); } show(fit, v.all > 0.5); },
    readout: (v) => (v.each > 0.5 ? 'Every single group goes down. Turn the model to see them separate' : 'From the front: more exercise, higher cholesterol?'),
  };
};
