// Developer page (not in the app): shows one scene at one step. Used by scripts/shots.mjs.
import '@fontsource-variable/inter';
import { Stage } from './three/stage';
import { SCENES, type SceneId } from './three/scenes';
import { byId } from './data/topics';
let stage: Stage | null = null;
Object.assign(window, {
  async show(id: SceneId, step: number, secs = 6) {
    stage?.dispose();
    const r = document.getElementById('r')!;
    stage = new Stage(document.getElementById('s')!, await SCENES[id](), { onPart() {}, onReadout: (s) => (r.textContent = s), onValues() {}, onTouch() {} }, true);
    const s = byId[id].steps[step];
    stage.look(s.cam, true);
    stage.set(s.set);
    for (let t = 0; t < secs; t += 0.04) { const k = stage as unknown as { built: { tick(v: object, t: number, d: number): void }; now: Record<string, number>; target: Record<string, number>; time: number }; for (const i in k.target) k.now[i] += (k.target[i] - k.now[i]) * 0.13; k.time += 0.04; k.built.tick(k.now, k.time, 0.04); }
    stage.advance(0.016);
    await new Promise((f) => setTimeout(f, 60));
  },
});
