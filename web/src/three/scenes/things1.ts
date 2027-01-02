import { C, Many, THREE, ball, beads, box, clamp, curve, cyl, geo, glass, group, label, lerp, mat, metal, mix, pct, ramp, show, slider, tapper, toggle, torus, tube, type Build } from '../kit';
import { globe, place } from '../globe';

/* ---------------------------------------------------------------- zip */
export const zip: Build = ({ root, part }) => {
  // teeth are cut like jigsaw pieces, so the bump and the hollow show from the front
  const N = 10, GAP = 0.52, Y0 = -2.45, EDGE = 0.55, THICK = 0.235, BUMP = 0.095;
  const spread = (d: number) => (d <= 0 ? 0 : Math.min(1.5, 0.2 * d * d + 0.55 * d)), lean = (d: number) => (d <= 0 ? 0 : Math.min(0.5, 0.4 * d + 0.3) * clamp(d * 5));
  const cloth = mat('#34557c', { rough: 0.95, double: true }), shell = mat('#d8dadd', { metal: 0.9, rough: 0.2, opacity: 1 });
  const solid = (s: THREE.Shape, depth: number, m: THREE.Material, bevel = 0.02) => { const e = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 14 }); e.translate(0, 0, -depth / 2); return geo(e, m); };
  const rows = [-1, 1].map((side) => {
    const left = side < 0, m = metal(left ? C.brass : '#c3cad3', 0.32), row = part(group(), left ? 'Left teeth' : 'Right teeth', `Fixed to the ${left ? 'left' : 'right'} strip of cloth. Each one has a bump on top and a hollow underneath.`);
    // drawn from the cloth inwards, then turned round for the right-hand side
    const s = new THREE.Shape(), h = THICK / 2, tip = EDGE + 0.17, r = BUMP + 0.018;
    s.moveTo(-0.1, -h); s.lineTo(EDGE - r, -h); s.absarc(EDGE, -h, r, Math.PI, 0, true); s.lineTo(tip - 0.02, -h); s.lineTo(tip, -h + 0.04); s.lineTo(tip, h - 0.04); s.lineTo(tip - 0.02, h); s.lineTo(-0.1, h); s.closePath();
    const body = solid(s, 0.3, m, 0.008).geometry, dome = new THREE.CylinderGeometry(BUMP, BUMP, 0.3, 24, 1, false, -Math.PI / 2, Math.PI); dome.rotateX(Math.PI / 2); dome.rotateZ(Math.PI);
    return { side, row, body, dome, m };
  });
  const bumps = part(group(), 'Bumps', 'The round part on top of every tooth. It fits into the hollow of the tooth above.'), bumpMat = [mat('#f0a04b', { metal: 0.5, rough: 0.35 }), mat('#f0a04b', { metal: 0.5, rough: 0.35 })];
  root.add(...rows.map((r) => r.row), bumps);
  const teeth = rows.flatMap(({ side, row, body, dome, m }, k) => Array.from({ length: N }, (_, i) => {
    const a = group(), b = group(), t = geo(body, m), u = geo(dome, bumpMat[k]);
    if (side > 0) { t.scale.x = -1; (t.material as THREE.Material).side = THREE.DoubleSide; }
    u.position.set(-side * EDGE, THICK / 2 - 0.005, 0);
    a.add(t); b.add(u); row.add(a); bumps.add(b);
    return { a, b, side, y: Y0 + i * GAP + (side > 0 ? GAP / 2 : 0) };
  }));
  const tapes = [-1, 1].map((side) => {
    const p = new THREE.PlaneGeometry(1.1, 5.7, 1, 60);
    const m = part(geo(p, cloth), 'Cloth tape', 'Flexible fabric. Because it bends, each tooth can swing in at an angle, and that’s the only way they fit together.');
    root.add(m);
    return { side, p, m };
  });
  const s = group(), slide = part(group(), 'Slider', 'It has no moving parts inside. It’s just a Y-shaped tunnel: two lanes at the top, one at the bottom.');
  root.add(s);
  const plate = new THREE.Shape(); plate.moveTo(-0.76, -0.55); plate.lineTo(0.76, -0.55); plate.lineTo(0.78, 0); plate.lineTo(1.26, 0.72); plate.lineTo(-1.26, 0.72); plate.lineTo(-0.78, 0); plate.closePath();
  const wall = (side: number, z: number) => { const w = new THREE.Shape(), x = (n: number) => side * n; w.moveTo(x(0.66), -0.55); w.lineTo(x(0.76), -0.55); w.lineTo(x(0.78), 0); w.lineTo(x(1.26), 0.72); w.lineTo(x(1.15), 0.72); w.lineTo(x(0.67), 0); w.closePath(); const o = solid(w, 0.14, shell, 0); o.position.z = z; return o; };
  for (const z of [0.37, -0.37]) { const o = solid(plate, 0.07, shell); o.position.z = z; slide.add(o); }
  for (const side of [-1, 1]) for (const z of [0.25, -0.25]) slide.add(wall(side, z));
  const post = new THREE.Shape(); post.moveTo(0, 0.24); post.lineTo(0.2, 0.68); post.lineTo(-0.2, 0.68); post.closePath();
  const wedge = part(solid(post, 0.56, mat('#e4572e', { rough: 0.35 }), 0.03), 'The wedge', 'This post in the middle pushes the teeth apart when you pull down. It does the unzipping.');
  const tab = part(group([0, 0.3, 0.5]), 'Pull tab', 'A handle. On many zips it also drops a small pin between the teeth, so the slider can’t creep open.');
  tab.add(torus(0.16, 0.045, shell, [0, 0, 0.04], [0, Math.PI / 2, 0]), box(0.34, 1.0, 0.07, shell, [0, -0.62, 0.1], undefined, 0.06));
  s.add(slide, wedge, tab);
  const locked = (pull: number) => { const sy = lerp(-2.1, 2.1, pull); return teeth.filter((k) => k.y <= sy).length; };
  return {
    init: { pull: 0.55, xray: 0, tug: 0 },
    controls: [slider('pull', 'Pull the slider', 0, 1, 0.005), slider('tug', 'Pull the two sides apart'), toggle('xray', 'See inside the slider')],
    tick(v, t) {
      const sy = lerp(-2.1, 2.1, v.pull), strain = v.tug * (0.016 + Math.sin(t * 26) * 0.003);
      s.position.y = sy;
      tab.rotation.x = -0.12 + Math.sin(t * 1.4) * 0.03;
      shell.opacity = lerp(1, 0.16, clamp(v.xray)); shell.depthWrite = v.xray < 0.5; shell.transparent = v.xray > 0.01;
      tab.visible = v.xray < 0.9;
      slide.traverse((o) => (o.castShadow = v.xray < 0.5));
      for (const k of teeth) {
        const d = k.y - sy, x = k.side * (EDGE + spread(d) + strain);
        for (const g of [k.a, k.b]) { g.position.set(x, k.y, 0); g.rotation.z = -k.side * lean(d); }
      }
      for (const { side, p } of tapes) {
        const a = p.attributes.position;
        for (let i = 0; i < a.count; i++) {
          const y = a.getY(i), x = 0.56 + spread(y - sy) + strain;
          a.setXYZ(i, side * (i % 2 ? x + 1.0 + v.tug * 0.12 : x), y, -0.02);
        }
        a.needsUpdate = true;
        p.computeVertexNormals();
      }
    },
    readout: (v) => (v.tug > 0.3 ? 'You’re pulling hard, and the locked teeth don’t move' : `${locked(v.pull)} of ${N * 2} teeth locked`),
  };
};

/* --------------------------------------------------------------- lock */
export const lock: Build = ({ root, part }) => {
  const X = [-1.3, -0.7, -0.1, 0.5, 1.1], right = [0.18, 0.5, 0.3, 0.58, 0.24], wrong = [0.45, 0.2, 0.55, 0.25, 0.5];
  const KEYTOP = -0.34, SHEAR = 0.62, brass = metal(C.brass, 0.3), steel = metal(C.steel);
  root.position.set(0.3, -0.2, 0);
  const body = part(cyl(1.5, 1.5, 3.5, glass('#a9b6c4', 0.16), [-0.1, 0.35, 0], [0, 0, Math.PI / 2]), 'Lock body', 'The part fixed to the door. It never turns. Shown as glass so you can see in.');
  root.add(body, part(box(3.5, 1.5, 0.75, glass('#a9b6c4', 0.16), [-0.1, 1.5, 0]), 'Pin chambers', 'Five narrow shafts drilled through the body and the plug.'));
  const plug = part(group(), 'Plug', 'The round part that turns with the key. Anything poking across its edge stops it.');
  plug.add(cyl(0.62, 0.62, 3.5, mat('#d9a648', { metal: 0.4, rough: 0.35, opacity: 0.34 }), [-0.1, 0, 0], [0, 0, Math.PI / 2]));
  root.add(plug);
  const shear = part(box(3.5, 0.02, 0.9, mat(C.clay, { glow: 0.9 }), [-0.1, SHEAR, 0], undefined, 0.01), 'Shear line', 'The gap between plug and body. The plug turns only when every pin’s split sits exactly here.');
  root.add(shear);
  const keyPins = X.map((x, i) => {
    const len = SHEAR - (KEYTOP + right[i]);
    const m = part(cyl(0.13, 0.13, len, brass, [x, 0, 0]), 'Key pin', 'Touches the key. Each one is a different length, and that pattern is the lock’s secret.');
    const tip = geo(new THREE.ConeGeometry(0.13, 0.12, 24), brass, [0, -len / 2 - 0.05, 0], [Math.PI, 0, 0]);
    m.add(tip);
    plug.add(m);
    return { m, len, x };
  });
  const drivers = X.map((x) => part(cyl(0.135, 0.135, 0.75, steel, [x, 0, 0]), 'Driver pin', 'Pushed down by a spring. When no key is in, it sits across the shear line and jams the plug.'));
  root.add(...drivers);
  const coil = new (class extends THREE.Curve<THREE.Vector3> { getPoint(u: number) { return new THREE.Vector3(Math.cos(u * 44) * 0.11, u, Math.sin(u * 44) * 0.11); } })();
  const springs = X.map((x) => {
    const m = part(geo(new THREE.TubeGeometry(coil, 160, 0.018, 6), steel, [x, 0, 0]), 'Spring', 'Always pushing the pins down, so they follow the shape of the key.');
    root.add(m);
    return m;
  });
  const cut = (c: number[]) => {
    const s = new THREE.Shape();
    s.moveTo(2.2, -0.5).lineTo(-1.75, -0.5).lineTo(-1.95, KEYTOP);
    X.forEach((x, i) => { s.lineTo(x - 0.16, KEYTOP + c[i] + 0.1); s.lineTo(x - 0.05, KEYTOP + c[i]); s.lineTo(x + 0.05, KEYTOP + c[i]); s.lineTo(x + 0.16, KEYTOP + c[i] + 0.1); });
    s.lineTo(1.5, KEYTOP + 0.62).lineTo(2.2, KEYTOP + 0.62);
    const g = group();
    g.add(geo(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelSize: 0.01, bevelThickness: 0.01 }), metal('#cfd2d6', 0.22), [0, 0, -0.07]));
    const bow = geo(new THREE.CylinderGeometry(0.75, 0.75, 0.16, 48), metal('#cfd2d6', 0.22), [2.85, -0.1, 0], [Math.PI / 2, 0, 0]);
    g.add(bow, torus(0.2, 0.05, metal(C.dark), [3.2, -0.1, 0.03]));
    return g;
  };
  const keys = [part(cut(right), 'The right key', 'Each valley is cut to the exact depth that lifts its pin to the shear line.'), part(cut(wrong), 'A wrong key', 'It fits in the slot, but it lifts pins too high or not enough.')];
  plug.add(...keys);
  const height = (c: number[], x: number) => {
    // the key's edge at x, measured along the key
    if (x < -1.95) return -1;
    if (x < -1.55) return lerp(0, c[0] + 0.1, (x + 1.95) / 0.4);
    let h = 0.62;
    X.forEach((k, i) => { const d = Math.abs(x - k); if (d < 0.16) h = Math.min(h, c[i] + Math.max(0, d - 0.05) * 0.9); else if (d < 0.3) h = Math.min(h, c[i] + 0.1 + (d - 0.16) * 2.4); });
    return h;
  };
  let open = false;
  return {
    init: { key: 0, turn: 0, wrong: 0 },
    controls: [slider('key', 'Push the key in'), slider('turn', 'Turn it'), toggle('wrong', 'Use a wrong key')],
    tick(v) {
      const c = v.wrong > 0.5 ? wrong : right, off = (1 - v.key) * 4.3;
      show(keys[0], v.wrong < 0.5); show(keys[1], v.wrong >= 0.5);
      for (const k of keys) k.position.x = off;
      const fits = v.wrong < 0.5 && v.key > 0.985;
      open = fits && v.turn > 0.05;
      plug.rotation.x = -(fits ? v.turn * 1.45 : Math.min(v.turn, 0.035));
      (shear.material as THREE.MeshStandardMaterial).color.set(fits ? C.green : C.clay);
      (shear.material as THREE.MeshStandardMaterial).emissive.set(fits ? C.green : C.clay);
      keyPins.forEach((p, i) => {
        const h = Math.max(-0.02, height(c, p.x - off));
        const bottom = KEYTOP + h, top = bottom + p.len;
        p.m.position.y = bottom + p.len / 2 + 0.05;
        const dy = fits ? SHEAR : top + 0.05; // the driver always rests on its key pin
        drivers[i].position.y = dy + 0.375;
        springs[i].position.y = dy + 0.75;
        springs[i].scale.y = Math.max(0.1, 2.15 - dy - 0.75);
      });
    },
    readout: (v) => (v.key < 0.985 ? 'Locked: driver pins block the plug' : v.wrong > 0.5 ? 'Still locked: the splits don’t line up' : open ? 'Open: every split sits on the shear line' : 'All five splits line up. Now turn it'),
  };
};

/* ------------------------------------------------------------- toilet */
export const toilet: Build = ({ root, part }) => {
  root.position.set(0.25, -0.3, 0);
  const china = mat('#f6f3ec', { rough: 0.2, opacity: 0.42, double: true }), water = mat('#5b9bd0', { rough: 0.1, opacity: 0.72 });
  root.add(part(box(1.5, 1.9, 1.7, glass('#dfe6ea', 0.25), [1.75, 1.75, 0]), 'Tank', 'Stores about 4 to 6 litres so it can all be dropped in at once. The speed matters more than the amount.'));
  const tankWater = part(box(1.36, 1, 1.56, water, [1.75, 1, 0], undefined, 0.02), 'Tank water', 'Waiting up high, ready to fall.');
  root.add(tankWater);
  const prof = [[0.34, -1.55], [0.42, -1.2], [0.75, -0.75], [1.15, -0.2], [1.35, 0.35], [1.42, 0.55], [1.55, 0.6]].map(([x, y]) => new THREE.Vector2(x, y));
  root.add(part(geo(new THREE.LatheGeometry(prof, 48), china, [-0.5, 0.2, 0]), 'Bowl', 'Water always sits in the bottom. It blocks sewer gas from coming up.'));
  const pool = part(cyl(1, 0.42, 1, water, [-0.5, -1, 0]), 'Bowl water', 'Its level never rises above the bend in the pipe for long. Anything extra just spills over.');
  root.add(pool);
  const path = curve([[-0.5, -1.35, 0], [-0.35, -1.72, 0], [0.1, -1.72, 0], [0.5, -1.25, 0], [0.85, -0.72, 0], [1.22, -0.75, 0], [1.42, -1.3, 0], [1.45, -2, 0], [1.45, -2.6, 0]]);
  root.add(part(tube(path, 0.32, mat('#e9e3d6', { rough: 0.25, opacity: 0.3, double: true })), 'The bend (trapway)', 'Goes up, over a hump, then down. This shape is the whole trick. There’s no valve and no motor.'));
  const weir = label('The hump', [0.95, -0.15, 0.4], 0.27);
  root.add(weir);
  const drops = beads(260, 0.085, mat('#4b8fca', { rough: 0.15 }));
  root.add(part(drops.mesh, 'Flowing water', 'Once the pipe is completely full, water falling down the far side pulls the rest along behind it.'));
  const flap = part(group([1.45, 0.86, 0]), 'Flapper', 'A rubber lid at the bottom of the tank. The handle lifts it. It falls shut when the tank is empty.');
  flap.add(cyl(0.3, 0.34, 0.1, mat(C.clay), [0.3, 0, 0]));
  const fl = part(ball(0.26, mat(C.ochre, { rough: 0.3 })), 'Float', 'Rides on the water. When it rises far enough, it shuts the filling valve.');
  const chute = tube(curve([[1.75, 0.8, 0], [1.6, 0.5, 0], [1.1, 0.55, 0], [0.75, 0.7, 0]]), 0.2, china);
  root.add(flap, fl, part(chute, 'Rim channel', 'Carries the tank’s water to the bowl in a couple of seconds.'));
  const stage = (f: number) => ({
    tank: f < 0.06 ? 1 : f < 0.36 ? 1 - ramp(f, 0.06, 0.36) * 0.9 : f < 0.66 ? 0.1 : 0.1 + ramp(f, 0.66, 1) * 0.9,
    bowl: f < 0.1 ? 0.45 : f < 0.26 ? 0.45 + ramp(f, 0.1, 0.26) * 0.42 : f < 0.56 ? 0.87 - ramp(f, 0.26, 0.56) * 0.82 : 0.05 + ramp(f, 0.66, 1) * 0.4,
    fill: ramp(f, 0.13, 0.28) * (1 - ramp(f, 0.55, 0.62)),
  });
  return {
    init: { f: 0 },
    controls: [slider('f', 'Move through one flush'), tapper('go', 'Flush')],
    act: (_id, v) => { v.f = 0; return { f: 1 }; },
    tick(v, t) {
      const s = stage(v.f);
      tankWater.scale.y = 1.55 * s.tank; tankWater.position.y = 0.88 + 0.775 * s.tank;
      fl.position.set(2.1, 0.98 + 1.55 * s.tank, 0.35);
      flap.rotation.z = (v.f > 0.02 && v.f < 0.4 ? 1 : 0) * ramp(v.f, 0.02, 0.06) * (1 - ramp(v.f, 0.36, 0.4)) * 0.9;
      const top = lerp(-1.35, 0.1, s.bowl), hgt = top + 1.38, rad = lerp(0.36, 1.12, s.bowl);
      pool.scale.set(rad, hgt, rad); pool.position.y = -1.38 + hgt / 2;
      for (let i = 0; i < drops.n; i++) {
        const rest = (i / drops.n), a = i * 2.4, r = 0.2 * Math.sqrt((i * 0.618) % 1);
        const u = s.fill > 0.02 ? (rest + t * 0.28 * s.fill) % 1 : rest * 0.36;
        const head = 0.36 + s.fill * 0.64;
        if (u > head || (s.fill > 0.02 && v.f > 0.5 && u < ramp(v.f, 0.5, 0.62) * 0.9)) { if (!(v.f > 0.5 && u < 0.36 && v.f > 0.62)) { drops.hide(i); continue; } }
        const p = path.getPointAt(clamp(u));
        drops.put(i, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, Math.sin(a * 1.7) * r);
      }
    },
    readout: ({ f }) => (f < 0.05 ? 'Resting: water sits below the hump' : f < 0.13 ? 'Flapper open: the tank empties fast' : f < 0.27 ? 'The bowl rises and fills the bend completely' : f < 0.54 ? 'Siphon! Falling water drags the bowl’s water with it' : f < 0.64 ? 'Air gets in, and the siphon breaks with a gulp' : f < 0.98 ? 'The tank and the bowl refill' : 'Ready again'),
  };
};

/* ------------------------------------------------------------- fridge */
export const fridge: Build = ({ root, part }) => {
  root.position.y = -0.1;
  root.add(part(box(2.5, 4.2, 1.9, glass('#dfe8ee', 0.2), [-0.3, 0, 0], undefined, 0.15), 'Insulated cabinet', 'Foam walls that slow heat leaking in. They don’t cool anything. They only buy time.'));
  for (const y of [-0.5, 0.45]) root.add(box(2.2, 0.05, 1.5, glass('#e8f2f8', 0.5), [-0.3, y, 0.1]));
  const food = part(group(), 'Your food', 'Warmer than the cold coil, so its heat flows out into the fridge air and then into the coil.');
  food.add(cyl(0.2, 0.2, 0.7, mat('#f4f1e8'), [-0.95, -0.12, 0.35]), cyl(0.09, 0.2, 0.2, mat('#f4f1e8'), [-0.95, 0.32, 0.35]), ball(0.24, mat(C.red, { rough: 0.35 }), [-0.3, -0.24, 0.45]), ball(0.22, mat(C.green, { rough: 0.35 }), [0.15, -0.26, 0.3]), box(0.7, 0.4, 0.6, mat(C.ochre), [-0.4, 0.7, 0.3]));
  root.add(food);
  const loop = curve([
    [0.6, -1.7, -0.5], [1.35, -1.6, -0.9], [1.6, -1.1, -1.25], [-1.4, -0.9, -1.35], [-1.4, -0.45, -1.35], [1.2, -0.4, -1.35], [1.2, 0.1, -1.35], [-1.4, 0.15, -1.35], [-1.4, 0.65, -1.35], [1.2, 0.7, -1.35], [1.45, 1.2, -1.2],
    [1.2, 1.75, -0.7], [0.6, 1.75, -0.35], [-1.15, 1.75, -0.3], [-1.15, 1.75, 0.15], [0.5, 1.75, 0.2], [0.5, 1.5, 0.5], [-1.15, 1.45, 0.5], [-1.2, 1.3, -0.5], [-1.25, 0.2, -0.75], [-1.2, -1.3, -0.7], [-0.4, -1.72, -0.5],
  ], true, 0.35);
  const pipe = tube(loop, 0.1, mat('#cbb9a6', { opacity: 0.35, rough: 0.2 }), 500, true);
  root.add(part(pipe, 'One sealed loop', 'The same refrigerant goes round and round for years. None of it gets used up.'));
  const pump = part(group([0.1, -1.68, -0.5]), 'Compressor', 'The humming lump at the back. It squeezes the gas. Squeezing makes it hot, hotter than your kitchen.');
  pump.add(cyl(0.46, 0.5, 0.62, mat('#34302c', { metal: 0.5, rough: 0.4 })), ball(0.45, mat('#34302c', { metal: 0.5, rough: 0.4 }), [0, 0.26, 0]));
  root.add(pump);
  root.add(part(box(0.3, 0.3, 0.3, metal(C.brass), [1.38, 1.55, -0.95]), 'Expansion valve', 'A tiny hole. Liquid sprays through it into low pressure and turns icy cold, like an aerosol can.'));
  root.add(part(box(2.9, 1.9, 0.04, glass(C.clay, 0.13), [-0.1, -0.12, -1.5]), 'Condenser (hot side)', 'The warm coils on the back. Heat from your food ends up here and leaves into the kitchen.'));
  root.add(part(box(1.95, 0.55, 1.15, glass(C.blue, 0.16), [-0.32, 1.63, 0.1]), 'Evaporator (cold side)', 'The refrigerant boils here at about −20 °C. Boiling needs heat, so it takes it from the air inside.'));
  const dots = beads(190, 0.085);
  root.add(dots.mesh);
  const heat = beads(40, 0.06, mat(C.clay, { glow: 0.7 }));
  root.add(part(heat.mesh, 'Heat', 'Moving from your food to the cold coil, then out of the back.'));
  const tags = [label('Hot', [0, -0.1, -1.9], 0.34, C.clay), label('Cold', [-0.3, 2.3, 0.2], 0.34, C.blue)];
  root.add(...tags);
  let d = 0, temp = 4;
  return {
    init: { power: 0.6, door: 0 },
    controls: [slider('power', 'Compressor speed', 0, 1, 0.01, pct), toggle('door', 'Leave the door open')],
    tick(v, _t, dt) {
      d += dt * v.power * 0.055;
      const aim = v.door > 0.5 ? 27 - v.power * 4 : 27 - Math.min(1, v.power * 1.7) * 23;
      temp += (aim - temp) * Math.min(1, dt * 0.7);
      for (let i = 0; i < dots.n; i++) {
        const u = (i / dots.n + d) % 1, p = loop.getPointAt(u);
        const hot = u < 0.5 ? 1 - ramp(u, 0.1, 0.5) * 0.55 : 0, cold = u > 0.53 ? 1 - ramp(u, 0.82, 1) * 0.6 : 0;
        const gas = u < 0.2 || u > 0.72;
        dots.put(i, p.x, p.y, p.z, gas ? 0.75 : 1.05).color(i, v.power < 0.02 ? '#c9c2b4' : hot ? mix('#e9b48f', '#d1432a', hot) : mix('#b5c8dc', '#2f74c4', cold));
      }
      for (let i = 0; i < heat.n; i++) {
        const u = (i / heat.n + d * 6) % 1, x = -1.1 + ((i * 7.3) % 1.7);
        if (v.power < 0.03) heat.hide(i);
        else if (i % 2) heat.put(i, x, lerp(-0.1, 1.5, u), 0.35, 1 - u * 0.4);
        else heat.put(i, x * 1.2 + 0.2, lerp(-0.7, 0.4, (i * 0.37) % 1), lerp(-1.6, -3, u), (1 - u) * 1.2);
      }
    },
    readout: (v) => `Inside ${Math.round(temp)} °C${v.door > 0.5 ? '. Door open: it’s now heating your kitchen' : v.power < 0.05 ? '. Off: heat leaks back in' : ''}`,
  };
};

/* -------------------------------------------------------- touchscreen */
export const touch: Build = ({ root, part }) => {
  root.rotation.x = 0.12;
  const W = 3.6, H = 4.6, NX = 7, NY = 9;
  const pane = (y: number, m: THREE.Material, n: string, i: string) => { const b = part(box(W, 0.1, H, m, [0, y, 0], undefined, 0.05), n, i); root.add(b); return b; };
  const top = pane(0, glass('#cfe3f0', 0.3), 'Cover glass', 'You only ever touch this. Nothing under it bends or gets pressed.');
  const scr = pane(0, mat('#201d1a', { rough: 0.3 }), 'Display', 'Makes the picture. It knows nothing about your finger.');
  const mx = mat(C.clay, { opacity: 0.75, rough: 0.3 }), my = mat(C.blue, { opacity: 0.75, rough: 0.3 });
  const cols = part(group(), 'Drive lines', 'Transparent wires. The phone pulses them one after another, over a hundred times a second.');
  const rows = part(group(), 'Sense lines', 'A second set, crossing the first. They measure how much charge arrives at each crossing.');
  for (let i = 0; i < NX; i++) cols.add(box(0.1, 0.03, H - 0.3, mx, [((i + 0.5) / NX - 0.5) * W, 0, 0], undefined, 0.01));
  for (let j = 0; j < NY; j++) rows.add(box(W - 0.3, 0.03, 0.1, my, [0, 0, ((j + 0.5) / NY - 0.5) * H], undefined, 0.01));
  root.add(cols, rows);
  const field = new Many(new THREE.CylinderGeometry(0.09, 0.09, 1, 14), mat("#ffffff", { rough: 0.4 }), NX * NY);
  root.add(part(field.mesh, 'Charge at each crossing', 'Tall means normal. Short means your finger is stealing some charge there.'));
  const skin = mat('#d9a27f', { rough: 0.6 });
  const finger = part(group(), 'Your finger', 'Mostly salty water, so it conducts. It quietly soaks up a little charge from the nearest crossings.');
  finger.add(geo(new THREE.CapsuleGeometry(0.34, 1.7, 12, 24), skin, [0, 1.2, 0]), geo(new THREE.SphereGeometry(0.24, 20, 14), mat('#f0cdb4', { rough: 0.3 }), [0, 0.62, -0.2], [0.3, 0, 0]));
  finger.children[1].scale.set(0.9, 1.2, 0.55);
  finger.rotation.set(0.5, 0, -0.15);
  const glove = geo(new THREE.CapsuleGeometry(0.42, 1.75, 12, 24), mat('#3f5a44', { rough: 1, opacity: 0.85 }), [0, 1.2, 0]);
  finger.add(glove);
  root.add(finger);
  const spot = torus(0.3, 0.03, mat(C.clay, { glow: 1 }), undefined, [Math.PI / 2, 0, 0]);
  root.add(spot);
  let found = '';
  return {
    init: { x: 0.35, y: 0.4, gap: 0.5, glove: 0 },
    controls: [slider('x', 'Move finger left and right'), slider('y', 'Move finger up and down'), slider('gap', 'Pull the layers apart'), toggle('glove', 'Wear a thick glove')],
    tick(v, t) {
      const g = 0.16 + v.gap * 0.9, fx = lerp(-1.5, 1.5, v.x), fz = lerp(-1.9, 1.9, v.y);
      top.position.y = g * 1.5; cols.position.y = g * 0.5; rows.position.y = -g * 0.35; scr.position.y = -g * 1.35;
      show(glove, v.glove > 0.5);
      finger.position.set(fx, g * 1.5 + 0.1, fz);
      const k = v.glove > 0.5 ? 0.06 : 1;
      let sx = 0, sz = 0, sum = 0;
      const scan = Math.floor(t * 9) % NX;
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
        const x = ((i + 0.5) / NX - 0.5) * W, z = ((j + 0.5) / NY - 0.5) * H, d2 = (x - fx) ** 2 + (z - fz) ** 2;
        const loss = k * 0.85 * Math.exp(-d2 / 0.32), n = i * NY + j, h = Math.max(0.05, (1 - loss) * g * 0.8);
        sx += x * loss; sz += z * loss; sum += loss;
        field.put(n, x, -g * 0.35 + h / 2, z, [1, h, 1]).color(n, mix(i === scan ? '#fff3cf' : '#e5d9c2', C.clay, loss * 1.4));
      }
      const ok = sum > 0.5;
      show(spot, ok);
      if (ok) spot.position.set(sx / sum, -g * 1.35 + 0.08, sz / sum);
      found = ok ? `Touch found at ${Math.round((sx / sum / W + 0.5) * 1080)}, ${Math.round((sz / sum / H + 0.5) * 2376)}` : 'Nothing found: the glove keeps your finger too far away';
    },
    readout: () => found,
  };
};

/* ---------------------------------------------------------------- GPS */
export const gps: Build = ({ root, part }) => {
  const R = 1.25;
  const earth = part(globe(R), 'Earth', 'Not to scale. Real GPS satellites are about 20,000 km up, a bit more than one and a half Earth-widths.');
  root.add(earth);
  const you = new THREE.Vector3(0.45, 0.35, 1).normalize().multiplyScalar(R);
  // turn the globe so that Singapore is where you are
  const home = place(1.3, 103.8, R);
  earth.rotation.y = Math.atan2(you.x, you.z) - Math.atan2(home.x, home.z);
  const tip = group(); root.add(tip); tip.add(earth);
  tip.quaternion.setFromUnitVectors(new THREE.Vector3(Math.sin(Math.atan2(you.x, you.z)) * Math.cos(0.0227), Math.sin(0.0227), Math.cos(Math.atan2(you.x, you.z)) * Math.cos(0.0227)), you.clone().normalize());
  const pin = part(group([you.x, you.y, you.z]), 'You', 'Your phone only listens. It sends nothing to the satellites, and they don’t know you exist.');
  pin.add(ball(0.09, mat(C.clay, { glow: 0.5 })));
  root.add(pin);
  const pos = [[-1.9, 1.6, 2.1], [2.5, 1.5, 1.5], [0.9, -2, 2.1], [0.2, 2.7, 1.4]].map((p) => new THREE.Vector3(...(p as [number, number, number])));
  const cols = [C.clay, C.blue, C.ochre, C.green];
  const sats = pos.map((p, i) => {
    const g = part(group([p.x, p.y, p.z]), `Satellite ${i + 1}`, 'Carries atomic clocks. All it does is shout “I’m here, and the time is exactly this.”');
    g.add(box(0.2, 0.24, 0.2, metal(C.brass)), box(0.5, 0.02, 0.2, mat('#27476e', { metal: 0.4, rough: 0.3 }), [0.38, 0, 0]), box(0.5, 0.02, 0.2, mat('#27476e', { metal: 0.4, rough: 0.3 }), [-0.38, 0, 0]));
    g.lookAt(0, 0, 0);
    const s = geo(new THREE.SphereGeometry(1, 48, 32), mat(cols[i], { opacity: 0.13, rough: 0.9, double: true }), [p.x, p.y, p.z]);
    const wave = geo(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: cols[i], wireframe: true, transparent: true, opacity: 0.12 }), [p.x, p.y, p.z]);
    root.add(g, s, wave);
    return { g, s, wave, d: p.distanceTo(you) };
  });
  const ghost = part(ball(0.13, mat(C.red, { opacity: 0.6 })), 'Where the phone thinks you are', 'The best guess where the spheres nearly meet.');
  root.add(ghost);
  const away = new THREE.Vector3();
  pos.forEach((p) => away.add(you.clone().sub(p).normalize()));
  away.normalize();
  return {
    init: { n: 1, err: 0 },
    controls: [slider('n', 'Satellites heard', 1, 4, 1, (n) => `${Math.round(n)}`, true), slider('err', 'Phone clock error', 0, 1, 0.01, (n) => `${(n * 2).toFixed(1)} ms`)],
    tick(v, t) {
      const n = Math.round(v.n), e = n >= 4 ? 0 : v.err * 0.5;
      sats.forEach((s, i) => {
        const on = i < n;
        show(s.g, on); show(s.s, on); show(s.wave, on);
        s.s.scale.setScalar(s.d + e);
        s.wave.scale.setScalar(((t * 0.45 + i * 0.2) % 1) * (s.d + e) + 0.01);
      });
      show(ghost, v.err > 0.02 && n >= 3);
      ghost.position.copy(you).addScaledVector(away, e * 1.3);
      pin.scale.setScalar(1 + Math.sin(t * 4) * 0.12);
    },
    readout: (v) => { const n = Math.round(v.n), k = Math.round(v.err * 600); return n === 1 ? 'One satellite: you’re anywhere on this sphere' : n === 2 ? 'Two: you’re somewhere on the circle where they cross' : n === 3 ? (k > 12 ? `Three, with a bad clock: about ${k} km wrong` : 'Three: one sensible point left, if your clock is perfect') : 'Four: the clock error cancels out, and the spot is exact'; },
  };
};
