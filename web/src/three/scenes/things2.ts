import QR from 'qrcode';
import jsQR from 'jsqr';
import { C, THREE, ball, beads, blocks, box, clamp, curve, cyl, geo, glass, group, label, lerp, mat, metal, pct, ramp, rng, slider, tapper, toggle, torus, tube, type Build } from '../kit';

/* --------------------------------------------- noise-cancelling headphones */
export const anc: Build = ({ root, part }) => {
  root.position.set(-0.15, -0.15, 0);
  const N = 90, W = 5.6;
  const cup = part(group([2.45, 0, 0], [0, -Math.PI / 2, 0]), 'Ear cup', 'The padding blocks high sounds by itself. Electronics handle the low rumble that padding can’t stop.');
  cup.add(cyl(1.15, 1.2, 0.5, mat('#3a3531', { metal: 0.5, rough: 0.35 }), [0, 0, -0.5], [Math.PI / 2, 0, 0]), torus(0.88, 0.28, mat('#5a4a40', { rough: 0.9 }), [0, 0, -0.1]));
  root.add(cup);
  root.add(part(ball(0.13, mat(C.green, { glow: 0.4 }), [-2.75, 1.75, 0]), 'Microphone', 'Sits on the outside. It hears the noise a moment before your ear does.'));
  const rows = [
    { y: 1.75, c: C.clay, n: 'Outside noise', i: 'Sound is air being squeezed and stretched. High points are squeezed air, low points are stretched.' },
    { y: 0, c: C.blue, n: 'Anti-noise', i: 'Made by the headphone’s speaker. It’s the same wave upside down: push where the noise pulls.' },
    { y: -1.75, c: C.plum, n: 'What reaches your ear', i: 'The two added together. When they’re exact opposites, the air barely moves.' },
  ].map((r) => {
    const b = beads(N * 3, 0.07, mat(r.c, { rough: 0.35 }));
    root.add(part(b.mesh, r.n, r.i), label(r.n, [-1.35, r.y + 0.8, 0], 0.26));
    return { ...r, b };
  });
  let left = 0;
  return {
    init: { on: 0, late: 0.06, pitch: 0.15 },
    controls: [toggle('on', 'Noise cancelling'), slider('pitch', 'Pitch of the noise', 0, 1, 0.01, (n) => `${Math.round(80 * Math.pow(30, n))} Hz`), slider('late', 'Electronics delay', 0, 1, 0.01, (n) => `${Math.round(n * 250)} µs`)],
    tick(v, t) {
      const f = 80 * Math.pow(30, v.pitch), k = lerp(3.2, 20, v.pitch), lag = f * v.late * 250e-6 * Math.PI * 2;
      let m = 0;
      for (let i = 0; i < N; i++) {
        const x = -W / 2 + (i / N) * W * 0.82, a = k * (i / N) * 2 - t * 3.2;
        const n = Math.sin(a) * 0.5, q = -Math.sin(a + lag) * 0.5 * v.on, sum = n + q;
        m = Math.max(m, Math.abs(sum));
        [n, q, sum].forEach((h, r) => { for (let z = 0; z < 3; z++) rows[r].b.put(i * 3 + z, x, rows[r].y + h, (z - 1) * 0.2, 1 + Math.abs(h) * 0.3); });
      }
      left = m / 0.5;
    },
    readout: (v) => (v.on < 0.5 ? 'Cancelling off: you hear everything' : left > 1.05 ? `It’s making things ${Math.round((left - 1) * 100)}% worse. The anti-noise arrives too late` : `${Math.round((1 - left) * 100)}% of the wave cancelled`),
  };
};

/* --------------------------------------------------------------- DSLR */
export const dslr: Build = ({ root, part }) => {
  root.position.set(0.35, -0.35, 0);
  root.add(part(box(2.3, 2.5, 2.9, glass('#4c4742', 0.17), [0.35, 0, 0], undefined, 0.25), 'Camera body', 'A dark box. Its main job is keeping stray light off the sensor.'));
  root.add(part(box(1.3, 0.95, 1.5, glass('#4c4742', 0.17), [0.1, 1.65, 0], undefined, 0.3), 'The hump on top', 'Every DSLR has this bulge because mirrors are hiding in it.'));
  const gl = mat('#a9cfe8', { opacity: 0.42, rough: 0.03, metal: 0.1 });
  const lens = part(group([-1.7, 0, 0]), 'Lens', 'Bends light so every point of the scene lands on one point of the sensor, upside down.');
  lens.add(cyl(0.98, 0.98, 1.9, glass('#35312d', 0.2), [0, 0, 0], [0, 0, Math.PI / 2], 48, true));
  for (const [x, s] of [[-0.75, 1], [0.55, 0.8]]) { const e = ball(0.88 * s, gl, [x, 0, 0]); e.scale.x = 0.25; lens.add(e); }
  root.add(lens);
  const iris = part(group([-1.75, 0, 0], [0, Math.PI / 2, 0]), 'Aperture blades', 'A hole that can change size. Small hole: less light, but more of the scene is in focus.');
  const blades = Array.from({ length: 7 }, (_, i) => {
    const s = new THREE.Shape(); s.absarc(0, 0, 0.92, -0.55, 0.9, false); s.absarc(0.12, 0.1, 0.42, 1.3, -0.5, true);
    const p = group([0, 0, i * 0.006], [0, 0, (i / 7) * Math.PI * 2]);
    const b = geo(new THREE.ShapeGeometry(s, 20), mat('#28241f', { metal: 0.6, rough: 0.4, double: true }));
    p.add(b); iris.add(p); return b;
  });
  root.add(iris);
  const mirror = part(group([0.95, -0.72, 0]), 'Mirror', 'Throws the light up to your eye. It has to jump out of the way for the photo. That’s the clack you hear.');
  mirror.position.set(0.9, 0.62, 0);
  mirror.add(box(1.65, 0.05, 1.5, metal('#e6edf2', 0.05), [-0.82, 0, 0]));
  root.add(mirror);
  root.add(part(box(1.0, 0.06, 1.3, mat('#f5efdf', { opacity: 0.8 }), [0.1, 1.0, 0]), 'Focusing screen', 'Frosted glass. The lens draws its picture here while you frame the shot.'));
  const prism = part(group([0.1, 1.55, 0]), 'Pentamirror', 'Mirrors that flip the picture the right way round. Cheaper DSLRs, like a D5200, use mirrors. Pricier ones use one solid glass prism.');
  prism.add(box(0.85, 0.05, 1.05, metal('#e6edf2', 0.05), [-0.18, 0.28, 0], [0, 0, 0.5]), box(0.05, 0.6, 1.05, metal('#e6edf2', 0.05), [-0.52, -0.1, 0], [0, 0, -0.2]));
  root.add(prism);
  const sensor = part(box(0.08, 1.15, 1.7, mat('#3f6b5d', { metal: 0.5, rough: 0.2 }), [1.38, -0.1, 0]), 'Sensor', 'Millions of tiny light buckets. Each counts the light that lands in it. A colour filter over each one lets through only red, green or blue.');
  root.add(sensor);
  const cm = metal('#56504a', 0.4);
  const c1 = part(box(0.03, 1.3, 1.8, cm, [1.2, -0.1, 0]), 'First curtain', 'Drops to start the photo.'), c2 = part(box(0.03, 1.3, 1.8, metal(C.copper, 0.4), [1.14, 1.02, 0]), 'Second curtain', 'Follows it to end the photo. The gap between the two is your shutter speed.');
  root.add(c1, c2);
  const up = curve([[-3.6, 0, 0], [-0.0, 0, 0], [0.1, 0.1, 0], [0.1, 1.5, 0], [0.0, 1.75, 0], [0.5, 1.5, 0], [1.9, 1.5, 0]], false, 0.05), on = curve([[-3.6, 0, 0], [1.3, -0.05, 0]]);
  const light = beads(150, 0.045, mat('#f4b942', { glow: 0.9 }));
  root.add(part(light.mesh, 'Light', 'Watch where it goes before and during the photo.'));
  root.add(label('Your eye', [2.35, 1.95, 0], 0.27));
  let f = 0;
  return {
    init: { shot: 0, ap: 0.75 },
    controls: [slider('shot', 'Move through one photo'), slider('ap', 'Aperture', 0, 1, 0.01, (a) => `f/${(16 * Math.pow(1.8 / 16, a)).toFixed(1)}`), tapper('go', 'Take the photo')],
    act: (_i, v) => { v.shot = 0; return { shot: 1 }; },
    tick(v, t) {
      const s = v.shot, lift = ramp(s, 0.05, 0.25) * (1 - ramp(s, 0.82, 0.98)), a = ramp(s, 0.32, 0.5), b = ramp(s, 0.5, 0.68), back = ramp(s, 0.85, 1);
      mirror.rotation.z = lerp(0.79, 0.02, lift);
      c1.position.y = lerp(-0.1, -1.45, a * (1 - back)); c2.position.y = lerp(1.02, -0.1, b * (1 - back));
      c1.scale.y = lerp(1, 0.25, a * (1 - back)); c2.scale.y = lerp(0.25, 1, b * (1 - back));
      blades.forEach((m) => (m.rotation.z = lerp(0.85, 0, v.ap)));
      blades.forEach((m) => m.position.set(lerp(-0.3, 0.06, v.ap), lerp(-0.22, 0.04, v.ap), 0));
      f = lift;
      const open = a > 0.15 && b < 0.9 && lift > 0.5 && back < 0.1;
      (sensor.material as THREE.MeshStandardMaterial).emissive.set('#f4b942'); (sensor.material as THREE.MeshStandardMaterial).emissiveIntensity = open ? 0.55 : 0;
      const w = 0.12 + v.ap * 0.5;
      for (let i = 0; i < light.n; i++) {
        const u = (i / light.n + t * 0.16) % 1, straight = lift > 0.5, p = (straight ? on : up).getPointAt(u);
        const ang = i * 2.4, r = Math.sqrt((i * 0.618) % 1) * w * (p.x < -1.7 ? 1 : Math.max(0.25, 1 - (p.x + 1.7) * 0.24));
        if (straight && !open && p.x > 1.12) { light.hide(i); continue; }
        light.put(i, p.x + (p.y > 0.6 && !straight ? Math.cos(ang) * r * 0.5 : 0), p.y + (p.y > 0.6 && !straight ? 0 : Math.cos(ang) * r), Math.sin(ang) * r);
      }
    },
    readout: ({ shot: s }) => (s < 0.05 ? 'Framing: light goes up to your eye' : s < 0.3 ? 'The mirror flips up, and the viewfinder goes black' : s < 0.5 ? 'First curtain drops: the sensor sees light' : s < 0.7 ? 'Second curtain follows: the photo ends' : s < 0.97 ? 'Mirror down, shutter reset' : f > 0.5 ? '' : 'Done. All in a fraction of a second'),
  };
};

/* ------------------------------------------------------------ battery */
export const battery: Build = ({ root, part }) => {
  root.position.y = -0.3;
  const N = 48, r = rng(5);
  root.add(part(box(4.9, 2.9, 2.1, glass('#cfe0ea', 0.15), [0, 0, 0], undefined, 0.12), 'Electrolyte', 'A liquid that lets lithium ions swim through but blocks electrons. That split is the key to everything.'));
  const graphite = part(group([-1.75, 0, 0]), 'Graphite side', 'Stacked sheets of carbon, like a multi-storey car park. Charging parks lithium here.');
  for (let i = 0; i < 6; i++) graphite.add(box(0.95, 0.07, 1.7, mat('#35312d', { rough: 0.5 }), [0, -1.1 + i * 0.44, 0]));
  const oxide = part(group([1.75, 0, 0]), 'Metal oxide side', 'Lithium is more comfortable here. It wants to come back, and that wanting is the stored energy.');
  for (let i = 0; i < 6; i++) oxide.add(box(0.95, 0.07, 1.7, mat(C.plum, { rough: 0.5 }), [0, -1.1 + i * 0.44, 0]));
  root.add(graphite, oxide);
  root.add(part(box(0.06, 2.6, 1.8, mat('#f4efe2', { opacity: 0.55 })), 'Separator', 'A very thin plastic sheet full of tiny holes. Ions pass. If it tears and the two sides touch, the battery can catch fire.'));
  const wire = curve([[-1.75, 1.3, 0], [-1.75, 2.1, 0], [-1.2, 2.45, 0], [1.2, 2.45, 0], [1.75, 2.1, 0], [1.75, 1.3, 0]], false, 0.3);
  root.add(part(tube(wire, 0.06, metal(C.copper)), 'Outside wire', 'The only way electrons can get across. On the way, they run your phone.'));
  const bulb = part(group([0, 2.5, 0]), 'Your phone', 'Anything in the path of the electrons gets powered.');
  const screen = mat('#f7d27a', { glow: 0 });
  bulb.add(box(0.62, 1.05, 0.12, mat('#26221e', { rough: 0.3 })), box(0.52, 0.92, 0.02, screen, [0, 0, 0.07]));
  root.add(bulb);
  const ions = beads(N, 0.1, mat(C.ochre, { rough: 0.3, glow: 0.15 }));
  root.add(part(ions.mesh, 'Lithium ions', 'Lithium atoms missing one electron. The same ones shuttle back and forth for years.'));
  const el = beads(26, 0.07, mat(C.blue, { glow: 0.5 }));
  root.add(part(el.mesh, 'Electrons', 'Forced to take the long way round, through the wire.'));
  const slot = Array.from({ length: N }, (_, i) => ({ y: -0.88 + Math.floor(i / 8) * 0.44 - (i >= 40 ? 0 : 0), x: -0.32 + (i % 4) * 0.21, z: -0.6 + Math.floor((i % 8) / 4) * 1.1 + r() * 0.2 }));
  const order = slot.map((_, i) => i).sort((a, b) => Math.sin(a * 91) - Math.sin(b * 91));
  let was = 1, flow = 0, e = 0;
  return {
    init: { q: 1, age: 0 },
    controls: [slider('q', 'Charge', 0, 1, 0.01, pct), slider('age', 'Years of use', 0, 5, 0.1, (n) => `${n.toFixed(1)} y`)],
    tick(v, t, dt) {
      flow = lerp(flow, clamp((v.q - was) / Math.max(dt, 0.001), -1, 1), Math.min(1, dt * 7)); was = v.q;
      e += flow * dt * 0.6;
      const lost = Math.round(v.age * 2);
      order.forEach((id, i) => {
        const s = slot[id], stuck = i < lost, k = stuck ? 1 : ramp(v.q * 1.14 - (i / N) * 1.0, 0, 0.14);
        const x = lerp(1.75 + s.x, -1.75 + s.x, k), mid = Math.sin(k * Math.PI);
        ions.put(id, x, s.y + 0.22 * 0 + mid * Math.sin(id) * 0.3 + Math.sin(t * 2 + id) * 0.015, s.z + mid * 0.1).color(id, stuck ? '#6b645b' : '#ffffff');
      });
      for (let i = 0; i < el.n; i++) {
        const p = wire.getPointAt((((i / el.n - e) % 1) + 1) % 1);
        el.put(i, p.x, p.y + 0.11, p.z, Math.abs(flow) > 0.02 || i % 2 ? 1 : 1);
      }
      screen.emissive.set('#f7d27a'); screen.emissiveIntensity = flow < -0.02 ? 0.9 : 0.12;
    },
    readout: (v) => `${flow > 0.03 ? 'Charging: ions pushed into the graphite' : flow < -0.03 ? 'In use: ions flow home, electrons do the work' : v.q > 0.97 ? 'Full: lithium parked in the graphite' : v.q < 0.03 ? 'Empty: nothing has left. It has only moved' : 'Resting: move the charge'}${v.age > 0.4 ? `. ${Math.round(100 - v.age * 4)}% capacity left` : ''}`,
  };
};

/* ------------------------------------------------------------ QR code */
export const qr: Build = ({ root, part }) => {
  const code = QR.create('I AM IRON MAN', { errorCorrectionLevel: 'H', version: 2 }), n = code.modules.size, S = 4.6 / n;
  const real = Array.from(code.modules.data, (x) => !!x), now = [...real];
  root.rotation.x = 0.95;
  root.position.y = -0.1;
  root.add(box(5.5, 0.14, 5.5, mat(C.bone), [0, -0.12, 0], undefined, 0.06));
  const cells = blocks(n * n, mat('#ffffff', { rough: 0.5 }), 0.1);
  cells.mesh.name = 'cells';
  root.add(cells.mesh);
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9), h = new Float32Array(n * n);
  const shade = (x: number, y: number) => (finder(x, y) ? 1 : x === 6 || y === 6 ? 2 : x >= n - 9 && x < n - 4 && y >= n - 9 && y < n - 4 ? 3 : 0);
  const r = rng(3), rank = now.map((_, i) => i).sort((a, b) => ((a % 5) + Math.floor(a / n) * 0.9 + r() * 7) - ((b % 5) + Math.floor(b / n) * 0.9 + r() * 7));
  let said = '', dirty = true, lastMud = -1;
  const read = () => {
    const k = 6, q = 4, w = (n + q * 2) * k, d = new Uint8ClampedArray(w * w * 4).fill(255);
    now.forEach((on, i) => { if (on) for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) { const p = (((Math.floor(i / n) + q) * k + b) * w + ((i % n) + q) * k + a) * 4; d[p] = d[p + 1] = d[p + 2] = 0; } });
    const wrong = now.filter((x, i) => x !== real[i]).length, out = jsQR(d, w, w)?.data;
    said = out ? `${wrong ? `${wrong} squares wrong. Still reads` : 'Reads'} “${out}”` : `${wrong} squares wrong. Too damaged to read`;
  };
  const taps = new Set<number>();
  return {
    init: { mud: 0, map: 0 },
    controls: [slider('mud', 'Splash mud on it', 0, 1, 0.01, pct), toggle('map', 'Show what each area is for'), tapper('fix', 'Clean it')],
    act: () => { taps.clear(); dirty = true; return { mud: 0 }; },
    tap(hit) {
      if (hit.object !== cells.mesh || hit.instanceId === undefined) return false;
      if (taps.has(hit.instanceId)) taps.delete(hit.instanceId); else taps.add(hit.instanceId);
      dirty = true;
      return true;
    },
    tick(v, _t, dt) {
      const mud = Math.round(v.mud * n * n * 0.42);
      if (mud !== lastMud || dirty) {
        lastMud = mud; dirty = false;
        real.forEach((x, i) => (now[i] = x));
        rank.slice(0, mud).forEach((i) => { if (!finder(i % n, Math.floor(i / n))) now[i] = true; });
        taps.forEach((i) => (now[i] = !now[i]));
        read();
      }
      now.forEach((on, i) => {
        const x = i % n, y = Math.floor(i / n), want = on ? 0.34 : 0.05;
        h[i] += (want - h[i]) * Math.min(1, dt * 10);
        cells.put(i, (x - n / 2 + 0.5) * S, h[i] / 2 - 0.04, (y - n / 2 + 0.5) * S, [S * 0.94, h[i], S * 0.94]);
        const z = shade(x, y), bad = on !== real[i];
        cells.color(i, bad ? (on ? '#8a5a35' : '#f2c9b0') : on ? (v.map > 0.5 ? [C.ink, C.clay, C.ochre, C.blue][z] : C.ink) : '#fffdf8');
      });
    },
    readout: () => said,
  };
};

/* --------------------------------------------------------------- lift */
export const lift: Build = ({ root, part }) => {
  root.position.set(0, -0.15, 0);
  for (const x of [-1.35, 0.95]) root.add(part(box(0.12, 6.2, 0.2, metal('#a8adb3', 0.35), [x, 0, -0.1]), 'Guide rail', 'Solid steel, bolted to the building. In an emergency, this is what the lift grabs.'));
  for (let i = 0; i < 4; i++) root.add(box(3.9, 0.05, 1.6, mat(C.sand, { opacity: 0.5 }), [0.35, -2.9 + i * 1.6, -0.9]));
  const wheel = part(group([0.55, 3.0, 0]), 'Drive wheel', 'The motor turns this. The ropes aren’t tied to it. They just grip its grooves.');
  wheel.add(torus(0.75, 0.1, metal(C.dark, 0.4)), cyl(0.7, 0.7, 0.16, mat('#8d8478', { metal: 0.5, rough: 0.5 }), undefined, [Math.PI / 2, 0, 0]));
  for (let i = 0; i < 5; i++) wheel.add(box(0.12, 1.2, 0.2, mat(C.clay), undefined, [0, 0, (i * Math.PI) / 5]));
  root.add(wheel);
  const car = part(group(), 'Lift car', 'Weighs roughly a tonne or more, empty.');
  car.add(box(1.9, 1.75, 1.4, glass('#dfe8ee', 0.28)), box(1.95, 0.12, 1.45, mat('#57504a', { metal: 0.4 }), [0, -0.9, 0]), box(1.95, 0.12, 1.45, mat('#57504a', { metal: 0.4 }), [0, 0.9, 0]));
  for (const [x, c] of [[-0.35, C.blue], [0.35, C.ochre]] as const) car.add(geo(new THREE.CapsuleGeometry(0.17, 0.6, 8, 18), mat(c), [x, -0.4, 0.1]), ball(0.16, mat('#d9a27f'), [x, 0.2, 0.1]));
  const wedges = [-1, 1].map((s) => { const w = part(box(0.2, 0.42, 0.34, mat(C.red, { glow: 0.1 }), [s * 1.02, -1.05, -0.1], [0, 0, s * 0.16]), 'Safety wedge', 'Forced between the car and the rail. The harder the car pulls down, the tighter it bites.'); car.add(w); return { w, s }; });
  root.add(car);
  const cw = part(box(0.75, 1.5, 0.6, mat('#4a443d', { metal: 0.6, rough: 0.5 })), 'Counterweight', 'About as heavy as the car when it’s 40 to 50% full. The motor only has to lift the difference.');
  root.add(cw);
  const rope = metal('#8b8f94', 0.4);
  const ropes = [-0.18, -0.06, 0.06, 0.18].map((z) => {
    const a = part(cyl(0.022, 0.022, 1, rope, [-0.2, 0, z], undefined, 8), 'Steel ropes', 'Usually four to eight of them. Each one alone could hold the full lift.'), b = part(cyl(0.022, 0.022, 1, rope, [1.3, 0, z], undefined, 8), 'Steel ropes', 'The other end, holding the counterweight.');
    root.add(a, b); return { a, b };
  });
  const gov = part(group([-1.75, 2.9, 0]), 'Speed governor', 'A separate wheel spun by the lift’s movement. Too fast, and weights fly outwards and trip the brakes. It needs no electricity.');
  gov.add(torus(0.34, 0.05, metal(C.brass)));
  const fly = [0, 1].map((i) => { const b = ball(0.1, mat(C.clay)); gov.add(b); return { b, i }; });
  root.add(gov, cyl(0.015, 0.015, 6, rope, [-1.75, -0.2, 0], undefined, 8));
  let fall = 0, speed = 0, spin = 0, prev = 0.35, y0 = 0;
  return {
    init: { floor: 0.35, cut: 0 },
    controls: [slider('floor', 'Ride up and down'), toggle('cut', 'Cut every rope')],
    tick(v, _t, dt) {
      if (v.cut > 0.5) { if (fall < 0.62) { speed += dt * 2.6; fall += speed * dt; } else speed = Math.max(0, speed - dt * 9); }
      else { fall = Math.max(0, fall - dt); speed = 0; y0 = lerp(-1.9, 1.15, v.floor); }
      const y = y0 - Math.min(fall, 0.72), move = (v.floor - prev) * 3.05; prev = v.floor;
      const grip = v.cut > 0.5 ? ramp(fall, 0.3, 0.62) : 0;
      car.position.set(-0.2, y, 0);
      const wy = v.cut > 0.5 ? Math.max(-2.3, -y0 - fall * 2.4) : -y0;
      cw.position.set(1.3, clamp(wy, -2.3, 1.6), 0);
      wheel.rotation.z -= v.cut > 0.5 ? 0 : move / 0.75;
      spin += move * 2.9 + (v.cut > 0.5 && grip < 1 ? dt * speed * 9 : 0);
      gov.rotation.z = spin;
      fly.forEach(({ b, i }) => { const d = (i ? 1 : -1) * (0.14 + Math.min(1, v.cut > 0.5 ? ramp(fall, 0, 0.3) : Math.abs(move) * 12) * 0.22); b.position.set(d, 0, 0.05); });
      wedges.forEach(({ w, s }) => (w.position.set(s * (1.0 + grip * 0.07), -1.05 + grip * 0.22, -0.1)));
      ropes.forEach(({ a, b }, i) => {
        const set = (m: THREE.Mesh, top: number, bot: number) => { m.scale.y = Math.max(0.01, top - bot); m.position.y = (top + bot) / 2; };
        const snap = v.cut > 0.5;
        set(a, snap ? y + 1.3 + i * 0.12 : 3, y + 0.95); set(b, snap ? cw.position.y + 1.2 + i * 0.1 : 3, cw.position.y + 0.75);
      });
    },
    readout: (v) => (v.cut < 0.5 ? 'Car and counterweight balance each other' : fall < 0.3 ? 'Falling… the governor spins too fast' : fall < 0.62 ? 'Wedges bite the rails' : 'Stopped. No ropes, no power, and it still holds'),
  };
};
