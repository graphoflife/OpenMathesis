/**
 * Turning a skill into an item (PLAN.md 8.3): the generator and level whose predicted success is
 * closest to the target, with jitter; twins and relearned cards keep their generator.
 */
import type { Rng } from '@openmathesis/core'
import { LEVEL_TEMPERATURE, TWIN_MIN_P, type Slot } from '../config.ts'
import { predictAt, thetaOf } from '../model.ts'
import type { Choice, ChoiceReason, Relearn, Student, Twin } from '../types.ts'

/** The student and what the draw of an item needs. */
export interface Drawing extends Student {
  readonly rng: Rng
  /** An answer format to avoid now (too many in a row), when the skill has another. */
  readonly blockedFormat: string | undefined
}

function chooseLevel(
  { curriculum, learner, ctx, rng, blockedFormat }: Drawing,
  skill: string,
  target: number,
): { generator: string; level: number; p: number } {
  const info = curriculum.skills.get(skill)!
  const theta = thetaOf(curriculum, learner, skill, ctx).theta
  let gens = info.generators
  if (blockedFormat) {
    const other = gens.filter((g) => curriculum.generators.get(g)!.format !== blockedFormat)
    if (other.length) gens = other
  }
  const options: { generator: string; level: number; p: number }[] = []
  for (const g of gens) {
    const levels = curriculum.generators.get(g)!.levels
    for (let level = 0; level < levels.length; level++) {
      options.push({ generator: g, level, p: predictAt(curriculum, theta, g, level) })
    }
  }
  const max = Math.max(...options.map((o) => -Math.abs(o.p - target)))
  const picked = rng.weighted(
    options.map(
      (o, i) => [i, Math.exp((-Math.abs(o.p - target) - max) / LEVEL_TEMPERATURE)] as const,
    ),
  )
  return options[picked]!
}

export function choice(
  d: Drawing,
  skill: string,
  slot: Slot,
  reason: ChoiceReason,
  target: number,
  extra: Partial<Choice> = {},
): Choice {
  return { skill, slot, reason, ...chooseLevel(d, skill, target), ...extra }
}

/** The skill's top level, of one of its generators: a test-out item ("Kenne ich schon"). */
export function testOutChoice({ curriculum, learner, ctx, rng }: Drawing, skill: string): Choice {
  const generator = rng.pick(curriculum.skills.get(skill)!.generators)
  const level = curriculum.generators.get(generator)!.levels.length - 1
  const theta = thetaOf(curriculum, learner, skill, ctx).theta
  return {
    skill,
    generator,
    level,
    slot: 'learn',
    reason: 'testOut',
    p: predictAt(curriculum, theta, generator, level),
  }
}

/** Same generator, new instance; the same level unless the student is unlikely to solve it now. */
export function sameGenerator(
  { curriculum, learner, ctx }: Student,
  twin: Twin,
  slot: Slot,
  reason: ChoiceReason,
  minP: number,
): Choice {
  const theta = thetaOf(curriculum, learner, twin.skill, ctx).theta
  let level = twin.level
  while (level > 0 && predictAt(curriculum, theta, twin.generator, level) < minP) level--
  const p = predictAt(curriculum, theta, twin.generator, level)
  return { skill: twin.skill, generator: twin.generator, level, slot, reason, p }
}

export function twinChoice(student: Student, twin: Twin, slot: Slot, minP: number): Choice {
  return sameGenerator(student, twin, slot, 'twin', minP)
}

export function relearnChoice(student: Student, r: Relearn): Choice {
  const c = sameGenerator(student, r, 'mix', 'relearn', TWIN_MIN_P)
  return { ...c, fact: { reason: 'relearn', fact: r.fact } }
}
