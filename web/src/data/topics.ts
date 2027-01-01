import type { Topic } from './types';
import { THINGS } from './things';
import { LIVING } from './living';
import { SOCIETY } from './society';
import { IDEAS } from './ideas';

const ALL = [...THINGS, ...LIVING, ...SOCIETY, ...IDEAS];
export const byId = Object.fromEntries(ALL.map((t) => [t.id, t])) as Record<string, Topic>;

/** The order they're taught in: strong openers first, never two from the same area in a row. */
const ORDER = [
  'zip', 'plane', 'moon', 'bank', 'lock', 'monty', 'sleep', 'qr', 'traffic', 'fridge', 'llm', 'seasons', 'dslr', 'compound', 'birthday',
  'battery', 'muscle', 'votes', 'touch', 'simpson', 'lightning', 'gps', 'queues', 'sky', 'anc', 'galton', 'toilet', 'heart', 'lift', 'insurance',
];
export const TOPICS: Topic[] = ORDER.map((id) => byId[id]);

/** The order a quiz shows its answers in, turned a little further each topic so no position is favoured. */
export const answerOrder = (t: Topic) => [0, 1, 2, 3].map((i) => (i + TOPICS.indexOf(t) * 3) % 4);
