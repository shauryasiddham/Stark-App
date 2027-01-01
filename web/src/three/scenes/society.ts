import { C, THREE, blocks, box, clamp, cyl, geo, group, label, lerp, mat, mix, pct, rng, show, slider, tapper, toggle, torus, Many, type Build } from '../kit';

const coins = (n: number, c: string = C.ochre) => new Many(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 28), mat(c, { metal: 0.45, rough: 0.35 }), n);
const person = () => { const a = new THREE.CapsuleGeometry(0.13, 0.26, 6, 14); a.translate(0, 0.26, 0); const b = new THREE.SphereGeometry(0.12, 14, 10); b.translate(0, 0.66, 0); return { a, b }; };
/** A crowd: bodies can be coloured, heads follow. */
function crowd(n: number) {
  const { a, b } = person(), body = new Many(a, mat('#ffffff', { rough: 0.6 }), n), head = new Many(b, mat('#d9a27f', { rough: 0.6 }), n), g = group();
  g.add(body.mesh, head.mesh);
  return { g, n, put(i: number, x: number, y: number, z: number, s = 1) { body.put(i, x, y, z, s); head.put(i, x, y, z, s); }, hide(i: number) { body.hide(i); head.hide(i); }, color: (i: number, c: string) => body.color(i, c) };
}

/* --------------------------------------------------------------- bank */
export const bank: Build = ({ root, part }) => {
  root.position.y = -1.15;
  root.add(box(6, 0.16, 3, mat(C.bone), [0, -0.1, 0]));
  const roof = part(group([0, 0, -1.05]), 'The bank', 'It writes two lists: what people owe it, and what it owes people. Most money is just entries in the second list.');
  for (const x of [-1.5, -0.5, 0.5, 1.5]) roof.add(cyl(0.13, 0.15, 2, mat('#f0e8d8'), [x, 1, 0]));
  const t = new THREE.Shape(); t.moveTo(-2, 0).lineTo(2, 0).lineTo(0, 0.8).lineTo(-2, 0);
  roof.add(box(4, 0.16, 0.5, mat('#e4d9c3'), [0, 2.08, 0]), geo(new THREE.ExtrudeGeometry(t, { depth: 0.4, bevelEnabled: false }), mat('#e4d9c3'), [0, 2.16, -0.2])); root.add(roof);
  const loans = coins(90, C.clay), deps = coins(110, C.blue), res = coins(12, C.ochre);
  root.add(part(loans.mesh, 'Loans', 'Promises to pay the bank back. To the bank, these are valuable: they earn interest.'), part(deps.mesh, 'Deposits (your money)', 'The number in your banking app. It’s a promise from the bank to you, not coins in a box.'), part(res.mesh, 'Cash and reserves', 'Money the bank can hand over right now. It’s much smaller than what it has promised.'));
  root.add(label('Owed to the bank', [-1.7, 2.35, 0.7], 0.25, C.clay), label('Owed by the bank', [1.7, 2.35, 0.7], 0.25, C.blue), label('Ready cash', [0, 0.95, 1.1], 0.22));
  const pile = (c: Many, n: number, x: number, z: number, cols: number) => { for (let i = 0; i < c.n; i++) { const k = i % cols, a = (k / cols) * Math.PI * 2; if (i < n) c.put(i, x + (cols > 1 ? Math.cos(a) * 0.52 : 0), Math.floor(i / cols) * 0.1 + 0.05, z + (cols > 1 ? Math.sin(a) * 0.45 : 0), Math.min(1, n - i)); else c.hide(i); } };
  const line = crowd(14); root.add(part(line.g, 'People who want their cash', 'One at a time is fine. All at once isn’t, for any bank.'));
  for (let i = 0; i < 14; i++) line.color(i, [C.blue, C.green, C.plum, C.ochre][i % 4]);
  return {
    init: { lend: 0.15, run: 0 },
    controls: [slider('lend', 'New loans made', 0, 1, 0.01, (n) => `$${Math.round(n * 80)}k`), slider('run', 'People withdrawing', 0, 1, 0.01, pct)],
    tick(v, time) {
      const L = v.lend * 80, out = Math.min(10, v.run * (L + 10)), cash = 10 - out;
      pile(loans, L, -1.7, 0.45, 6); pile(deps, L + 10 - out, 1.7, 0.45, 6); pile(res, cash, 0, 0.75, 1);
      const q = Math.round(v.run * 14);
      for (let i = 0; i < 14; i++) { if (i < q) line.put(i, 2.4 - i * 0.36, 0, 1.3 + Math.abs(Math.sin(time * 3 + i)) * 0.03 + (i % 2) * 0.08, 0.85); else line.hide(i); }
    },
    readout: (v) => { const L = Math.round(v.lend * 80), want = v.run * (L + 10); return want > 10.05 ? `Bank run: $${Math.round(want)}k wanted, only $10k in cash` : `$10k cash went in. $${Math.round(L + 10 - want)}k now sits in people’s accounts`; },
  };
};

/* ------------------------------------------------------------- queues */
export const queues: Build = ({ root, part }) => {
  root.position.set(0, -0.9, -0.2);
  root.add(box(6, 0.12, 4, mat(C.bone), [0, -0.07, -0.4]));
  const desks = [0, 1].map((i) => { const g = part(group([i ? 1.1 : 0, 0, -1.7]), 'Counter', 'Serves one person at a time. Each takes a different amount of time.'); g.add(box(0.95, 0.62, 0.45, mat(C.clay), [0, 0.31, 0]), box(1.05, 0.07, 0.55, mat('#f0e8d8'), [0, 0.65, 0])); root.add(g); return g; });
  const N = 54, c = crowd(N); root.add(part(c.g, 'People waiting', 'They turn up at random. Sometimes nobody, sometimes three at once.'));
  const r = rng(21); type P = { x: number; z: number; c: number; need: number }; let q: P[] = [], at: (P | null)[] = [null, null], next = 0.4, fast = 0, lastRho = -1;
  const bars = blocks(50, mat('#ffffff')); root.add(part(bars.mesh, 'Average wait', 'How long the average queue is at each level of busy. Notice where it takes off.'));
  const spot = (i: number) => { const row = Math.floor(i / 9), k = i % 9; return { x: (row % 2 ? -1 : 1) * (1.6 - k * 0.4), z: -0.75 + row * 0.55 }; };
  const expo = (m: number) => -Math.log(1 - r() * 0.999) * m;
  const step = (dt: number, rho: number, two: boolean) => {
    next -= dt; if (next <= 0) { next = expo(1 / rho); if (q.length < 50) q.push({ x: -3, z: 2.2, c: Math.floor(r() * 4), need: expo(1) }); }
    for (let k = 0; k < (two ? 2 : 1); k++) { const p = at[k]; if (p && (p.need -= dt) <= 0) at[k] = null; if (!at[k] && q.length) at[k] = q.shift()!; }
  };
  return {
    init: { busy: 0.6, two: 0 },
    controls: [slider('busy', 'How busy the counter is', 0.3, 0.98, 0.01, pct), toggle('two', 'Open a second counter')],
    tick(v, t, dt) {
      const two = v.two > 0.5; show(desks[1], two); if (!two) at[1] = null;
      if (Math.abs(v.busy - lastRho) > 0.01) { lastRho = v.busy; fast = 2.5; }
      // after a change, hurry to where the queue settles
      const n = fast > 0 ? 40 : 1; fast -= dt; for (let i = 0; i < n; i++) step(dt * 2.2, v.busy, two);
      let i = 0; const draw = (p: P, x: number, z: number) => { p.x += (x - p.x) * Math.min(1, dt * 5); p.z += (z - p.z) * Math.min(1, dt * 5); c.put(i, p.x, 0, p.z, 0.95); c.color(i++, [C.blue, C.green, C.plum, C.ochre][p.c]); };
      at.forEach((p, k) => p && draw(p, k ? 1.1 : 0, -1.25)); q.forEach((p, k) => { const s = spot(k); draw(p, s.x, s.z); }); while (i < N) c.hide(i++);
      for (let b = 0; b < 35; b++) { const u = 0.3 + b * 0.02, w = (u * u) / (1 - u), h = Math.min(3, w * 0.065) + 0.02, on = !two && b === Math.round((v.busy - 0.3) / 0.02); bars.put(b, -2.6 + b * 0.15, h / 2, -2.15, [0.12, h, 0.12]).color(b, on ? C.clay : '#d8c9ae'); }
      void t;
    },
    readout: (v) => { const u = v.busy, w = v.two > 0.5 ? (u / 2) ** 2 / (1 - (u / 2) ** 2) : u / (1 - u); return `${Math.round(u * 100)}% busy${v.two > 0.5 ? ' for one, shared by two' : ''}: average wait ${w < 0.95 ? w.toFixed(1) : Math.round(w * 10) / 10}× the time of being served`; },
  };
};

/* ---------------------------------------------------------- elections */
const MAPS = (() => {
  const A = Array.from({ length: 50 }, (_, i) => i % 5), B = Array.from({ length: 50 }, (_, i) => Math.floor(i / 5 / 2)), G = new Array(50).fill(3);
  for (let d = 0; d < 3; d++) for (let r = d * 3; r < d * 3 + 3; r++) { G[r * 5] = G[r * 5 + 1] = G[r * 5 + 2] = d; if (r === d * 3) G[r * 5 + 3] = d; }
  for (const [r, c] of [[9, 0], [9, 1], [9, 2], [9, 3], [7, 3], [8, 3], [6, 4], [7, 4], [8, 4], [9, 4]]) G[r * 5 + c] = 4;
  return [A, B, G];
})();
export const isRed = (i: number) => i % 5 < 2;
export const seats = (m: number) => [0, 1, 2, 3, 4].map((d) => MAPS[m].reduce((n, k, i) => n + (k === d && isRed(i) ? 1 : 0), 0) > 5);
export const mapCells = MAPS;
export const votes: Build = ({ root, part }) => {
  root.position.set(0.1, -0.75, 0.3);
  const S = 0.56, c = crowd(50), tiles = blocks(50, mat('#ffffff'), 0.05); root.add(part(c.g, '50 voters', '20 red and 30 blue. They never move and never change their minds.'), part(tiles.mesh, 'Districts', 'Each shade is one district of exactly 10 people. Whoever has more people there wins its seat.'));
  const X = (i: number) => ((i % 5) - 2) * S * 1.05, Z = (i: number) => (Math.floor(i / 5) - 4.5) * S;
  for (let i = 0; i < 50; i++) c.color(i, isRed(i) ? C.clay : C.blue);
  const walls = blocks(100, mat(C.ink, { rough: 0.6 }), 0.02); root.add(walls.mesh);
  const flags = [0, 1, 2, 3, 4].map((i) => { const g = part(group([-2.15 + i * 1.02 + 0.1, 0.1, -3.25]), 'A seat', 'The colour shows who won that district.'), m = mat(C.blue); g.add(cyl(0.035, 0.035, 1.9, mat(C.dark), [0, 0.95, 0]), box(0.62, 0.4, 0.04, m, [0.33, 1.65, 0])); root.add(g); return m; });
  const tone = ['#f1e4c9', '#e2cfa8', '#f7efdf', '#d5c6a8', '#eadbbd'];
  let was = -1;
  return {
    init: { map: 0 },
    controls: [slider('map', 'Redraw the lines', 0, 2, 1, (n) => ['Map A', 'Map B', 'Map C'][Math.round(n)], true)],
    tick(v, t) {
      const m = Math.round(v.map), D = MAPS[m];
      for (let i = 0; i < 50; i++) c.put(i, X(i), 0.06 + Math.abs(Math.sin(t * 1.6 + i * 1.7)) * 0.02, Z(i), 0.8);
      if (m === was) return; was = m;
      let w = 0;
      for (let i = 0; i < 50; i++) {
        tiles.put(i, X(i), 0, Z(i), [S * 1.05, 0.1, S]).color(i, tone[D[i]]);
        if (i % 5 < 4 && D[i] !== D[i + 1]) walls.put(w++, X(i) + S * 0.525, 0.16, Z(i), [0.06, 0.3, S + 0.06]);
        if (i < 45 && D[i] !== D[i + 5]) walls.put(w++, X(i), 0.16, Z(i) + S / 2, [S * 1.05 + 0.06, 0.3, 0.06]);
      }
      while (w < walls.n) walls.hide(w++);
      const won = seats(m).sort((a, b) => Number(b) - Number(a)); flags.forEach((f, i) => f.color.set(won[i] ? C.clay : C.blue));
    },
    readout: (v) => { const r = seats(Math.round(v.map)).filter(Boolean).length; return `Same 20 red and 30 blue voters. Seats: red ${r}, blue ${5 - r}`; },
  };
};

/* ------------------------------------------------------------ traffic */
export const traffic: Build = ({ root, part }) => {
  root.position.y = -0.3; root.rotation.x = 0.1;
  const R = 2.45, L = 230, MAX = 26, road = geo(new THREE.RingGeometry(R - 0.34, R + 0.34, 90), mat('#57514a', { rough: 1, double: true }), [0, 0, 0], [-Math.PI / 2, 0, 0]);
  root.add(cyl(3.1, 3.05, 0.16, mat('#9db07f', { rough: 1 }), [0, -0.1, 0], undefined, 72), part(road, 'A ring road', 'No traffic lights, no junctions, no crash. Any jam here has to come from the drivers.'), torus(R, 0.012, mat('#f0e5c8'), [0, 0.01, 0], [Math.PI / 2, 0, 0]));
  const body = blocks(MAX, mat('#ffffff', { rough: 0.3, metal: 0.2 }), 0.12), cab = blocks(MAX, mat('#2e2a26', { rough: 0.2 }), 0.12); root.add(part(body.mesh, 'Cars', 'Green is moving freely. Red is nearly stopped. Each driver only watches the car in front.'), cab.mesh);
  let n = 0, x: number[] = [], s: number[] = [], jam = 0;
  const fill = (k: number) => { n = k; x = Array.from({ length: k }, (_, i) => (i / k) * L + Math.sin(i * 12.9) * (k > 20 ? 1.4 : 0.25)); s = x.map(() => V((L / k))); };
  const V = (h: number) => 6.75 * (Math.tanh(0.3 * (h - 9.2)) + 0.72);
  return {
    init: { cars: 24, calm: 0 },
    controls: [slider('cars', 'Cars on the road', 10, 26, 1, (k) => `${Math.round(k)}`, true), slider('calm', 'How smoothly people drive', 0, 1, 0.01, pct), tapper('brake', 'Make one car brake')],
    act: () => { if (n) s[0] = 0; },
    tick(v, _t, dt) {
      const k = Math.round(v.cars); if (k !== n) fill(k);
      for (let q = 0; q < 6; q++) { const d = Math.min(dt, 0.04) * 0.55, a = lerp(1.15, 3.4, v.calm), h = x.map((p, i) => ((x[(i + 1) % n] - p) % L + L) % L); s = s.map((u, i) => Math.max(0, h[i] < 5 ? Math.min(u, 0.5) : u + d * (a * (V(h[i]) - u) + v.calm * 1.2 * (s[(i + 1) % n] - u)))); x = x.map((p, i) => (p + s[i] * d) % L); }
      jam = s.filter((u) => u < 3).length;
      for (let i = 0; i < MAX; i++) { if (i >= n) { body.hide(i); cab.hide(i); continue; } const a = (x[i] / L) * Math.PI * 2, px = Math.cos(a) * R, pz = -Math.sin(a) * R; body.put(i, px, 0.13, pz, [0.24, 0.17, 0.44], [0, a, 0]).color(i, mix('#cf3b2c', '#5aa564', clamp(s[i] / 8))); cab.put(i, px, 0.25, pz, [0.2, 0.13, 0.22], [0, a, 0]); }
    },
    readout: () => { const avg = (s.reduce((a, b) => a + b, 0) / n) * 3.6; return `${jam ? `Jam: ${jam} cars nearly stopped` : 'Flowing'} · average ${Math.round(avg)} km/h`; },
  };
};

/* ----------------------------------------------------------- compound */
export const compound: Build = ({ root, part }) => {
  root.position.set(0, -1.75, 0);
  const N = 41, W = 5.4, a = blocks(N, mat('#ffffff', { rough: 0.4, metal: 0.15 }), 0.03), b = blocks(N, mat('#ffffff', { rough: 0.4 }), 0.03), c = blocks(N, mat('#ffffff', { rough: 0.5 }), 0.03);
  root.add(box(W + 0.5, 0.1, 2.6, mat(C.bone), [0, -0.06, 0]), part(a.mesh, 'With compounding', 'Interest earns its own interest. Each year’s step is bigger than the last.'), part(b.mesh, 'Interest on the original only', 'The same rate, but you take the interest out each year. It grows in a straight line.'), part(c.mesh, 'What you put in', 'Just the money from your pocket.'));
  const mark = part(box(0.05, 4.3, 2.4, mat(C.clay, { opacity: 0.3 }), [0, 2.1, 0]), 'This year', 'Slide through the years.'); root.add(mark);
  root.add(label('Compounding', [-1.6, 3.2, -0.7], 0.26, C.clay), label('Simple interest', [-1.6, 2.2, 0.1], 0.24, C.blue), label('Put in', [-1.9, 1.3, 0.9], 0.22));
  const val = (r: number, y: number) => Math.pow(1 + r / 100, y) * 1000;
  return {
    init: { y: 10, r: 7 },
    controls: [slider('y', 'Years', 0, 40, 1, (n) => `${Math.round(n)}`), slider('r', 'Growth each year', 0, 12, 0.5, (n) => `${n.toFixed(1)}%`)],
    tick(v) {
      const k = 4 / Math.max(15000, val(v.r, 40));
      for (let i = 0; i < N; i++) { const x = -W / 2 + ((i + 0.5) / N) * W, on = i <= v.y + 0.5, w = (W / N) * 0.84, p = (q: typeof a, h: number, z: number, col: string) => q.put(i, x, (h * k) / 2, z, [w, Math.max(0.01, h * k), 0.6]).color(i, on ? col : '#e6dcc8'); p(a, val(v.r, i), -0.75, C.clay); p(b, 1000 * (1 + (v.r / 100) * i), 0.05, C.blue); p(c, 1000, 0.85, C.ochre); }
      mark.position.x = -W / 2 + ((v.y + 0.5) / N) * W;
    },
    readout: (v) => `$1,000 becomes $${Math.round(val(v.r, v.y)).toLocaleString('en')}. Without compounding: $${Math.round(1000 * (1 + (v.r / 100) * v.y)).toLocaleString('en')}`,
  };
};

/* ---------------------------------------------------------- insurance */
export const insurance: Build = ({ root, part }) => {
  root.position.set(0, -0.75, 0.2);
  const G = 20, MAX = G * G, S = 0.235, walls = blocks(MAX, mat('#ffffff', { rough: 0.7 }), 0.03), cone = new THREE.ConeGeometry(0.14, 0.13, 4); cone.rotateY(Math.PI / 4);
  const roofs = new Many(cone, mat('#ffffff', { rough: 0.7, flat: true }), MAX), fire = new Many(new THREE.ConeGeometry(0.1, 0.36, 10), mat('#f08a24', { glow: 1 }), MAX);
  root.add(box(5.1, 0.12, 5.1, mat('#a7b98a', { rough: 1 }), [0, -0.06, 0.35]), part(walls.mesh, 'Homes', 'Each one has a 2% chance of a $100,000 disaster this year. Nobody knows which.'), roofs.mesh, part(fire.mesh, 'This year’s losses', 'Terrible for the owner. Small when everyone shares it.'));
  const YEARS = 24, bars = blocks(YEARS, mat('#ffffff'), 0.03); root.add(part(bars.mesh, 'Cost per home, each year', 'Total damage divided by the number of homes. With more homes, this becomes steady and predictable.'), label('Cost per home, year by year', [0, 2.1, -2.6], 0.25));
  const r = rng(8); let n = 0, hist: number[] = [], burn = new Set<number>(), h = new Float32Array(YEARS), order: number[] = [];
  const year = () => { burn = new Set(); for (let i = 0; i < n; i++) if (r() < 0.02) burn.add(i); hist.push((burn.size * 100000) / n); hist = hist.slice(-YEARS); };
  order = Array.from({ length: MAX }, (_, i) => i).sort((a, b) => Math.hypot((a % G) - 9.5, Math.floor(a / G) - 9.5) - Math.hypot((b % G) - 9.5, Math.floor(b / G) - 9.5));
  return {
    init: { n: 10 },
    controls: [slider('n', 'Homes sharing the risk', 1, 400, 1, (k) => `${Math.round(k)}`, true), tapper('go', 'Next year')],
    act: () => year(),
    tick(v, t, dt) {
      const k = Math.round(v.n); if (k !== n) { n = k; hist = []; for (let i = 0; i < YEARS; i++) year(); }
      for (let i = 0; i < MAX; i++) { const c = order[i], x = ((c % G) - 9.5) * S * 1.03, z = (Math.floor(c / G) - 9.5) * S * 1.03 + 0.35; if (i < n) { const b = burn.has(i); walls.put(i, x, 0.07, z, [0.16, 0.14, 0.16]).color(i, b ? '#4a3d35' : '#f6efe0'); roofs.put(i, x, 0.2, z).color(i, b ? '#2f2823' : C.blue); if (b) fire.put(i, x, 0.38, z, 1 + Math.sin(t * 9 + i) * 0.2); else fire.hide(i); } else { walls.hide(i); roofs.hide(i); fire.hide(i); } }
      for (let i = 0; i < YEARS; i++) { const w = Math.min(1.75, (hist[i] ?? 0) / 5500) + 0.015; h[i] += (w - h[i]) * Math.min(1, dt * 6); bars.put(i, -2.3 + i * 0.2, h[i] / 2, -2.6, [0.16, h[i], 0.16]).color(i, i === YEARS - 1 ? C.clay : '#cdbd9f'); }
    },
    readout: () => `This year: ${burn.size} ${burn.size === 1 ? 'loss' : 'losses'}, $${Math.round(hist.at(-1) ?? 0).toLocaleString('en')} per home. Worst year shown: $${Math.round(Math.max(...hist)).toLocaleString('en')}`,
  };
};
