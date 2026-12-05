/**
 * Working with instances: generating one from (generator, level, seed),
 * rendering, explaining and checking it. The app, the validator and the
 * future sandbox host all use these, so a pack behaves the same everywhere.
 */
import {
  checkAnswer,
  createRng,
  seedOf,
  type AnswerInput,
  type AnswerSpec,
  type Locale,
  type Verdict,
} from '@openmathesis/core'
import { createToolkit, type Toolkit } from './toolkit.ts'
import type { AnyGenerator, BugDef, Instance, LevelDef, PackDef, Prompt, Step } from './types.ts'

/** True if the value survives JSON unchanged: null, booleans, finite numbers, strings, arrays, plain objects. */
export function isPlainJson(value: unknown): boolean {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return true
  if (typeof value === 'number') return Number.isFinite(value) && !Object.is(value, -0)
  if (Array.isArray(value)) return value.every(isPlainJson)
  if (typeof value === 'object') {
    const proto = Object.getPrototypeOf(value) as unknown
    if (proto !== Object.prototype && proto !== null) return false
    return Object.values(value).every((v) => v !== undefined && isPlainJson(v))
  }
  return false
}

/**
 * A new instance. The RNG is seeded from generator id, level and seed, so the
 * same triple always gives the same data. The data is passed through JSON, as
 * it would be when crossing the sandbox boundary.
 */
export function generateInstance(gen: AnyGenerator, level: number, seed: string): Instance {
  const def: LevelDef | undefined = (gen.levels as readonly LevelDef[])[level]
  if (!def) throw new RangeError(`${gen.id} has no level ${level}`)
  const data: unknown = gen.seeded
    ? gen.seeded(level, seed)
    : gen.generate(def, createRng(seedOf(gen.id, level, seed)))
  return { generator: gen.id, level, seed, data: JSON.parse(JSON.stringify(data)) as unknown }
}

/** Index of generators by id. */
export function generatorIndex(pack: PackDef): ReadonlyMap<string, AnyGenerator> {
  return new Map(pack.generators.map((g) => [g.id, g]))
}

/** Everything the app needs to show and check one instance in one locale. */
export interface Problem {
  readonly instance: Instance
  readonly prompt: Prompt
  readonly answer: AnswerSpec
  readonly bugs: readonly BugDef[]
}

export function problemOf(gen: AnyGenerator, instance: Instance, t: Toolkit): Problem {
  return {
    instance,
    prompt: gen.render(instance.data, t),
    answer: gen.answer(instance.data),
    bugs: gen.bugs?.(instance.data) ?? [],
  }
}

export function explainInstance(
  gen: AnyGenerator,
  instance: Instance,
  t: Toolkit,
): readonly Step[] {
  return gen.explain(instance.data, t)
}

/** Expands a step's sub-solution with the sub-generator's own `explain`. */
export function expandStep(
  generators: ReadonlyMap<string, AnyGenerator>,
  step: Step,
  t: Toolkit,
): readonly Step[] | undefined {
  if (!step.sub) return undefined
  const gen = generators.get(step.sub.generator)
  if (!gen) throw new Error(`unknown generator ${step.sub.generator}`)
  return gen.explain(step.sub.data, t)
}

export function checkProblem(problem: Problem, input: AnswerInput): Verdict {
  return checkAnswer(problem.answer, input, problem.bugs)
}

/** A toolkit for a pack and locale. */
export function packToolkit(pack: PackDef, locale: Locale): Toolkit {
  return createToolkit(locale, pack.messages)
}
