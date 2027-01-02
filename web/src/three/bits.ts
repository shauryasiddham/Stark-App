import { C, Many, THREE, arrow, beads, blocks, box, cyl, group, label, mat } from './kit';

/** Shared pieces for the scenes: floors, people, charts, and things that flow. */
export const slab = (w: number, d: number, y = 0, color = C.bone) => box(w, 0.12, d, mat(color), [0, y - 0.06, 0]);

/** Little people. `y` is where their feet are. */
export function crowd(n: number) {
  const g = group(), body = new Many(new THREE.CapsuleGeometry(0.13, 0.26, 6, 14), mat('#ffffff', { rough: 0.5 }), n), head = beads(n, 0.115);
  for (let i = 0; i < n; i++) head.color(i, '#e6b18c');
  g.add(body.mesh, head.mesh);
  return {
    g,
    put(i: number, x: number, y: number, z: number, color = C.blue, s = 1) { body.put(i, x, y + 0.26 * s, z, s).color(i, color); head.put(i, x, y + 0.63 * s, z, s); },
    hide(i: number) { body.hide(i); head.hide(i); },
  };
}

/** Beads that run along a path. */
export function flow(c: THREE.Curve<THREE.Vector3>, n: number, r: number, color: string, glow = 0) {
  const pts = c.getSpacedPoints(300), b = beads(n, r, mat('#ffffff', { rough: 0.35, glow: 0 }));
  if (glow) (b.mesh.material as THREE.MeshStandardMaterial).emissive.set(color).multiplyScalar(glow);
  for (let i = 0; i < n; i++) b.color(i, color);
  return {
    mesh: b.mesh, b,
    /** `p` is how far along they've moved, `on` the share that show. */
    run(p: number, on = 1, size = 1) { for (let i = 0; i < n; i++) { if (i >= on * n) { b.hide(i); continue; } const u = (((i / n + p) % 1) + 1) % 1, q = pts[Math.round(u * 300)]; b.put(i, q.x, q.y, q.z, size); } },
  };
}

/** A curve you can redraw every frame. */
export function trace(n: number, r: number, color: string) {
  const b = beads(n, r, mat('#ffffff', { rough: 0.4 }));
  for (let i = 0; i < n; i++) b.color(i, color);
  return { mesh: b.mesh, b, draw(f: (u: number) => [number, number, number?], upto = 1) { for (let i = 0; i < n; i++) { const u = i / (n - 1); if (u > upto) { b.hide(i); continue; } const [x, y, z = 0] = f(u); b.put(i, x, y, z); } } };
}

/** Bars standing on y = 0. */
export function bars(n: number, x: (i: number) => number, w: number, color: string | ((i: number) => string), d = w, z = 0) {
  const b = blocks(n);
  for (let i = 0; i < n; i++) b.color(i, typeof color === 'string' ? color : color(i));
  return { mesh: b.mesh, b, set(i: number, h: number, c?: string | THREE.Color) { b.put(i, x(i), Math.max(h, 0.02) / 2, z, [w, Math.max(h, 0.02), d]); if (c) b.color(i, c); } };
}

/** Two axes from the bottom left corner. */
export function axes(w: number, h: number, xl: string, yl: string, p: [number, number, number] = [-w / 2, 0, 0]) {
  const g = group(p);
  g.add(arrow(w, '#8d857a', [0, 0, 0], [0, 0, -Math.PI / 2]), arrow(h, '#8d857a'), label(xl, [w * 0.72, -0.34, 0], 0.25), label(yl, [0.1, h + 0.25, 0], 0.25));
  return g;
}

/** A round table with a rim. */
export const disc = (r: number, color = C.bone, y = 0) => cyl(r, r * 1.02, 0.14, mat(color), [0, y - 0.07, 0], undefined, 72);
export const frac = (x: number) => ((x % 1) + 1) % 1;
