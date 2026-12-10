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
import { packLocale } from './language.ts'
import { createToolkit, type Toolkit } from './toolkit.ts'
import type {
  AnyGenerator,
  BugDef,
  InputSpec,
  Instance,
  LevelDef,
  PackDef,
  Prompt,
  Step,
} from './types.ts'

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
 * An imported pack's generator (`@openmathesis/pack-host`): its data comes
 * from where its code runs, for a level index and seed.
 */
export type HostedGenerator = AnyGenerator & {
  readonly seeded: (level: number, seed: string) => unknown
}

/**
 * The data `generate` returns, before it crosses any boundary. The RNG is
 * seeded from generator id, level and seed, so the same triple always gives
 * the same data; a hosted generator seeds its own the same way.
 */
export function drawData(
  gen: AnyGenerator | HostedGenerator,
  level: number,
  seed: string,
): unknown {
  const def: LevelDef | undefined = gen.levels[level]
  if (!def) throw new RangeError(`${gen.id} has no level ${level}`)
  if ('seeded' in gen) return gen.seeded(level, seed)
  return gen.generate(def, createRng(seedOf(gen.id, level, seed)))
}

/** A new instance. The data is passed through JSON, as it would be when crossing the sandbox. */
export function generateInstance(gen: AnyGenerator, level: number, seed: string): Instance {
  const data = drawData(gen, level, seed)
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
  const prompt = gen.render(instance.data, t)
  const answer = gen.answer(instance.data)
  return {
    instance,
    prompt: { ...prompt, input: inputFor(prompt.input, answer) },
    answer,
    bugs: gen.bugs?.(instance.data) ?? [],
  }
}

/**
 * The input with the keys its answer needs: a number box gets a minus key for
 * a negative answer and a separator for a decimal (or a rounded) one, on top
 * of the keypad the generator chose; a compound with a negative part becomes
 * `signed`. A keypad that already has the keys is kept.
 */
export function inputFor(input: InputSpec, answer: AnswerSpec): InputSpec {
  if (input.kind === 'number' && answer.kind === 'number') {
    const keypad = input.keypad ?? 'digits'
    const minus = answer.value.n < 0 || keypad === 'signed' || keypad === 'signedDecimal'
    const separator =
      answer.value.d !== 1 ||
      answer.tolerance !== undefined ||
      keypad === 'decimal' ||
      keypad === 'signedDecimal'
    const needed = minus
      ? separator
        ? 'signedDecimal'
        : 'signed'
      : separator
        ? 'decimal'
        : 'digits'
    return needed === keypad ? input : { ...input, keypad: needed }
  }
  if (
    input.kind === 'compound' &&
    answer.kind === 'compound' &&
    !input.signed &&
    answer.parts.some((p) => p.value < 0)
  ) {
    return { ...input, signed: true }
  }
  return input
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

/** A toolkit for a pack and locale: in the pack's first locale when it is not written in this one. */
export function packToolkit(pack: PackDef, locale: Locale): Toolkit {
  return createToolkit(packLocale(pack, locale), pack.messages)
}
