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
    if (this.gone) this.renderer.render(this.scene, this.camera);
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

  reset() {
    this.look(this.cam);
  }

  /** Move controls. Eased unless the control snaps or it's being dragged. */
  set(v: V, direct = false) {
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
    this.lit = [];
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
    best.o.traverse((c) => {
      const m = (c as THREE.Mesh).material;
      if (m instanceof THREE.MeshStandardMaterial && !this.lit.some((l) => l.m === m)) {
        this.lit.push({ m, was: m.emissive.clone(), i: m.emissiveIntensity });
        m.emissive.set('#c2552d');
        m.emissiveIntensity = 0.38;
      }
    });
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
