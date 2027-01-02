import type { Cam } from '../three/stage';
import type { SceneId } from '../three/scenes';

export type Area = 'things' | 'living' | 'society' | 'ideas';
type Values = Record<string, number>;
/** One sentence you can tap. The model moves to `cam`, lights up `at`, and runs from `from` to `to`. */
export interface Line { x: string; at?: string; from?: Values; to?: Values; cam?: Cam; act?: string }
/** A worked example: a question, its steps and the answer. */
export interface Example { q: string; a: string[]; so: string }
export interface Step { t: string; cam: Cam; set: Values; say: Line[]; ex?: Example }
export interface Topic {
  id: SceneId;
  area: Area;
  /** Short name, for lists. */
  name: string;
  /** "How well do you understand …" */
  ask: string;
  /** The line that makes you curious. Also used in the daily reminder. */
  hook: string;
  /** Nudges for the explanation. */
  nudge: string;
  /** The whole thing in a breath. */
  gist: string;
  steps: Step[];
  /** What a real explanation has to include. */
  points: string[];
  quiz: { q: string; a: string[]; right: number; why: string };
  /** The workshop: find something to improve. */
  build: string;
  /** Good questions for Claude. */
  more: string[];
  /** Where this explanation is simplified. */
  fine?: string;
}
export const AREAS: Record<Area, { name: string; short: string; hue: string }> = {
  things: { name: 'Everyday things', short: 'Things', hue: 'var(--d1)' },
  living: { name: 'Body & nature', short: 'Nature', hue: 'var(--d5)' },
  society: { name: 'Money & society', short: 'Society', hue: 'var(--d2)' },
  ideas: { name: 'Ideas & traps', short: 'Ideas', hue: 'var(--d4)' },
};
