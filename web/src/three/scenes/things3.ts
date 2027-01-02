import { C, Many, THREE, arrow, ball, beads, blocks, box, clamp, curve, cyl, geo, glass, group, label, lerp, mat, metal, mix, ramp, rng, show, slider, toggle, torus, tube, type Build } from '../kit';
import { flow, frac, slab, trace } from '../bits';

/* ----------------------------------------------------------- microwave */
export const microwave: Build = ({ root, part }) => {
  root.position.y = -0.3;
  const oven = group([1, 0, 0]); root.add(oven);
  const wall = metal('#aeb6bf', 0.35);
  oven.add(part(box(3.6, 0.1, 2.6, wall, [0, -1.2, 0]), 'Metal walls', 'Microwaves bounce off metal, so they stay inside and cross the food again and again.'), box(3.6, 0.1, 2.6, glass('#cfd8e0', 0.25), [0, 1.3, 0]), box(0.1, 2.5, 2.6, glass('#cfd8e0', 0.3), [-1.8, 0.05, 0]), box(3.6, 2.5, 0.08, wall, [0, 0.05, -1.3]));
  oven.add(part(box(0.55, 0.9, 0.9, mat(C.clay, { metal: 0.3 }), [2.15, 0.4, -0.3]), 'Magnetron', 'Makes the microwaves. Electrons circle past little chambers and make them ring, like blowing across bottles.'));
  const plate = part(cyl(1.1, 1.1, 0.06, glass('#d5e4ee', 0.5), [-0.1, -1, 0]), 'Turntable', 'Moves the food through the strong and weak spots.'); oven.add(plate);
  const food = group([-0.1, -0.95, 0]), N = 7, cubes = blocks(N * N * 2, mat('#ffffff'), 0.03); food.add(part(cubes.mesh, 'Food', 'Colder parts are blue, hotter parts are red.')); oven.add(food);
  const heat = new Float32Array(N * N * 2);
  const wv = trace(90, 0.045, C.ochre); oven.add(part(wv.mesh, 'Microwaves', 'The same kind of wave as light and Wi-Fi. Each one is about 12 cm long.'));
  const zoom = group([-2.35, 0.1, 0.4]); root.add(zoom); zoom.add(cyl(1.15, 1.15, 0.05, mat('#5f88b5', { opacity: 0.35 }), [0, 0, -0.35], [Math.PI / 2, 0, 0]), label('Water, zoomed in', [0, 1.45, 0], 0.25));
  const mols: THREE.Group[] = [], r = rng(4), red = mat(C.red), white = mat('#ffffff'), all = part(group(), 'Water molecule', 'One end is slightly positive and the other slightly negative. So an electric field can twist it.'); zoom.add(all);
  for (let i = 0; i < 9; i++) { const m = group([((i % 3) - 1) * 0.62, (Math.floor(i / 3) - 1) * 0.62, 0]); m.add(ball(0.15, red), ball(0.095, white, [0.13, 0.12, 0]), ball(0.095, white, [-0.13, 0.12, 0])); m.userData.a = r() * 6.28; all.add(m); mols.push(m); }
  const field = part(arrow(0.9, C.ochre, [0, 0, 0]), 'Electric field', 'Flips direction about 5 billion times a second.'); field.position.set(1.45, -0.45, 0); zoom.add(field);
  let ph = 0, hot = 0;
  return {
    init: { on: 0, spin: 1, slow: 0.4 }, controls: [toggle('on', 'Switch it on'), toggle('spin', 'Turntable'), slider('slow', 'Speed of the picture')],
    tick(v, t, dt) {
      ph += dt * (2 + v.slow * 8); const s = Math.sin(ph), on = v.on > 0.5;
      if (v.spin > 0.5 && on) food.rotation.y += dt * 1.6; plate.rotation.y = food.rotation.y;
      wv.draw((u) => [1.7 - u * 3.4, 0.55 + Math.sin(u * 15.7) * s * 0.42], on ? 1 : -1);
      hot = 0; for (let i = 0; i < N * N * 2; i++) { const a = (i % N) - 3, b = (Math.floor(i / N) % N) - 3, y = Math.floor(i / 49); if (Math.hypot(a, b) > 3.4) { cubes.hide(i); continue; } const x = a * 0.25, z = b * 0.25, c = Math.cos(food.rotation.y), q = Math.sin(food.rotation.y), wx = x * c + z * q, wz = z * c - x * q; heat[i] = clamp(heat[i] + dt * (on ? 0.55 * Math.sin(wx * 4.6) ** 2 * (0.55 + 0.45 * Math.cos(wz * 3)) : -0.5)); cubes.put(i, x, 0.14 + y * 0.25, z, 0.235).color(i, mix('#5d8fd0', '#e0402a', heat[i])); hot += heat[i] / 74; }
      mols.forEach((m, i) => (m.rotation.z = on ? Math.sin(ph - 0.5) * 1.5 + Math.sin(t * 3 + i) * 0.25 : m.userData.a + Math.sin(t * 1.2 + i) * 0.35)); field.scale.y = on ? (Math.abs(s) < 0.08 ? 0.08 : s) : 0.02; show(field, on);
    },
    readout: (v) => (v.on < 0.5 ? 'Off: the molecules just jiggle' : v.spin < 0.5 ? 'No turntable: some spots cook, others stay cold' : hot > 0.5 ? 'Warm nearly all the way round' : 'Heating: molecules twist and bump their neighbours'),
  };
};

/* ----------------------------------------------------------- ballpoint */
export const pen: Build = ({ root, part }) => {
  root.position.y = -0.9; const INK = '#2f5fc4';
  root.add(part(box(6.4, 0.14, 3, mat(C.paper), [0, -0.9, 0]), 'Paper', 'Rough, like a thin mat of fibres. It grips the ball and soaks up ink.'));
  const tilt = group([0, 0, 0]); root.add(tilt); const A = Math.PI * 1.25, prof = [[0.68, -0.42], [0.8, -0.42], [1.25, 1.2], [1.25, 3.4], [0.34, 3.4], [0.34, 1.1], [0.8, 0.45], [0.84, 0], [0.74, -0.36]].map(([x, y]) => new THREE.Vector2(x, y));
  tilt.add(part(geo(new THREE.LatheGeometry(prof, 60, Math.PI * 0.4, A), mat(C.brass, { metal: 0.7, rough: 0.3, double: true })), 'Socket', 'The metal is pressed around the ball, past its middle, so the ball can spin but can’t fall out.'));
  const ink = part(group(), 'Ink', 'Thick and oily, like honey. It only flows when something drags it.'); ink.add(cyl(0.32, 0.32, 2.3, mat(INK, { rough: 0.2 }), [0, 2.2, 0]), cyl(0.33, 0.74, 0.66, mat(INK, { rough: 0.2 }), [0, 0.78, 0])); tilt.add(ink);
  const b = group(), sph = part(ball(0.8, metal('#c9ced4', 0.2)), 'Ball', 'Usually tungsten carbide, and under 1 mm wide. It’s harder than the brass around it.'); b.add(sph); tilt.add(b);
  const D = 90, dots = beads(D, 0.12, mat(INK, { rough: 0.25 })), dirs: THREE.Vector3[] = []; for (let i = 0; i < D; i++) { const y = 1 - (2 * (i + 0.5)) / D, q = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push(new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q)); } tilt.add(part(dots.mesh, 'Ink on the ball', 'The ball turns through the ink, carries a thin coat out, and prints it on the paper.'));
  const line = blocks(70, mat(INK, { rough: 0.3 }), 0.01); root.add(part(line.mesh, 'The line', 'As wide as the strip of ball that touches the paper.')); const drop = beads(40, 0.13, mat(INK, { rough: 0.2 })); root.add(drop.mesh);
  return {
    init: { roll: 0.1, out: 0 }, controls: [slider('roll', 'Write'), toggle('out', 'Take the ball out')],
    tick(v, t) {
      const x = -2 + v.roll * 4, a = -(x / 0.8), q = new THREE.Vector3(), out = v.out > 0.5; tilt.position.x = x; show(b, !out); show(dots.mesh, !out);
      dirs.forEach((d, i) => { q.set(d.x * Math.cos(a) - d.y * Math.sin(a), d.x * Math.sin(a) + d.y * Math.cos(a), d.z); const ang = Math.atan2(q.x, -q.y), dry = ang > -1.25 && ang < 0 && Math.abs(d.z) < 0.8; dots.put(i, q.x * 0.79, q.y * 0.79, q.z * 0.79, dry && v.roll > 0.1 ? 0.25 : 1, undefined); });
      for (let i = 0; i < 70; i++) { const lx = -2 + (i / 69) * 4; if (lx < x && !out) line.put(i, lx, -0.82, 0, [0.07, 0.02, 0.24]); else line.hide(i); }
      for (let i = 0; i < 40; i++) { if (!out) { drop.hide(i); continue; } const u = frac(t * 0.5 + i / 40), s = i * 2.4; if (i < 14) drop.put(i, x + Math.sin(s) * 0.2, lerp(0.4, -0.78, u), Math.cos(s) * 0.2, 1.2); else drop.put(i, x + Math.sin(s) * 0.17 * Math.sqrt(i), -0.82, Math.cos(s) * 0.13 * Math.sqrt(i), [1.7, 0.3, 1.7]); }
    },
    readout: (v) => (v.out > 0.5 ? 'No ball: the ink just pours out' : v.roll < 0.12 ? 'Still: the ball is a plug, so nothing leaks' : 'Rolling: the ball prints the ink it carries'),
  };
};

/* --------------------------------------------------------------- gears */
export const gears: Build = ({ root, part }) => {
  root.position.y = -0.2; const steel = metal('#9aa3ad', 0.3), F: [number, number] = [-1.6, -0.4], B: [number, number] = [1.5, 0], R = (n: number) => n * 0.026;
  const ring = (c: string) => { const g = group(), m = mat(c, { metal: 0.5, rough: 0.35 }), body = cyl(1, 1, 0.09, m, undefined, [Math.PI / 2, 0, 0], 60), teeth = new Many(new THREE.ConeGeometry(0.055, 0.14, 4), m, 50), spot = cyl(0.14, 0.14, 0.12, mat(C.bone), [0.55, 0, 0], [Math.PI / 2, 0, 0]); g.add(body, teeth.mesh, spot); return { g, set(n: number) { const r = R(n); body.scale.set(r, 1, r); spot.position.x = r * 0.62; for (let i = 0; i < 50; i++) i < n ? teeth.put(i, Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r, 0, 1, [0, 0, (i / n) * 6.2832 - Math.PI / 2]) : teeth.hide(i); } }; };
  const f = ring(C.clay), b = ring(C.blue); f.g.position.set(F[0], F[1], 0); b.g.position.set(B[0], B[1], 0); root.add(part(f.g, 'Front gear', 'Fixed to the pedals. One turn of your feet is one turn of this.'), part(b.g, 'Back gear', 'Fixed to the back wheel. One turn of this is one turn of the wheel.'));
  const crank = part(group([F[0], F[1], 0]), 'Pedals', 'Your feet push here.'); crank.add(box(0.12, 1.25, 0.08, steel, [0, 0.6, 0.16]), box(0.42, 0.12, 0.5, mat('#4a5058'), [0, 1.2, 0.42]), box(0.12, 1.25, 0.08, steel, [0, -0.6, -0.16]), box(0.42, 0.12, 0.5, mat('#4a5058'), [0, -1.2, -0.42])); root.add(crank);
  const wheel = part(group([B[0], B[1], -0.25]), 'Back wheel', 'About 2.1 metres around, so each turn moves you 2.1 metres.'); wheel.add(torus(1.85, 0.09, mat('#565c66', { rough: 0.8 }))); for (let i = 0; i < 12; i++) wheel.add(cyl(0.012, 0.012, 1.8, steel, [Math.cos((i * Math.PI) / 6) * 0.9, Math.sin((i * Math.PI) / 6) * 0.9, 0], [0, 0, (i * Math.PI) / 6 - Math.PI / 2], 6)); wheel.add(ball(0.13, mat(C.ochre, { glow: 0.4 }), [1.85, 0, 0])); root.add(wheel);
  const L = 92, chain = blocks(L, metal('#c8b27a', 0.35), 0.03); root.add(part(chain.mesh, 'Chain', 'Passes the same number of teeth over both gears.')); let a = 0;
  return {
    init: { front: 40, back: 20 }, controls: [slider('front', 'Teeth on the front gear', 22, 50, 1, undefined, true), slider('back', 'Teeth on the back gear', 11, 34, 1, undefined, true)],
    tick(v, _t, dt) {
      const nf = Math.round(v.front), nb = Math.round(v.back), r1 = R(nf), r2 = R(nb), dx = B[0] - F[0], dy = B[1] - F[1], D = Math.hypot(dx, dy), base = Math.atan2(dy, dx), off = Math.acos((r1 - r2) / D); a += dt * 1.5; f.set(nf); b.set(nb); f.g.rotation.z = crank.rotation.z = -a; b.g.rotation.z = wheel.rotation.z = (-a * nf) / nb;
      const top = base + off, bot = base - off, arc1 = Math.PI * 2 - 2 * off, arc2 = 2 * off, s = Math.sqrt(D * D - (r1 - r2) ** 2), total = s * 2 + arc1 * r1 + arc2 * r2;
      for (let i = 0; i < L; i++) { let u = frac(i / L + (a * r1) / total) * total, x: number, y: number, z: number; const P = (c: [number, number], r: number, q: number): [number, number] => [c[0] + Math.cos(q) * r, c[1] + Math.sin(q) * r]; if (u < s) { const p = P(F, r1, top), q = P(B, r2, top); x = lerp(p[0], q[0], u / s); y = lerp(p[1], q[1], u / s); z = top - Math.PI / 2; } else if ((u -= s) < arc2 * r2) { const q = top - u / r2; [x, y] = P(B, r2, q); z = q - Math.PI / 2; } else if ((u -= arc2 * r2) < s) { const p = P(B, r2, bot), q = P(F, r1, bot); x = lerp(p[0], q[0], u / s); y = lerp(p[1], q[1], u / s); z = bot - Math.PI / 2; } else { u -= s; const q = bot - u / r1; [x, y] = P(F, r1, q); z = q - Math.PI / 2; } chain.put(i, x, y, 0, [total / L * 0.78, 0.075, 0.13], [0, 0, z]); }
    },
    readout: (v) => { const r = Math.round(v.front) / Math.round(v.back); return `1 pedal turn = ${r.toFixed(1)} wheel turns = ${(r * 2.1).toFixed(1)} m · ${r > 3 ? 'hard to push' : r < 1.3 ? 'easy to push' : 'medium effort'}`; },
  };
};

/* ---------------------------------------------------------------- wing */
export const wing: Build = ({ root, part }) => {
  // real flow around a real aerofoil shape: a circle bent into a wing (Joukowski's trick)
  type Z = [number, number]; const mul = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], inv = (a: Z): Z => { const d = a[0] ** 2 + a[1] ** 2; return [a[0] / d, -a[1] / d]; }, CX = -0.1, CY = 0.1, Rr = Math.hypot(1 - CX, CY), B = Math.asin(CY / Rr), S = 1.05;
  const sh = new THREE.Shape(); for (let i = 0; i <= 100; i++) { const t = (i / 100) * 6.28318, z: Z = [CX + Rr * Math.cos(t), CY + Rr * Math.sin(t)], w = inv(z); i ? sh.lineTo(z[0] + w[0], z[1] + w[1]) : sh.moveTo(z[0] + w[0], z[1] + w[1]); }
  const foil = group(); foil.add(part(geo(new THREE.ExtrudeGeometry(sh, { depth: 1.5, bevelEnabled: false, curveSegments: 40 }), metal('#c3ccd6', 0.35), [0, 0, -0.75]), 'Wing', 'A slice cut out of the wing. The front is on the left.')); foil.scale.set(S, S, 1); root.add(foil);
  const N = 620, d = beads(N, 0.045), r = rng(8), P: { z: Z; zz: number; up: number; far: number }[] = []; root.add(part(d.mesh, 'Air', 'Orange air is moving faster than normal, blue air slower.'));
  const birth = (i: number, x: number, a: number) => { const y = -2.3 + r() * 4.6, c = Math.cos(a), s = Math.sin(a), q: Z = [(x * c - y * s) / S, (x * s + y * c) / S], w = inv(q); P[i] = { z: [q[0] - w[0], q[1] - w[1]], zz: (r() - 0.5) * 1.3, up: 0, far: 0 }; };
  const lift = part(arrow(1.6, C.green, [-0.5, 0.3, 0.95]), 'Lift', 'The push up. It’s the other half of pushing air down.'), down = part(arrow(1.3, C.ochre, [2.35, 0.5, 0.95], [0, 0, Math.PI]), 'Air pushed down', 'Behind the wing, the air is heading downwards.'); root.add(lift, down);
  let first = true;
  return {
    init: { tilt: 6, speed: 0.5 }, controls: [slider('tilt', 'Tilt of the wing', 0, 20, 0.5, (n) => `${n.toFixed(0)}°`), slider('speed', 'Airspeed')],
    tick(v, t, dt) {
      const a = (v.tilt * Math.PI) / 180, stall = ramp(v.tilt, 14, 17), G = 2 * Rr * Math.sin(a + B) * (1 - stall * 0.6), U = 0.8 + v.speed * 1.8; foil.rotation.z = -a; if (first) { for (let i = 0; i < N; i++) birth(i, -3.4 + r() * 6.6, a); first = false; }
      for (let i = 0; i < N; i++) { const p = P[i]; let sp = 1; for (let k = 0; k < 2; k++) { const q: Z = [p.z[0] - CX, p.z[1] - CY], iq = inv(q), e: Z = [Math.cos(a), -Math.sin(a)], e2: Z = [Math.cos(a), Math.sin(a)], m = mul(mul(e2, iq), iq), w: Z = [e[0] - Rr * Rr * m[0] - G * iq[1], e[1] - Rr * Rr * m[1] + G * iq[0]], z2 = mul(inv(p.z), inv(p.z)), dz: Z = [1 - z2[0], -z2[1]], id = inv([dz[0] || 1e-3, dz[1]]), vel = mul(w, id), c: Z = [vel[0], -vel[1]], g = mul(c, id); sp = Math.hypot(...vel); const h = (U * dt) / 2 / Math.max(1, Math.hypot(...g) / 6); p.z[0] += g[0] * h; p.z[1] += g[1] * h; const n = Math.hypot(p.z[0] - CX, p.z[1] - CY); if (n < Rr * 1.015) { p.z[0] = CX + ((p.z[0] - CX) * Rr * 1.015) / n; p.z[1] = CY + ((p.z[1] - CY) * Rr * 1.015) / n; } }
        const w = inv(p.z), q: Z = [(p.z[0] + w[0]) * S, (p.z[1] + w[1]) * S], x = q[0] * Math.cos(a) + q[1] * Math.sin(a); let y = q[1] * Math.cos(a) - q[0] * Math.sin(a); if (stall > 0 && x > -1.2 && y > -0.6 && y < 1.3) y += Math.sin(t * 9 + i * 2.1 + x * 4) * 0.28 * stall * clamp(x + 1.2); if (x > 3.3 || !Number.isFinite(x) || (p.far += dt) > 14) { birth(i, -3.4, a); d.hide(i); continue; } d.put(i, x, y, p.zz).color(i, sp > 1 ? mix('#c9ced6', '#ff7a33', (sp - 1) * 1.6) : mix('#c9ced6', '#2f6fd6', (1 - sp) * 2)); }
      const L = G * U * U * 0.28; const a1 = clamp(0.35 + L * 0.3, 0.2, 1.5), a2 = clamp(0.3 + L * 0.25, 0.2, 1.4); lift.scale.set(2.4, a1, 2.4); down.scale.set(2.2, a2, 2.2);
    },
    readout: (v) => (v.tilt > 15.5 ? 'Stalled: the air has let go of the top, and most of the lift is gone' : `Lift: ${(((Math.sin((v.tilt * Math.PI) / 180 + B) * (0.8 + v.speed * 1.8) ** 2) / (Math.sin(0.1047 + B) * 1.7 ** 2)) * 100).toFixed(0)}% of where we started`),
  };
};

/* ------------------------------------------------------- induction hob */
export const hob: Build = ({ root, part }) => {
  root.position.y = -0.5; const coil = part(group([0, -0.9, 0]), 'Copper coil', 'Current flows one way round, then the other, tens of thousands of times a second.'); const pts: [number, number, number][] = []; for (let i = 0; i <= 260; i++) { const a = (i / 260) * Math.PI * 2 * 6, r = 0.4 + (i / 260) * 1.25; pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]); } coil.add(tube(curve(pts), 0.07, metal(C.copper, 0.3), 500)); root.add(coil);
  root.add(part(box(5.2, 0.1, 4.2, glass('#aebccb', 0.35), [0, -0.5, 0]), 'Glass top', 'Current can’t flow in glass, so it isn’t heated by the coil. It only gets warm from touching the pan.'));
  const pan = group(), body = mat('#8b929b', { metal: 0.6, rough: 0.35 }), base = mat('#8b929b', { metal: 0.5, rough: 0.4 }); pan.add(part(cyl(1.75, 1.75, 0.16, base, [0, -0.3, 0]), 'Pan base', 'Iron or magnetic steel. This is the only part being heated.'), part(cyl(1.75, 1.7, 1.1, mat('#a9b1ba', { opacity: 0.45, metal: 0.4, double: true }), [0, 0.3, 0], undefined, 60, true), 'Pan side', 'Heats up by conduction from the base.'), box(1.8, 0.14, 0.3, body, [2.6, 0.65, 0])); root.add(pan); const gl = cyl(1.75, 1.75, 0.16, glass('#bfe0ee', 0.4), [0, -0.3, 0]); pan.add(gl);
  const eddy = part(group(), 'Currents in the pan', 'The changing field pushes electrons around in circles inside the metal.'), rings = [0.5, 0.95, 1.4].map((r) => { const f = flow(curve(Array.from({ length: 24 }, (_, i) => [Math.cos((i / 24) * 6.2832) * r, 0, Math.sin((i / 24) * 6.2832) * r]), true), Math.round(r * 20), 0.06, C.ochre, 0.5); eddy.add(f.mesh); return f; }); eddy.position.y = -0.19; pan.add(eddy);
  const field = part(group(), 'Magnetic field', 'Grows, shrinks and flips as the current does.'), lines: THREE.Mesh[] = []; for (let k = 0; k < 8; k++) { const g = group(undefined, [0, (k * Math.PI) / 4, 0]); for (const w of [0.9, 1.5]) { const m = tube(curve(Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 6.2832; return [0.95 + Math.cos(a) * w * 0.55, -0.55 + Math.sin(a) * w * 0.62, 0]; }), true), 0.018, mat(C.plum, { opacity: 0.69, glow: 0.3 }), 60, true); g.add(m); lines.push(m); } field.add(g); } root.add(field);
  const steam = beads(40, 0.08, mat('#dfe8ee', { opacity: 0.5 })); pan.add(steam.mesh); const water = cyl(1.68, 1.64, 0.5, mat(C.sky, { opacity: 0.5 }), [0, 0.05, 0]); pan.add(water); let ph = 0, pos = 0, T = 25;
  return {
    init: { on: 1, gap: 0, glass: 0 }, controls: [toggle('on', 'Power'), slider('gap', 'Lift the pan'), toggle('glass', 'Use a glass pan')],
    tick(v, t, dt) {
      const near = Math.exp(-v.gap * 3.2), live = v.on > 0.5 && near > 0.12, s = Math.sin((ph += dt * 5)), cur = live && v.glass < 0.5 ? near : 0; pos += s * cur * dt * 0.6; pan.position.y = v.gap * 1.6; show(field, live); field.scale.set(1, 0.25 + Math.abs(s) * 0.85, 1); field.position.y = -0.42 * (1 - field.scale.y); rings.forEach((f, i) => f.run(pos * (1.4 - i * 0.3))); show(eddy, cur > 0); show(gl, v.glass > 0.5);
      base.visible = v.glass < 0.5; T = lerp(T, cur ? 25 + 90 * cur : 25, Math.min(1, dt * 0.9)); base.emissive.set('#ff3b12'); base.emissiveIntensity = clamp((T - 30) / 90) * 0.75; for (let i = 0; i < 40; i++) { const u = frac(t * 0.35 + i / 40), q = i * 2.4; T > 75 ? steam.put(i, Math.sin(q) * 0.25 * Math.sqrt(i), 0.3 + u * 1.5, Math.cos(q) * 0.25 * Math.sqrt(i), 0.5 + u * 1.3) : steam.hide(i); }
    },
    readout: (v) => (v.on < 0.5 ? 'Off' : v.glass > 0.5 ? 'Glass pan: no current can flow in it, so nothing heats' : v.gap > 0.66 ? 'Too far: the hob notices there’s no pan and stops' : v.gap > 0.2 ? 'Lifted: the field is weaker up here, so it heats less' : 'The pan’s own base is the heater'),
  };
};

/* --------------------------------------------------------- contactless */
export const nfc: Build = ({ root, part }) => {
  const reader = group([0, -1.3, 0]); reader.add(part(box(3, 0.35, 2.4, mat('#59636f', { rough: 0.4 })), 'Reader', 'The gantry or card machine. It’s the only part with power.')); root.add(reader); const coilAt = (w: number, d: number, n: number, m: THREE.Material) => { const g = group(); for (let i = 0; i < n; i++) { const a = w - i * 0.12, b = d - i * 0.12; g.add(tube(curve([[-a, 0, -b], [0, 0, -b], [a, 0, -b], [a, 0, 0], [a, 0, b], [0, 0, b], [-a, 0, b], [-a, 0, 0]], true, 0.15), 0.025, m, 80, true)); } return g; };
  const c1 = part(coilAt(1.2, 0.9, 4, metal(C.copper)), 'Reader’s coil', 'Makes a magnetic field that flips 13.56 million times a second.'); c1.position.y = 0.2; reader.add(c1);
  const card = group(); card.add(part(box(3, 0.07, 1.9, mat('#7ea4cf', { opacity: 0.38 }), undefined, undefined, 0.03), 'Card', 'No battery inside. Just a coil and a chip.')); const cm = metal(C.copper); card.add(part(coilAt(1.35, 0.8, 4, cm), 'Card’s coil', 'The changing field pushes a current round this wire.')); const chip = mat(C.ochre, { metal: 0.4, glow: 0.001 }); card.add(part(box(0.5, 0.12, 0.42, chip, [-0.75, 0.05, 0]), 'Chip', 'A tiny computer. It wakes up when the current arrives.')); root.add(card);
  const rings: THREE.Mesh[] = []; const fl = part(group(), 'Magnetic field', 'Strong close up, and much weaker a few centimetres away.'); for (let i = 0; i < 7; i++) { const m = torus(1, 0.02, mat(C.plum, { opacity: 0.6, glow: 0.4 }), undefined, [Math.PI / 2, 0, 0]); rings.push(m); fl.add(m); } root.add(fl);
  const e1 = flow(curve([[-1.35, 0.06, -0.8], [0, 0.06, -0.8], [1.35, 0.06, -0.8], [1.35, 0.06, 0], [1.35, 0.06, 0.8], [0, 0.06, 0.8], [-1.35, 0.06, 0.8], [-1.35, 0.06, 0]], true, 0.15), 26, 0.06, C.ochre, 0.6); card.add(e1.mesh); const msg = label('', [0, 1.9, 0], 0.32), ask = label('', [0, -1.95, 1.2], 0.3); root.add(msg, ask); let pos = 0, n = 0, was = false, seed = 4821;
  const code = (x: number) => String((x * 7919 + 1237) % 10000).padStart(4, '0');
  return {
    init: { near: 0.2, copy: 0 }, controls: [slider('near', 'Bring the card closer'), toggle('copy', 'Thief replays the last answer')],
    tick(v, t, dt) { const gap = lerp(2.9, 0.35, v.near), awake = v.near > 0.72; card.position.y = -1.1 + gap; card.rotation.x = (1 - v.near) * 0.25; if (awake && !was) { n++; seed += 137; } was = awake; pos += Math.sin(t * 7) * dt * 0.5; e1.run(pos, v.near > 0.45 ? 1 : 0, clamp((v.near - 0.35) * 1.7)); chip.emissiveIntensity = awake ? 0.5 + Math.sin(t * 9) * 0.3 : 0; rings.forEach((m, i) => { const u = frac(t * 0.45 + i / 7); m.position.y = -1 + u * 1.7; m.scale.setScalar(1.1 + u * 0.7); (m.material as THREE.MeshStandardMaterial).opacity = 0.65 * (1 - u) ** 1.5; }); ask.set(awake ? `Reader asks: ${seed}` : 'Reader: anyone there?'); msg.set(awake ? (v.copy > 0.5 ? `Thief answers: ${code(seed - 137)}  ✗` : `Card answers: ${code(seed)}  ✓`) : 'Card: asleep', awake ? (v.copy > 0.5 ? C.red : '#2c7a48') : C.ink); },
    readout: (v) => (v.near > 0.72 ? (v.copy > 0.5 ? 'Refused: an old answer doesn’t fit a new question' : 'Close enough: the chip wakes and answers') : v.near > 0.45 ? 'A little current, but not enough to wake the chip' : 'Too far: the field hardly reaches the card'),
  };
};

/* ---------------------------------------------------------------- wifi */
export const wifi: Build = ({ root, part }) => {
  root.position.y = -0.6; root.add(slab(7, 5, -0.9)); const router = part(group([-2.6, -0.9, 0]), 'Router', 'Electrons rush up and down inside its antennas, and that makes waves.'); router.add(box(0.9, 0.25, 0.7, mat('#e8ecf0', { rough: 0.3 }), [0, 0.13, 0]), cyl(0.04, 0.05, 0.9, mat('#4b5563'), [-0.3, 0.65, 0]), cyl(0.04, 0.05, 0.9, mat('#4b5563'), [0.3, 0.65, 0])); root.add(router);
  const phone = part(group([2.5, -0.9, 0]), 'Your phone', 'The wave pushes electrons in its antenna, and the phone reads the pattern.'); phone.add(box(0.5, 1, 0.09, mat('#4b5563', { rough: 0.25 }), [0, 0.5, 0], [0, -0.5, 0]), box(0.42, 0.86, 0.02, mat(C.sky, { glow: 0.5 }), [-0.03, 0.5, 0.05], [0, -0.5, 0])); root.add(phone); const wall = part(box(0.22, 2, 4.4, mat('#b98d74', { rough: 0.9 }), [0.7, 0.1, 0]), 'Wall', 'Takes some energy out of the wave. Concrete takes much more than wood.'); root.add(wall);
  const W = 320, wv = trace(W, 0.045, C.clay); root.add(part(wv.mesh, 'Radio wave', 'The same stuff as light, with a much longer wave. It moves at the speed of light.')); const rings = Array.from({ length: 6 }, () => { const m = torus(1, 0.016, mat(C.sky, { opacity: 0.6, glow: 0.3 }), [-2.6, -0.1, 0], [Math.PI / 2, 0, 0]); root.add(m); return m; }); const BITS = [1, 0, 1, 1, 0, 0, 1, 0], tags = Array.from({ length: 5 }, () => { const l = label('1', [0, 0, 0], 0.27); root.add(l); return l; });
  const others = [[-0.6, 1.7], [1.7, 1.8], [-0.9, -1.8], [1.9, -1.7]].map(([x, z]) => { const g = group([x, -0.9, z]); g.add(box(0.8, 0.06, 0.5, mat('#7c8794')), box(0.8, 0.5, 0.05, mat(C.plum, { glow: 0.2 }), [0, 0.27, -0.25])); root.add(part(g, 'Other devices', 'They share the same air, so only one can talk at a time on a channel.')); return g; }); let ph = 0;
  return {
    init: { wall: 0, fast: 0, busy: 0, code: 1 }, controls: [toggle('wall', 'Put a wall in the way'), toggle('fast', 'Use 5 GHz, not 2.4'), slider('busy', 'Other devices', 0, 4, 1, undefined, true)],
    tick(v, t, dt) {
      const k = v.fast > 0.5 ? 2 : 1, cut = v.wall > 0.5 ? (k > 1 ? 0.22 : 0.55) : 1, n = Math.round(v.busy), turn = n ? Math.floor(t * 1.2) % (n + 1) : 0; ph += dt * 0.9; show(wall, v.wall > 0.5); others.forEach((o, i) => { show(o, i < n); o.position.y = -0.9 + (turn === i + 1 ? 0.12 : 0); });
      wv.draw((u) => { const s = u * 5 - ph * 1.6, bit = BITS[((Math.floor(s) % 8) + 8) % 8], x = -2.3 + u * 4.5, a = 0.42 * (x > 0.7 ? cut : 1) * (turn ? 0.06 : 1); return [x, 0.15 + Math.sin(s * 6.2832 * k * 2 + (bit && v.code > 0.5 ? Math.PI : 0)) * a, 0]; });
      tags.forEach((l, i) => { const s = Math.ceil(-ph * 1.6) + i, x = -2.3 + ((s + 0.5 + ph * 1.6) / 5) * 4.5; l.position.set(x, 1.05, 0); l.set(String(BITS[((s % 8) + 8) % 8])); show(l, x < 2.2 && x > -2.3 && !turn && v.code > 0.5); }); rings.forEach((m, i) => { const u = frac(t * 0.4 + i / 6); m.scale.setScalar(0.2 + u * 4.2); (m.material as THREE.MeshStandardMaterial).opacity = 0.5 * (1 - u) ** 2; });
    },
    readout: (v) => { const n = Math.round(v.busy), q = v.wall > 0.5 ? (v.fast > 0.5 ? 'weak' : 'fair') : 'strong'; return `Signal ${q}${n ? ` · you get about 1 turn in ${n + 1}` : ' · all the airtime is yours'}`; },
  };
};

/* ------------------------------------------------------------- speaker */
export const speaker: Build = ({ root, part }) => {
  const cut = Math.PI * 1.15, st = Math.PI * 0.42, L = (p: number[][], m: THREE.Material) => { const g = geo(new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 56, st, cut), m); g.rotation.z = -Math.PI / 2; return g; }, box1 = group([-1.7, 0, 0]); root.add(box1);
  box1.add(part(L([[0.55, -1.15], [1.15, -1.15], [1.15, -0.45], [0.55, -0.45], [0.55, -1.15]], mat('#6b7683', { metal: 0.5, rough: 0.4, double: true })), 'Magnet', 'Never changes. It gives the coil something to push against.'), L([[0, -1.3], [1.15, -1.3], [1.15, -1.15], [0, -1.15]], metal('#9aa3ad')), cyl(0.33, 0.33, 0.8, metal('#9aa3ad'), [-0.85, 0, 0], [0, 0, Math.PI / 2])); const mv = group(); box1.add(mv);
  mv.add(part(L([[0.42, -0.85], [0.46, -0.85], [0.46, -0.1], [0.42, -0.1]], metal(C.copper, 0.3)), 'Voice coil', 'A light coil of wire glued to the cone. Current turns it into a magnet.'), part(L([[0.44, -0.1], [1.75, 0.65], [1.75, 0.7], [0.44, -0.02]], mat('#c9a06a', { double: true, rough: 0.8 })), 'Cone', 'Light and stiff. It pushes the air.'), part(L([[0, 0.14], [0.3, 0.1], [0.46, -0.05]], mat('#8d6a44', { double: true })), 'Dust cap', 'Keeps dirt out of the gap.')); for (let i = 0; i < 9; i++) { const c = torus(0.47, 0.025, metal(C.copper), [-0.8 + i * 0.07, 0, 0], [0, Math.PI / 2, 0]); mv.add(c); } box1.add(part(L([[1.75, 0.65], [1.9, 0.78], [2.02, 0.65]], mat('#5a636e', { double: true, rough: 0.9 })), 'Edge', 'A soft ring that lets the cone move and pulls it back.'));
  const N = 520, r = rng(3), d = beads(N, 0.05), home = Array.from({ length: N }, () => [-0.75 + r() * 4, (r() - 0.5) * 3.4, (r() - 0.5) * 1.6]); root.add(part(d.mesh, 'Air', 'Each dot only wobbles. It’s the squeeze that travels to your ear. Orange is squeezed, blue is stretched.')); const sig = trace(80, 0.035, C.ochre); sig.mesh.position.set(-2.9, 2.35, 0); root.add(part(sig.mesh, 'Electrical signal', 'The recording, as a current that flows one way and then the other.')); let ph = 0;
  return {
    init: { pitch: 0.3, loud: 0.5 }, controls: [slider('pitch', 'Pitch'), slider('loud', 'Loudness')],
    tick(v, _t, dt) { const w = 2.4 + v.pitch * 9, k = w / 2.6, A = v.loud * 0.2; ph += dt * w; mv.position.x = Math.sin(ph) * A * 1.2; home.forEach(([x, y, z], i) => { const q = ph - (x + 1) * k, s = Math.cos(q) * A * k; d.put(i, x + Math.sin(q) * A, y, z).color(i, s > 0 ? mix('#cfd6de', '#ff7a33', s * 1.9) : mix('#cfd6de', '#2f6fd6', -s * 1.9)); }); sig.draw((u) => [u * 2.6, Math.sin(ph - (1 - u) * 2.6 * k) * v.loud * 0.42]); },
    readout: (v) => `${v.pitch < 0.3 ? 'Low' : v.pitch > 0.65 ? 'High' : 'Medium'} note, ${v.loud < 0.05 ? 'silent' : v.loud > 0.65 ? 'loud: the cone travels further' : 'moderate volume'}`,
  };
};

/* --------------------------------------------------------------- flask */
export const flask: Build = ({ root, part }) => {
  root.position.y = -0.2; const st = Math.PI * 0.35, an = Math.PI * 1.3, V = (p: number[][]) => p.map(([a, b]) => new THREE.Vector2(a, b)), steel = mat('#aab4be', { metal: 0.75, rough: 0.25, double: true }), inner = mat('#dfe6ec', { metal: 0.85, rough: 0.15, double: true });
  root.add(part(geo(new THREE.LatheGeometry(V([[0, -2.3], [1.35, -2.3], [1.45, -2.15], [1.45, 1.1], [0.8, 1.7]]), 64, st, an), steel), 'Outer wall', 'Stays at room temperature, because almost no heat gets to it.'), part(geo(new THREE.LatheGeometry(V([[0, -1.95], [0.95, -1.95], [1.02, -1.85], [1.02, 1], [0.78, 1.7]]), 64, st, an), inner), 'Inner wall', 'Touches the drink. It’s shiny, so it sends most of the glow back.')); const tea = mat('#b5622c', { opacity: 0.85 }); root.add(part(cyl(0.94, 0.9, 2.7, tea, [0, -0.55, 0]), 'Hot drink', 'It cools only as fast as heat can escape.')); const lid = part(group([0, 1.95, 0]), 'Lid', 'Stops hot air and steam from floating away. It’s the weakest spot in the flask.'); lid.add(cyl(0.85, 0.85, 0.5, mat('#4f5965', { rough: 0.5 })), cyl(0.72, 0.68, 0.5, mat('#7b8794'), [0, -0.4, 0])); root.add(lid);
  const N = 60, air = beads(N, 0.07, mat(C.sky, { glow: 0.2 })), r = rng(5), A = Array.from({ length: N }, () => ({ a: 0.35 * Math.PI + r() * an, y: -1.8 + r() * 2.8, p: r() * 6 })); root.add(part(air.mesh, 'Air in the gap', 'Air carries heat across. In a real flask, nearly all of it has been pumped out.')); const gap = part(torus(1.24, 0.09, mat(C.plum, { opacity: 0.35 }), [0, -2.1, 0], [Math.PI / 2, 0, 0]), 'Empty gap', 'A vacuum. Nothing there means nothing to carry heat.'); root.add(gap);
  const H = 46, hot = beads(H, 0.06, mat(C.red, { glow: 0.9 })), HH = Array.from({ length: H }, () => ({ a: 0.35 * Math.PI + r() * an, y: -1.7 + r() * 2.6, p: r() })); root.add(part(hot.mesh, 'Escaping heat', 'Each dot is a bit of heat on its way out.')); const st2 = beads(24, 0.08, mat('#e7edf2', { opacity: 0.55 })); root.add(st2.mesh);
  return {
    init: { air: 0, shiny: 1, lid: 1 }, controls: [toggle('air', 'Let air into the gap'), toggle('shiny', 'Shiny walls'), toggle('lid', 'Lid on')],
    tick(v, t) { A.forEach((m, i) => { if (i > v.air * N) { air.hide(i); return; } const q = 1.235 + Math.sin(t * 5 + m.p) * 0.14; air.put(i, Math.sin(m.a) * q, m.y + Math.sin(t * 2 + m.p * 3) * 0.1, Math.cos(m.a) * q); }); inner.metalness = v.shiny * 0.85; inner.color.copy(mix('#4c4743', '#dfe6ec', v.shiny)); const leak = 0.06 + v.air * 0.6 + (1 - v.shiny) * 0.34; HH.forEach((m, i) => { if (i / H > leak) { hot.hide(i); return; } const u = frac(t * 0.35 + m.p), q = 1 + u * 1.1; hot.put(i, Math.sin(m.a) * q, m.y, Math.cos(m.a) * q, 1 - u * 0.6); }); lid.position.y = 1.95 + (1 - v.lid) * 1; for (let i = 0; i < 24; i++) { const u = frac(t * 0.4 + i / 24); v.lid < 0.5 ? st2.put(i, Math.sin(i * 2.4) * 0.5 * (0.4 + u), 0.9 + u * 1.5, Math.cos(i * 2.4) * 0.5 * (0.4 + u), 0.7 + u) : st2.hide(i); } show(gap, v.air < 0.5); },
    readout: (v) => { const k = 0.045 + (v.air > 0.5 ? 0.16 : 0) + (v.shiny > 0.5 ? 0 : 0.07) + (v.lid > 0.5 ? 0 : 0.28); return `90 °C drink after 6 hours: about ${Math.round(27 + 63 * Math.exp(-k * 6))} °C`; },
  };
};

/* -------------------------------------------------------------- engine */
export const engine: Build = ({ root, part }) => {
  root.position.y = -0.55; const S = 0.72, ROD = 1.9, steel = metal('#aab3bd', 0.3); root.add(part(cyl(1.02, 1.02, 2.5, glass('#b9cbd9', 0.25), [0, 1.35, 0], undefined, 50, true), 'Cylinder', 'A metal tube with very smooth walls. Here it’s see-through.'), box(2.3, 0.18, 2.1, mat('#8c97a3', { opacity: 0.6, metal: 0.4 }), [0, 2.68, 0]));
  const piston = part(group(), 'Piston', 'Slides up and down. Rings round its edge stop gas leaking past.'); piston.add(cyl(0.98, 0.98, 0.6, steel), torus(0.98, 0.03, mat('#555d66'), [0, 0.18, 0], [Math.PI / 2, 0, 0]), torus(0.98, 0.03, mat('#555d66'), [0, 0.05, 0], [Math.PI / 2, 0, 0])); root.add(piston); const rod = part(box(0.22, ROD, 0.2, metal('#c9a35a', 0.35)), 'Connecting rod', 'Turns up-and-down into round-and-round, like your leg on a pedal.'); root.add(rod); const crank = part(group([0, -1.35, 0]), 'Crankshaft', 'Spins, and leads to the wheels. Its heavy weight keeps it turning between pushes.'); const cheek = new THREE.Shape(); cheek.absarc(0, 0, 0.75, Math.PI, 0).lineTo(0.28, S).lineTo(-0.28, S); for (const z of [-0.32, 0.2]) crank.add(geo(new THREE.ExtrudeGeometry(cheek, { depth: 0.12, bevelEnabled: false }), mat('#727c87', { metal: 0.5 }), [0, 0, z])); crank.add(cyl(0.16, 0.16, 2, steel, undefined, [Math.PI / 2, 0, 0]), cyl(0.14, 0.14, 0.62, steel, [0, S, 0], [Math.PI / 2, 0, 0])); root.add(crank);
  const valve = (x: number, c: string, n: string, i: string) => { const g = part(group([x, 2.55, 0]), n, i), m = mat(c, { metal: 0.3 }); g.add(cyl(0.05, 0.05, 1, m, [0, 0.5, 0]), cyl(0.12, 0.38, 0.14, m, [0, 0, 0])); root.add(g); const p = tube(curve([[x, 2.95, 0], [x * 1.5, 3.1, 0], [x * 3.6, 3.1, 0]]), 0.26, mat(c, { opacity: 0.35 })); root.add(p); return g; }; const inn = valve(-0.5, C.blue, 'Inlet valve', 'Opens to let fresh air and fuel in.'), out = valve(0.5, C.clay, 'Exhaust valve', 'Opens to let burnt gas out.'); root.add(part(cyl(0.07, 0.07, 0.8, mat('#f2f4f6'), [0, 2.9, 0]), 'Spark plug', 'Makes one spark, just before the power stroke.')); const spark = ball(0.16, mat('#ffd76a', { glow: 1.6 }), [0, 2.4, 0]); root.add(spark);
  const N = 150, r = rng(7), gas = beads(N, 0.065, mat('#ffffff', { glow: 0 })), G = Array.from({ length: N }, () => [r() * 6.28, Math.sqrt(r()) * 0.88, r(), r() * 6]); root.add(part(gas.mesh, 'Gas', 'Blue is fresh air and fuel. Orange is burning. Grey is burnt.')); let run = 0; const NAMES = ['1. Suck: fresh air and fuel come in', '2. Squeeze: the gas is packed tight', '3. Bang: it burns, and pushes the piston down', '4. Blow: burnt gas is pushed out'];
  return {
    init: { turn: 90, run: 0 }, controls: [slider('turn', 'Turn the engine', 0, 720, 1, (n) => `${Math.round(n)}°`), toggle('run', 'Let it run')],
    tick(v, t, dt) { run = v.run > 0.5 ? run + dt * 420 : run * Math.max(0, 1 - dt * 6); const d = (((v.turn + run) % 720) + 720) % 720, a = (d * Math.PI) / 180, px = Math.sin(a) * S, py = -1.35 + Math.cos(a) * S, y = py + Math.sqrt(ROD * ROD - px * px); crank.rotation.z = -a; piston.position.y = y; rod.position.set(px / 2, (py + y) / 2, 0); rod.rotation.z = Math.asin(px / ROD); const s = Math.floor(d / 180), u = (d % 180) / 180; inn.position.y = 2.55 - (s === 0 ? Math.sin(u * Math.PI) * 0.28 : 0); out.position.y = 2.55 - (s === 3 ? Math.sin(u * Math.PI) * 0.28 : 0); show(spark, d > 350 && d < 385); const top = 2.52, lo = y + 0.36, n = s === 0 ? 0.12 + u * 0.88 : s === 3 ? 1 - u * 0.88 : 1, c = s < 2 ? mix('#4b8fe0', '#7ba6e8', 0.5) : s === 2 ? mix('#ffb02e', '#e0562a', u) : mix('#9a8b80', '#8d949c', u); G.forEach(([q, ra, h, p], i) => { if (i > n * N) { gas.hide(i); return; } gas.put(i, Math.cos(q + t * 0.4) * ra, lerp(lo, top, clamp(h + Math.sin(t * 6 + p) * 0.03)), Math.sin(q + t * 0.4) * ra, s === 2 ? 1.3 : 1).color(i, c); }); (gas.mesh.material as THREE.MeshStandardMaterial).emissive.set(s === 2 ? '#7a2c00' : '#000000'); },
    readout: (v) => NAMES[Math.floor(((((v.turn + run) % 720) + 720) % 720) / 180)],
  };
};
