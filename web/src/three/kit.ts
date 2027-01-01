import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Control values. Steps and sliders set targets; the stage eases towards them every frame. */
export type V = Record<string, number>;

export interface Control {
  id: string;
  label: string;
  kind: 'slider' | 'toggle' | 'tap';
  min?: number;
  max?: number;
  step?: number;
  /** Jump straight to the value instead of easing. */
  snap?: boolean;
  fmt?: (n: number) => string;
}

export interface Built {
  init: V;
  controls: Control[];
  /** Draw the scene for these values. `t` is seconds since it opened. */
  tick(v: V, t: number, dt: number): void;
  /** One line of live feedback under the model. */
  readout?(v: V): string;
  /** A 'tap' control was pressed. May return values to ease to. */
  act?(id: string, v: V): V | void;
  /** An object was touched. Return true if the scene used the touch itself. */
  tap?(hit: THREE.Intersection, v: V): boolean | void;
}

export interface Kit {
  root: THREE.Group;
  camera: THREE.PerspectiveCamera;
  /** Names an object, so touching it explains it. */
  part<T extends THREE.Object3D>(o: T, name: string, info: string): T;
}
export type Build = (k: Kit) => Built;

export const C = {
  clay: '#c2552d', blue: '#3d6fa8', ochre: '#d39a2c', plum: '#9a4e92', green: '#3e8a55',
  steel: '#b9bcc0', dark: '#3a3531', brass: '#c99a45', paper: '#efe5d3', bone: '#f7f1e5',
  sand: '#d8c9ae', red: '#c8372d', sky: '#6fa4dc', ink: '#26221e', white: '#ffffff', copper: '#b86b45',
};

type MatOpts = { metal?: number; rough?: number; opacity?: number; glow?: number; flat?: boolean; double?: boolean };
export function mat(color: string, o: MatOpts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color, metalness: o.metal ?? 0, roughness: o.rough ?? 0.55, flatShading: !!o.flat,
    transparent: o.opacity !== undefined, opacity: o.opacity ?? 1,
    emissive: o.glow ? color : '#000000', emissiveIntensity: o.glow ?? 0,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (o.opacity !== undefined && o.opacity < 0.7) m.depthWrite = false;
  return m;
}
export const metal = (color = C.steel, rough = 0.28) => mat(color, { metal: 0.9, rough });
export const glass = (color = '#bcd4e6', opacity = 0.22) => mat(color, { opacity, rough: 0.08, metal: 0.1, double: true });

type P3 = [number, number, number];
const at = <T extends THREE.Object3D>(o: T, p?: P3, r?: P3): T => {
  if (p) o.position.set(...p);
  if (r) o.rotation.set(...r);
  return o;
};
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, p?: P3, r?: P3) => {
  const o = new THREE.Mesh(g, m);
  const clear = m.transparent && m.opacity < 0.7;
  o.castShadow = !clear;
  o.receiveShadow = !clear;
  if (clear) o.renderOrder = 2;
  return at(o, p, r);
};
export const box = (w: number, h: number, d: number, m: THREE.Material, p?: P3, r?: P3, round = 0.06) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(round, w / 2.01, h / 2.01, d / 2.01)), m, p, r);
export const cyl = (r1: number, r2: number, h: number, m: THREE.Material, p?: P3, r?: P3, seg = 40, open = false) =>
  mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), m, p, r);
export const ball = (r: number, m: THREE.Material, p?: P3, seg = 32) => mesh(new THREE.SphereGeometry(r, seg, seg * 0.7), m, p);
export const torus = (R: number, r: number, m: THREE.Material, p?: P3, rot?: P3) => mesh(new THREE.TorusGeometry(R, r, 16, 64), m, p, rot);
export const geo = mesh;
export const group = (p?: P3, r?: P3) => at(new THREE.Group(), p, r);

export const curve = (pts: P3[], closed = false, tension = 0.5) =>
  new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, 'catmullrom', tension);
export const tube = (c: THREE.Curve<THREE.Vector3>, r: number, m: THREE.Material, seg = 120, closed = false) =>
  mesh(new THREE.TubeGeometry(c, seg, r, 14, closed), m);

/** Many copies of one shape, each with its own place, size and colour. */
export class Many {
  readonly mesh: THREE.InstancedMesh;
  private o = new THREE.Object3D();
  private c = new THREE.Color();
  constructor(g: THREE.BufferGeometry, m: THREE.Material, readonly n: number) {
    this.mesh = new THREE.InstancedMesh(g, m, n);
    this.mesh.castShadow = this.mesh.receiveShadow = !m.transparent;
    this.mesh.frustumCulled = false;
    for (let i = 0; i < n; i++) this.hide(i).color(i, '#ffffff');
  }
  put(i: number, x: number, y: number, z: number, s: number | P3 = 1, r?: P3) {
    this.o.position.set(x, y, z);
    if (typeof s === 'number') this.o.scale.setScalar(Math.max(s, 1e-5));
    else this.o.scale.set(Math.max(s[0], 1e-5), Math.max(s[1], 1e-5), Math.max(s[2], 1e-5));
    this.o.rotation.set(...(r ?? [0, 0, 0]));
    this.o.updateMatrix();
    this.mesh.setMatrixAt(i, this.o.matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
    return this;
  }
  hide(i: number) {
    return this.put(i, 0, -50, 0, 0);
  }
  color(i: number, c: string | THREE.Color) {
    this.mesh.setColorAt(i, typeof c === 'string' ? this.c.set(c) : c);
    this.mesh.instanceColor!.needsUpdate = true;
    return this;
  }
}
export const beads = (n: number, r: number, m: THREE.Material = mat('#ffffff', { rough: 0.4 })) => new Many(new THREE.SphereGeometry(r, 14, 10), m, n);
export const blocks = (n: number, m: THREE.Material = mat('#ffffff'), round = 0.04) => new Many(new RoundedBoxGeometry(1, 1, 1, 2, round), m, n);

/** A flat picture drawn with a 2D canvas. */
export function drawn(w: number, h: number, px = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = px;
  canvas.height = Math.round((px * h) / w);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide }));
  const g = canvas.getContext('2d')!;
  return { mesh: m, g, canvas, done: () => void (tex.needsUpdate = true) };
}

/** A small caption that always faces you. */
export function label(text: string, p: P3, size = 0.3, color = C.ink) {
  const canvas = document.createElement('canvas');
  const g = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false }));
  s.position.set(...p);
  s.renderOrder = 10;
  let last = '';
  const set = (t: string, col = color) => {
    if (t + col === last) return;
    last = t + col;
    const font = '600 44px "Inter Variable", sans-serif';
    g.font = font;
    const w = Math.ceil(g.measureText(t || ' ').width) + 44;
    canvas.width = w;
    canvas.height = 76;
    g.font = font;
    g.fillStyle = 'rgba(251,248,242,.94)';
    g.beginPath();
    g.roundRect(2, 2, w - 4, 72, 24);
    g.fill();
    g.strokeStyle = 'rgba(60,40,20,.16)';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = col;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.fillText(t, w / 2, 40);
    tex.dispose();
    tex.needsUpdate = true;
    s.scale.set((size * 1.3 * w) / 76, size * 1.3, 1);
  };
  set(text);
  return Object.assign(s, { set });
}

export function arrow(len: number, color: string, p?: P3, r?: P3) {
  const g = group(p, r);
  const m = mat(color, { rough: 0.5 });
  g.add(cyl(0.045, 0.045, len - 0.2, m, [0, (len - 0.2) / 2, 0], undefined, 12), cyl(0, 0.12, 0.24, m, [0, len - 0.12, 0], undefined, 20));
  return g;
}

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before a, 1 after b, smooth between. */
export const ramp = (x: number, a: number, b: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const mix = (a: string, b: string, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(t));
export const show = (o: THREE.Object3D, on: boolean) => void (o.visible = on);
/** Repeatable random numbers, so a scene looks the same each time. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const slider = (id: string, label: string, min = 0, max = 1, step = 0.01, fmt?: (n: number) => string, snap = false): Control => ({ id, label, kind: 'slider', min, max, step, fmt, snap });
export const toggle = (id: string, label: string): Control => ({ id, label, kind: 'toggle' });
export const tapper = (id: string, label: string): Control => ({ id, label, kind: 'tap' });
export const pct = (n: number) => `${Math.round(n * 100)}%`;
export { THREE };
