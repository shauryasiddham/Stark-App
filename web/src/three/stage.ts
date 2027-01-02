import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Build, Built, V } from './kit';

/** Where to look from: turn and tilt in degrees, distance, and optionally what to look at. */
export type Cam = [turn: number, tilt: number, dist: number, x?: number, y?: number, z?: number];

export interface StageEvents {
  onPart(p: { name: string; info: string } | null): void;
  onReadout(s: string): void;
  onValues(v: V): void;
  onTouch(): void;
}

export class Stage {
  readonly built: Built;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);
  private controls: OrbitControls;
  private parts = new Map<THREE.Object3D, { name: string; info: string }>();
  private root = new THREE.Group();
  private target: V;
  private now: V;
  private fly: { from: THREE.Vector3; to: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3; t: number } | null = null;
  private raf = 0;
  private last = 0;
  private time = 0;
  private said = '';
  private size: ResizeObserver;
  private lit: { m: THREE.MeshStandardMaterial; was: THREE.Color; i: number }[] = [];
  /** Meshes lent their own copy of a shared material, so only they light up. */
  private lent: { mesh: THREE.Mesh; own: THREE.Material }[] = [];
  private pulse = -1;
  private runs: { id: string; a: number; b: number; t: number }[] = [];
  private told = 0;
  private cam: Cam = [25, 18, 11];
  private gone = false;
  /** You've turned the model yourself, so resizing shouldn't move it. */
  private touched = false;

  constructor(private host: HTMLElement, build: Build, private on: StageEvents, private still = false) {
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1.0;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.domElement.style.touchAction = 'none';
    r.domElement.setAttribute('role', 'img');
    host.appendChild(r.domElement);

    const pmrem = new THREE.PMREMGenerator(r);
    const room = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(room, 0.04).texture;
    this.scene.environmentIntensity = 0.62;
    pmrem.dispose();
    const key = new THREE.DirectionalLight('#fff1dd', 2.0);
    key.position.set(5, 9, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 6;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.03;
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 });
    const rim = new THREE.DirectionalLight('#cfe0ff', 0.7);
    rim.position.set(-6, 3, -5);
    this.scene.add(key, rim, this.root);

    this.controls = new OrbitControls(this.camera, r.domElement);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.09, enablePan: false, rotateSpeed: 0.75, minDistance: 2.5, maxDistance: 26 });
    this.controls.addEventListener('start', () => {
      this.fly = null;
      this.touched = true;
      this.on.onTouch();
    });

    this.built = build({
      root: this.root,
      camera: this.camera,
      part: (o, name, info) => {
        this.parts.set(o, { name, info });
        return o;
      },
    });
    this.target = { ...this.built.init };
    this.now = { ...this.built.init };

    let down: { x: number; y: number; t: number } | null = null;
    r.domElement.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY, t: performance.now() }));
    r.domElement.addEventListener('pointerup', (e) => {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 9 && performance.now() - down.t < 450) this.pick(e.clientX, e.clientY);
      down = null;
    });
    this.size = new ResizeObserver(() => this.fit());
    this.size.observe(host);
    this.fit();
    this.look(this.cam, true);
    document.addEventListener('visibilitychange', this.wake);
    this.wake();
  }

  private wake = () => {
    cancelAnimationFrame(this.raf);
    this.last = 0;
    if (!document.hidden && !this.gone) this.raf = requestAnimationFrame(this.frame);
  };

  private fit() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.setViewOffset(w, h, 0, 16, w, h); // sit a little high, clear of the readout at the bottom
    this.camera.updateProjectionMatrix();
    if (this.cam && !this.touched) this.look(this.cam, true);
    if (this.built) this.renderer.render(this.scene, this.camera); // resizing wipes the picture, so draw again at once
  }

  private place([turn, tilt, dist, x = 0, y = 0, z = 0]: Cam) {
    const a = THREE.MathUtils.degToRad(turn), e = THREE.MathUtils.degToRad(tilt);
    // step back on narrow screens, so models made for a square still fit
    const d = dist * 0.97 * Math.max(1, 1.02 / (this.camera.aspect || 1));
    const t = new THREE.Vector3(x, y, z);
    return { t, p: new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(t) };
  }

  look(cam: Cam, now = false) {
    this.cam = cam;
    this.touched = false;
    const { t, p } = this.place(cam);
    if (now || this.still) {
      this.camera.position.copy(p);
      this.controls.target.copy(t);
      this.controls.update();
      this.fly = null;
    } else this.fly = { from: this.camera.position.clone(), to: p, fromT: this.controls.target.clone(), toT: t, t: 0 };
  }

  /** Show one sentence: go there, light the part up, and play the action from start to end. */
  play(line: { at?: string; from?: V; to?: V; act?: string }, base: V) {
    this.clearPart();
    this.runs = [];
    const end = { ...base, ...line.to }, start = { ...end, ...line.from };
    for (const [id, a] of Object.entries(start)) {
      if (!(id in this.built.init)) console.error(`no value called ${id}`);
      const c = this.built.controls.find((x) => x.id === id), b = end[id], now = line.from && id in line.from ? a : this.target[id] ?? b;
      if (this.still || c?.kind !== 'slider' || now === b) this.now[id] = this.target[id] = this.still || c?.kind === 'slider' ? b : a;
      if (now !== b && !this.still) this.runs.push({ id, a: now, b, t: 0 });
    }
    this.on.onValues({ ...this.target });
    if (line.act) this.act(line.act);
    if (line.at) this.point(line.at);
  }

  /** Light up a part by name. */
  point(name: string) {
    const found = [...this.parts].filter(([, p]) => p.name === name).map(([o]) => o);
    if (!found.length) console.error(`no part called ${name}`);
    this.glow(found);
    this.pulse = 0;
  }

  private glow(parts: THREE.Object3D[]) {
    const mine = new Set<THREE.Object3D>(), shared = new Set<THREE.Material>(), css = getComputedStyle(this.host), color = css.getPropertyValue('--glow').trim() || '#c2552d';
    for (const p of parts) p.traverse((o) => mine.add(o));
    this.root.traverse((o) => { if (!mine.has(o) && (o as THREE.Mesh).material) shared.add((o as THREE.Mesh).material as THREE.Material); });
    for (const o of mine) {
      const mesh = o as THREE.Mesh;
      if (!(mesh.material instanceof THREE.MeshStandardMaterial)) continue;
      if (shared.has(mesh.material)) { this.lent.push({ mesh, own: mesh.material }); mesh.material = mesh.material.clone(); }
      const m = mesh.material as THREE.MeshStandardMaterial;
      if (this.lit.some((l) => l.m === m)) continue;
      this.lit.push({ m, was: m.emissive.clone(), i: m.emissiveIntensity });
      m.emissive.set(color);
      m.emissiveIntensity = 0.38;
    }
  }

  reset() {
    this.look(this.cam);
  }

  /** Move controls. Eased unless the control snaps or it's being dragged. */
  set(v: V, direct = false) {
    this.runs = this.runs.filter((r) => !(r.id in v));
    Object.assign(this.target, v);
    for (const k of Object.keys(v)) if (direct || this.built.controls.find((c) => c.id === k)?.snap) this.now[k] = v[k];
    this.on.onValues({ ...this.target });
  }

  act(id: string) {
    const v = this.built.act?.(id, this.target);
    if (v) this.set(v);
  }

  private frame = (ms: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = this.last ? Math.min((ms - this.last) / 1000, 0.05) : 0.016;
    this.last = ms;
    this.advance(dt);
  };

  advance(dt: number) {
    this.time += dt;
    const k = 1 - Math.exp(-dt * 3.6);
    if (this.runs.length) {
      for (const r of this.runs) {
        r.t += dt;
        // a short wait, so you see where it starts
        const c = this.built.controls.find((x) => x.id === r.id), u = Math.min(1, Math.max(0, (r.t - 0.55) / 2.2)), x = r.a + (r.b - r.a) * u * u * (3 - 2 * u);
        if (c?.kind === 'slider') this.now[r.id] = this.target[r.id] = c.snap ? Math.round(x) : x;
        else if (u > 0) { this.target[r.id] = r.b; r.t = 99; }
      }
      const over = this.runs.every((r) => r.t >= 2.75);
      if (over || this.time - this.told > 0.07) { this.told = this.time; this.on.onValues({ ...this.target }); }
      if (over) this.runs = [];
    }
    if (this.pulse >= 0) {
      this.pulse += dt;
      const glow = this.still ? 0.4 : this.pulse < 2.4 ? 0.34 - 0.3 * Math.cos(this.pulse * 5.24) : 0.22;
      for (const l of this.lit) l.m.emissiveIntensity = glow;
    }
    for (const id of Object.keys(this.target)) {
      const d = this.target[id] - this.now[id];
      this.now[id] = Math.abs(d) < 1e-4 ? this.target[id] : this.now[id] + d * k;
    }
    if (this.fly) {
      const f = this.fly;
      f.t = Math.min(1, f.t + dt / 1.1);
      const e = 1 - Math.pow(1 - f.t, 3);
      this.camera.position.lerpVectors(f.from, f.to, e);
      this.controls.target.lerpVectors(f.fromT, f.toT, e);
      if (f.t >= 1) this.fly = null;
    }
    this.controls.update();
    this.built.tick(this.now, this.time, dt);
    const said = this.built.readout?.(this.now) ?? '';
    if (said !== this.said) this.on.onReadout((this.said = said));
    this.renderer.render(this.scene, this.camera);
  }

  private unlight() {
    for (const l of this.lit) {
      l.m.emissive.copy(l.was);
      l.m.emissiveIntensity = l.i;
    }
    for (const l of this.lent) { (l.mesh.material as THREE.Material).dispose(); l.mesh.material = l.own; }
    this.lit = [];
    this.lent = [];
    this.pulse = -1;
  }

  private pick(x: number, y: number) {
    const b = this.renderer.domElement.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, -((y - b.top) / b.height) * 2 + 1), this.camera);
    const hits = ray.intersectObject(this.root, true).filter((h) => {
      for (let o: THREE.Object3D | null = h.object; o; o = o.parent) if (!o.visible) return false;
      return !(h.object instanceof THREE.Sprite);
    });
    this.unlight();
    this.runs = [];
    if (hits[0] && this.built.tap?.(hits[0], this.target)) {
      this.on.onValues({ ...this.target });
      return this.on.onPart(null);
    }
    const named = hits.map((h) => {
      for (let o: THREE.Object3D | null = h.object; o; o = o.parent) if (this.parts.has(o)) return { o, h };
      return null;
    }).filter((n) => !!n);
    // prefer something solid over the glass in front of it
    const clear = (h: THREE.Intersection) => ((h.object as THREE.Mesh).material as THREE.Material)?.opacity < 0.5;
    const best = named.find((n) => !clear(n.h)) ?? named[0];
    if (!best) return this.on.onPart(null);
    this.glow([best.o]);
    this.on.onPart(this.parts.get(best.o)!);
  }

  /** Draw once and stop: a picture, not a toy. */
  freeze() {
    this.now = { ...this.target };
    for (let i = 0; i < 30; i++) this.built.tick(this.now, (this.time += 0.05), 0.05);
    this.gone = true;
    cancelAnimationFrame(this.raf);
    this.controls.enabled = false;
    this.renderer.domElement.style.touchAction = 'auto';
    this.advance(0.016);
  }

  clearPart() {
    this.unlight();
    this.on.onPart(null);
  }

  dispose() {
    this.gone = true;
    cancelAnimationFrame(this.raf);
    document.removeEventListener('visibilitychange', this.wake);
    this.size.disconnect();
    this.controls.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      for (const x of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) {
        (x as THREE.MeshStandardMaterial).map?.dispose();
        x.dispose();
      }
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}
