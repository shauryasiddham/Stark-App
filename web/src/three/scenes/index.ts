import type { Build } from '../kit';

/** Each topic's scene, loaded only when it's opened. */
const things1 = () => import('./things1'), things2 = () => import('./things2'), living = () => import('./living'), society = () => import('./society'), ideas = () => import('./ideas');
export const SCENES = {
  zip: () => things1().then((m) => m.zip), lock: () => things1().then((m) => m.lock), toilet: () => things1().then((m) => m.toilet), fridge: () => things1().then((m) => m.fridge), touch: () => things1().then((m) => m.touch), gps: () => things1().then((m) => m.gps),
  anc: () => things2().then((m) => m.anc), dslr: () => things2().then((m) => m.dslr), battery: () => things2().then((m) => m.battery), qr: () => things2().then((m) => m.qr), lift: () => things2().then((m) => m.lift),
  heart: () => living().then((m) => m.heart), sky: () => living().then((m) => m.sky), seasons: () => living().then((m) => m.seasons), moon: () => living().then((m) => m.moon), sleep: () => living().then((m) => m.sleep), muscle: () => living().then((m) => m.muscle), lightning: () => living().then((m) => m.lightning),
  bank: () => society().then((m) => m.bank), queues: () => society().then((m) => m.queues), votes: () => society().then((m) => m.votes), traffic: () => society().then((m) => m.traffic), compound: () => society().then((m) => m.compound), insurance: () => society().then((m) => m.insurance),
  monty: () => ideas().then((m) => m.monty), birthday: () => ideas().then((m) => m.birthday), plane: () => ideas().then((m) => m.plane), llm: () => ideas().then((m) => m.llm), galton: () => ideas().then((m) => m.galton), simpson: () => ideas().then((m) => m.simpson),
} satisfies Record<string, () => Promise<Build>>;
export type SceneId = keyof typeof SCENES;
