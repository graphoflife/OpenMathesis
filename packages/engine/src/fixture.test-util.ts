/**
 * A small curriculum for the engine's unit tests:
 *
 *   a (1.2, fact) → b (1.6) → c (2.5, no generator) → d (3.0, fractions) → e (3.5, choice)
 *   f (1.4, own branch, area "shape")
 *
 * Skill a has a deck of three cards (its facts 2+8, 3+7, 4+6).
 */
import { createRng } from '@openmathesis/core'
import type { SkillDef, TopicDef } from '@openmathesis/pack-sdk'
import { buildCurriculum, type CurriculumInput } from './curriculum.ts'
import { factKey, reviewFact } from './facts.ts'
import type { Attempt, EngineContext, GeneratorInfo, LearnerState } from './types.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }

const skill = (
  id: string,
  topic: string,
  year: number,
  prerequisites: string[],
  kind: SkillDef['kind'] = 'procedure',
): SkillDef => ({ id, index: 0, topic, names, year, tier: 'basic', kind, prerequisites })

const topic = (id: string, area: string, years: [number, number], skills: string[]): TopicDef => ({
  id,
  area,
  names,
  icon: 'plus',
  years,
  skills,
})

const levels = (...bs: number[]) => bs.map((b) => ({ b, extended: false }))

export const GENERATORS: GeneratorInfo[] = [
  { id: 'a.gen', skill: 'a', levels: levels(-1, 0, 0.8), format: 'number', facts: true },
  { id: 'b.gen', skill: 'b', levels: levels(-1, -0.3, 0.4, 1), format: 'number', facts: false },
  { id: 'd.gen', skill: 'd', levels: levels(-1, 0, 1), format: 'fraction', facts: false },
  {
    id: 'e.gen',
    skill: 'e',
    levels: levels(-0.5, 0.5),
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'f.gen',
    skill: 'f',
    levels: [...levels(-1, 0, 1), { b: 2, extended: true }],
    format: 'number',
    facts: false,
  },
]

export const CURRICULUM_INPUT: CurriculumInput = {
  areas: [{ id: 'numbers' }, { id: 'shape' }],
  topics: [
    topic('t1', 'numbers', [1, 2], ['a', 'b', 'c']),
    topic('t2', 'numbers', [3, 3], ['d', 'e']),
    topic('t3', 'shape', [1, 1], ['f']),
  ],
  skills: [
    skill('a', 't1', 1.2, [], 'fact'),
    skill('b', 't1', 1.6, ['a']),
    skill('c', 't1', 2.5, ['b']),
    skill('d', 't2', 3.0, ['c']),
    skill('e', 't2', 3.5, ['d']),
    skill('f', 't3', 1.4, []),
  ],
  generators: GENERATORS,
  decks: [
    { id: 't1.deck', topic: 't1', skill: 'a', cards: ['2+8', '3+7', '4+6'] },
    // Not counted: its skill belongs to another topic.
    { id: 'stray.deck', topic: 't3', skill: 'a', cards: ['x'] },
  ],
}

export const CURRICULUM = buildCurriculum(CURRICULUM_INPUT)

/** The fixture with one area of a subject with its own levels (CEFR): not anchored to the year. */
export const freeArea = (area: string) =>
  buildCurriculum({
    ...CURRICULUM_INPUT,
    areas: CURRICULUM_INPUT.areas.map((a) => (a.id === area ? { ...a, anchored: false } : a)),
  })

/** 2026-12-04, a Friday in the second third of the school year. */
export const DAY = 20_791
export const ctxAt = (day = DAY, schoolYear = 2, minute = 0): EngineContext => ({
  day,
  schoolYear,
  now: day * 86_400_000 + 9 * 3_600_000 + minute * 60_000,
})

export function attempt(
  skill: string,
  result: Attempt['result'],
  extra: Partial<Attempt> = {},
  ctx: EngineContext = ctxAt(),
): Attempt {
  const gen = GENERATORS.find((g) => g.skill === skill)!
  return {
    skill,
    generator: gen.id,
    level: gen.levels.length - 1,
    at: ctx.now,
    day: ctx.day,
    ms: 3000,
    result,
    hints: 0,
    solution: false,
    format: gen.format,
    ...extra,
  }
}

export const rng = (seed = 'test') => createRng(seed)

/** The learner with every card of skill a's deck known for the long run (stability 30 days). */
export function withDeckKnown(learner: LearnerState, at: number): LearnerState {
  const facts = { ...learner.facts }
  for (const card of ['2+8', '3+7', '4+6']) {
    const state = reviewFact(undefined, 4, at)
    facts[factKey('a', card)] = { ...state, card: { ...state.card, stability: 30 } }
  }
  return { ...learner, facts }
}
