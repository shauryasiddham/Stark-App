import { globe, night, place } from '../globe';
import { C, THREE, arrow, ball, beads, blocks, box, clamp, curve, cyl, drawn, geo, group, label, lerp, mat, mix, ramp, rng, show, slider, tapper, toggle, torus, tube, type Build } from '../kit';

/* -------------------------------------------------------------- heart */
export const heart: Build = ({ root, part }) => {
  root.position.set(0, 0.05, 0);
  const wall = (c: string) => mat(c, { opacity: 0.4, rough: 0.35 });
  const ch = (r: number, c: string, p: [number, number, number], n: string, i: string) => { const m = part(ball(r, wall(c), p), n, i); root.add(m); return m; };
  const ra = ch(0.72, C.blue, [-0.95, 0.85, 0], 'Right atrium', 'A waiting room. Used blood from the whole body collects here.');
  const la = ch(0.68, C.red, [0.95, 0.9, -0.1], 'Left atrium', 'The other waiting room. Fresh blood from the lungs collects here.');
  const rv = ch(0.95, C.blue, [-0.72, -0.72, 0.15], 'Right ventricle', 'Pushes blood only as far as the lungs, next door. So its wall is thin.');
  const lv = ch(1.0, C.red, [0.68, -0.85, 0], 'Left ventricle', 'Pushes blood to your whole body. Its wall is about three times as thick as the right side’s.');
  root.add(part(box(0.16, 2.9, 1.0, mat('#a5584c', { rough: 0.7 }), [-0.02, -0.15, 0], undefined, 0.08), 'The wall between', 'Keeps used and fresh blood apart. Your heart is two pumps stuck together.'));
  const pipes = [
    { c: C.blue, pts: [[-2.3, 2.3, 0], [-1.5, 1.9, 0], [-0.95, 0.95, 0], [-0.85, 0, 0.1], [-0.75, -0.95, 0.15]], to: 'in', n: 'From the body', i: 'Blood comes back dark red, with about three quarters of its oxygen still on board when you’re resting.' },
    { c: C.blue, pts: [[-0.75, -0.95, 0.15], [-0.35, 0.3, 0.75], [-0.25, 1.4, 0.75], [-0.75, 2.5, 0.5]], to: 'out', n: 'To the lungs', i: 'A short trip at low pressure.' },
    { c: C.red, pts: [[2.3, 1.5, -0.4], [1.6, 1.3, -0.3], [0.95, 0.9, -0.1], [0.8, 0, 0], [0.7, -0.95, 0]], to: 'in', n: 'From the lungs', i: 'Bright red and full of oxygen.' },
    { c: C.red, pts: [[0.7, -0.95, 0], [0.3, 0.3, -0.5], [0.3, 1.7, -0.55], [0.75, 2.55, -0.5], [1.7, 2.35, -0.5]], to: 'out', n: 'Aorta, to the body', i: 'The widest artery you have, about as wide as a garden hose.' },
  ].map((p, j) => {
    const c = curve(p.pts as [number, number, number][]);
    root.add(part(tube(c, 0.27, mat(p.c, { opacity: 0.2, rough: 0.3 })), p.n, p.i));
    const b = beads(34, 0.095, mat(p.c, { rough: 0.35 }));
    root.add(b.mesh);
    return { ...p, c, b, j, d: 0 };
  });
  const flap = (p: [number, number, number], n: string) => {
    const g = part(group(p), n, 'A one-way door made of thin flaps. Blood pushes it open one way and slams it shut the other way. Nothing else controls it.');
    const L = [-1, 1].map((s) => { const h = group([s * 0.3, 0, 0]); h.add(box(0.32, 0.05, 0.5, mat('#f3dfc4'), [-s * 0.15, 0, 0])); g.add(h); return { h, s }; });
    root.add(g);
    return (open: number, dir: number) => L.forEach(({ h, s }) => (h.rotation.z = s * dir * open * 1.25));
  };
  const inR = flap([-0.85, 0.12, 0.08], 'Inlet valve'), inL = flap([0.82, 0.12, -0.02], 'Inlet valve'), outR = flap([-0.3, 0.72, 0.75], 'Outlet valve'), outL = flap([0.3, 0.8, -0.52], 'Outlet valve');
  let ph = 0;
  return {
    init: { bpm: 60, slow: 0.35 },
    controls: [slider('bpm', 'Heart rate', 40, 190, 1, (n) => `${Math.round(n)} bpm`), slider('slow', 'Playback speed', 0.1, 1, 0.01, (n) => `${n.toFixed(1)}×`)],
    tick(v, _t, dt) {
      ph = (ph + (dt * v.bpm * v.slow) / 60) % 1;
      const atr = ramp(ph, 0.0, 0.08) * (1 - ramp(ph, 0.1, 0.18)), sq = ramp(ph, 0.16, 0.3) * (1 - ramp(ph, 0.46, 0.56)), squeeze = 1 - 0.17 * sq;
      for (const a of [ra, la]) a.scale.setScalar(1 - atr * 0.13 + sq * 0.05);
      rv.scale.set(0.95 * squeeze, 1.2 * (1 - 0.1 * sq), squeeze); lv.scale.set(0.95 * squeeze, 1.25 * (1 - 0.1 * sq), squeeze);
      inR(1 - sq > 0.9 ? 1 : 0, 1); inL(1 - sq > 0.9 ? 1 : 0, 1); outR(sq > 0.25 ? 1 : 0, -1); outL(sq > 0.25 ? 1 : 0, -1);
      for (const p of pipes) {
        p.d += dt * v.slow * (v.bpm / 60) * (p.to === 'out' ? sq * 1.5 : (1 - sq) * 0.42 + atr * 0.4);
        for (let i = 0; i < p.b.n; i++) { const u = (i / p.b.n + p.d) % 1, q = p.c.getPointAt(u), a = i * 2.4; p.b.put(i, q.x + Math.cos(a) * 0.12, q.y + Math.sin(a) * 0.08, q.z + Math.sin(a) * 0.12); }
      }
    },
    readout: (v) => `${ph > 0.16 && ph < 0.5 ? 'Squeeze: outlet valves open' : 'Fill: inlet valves open'} · about ${((v.bpm * lerp(70, 95, clamp((v.bpm - 60) / 90))) / 1000).toFixed(1)} L a minute`,
  };
};

/* ---------------------------------------------------------------- sky */
export const sky: Build = ({ root, part }) => {
  root.position.y = -1.3;
  const R = 3, air = 0.95;
  root.add(part(cyl(R, R * 0.94, 0.3, mat('#8fae6e', { rough: 0.9 }), [0, -0.15, 0], undefined, 64), 'The ground', 'You, standing on it.'));
  const me = part(group(), 'You', 'Blue light comes at you from every direction. That’s what “the sky is blue” means.');
  me.add(geo(new THREE.CapsuleGeometry(0.1, 0.3, 8, 16), mat(C.clay), [0, 0.25, 0]), ball(0.1, mat('#d9a27f'), [0, 0.55, 0]));
  root.add(me);
  const dome = part(geo(new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), mat('#7fb2e8', { opacity: 0.34, rough: 1, double: true })), 'The air', 'Mostly nitrogen and oxygen. The molecules are far smaller than a wave of light, which is why they scatter blue more than red.');
  dome.scale.y = air;
  root.add(dome);
  const sun = part(ball(0.42, mat('#ffd668', { glow: 1.1 })), 'The Sun', 'Sends out every colour mixed together, which looks white.');
  root.add(sun);
  const N = 240, dots = beads(N, 0.055, mat('#ffffff', { rough: 0.3, glow: 0.0 })), r = rng(9);
  root.add(part(dots.mesh, 'Light', 'Blue gets bounced away early. Red mostly carries straight on.'));
  const seed = Array.from({ length: N }, () => ({ o: r(), a: r() * 7, b: r() * 2 - 1, k: r(), c: r() })), dir = new THREE.Vector3(), side = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1);
  const path = (deg: number) => 1 / (Math.sin((deg * Math.PI) / 180) + 0.50572 * Math.pow(deg + 6.07995, -1.6364));
  return {
    init: { el: 65, mars: 0 },
    controls: [slider('el', 'Height of the Sun', 0, 90, 1, (n) => `${Math.round(n)}°`), toggle('mars', 'Remove the air')],
    tick(v, t) {
      const e = (Math.max(v.el, 1) * Math.PI) / 180, none = v.mars > 0.5;
      dir.set(-Math.cos(e), Math.sin(e), 0); side.crossVectors(dir, up);
      sun.position.copy(dir).multiplyScalar(4.1);
      const am = path(v.el), red = clamp((am - 2) / 26);
      (sun.material as THREE.MeshStandardMaterial).emissive.copy(mix('#ffd668', '#ee4a1c', none ? 0 : red)); (sun.material as THREE.MeshStandardMaterial).color.copy((sun.material as THREE.MeshStandardMaterial).emissive);
      const dm = dome.material as THREE.MeshStandardMaterial; dm.color.copy(none ? mix('#10131f', '#10131f', 0) : mix('#4a95ea', '#f07a3c', red)); dm.opacity = none ? 0.93 : 0.38; dm.side = none ? THREE.BackSide : THREE.DoubleSide;
      for (let i = 0; i < N; i++) {
        const s = seed[i], u = (s.o + t * 0.13) % 1, blue = s.c < 0.45, edge = 0.25, loss = none ? 2 : (blue ? lerp(0.3, 0.95, Math.pow(s.k, 0.7)) / Math.pow(am, 0.45) : s.c < 0.7 ? 0.5 + s.k * 1.6 / Math.pow(am, 0.3) : 2);
        const col = blue ? '#3f86e8' : s.c < 0.7 ? '#e9d36a' : '#e0532e';
        p.copy(dir).multiplyScalar(4 * (1 - Math.min(u, edge + loss * 0.75))).addScaledVector(side, Math.cos(s.a) * 0.3 * s.k).addScaledVector(up, Math.sin(s.a) * 0.3 * s.k);
        const over = u - (edge + loss * 0.75);
        if (over > 0) { const q = over * 5; p.x += Math.cos(s.a) * Math.sqrt(1 - s.b * s.b) * q; p.z += Math.sin(s.a) * Math.sqrt(1 - s.b * s.b) * q; p.y += s.b * q; }
        if (p.y < 0.02 || (!none && p.length() > R * 1.02 && over > 0)) dots.hide(i); else dots.put(i, p.x, p.y, p.z, over > 0 ? 1.15 : 0.9).color(i, col);
      }
    },
    readout: (v) => (v.mars > 0.5 ? 'No air, nothing to scatter: black sky, white Sun' : `Sunlight crosses ${path(v.el).toFixed(path(v.el) < 3 ? 1 : 0)}× the air it does at noon${v.el < 8 ? '. Almost all the blue is gone before it reaches you' : ''}`),
  };
};

/* ------------------------------------------------------------ seasons */
export const seasons: Build = ({ root, part }) => {
  const D = 2.65, e = 0.62;
  root.add(part(ball(0.55, mat('#ffcf5c', { glow: 1 })), 'The Sun', 'Not to scale. At this size, Earth would be a speck about 60 metres away.'));
  const lamp = new THREE.PointLight('#fff2d8', 34, 0, 1.6); root.add(lamp);
  const ring = torus(D, 0.015, mat(C.ochre, { opacity: 0.8 }), undefined, [Math.PI / 2, 0, 0]);
  root.add(part(ring, 'Earth’s path', 'Nearly a perfect circle. Earth is actually closest to the Sun in early January.'));
  const tilt = group(), earth = group(), dark = night(e);
  const g = part(globe(e), 'Earth', 'Tilted by 23.4°. The tilt points the same way all year, towards the North Star.');
  earth.add(g, cyl(0.018, 0.018, 2, mat(C.ink)), ball(0.05, mat(C.clay), [0, 1, 0]), torus(e + 0.01, 0.01, mat(C.clay), undefined, [Math.PI / 2, 0, 0]));
  const at = (lat: number, lon: number) => place(lat, lon, e).toArray() as [number, number, number], sg = part(ball(0.055, mat(C.clay, { glow: 0.6 }), at(1.3, 103.8)), 'Singapore', '1.3° from the equator, so the tilt barely changes anything here.'), ld = part(ball(0.055, mat(C.plum, { glow: 0.6 }), at(51.5, 0)), 'London', '51.5° north. The tilt swings its days from about 8 hours to over 16.5.');
  g.add(sg, ld);
  tilt.add(earth, dark); root.add(tilt);
  const tag = label('June', [0, 0, 0], 0.32); root.add(tag);
  const day = (lat: number, n: number, ob: number) => { const d = Math.asin(Math.sin((ob * Math.PI) / 180) * Math.sin(((n - 80) / 365.25) * 2 * Math.PI)), l = (lat * Math.PI) / 180, c = (Math.sin(-0.0145) - Math.sin(l) * Math.sin(d)) / (Math.cos(l) * Math.cos(d)); return (Math.acos(clamp(c, -1, 1)) * 24) / Math.PI; };
  const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return {
    init: { day: 172, ob: 23.4 },
    controls: [slider('day', 'Time of year', 1, 365, 1, (n) => M[Math.min(11, Math.floor((n - 1) / 30.42))]), slider('ob', 'Earth’s tilt', 0, 45, 0.1, (n) => `${n.toFixed(1)}°`)],
    tick(v, t) {
      // in June the north pole (leaning towards -x) faces the Sun, so Earth sits at +x
      const a = ((v.day - 172) / 365.25) * Math.PI * 2;
      tilt.position.set(Math.cos(a) * D, 0, -Math.sin(a) * D);
      earth.rotation.z = (v.ob * Math.PI) / 180;
      dark.rotation.y = a;
      g.rotation.y = t * 0.5;
      tag.position.set(tilt.position.x, 1.35, tilt.position.z); tag.set(M[Math.min(11, Math.floor((v.day - 1) / 30.42))]);
    },
    readout: (v) => `Daylight: Singapore ${day(1.3, v.day, v.ob).toFixed(1)} h, London ${day(51.5, v.day, v.ob).toFixed(1)} h`,
  };
};

/* --------------------------------------------------------------- moon */
export const moon: Build = ({ root, part }) => {
  root.position.y = -0.35;
  const D = 2.3, sunArrow = group([-3.1, 0, 0]);
  for (let i = 0; i < 5; i++) sunArrow.add(arrow(0.8, C.ochre, [0, 0, -1.6 + i * 0.8], [0, 0, -Math.PI / 2]));
  root.add(part(sunArrow, 'Sunlight', 'The Sun is so far away that its light arrives in straight, parallel lines. It’s about 400 times further than the Moon.'));
  const world = part(globe(0.6), 'Earth', 'You’re on this, looking out.'); root.add(world, night(0.6));
  const half = (r: number) => { const g = group(); g.add(geo(new THREE.SphereGeometry(r, 40, 28, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#4b4640', roughness: 1 }), undefined, [0, Math.PI / 2, 0]), geo(new THREE.SphereGeometry(r, 40, 28, 0, Math.PI), mat('#fff8e6', { rough: 0.9, glow: 0.35 }), undefined, [0, -Math.PI / 2, 0])); return g; };
  const m = part(half(0.33), 'The Moon', 'Exactly half of it is always lit by the Sun. What changes is how much of that lit half faces you.');
  root.add(m, torus(D, 0.012, mat(C.sand), undefined, [Math.PI / 2, 0, 0]));
  const line = part(box(1, 0.02, 0.02, mat(C.clay, { glow: 0.5 })), 'Your line of sight', 'You only see the side facing you.'); root.add(line);
  const view = drawn(1.9, 1.9, 320); view.mesh.position.set(0, 2.25, 0);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: (view.mesh.material as THREE.MeshBasicMaterial).map, transparent: true, toneMapped: false })); sp.scale.setScalar(1.75); sp.position.set(0, 2.15, 0); root.add(sp, label('What you see tonight', [0, 3.2, 0], 0.26));
  let last = -1;
  const names = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
  const name = (d: number) => { const u = ((d % 29.53) / 29.53) * 8; return names[Math.round(u) % 8]; };
  return {
    init: { d: 4 },
    controls: [slider('d', 'Days since new moon', 0, 29.5, 0.1, (n) => n.toFixed(0))],
    tick(v, t) {
      world.rotation.y = t * 0.25;
      // new moon: between Earth and Sun (Sun is at -x)
      const a = (v.d / 29.53) * Math.PI * 2, x = -Math.cos(a) * D, z = Math.sin(a) * D;
      m.position.set(x, 0, z);
      line.position.set(x * 0.52, 0, z * 0.52); line.scale.x = D - 0.95; line.rotation.y = -Math.atan2(z, x);
      if (Math.abs(v.d - last) > 0.02) {
        last = v.d;
        const { g } = view, R = 140, c = 160, k = Math.cos(a), wax = v.d < 29.53 / 2;
        g.clearRect(0, 0, 320, 320); g.fillStyle = '#2c2824'; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill();
        g.fillStyle = '#fff6df'; g.beginPath(); g.arc(c, c, R, -Math.PI / 2, Math.PI / 2, !wax);
        g.ellipse(c, c, Math.abs(k) * R, R, 0, Math.PI / 2, -Math.PI / 2, wax ? k > 0 : k < 0); g.fill();
        g.fillStyle = 'rgba(120,105,80,.18)'; for (const [p, q, r] of [[120, 110, 30], [185, 130, 22], [150, 200, 36], [215, 205, 16], [100, 180, 14]]) { g.beginPath(); g.arc(p, q, r, 0, 7); g.fill(); }
        view.done();
      }
    },
    readout: (v) => `${name(v.d)} · ${Math.round(((1 - Math.cos((v.d / 29.53) * Math.PI * 2)) / 2) * 100)}% of the face you see is lit`,
  };
};

/* -------------------------------------------------------------- sleep */
export const sleep: Build = ({ root, part }) => {
  root.position.set(0, -1.15, 0);
  const H = 48, W = 5.6, a = blocks(H * 2, mat('#ffffff', { rough: 0.45 }), 0.02), b = blocks(H * 2, mat('#ffffff', { rough: 0.45 }), 0.02);
  root.add(part(a.mesh, 'Sleep pressure', 'Climbs every hour you’re awake, as a chemical called adenosine builds up in your brain. Sleeping clears it.'), part(b.mesh, 'Body clock', 'Pushes you to stay awake by day, strongest in the evening, then lets go at night. It keeps going even if you don’t sleep.'));
  root.add(box(W + 0.4, 0.08, 2.1, mat(C.bone), [0, -0.05, 0.1]));
  const tick = part(box(0.05, 2.7, 1.9, mat(C.clay, { opacity: 0.45, glow: 0.4 }), [0, 1.3, 0.1]), 'Now', 'Slide through two days.'); root.add(tick);
  root.add(label('Sleep pressure', [-1.7, 2.95, 0.75], 0.26, C.clay), label('Body clock', [1.6, 2.95, -0.6], 0.26, C.blue));
  const day = group([0, 0.02, 1.35]); root.add(day);
  for (let i = 0; i < 2; i++) { day.add(box(W / 2 * 0.66, 0.05, 0.22, mat('#f0c75e'), [-W / 2 + (i + 0.5) * (W / 2), 0, 0]), ); }
  const clock = (h: number) => 0.47 + 0.4 * Math.cos(((h - 17) / 24) * Math.PI * 2) + 0.18 * Math.cos(((h - 9.5) / 12) * Math.PI * 2);
  const press = (wake: number, bed: number, nap: boolean) => {
    const out: number[] = []; let s = 0.18;
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < H * 2; i++) { const h = (i / 2) % 24, asleep = bed > 24 ? h >= bed - 24 && h < wake : h < wake || h >= bed, n = nap && h >= 16 && h < 17.5; s = asleep || n ? s * Math.exp(-0.5 / 4.2) : 1 - (1 - s) * Math.exp(-0.5 / 18.2); if (pass) out.push(s); }
    return out;
  };
  let p: number[] = [], key = '';
  const hour = (n: number) => { const h = ((n % 24) + 24) % 24, q = Math.floor(h); return `${q % 12 || 12}:${String(Math.floor((h - q) * 60)).padStart(2, '0')}${q < 12 ? 'am' : 'pm'}`; };
  return {
    init: { t: 22, wake: 6, bed: 22.5, nap: 0, caf: 0 },
    controls: [slider('t', 'Time', 0, 47.5, 0.5, hour), slider('wake', 'Wake up at', 5, 12, 0.5, hour), slider('bed', 'Go to bed at', 20, 28, 0.5, hour), toggle('nap', 'Nap at 4pm'), toggle('caf', 'Coffee at 5pm')],
    tick(v) {
      const k = [v.wake.toFixed(1), v.bed.toFixed(1), v.nap > 0.5].join(); if (k !== key) { key = k; p = press(v.wake, v.bed, v.nap > 0.5); }
      for (let i = 0; i < H * 2; i++) {
        const h = i / 2, x = -W / 2 + ((i + 0.5) / (H * 2)) * W, c = Math.max(0.02, clock(h)), e = (h % 24) - 17, hide = v.caf > 0.5 && e > 0 ? 0.5 * Math.pow(0.5, e / 5.5) : 0;
        const night = h % 24 < v.wake || h % 24 >= v.bed || (v.bed > 24 && h % 24 < v.wake && h % 24 >= v.bed - 24), s = p[i] * (1 - hide);
        a.put(i, x, s * 1.3, 0.62, [W / H / 2 * 0.86, s * 2.6, 0.5]).color(i, night ? '#e9bda6' : C.clay);
        b.put(i, x, c * 1.25, -0.38, [W / H / 2 * 0.86, c * 2.5, 0.5]).color(i, night ? '#a9bfd8' : C.blue);
      }
      tick.position.x = -W / 2 + ((v.t + 0.25) / 48) * W;
    },
    readout: (v) => { const i = Math.min(95, Math.round(v.t * 2)), e = (v.t % 24) - 17, s = (p[i] ?? 0) * (v.caf > 0.5 && e > 0 ? 1 - 0.5 * Math.pow(0.5, e / 5.5) : 1), g = s - clock(v.t) * 0.8; return `${hour(v.t)}: ${g > 0.25 ? 'sleep comes very easily' : g > 0.05 ? 'you feel sleepy' : g > -0.06 ? 'a bit flat' : 'wide awake'}`; },
  };
};

/* ------------------------------------------------------------- muscle */
export const muscle: Build = ({ root, part }) => {
  const thick = mat(C.clay, { rough: 0.5 }), thin = mat(C.blue, { rough: 0.4 }), rows = [[-0.9, 0], [0, 0.5], [0.9, 0], [0, -0.5]];
  const discs = [-1, 1].map((s) => { const d = part(box(0.12, 2.9, 1.9, mat(C.ochre, { rough: 0.5 })), 'End wall', 'Where the thin ropes are tied. When the walls come closer, this whole unit is shorter.'); root.add(d); return { d, s }; });
  const thins = discs.map(({ s }) => { const g = part(group(), 'Thin ropes (actin)', 'They don’t shrink. They only slide.'); for (const [y, z] of [[-1.25, 0.35], [-0.45, 0.45], [-0.45, -0.35], [0.45, 0.4], [0.45, -0.4], [1.25, 0.1]]) { const r = group([0, y, z]); r.add(cyl(0.055, 0.055, 1.9, thin, [-s * 0.95, 0, 0], [0, 0, Math.PI / 2], 14)); for (let i = 0; i < 12; i++) r.add(ball(0.085, thin, [-s * (0.1 + i * 0.16), i % 2 ? 0.05 : -0.05, 0], 12)); g.add(r); } root.add(g); return { g, s }; });
  const th = part(group(), 'Thick ropes (myosin)', 'Bundles of hundreds of molecules, each with a tiny head that can grab and pull.'), heads: { h: THREE.Group; s: number; p: number; d: number }[] = [];
  rows.forEach(([y, z], r) => { th.add(cyl(0.12, 0.12, 2.3, thick, [0, y, z], [0, 0, Math.PI / 2], 18)); for (let i = 0; i < 12; i++) { const x = (i < 6 ? -1.08 + i * 0.16 : 0.28 + (i - 6) * 0.16), s = i < 6 ? -1 : 1, d = i % 2 ? 1 : -1, h = group([x, y + d * 0.1, z]); h.add(cyl(0.025, 0.025, 0.2, thick, [0, d * 0.1, 0], undefined, 8), geo(new THREE.SphereGeometry(0.075, 14, 10), mat('#eb9a6f'), [0, d * 0.23, 0])); th.add(h); heads.push({ h, s, p: (i * 0.37 + r * 0.21) % 1, d }); } });
  root.add(th);
  const ca = beads(50, 0.055, mat(C.green, { glow: 0.4 })), r = rng(4), cs = Array.from({ length: 50 }, () => [r() * 3.4 - 1.7, r() * 2.6 - 1.3, r() * 1.4 - 0.7]);
  root.add(part(ca.mesh, 'Calcium', 'The “go” signal. A nerve makes it flood in, and it uncovers the places the heads can grab.'));
  let work = 0, was = 0;
  return {
    init: { c: 0.1, atp: 1 },
    controls: [slider('c', 'Contract', 0, 1, 0.01, (n) => `${Math.round(n * 100)}%`), toggle('atp', 'Energy (ATP) supply')],
    tick(v, t, dt) {
      const go = v.atp > 0.5 ? v.c : was; was = go; work = lerp(work, v.atp > 0.5 && v.c > 0.15 ? 1 : 0, dt * 4);
      const half = lerp(2.5, 1.72, go);
      for (const { d, s } of discs) d.position.x = s * half;
      for (const { g, s } of thins) g.position.x = s * half;
      for (const k of heads) { const u = (t * 1.1 + k.p) % 1, pull = u < 0.5 ? u * 2 : 1 - (u - 0.5) * 2, reach = u < 0.5 ? 1 : 0.72; k.h.rotation.z = k.s * k.d * -1 * (work > 0.1 ? lerp(-0.55, 0.55, pull) * work : v.atp > 0.5 ? -0.5 : 0.5); k.h.scale.y = v.atp < 0.5 ? 1 : lerp(0.75, reach, work); }
      cs.forEach(([x, y, z], i) => { if (v.c > 0.15) ca.put(i, x + Math.sin(t + i) * 0.08, y + Math.cos(t * 1.3 + i) * 0.08, z, ramp(v.c, 0.12, 0.3)); else ca.hide(i); });
    },
    readout: (v) => (v.atp < 0.5 ? 'No ATP: the heads can’t let go. This is why dead bodies go stiff' : v.c < 0.15 ? 'Relaxed: the heads have nothing to grab' : `Shortened by ${Math.round(((2.5 - lerp(2.5, 1.72, v.c)) / 2.5) * 100)}%. Every rope is still the same length`),
  };
};

/* ---------------------------------------------------------- lightning */
export const lightning: Build = ({ root, part }) => {
  root.position.y = -0.15;
  root.add(part(cyl(2.9, 2.8, 0.3, mat('#7f9a63', { rough: 1 }), [0, -2.55, 0], undefined, 56), 'The ground', 'The cloud’s negative base pushes electrons in the ground away, leaving the surface positive.'));
  for (const [x, z, h] of [[-1.5, 0.3, 0.9], [-1.0, -0.5, 1.3], [1.5, 0.5, 0.7]]) root.add(box(0.42, h, 0.42, mat('#d5cab6'), [x, -2.4 + h / 2, z]));
  root.add(part(cyl(0.02, 0.04, 0.8, mat(C.dark, { metal: 0.8 }), [-1.0, -0.72, -0.5], undefined, 10), 'Lightning rod', 'Gives the current a thick metal path to the ground, so it doesn’t go through the building.'));
  const cloud = part(group([0, 1.35, 0]), 'Storm cloud', 'In Singapore these can be 15 km tall. The top is far below freezing.'), cm = mat('#9b9ca8', { rough: 1 }), r = rng(11);
  // cut in half, so the charges inside are in plain view
  for (let i = 0; i < 46; i++) { const a = r() * 7, q = Math.sqrt(r()); cloud.add(ball(0.42 + r() * 0.42, cm, [Math.cos(a) * q * 1.95, Math.sin(a) * q * 1.0 + 0.1, -0.75 - r() * 0.6], 20)); }
  root.add(cloud);
  const pos = beads(60, 0.085, mat(C.clay, { glow: 0.5 })), neg = beads(60, 0.085, mat(C.blue, { glow: 0.6 })), gnd = beads(46, 0.075, mat(C.clay, { glow: 0.5 }));
  root.add(part(pos.mesh, 'Light ice crystals', 'They end up positive, and the wind carries them to the top.'), part(neg.mesh, 'Heavy, slushy hail', 'Picks up electrons in the crashes and sinks to the bottom.'), part(gnd.mesh, 'Positive ground', 'Pulled towards the cloud. Nothing has touched yet.'));
  const s = Array.from({ length: 60 }, () => [(r() - 0.5) * 3, r() * 2 - 1, r() * 0.7, r()]);
  const pts: [number, number, number][] = [[0.15, 0.7, 0]]; let x = 0.15, z = 0; for (let i = 1; i <= 9; i++) { x = lerp(x, -1.0, i / 12) + (r() - 0.5) * 0.45; z = lerp(z, -0.5, i / 10) + (r() - 0.5) * 0.3; pts.push([x, lerp(0.7, -0.35, i / 9), z]); } pts[9] = [-1.0, -0.32, -0.5];
  const seg = (a: number[], b: number[], w: number) => { const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number])), m = new THREE.Mesh(new THREE.CylinderGeometry(w, w, A.distanceTo(B), 8), new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true })); m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); root.add(m); return m; };
  const main = pts.slice(1).map((p, i) => seg(pts[i], p, 0.035)), forks = [2, 4, 6].flatMap((i) => { const q = [pts[i][0] + 0.55, pts[i][1] - 0.32, pts[i][2] + 0.2]; return [seg(pts[i], q, 0.02), seg(q, [q[0] + 0.15, q[1] - 0.35, q[2] + 0.1], 0.014)]; });
  const flash = new THREE.PointLight('#dfe8ff', 0, 14); flash.position.set(-0.4, 0.2, 1); root.add(flash);
  let strike = -1, left = 1;
  return {
    init: { q: 0.15 },
    controls: [slider('q', 'Build up charge', 0, 1, 0.01, (n) => `${Math.round(n * 100)}%`), tapper('go', 'Let it strike')],
    act: (_i, v) => { v.q = 1; strike = 0; },
    tick(v, t, dt) {
      if (v.q > 0.97 && strike < 0) strike = 0;
      if (v.q < 0.9 && strike > 1.5) { strike = -1; }
      if (strike >= 0) strike += dt;
      left = strike > 0.9 ? 0.25 : 1;
      const k = v.q;
      s.forEach(([a, b, c, d], i) => { const j = Math.sin(t * 2 + i) * 0.06, y1 = lerp(b * 0.7, 0.55 + d * 0.75, k), y2 = lerp(-b * 0.7, -0.75 - d * 0.25, k); pos.put(i, a + j, 1.35 + y1, c, 1); if (strike > 0.9 && i % 4) neg.hide(i); else neg.put(i, -a * 0.9 - j, 1.35 + y2, c, 1); });
      for (let i = 0; i < gnd.n; i++) { const a = i * 2.4, q = Math.sqrt(i / gnd.n) * 2.3; if (i / gnd.n < k * left) gnd.put(i, Math.cos(a) * q - 0.3, -2.34, Math.sin(a) * q * 0.9, 1); else gnd.hide(i); }
      const lead = strike < 0 ? 0 : clamp(strike / 0.8), back = strike > 0.8 && strike < 1.35;
      main.forEach((m, i) => { show(m, strike >= 0 && strike < 1.35 && i / main.length <= lead); const w = back ? 2.6 : 1; m.scale.set(w, 1, w); (m.material as THREE.MeshBasicMaterial).color.set(back ? '#ffffff' : '#f0c75e'); });
      forks.forEach((m, i) => show(m, strike > 0.2 + i * 0.09 && strike < 1.2));
      flash.intensity = back ? 90 * (0.6 + 0.4 * Math.sin(strike * 70)) * (1 - ramp(strike, 1.1, 1.35)) : 0;
    },
    readout: (v) => (strike < 0 ? (v.q < 0.3 ? 'Ice and hail collide, and charge starts to split' : v.q < 0.8 ? 'Top positive, bottom negative. Pressure builds' : 'Almost strong enough to break through the air') : strike < 0.8 ? 'A faint channel feels its way down' : strike < 1.35 ? 'Contact! The bright flash runs upwards' : 'Most of the charge is gone. Lower it to start again'),
  };
};
