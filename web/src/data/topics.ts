import type { Topic } from './types';
import { THINGS } from './things';
import { THINGS2 } from './things2';
import { LIVING } from './living';
import { LIVING2 } from './living2';
import { LIVING3 } from './living3';
import { SOCIETY } from './society';
import { SOCIETY2 } from './society2';
import { SOCIETY3 } from './society3';
import { IDEAS } from './ideas';

const ALL = [...THINGS, ...THINGS2, ...LIVING, ...LIVING2, ...LIVING3, ...SOCIETY, ...SOCIETY2, ...SOCIETY3, ...IDEAS];
export const byId = Object.fromEntries(ALL.map((t) => [t.id, t])) as Record<string, Topic>;

/** The order they're taught in: strong openers first, never two from the same area in a row. */
const ORDER = [
  'zip', 'plane', 'moon', 'bank', 'lock', 'monty', 'sleep', 'qr', 'traffic', 'fridge', 'llm', 'seasons', 'dslr', 'compound', 'birthday',
  'battery', 'muscle', 'votes', 'touch', 'simpson', 'lightning', 'gps', 'queues', 'sky', 'anc', 'galton', 'toilet', 'heart', 'lift', 'insurance',
  'microwave', 'pen', 'gears', 'wing', 'hob', 'nfc', 'wifi', 'speaker', 'flask', 'engine', 'jet', 'led', 'cooker', 'motor', 'watch', 'soap', 'fibre', 'transistor', 'flash',
  'eye', 'ear', 'lungs', 'vaccine', 'dna', 'neuron', 'gut', 'kidney', 'tides', 'rainbow', 'plates', 'quake',
  'leaf', 'evolve', 'resist', 'fat', 'memory', 'cyclone', 'ice', 'greenhouse', 'ants', 'eclipse', 'stars',
  'inflation', 'prices', 'tax', 'shares', 'trade', 'rivals', 'commons', 'auction', 'fx', 'rates', 'network', 'monopoly',
  'herd', 'epidemic', 'bubble', 'casino', 'matching', 'container', 'bullwhip', 'segregate', 'feeds', 'crypto', 'index', 'condorcet',
];
export const TOPICS: Topic[] = ORDER.map((id) => byId[id]);

/** The order a quiz shows its answers in, turned a little further each topic so no position is favoured. */
export const answerOrder = (t: Topic) => [0, 1, 2, 3].map((i) => (i + TOPICS.indexOf(t) * 3) % 4);
