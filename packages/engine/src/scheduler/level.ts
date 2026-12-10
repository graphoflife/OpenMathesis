/**
 * Turning a skill into an item (PLAN.md 8.3): the generator and level whose predicted success is
 * closest to the target, with jitter; twins and relearned cards keep their generator.
 */
import type { Rng } from '@openmathesis/core'
import { LEVEL_TEMPERATURE, TWIN_MIN_P, type Slot } from '../config.ts'
import { predictAt, thetaOf } from '../model.ts'
import type {
  Choice,
  ChoiceReason,
  Curriculum,
  EngineContext,
  LearnerState,
  Relearn,
  Twin,
} from '../types.ts'

function chooseLevel(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  target: number,
  ctx: EngineContext,
  rng: Rng,
  blockedFormat: string | undefined,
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

// The next item --------------------------------------------------------------------------------

export function choice(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  slot: Slot,
  reason: ChoiceReason,
  target: number,
  ctx: EngineContext,
  rng: Rng,
  blockedFormat: string | undefined,
  extra: Partial<Choice> = {},
): Choice {
  const picked = chooseLevel(curriculum, learner, skill, target, ctx, rng, blockedFormat)
  return { skill, slot, reason, ...picked, ...extra }
}

/** The skill's top level, of one of its generators: a test-out item ("Kenne ich schon"). */
export function topChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  skill: string,
  reason: ChoiceReason,
  ctx: EngineContext,
  rng: Rng,
): Choice {
  const generator = rng.pick(curriculum.skills.get(skill)!.generators)
  const level = curriculum.generators.get(generator)!.levels.length - 1
  const theta = thetaOf(curriculum, learner, skill, ctx).theta
  return {
    skill,
    generator,
    level,
    slot: 'learn',
    reason,
    p: predictAt(curriculum, theta, generator, level),
    testOut: true,
  }
}

/** Same generator, new instance; the same level unless the student is unlikely to solve it now. */
export function sameGenerator(
  curriculum: Curriculum,
  learner: LearnerState,
  twin: Twin,
  slot: Slot,
  reason: ChoiceReason,
  ctx: EngineContext,
  minP: number,
): Choice {
  const theta = thetaOf(curriculum, learner, twin.skill, ctx).theta
  let level = twin.level
  while (level > 0 && predictAt(curriculum, theta, twin.generator, level) < minP) level--
  const p = predictAt(curriculum, theta, twin.generator, level)
  return { skill: twin.skill, generator: twin.generator, level, slot, reason, p }
}

export function twinChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  twin: Twin,
  slot: Slot,
  ctx: EngineContext,
  minP: number,
): Choice {
  return { ...sameGenerator(curriculum, learner, twin, slot, 'twin', ctx, minP), twin: true }
}

export function relearnChoice(
  curriculum: Curriculum,
  learner: LearnerState,
  r: Relearn,
  ctx: EngineContext,
): Choice {
  const c = sameGenerator(curriculum, learner, r, 'mix', 'relearn', ctx, TWIN_MIN_P)
  return { ...c, fact: { reason: 'relearn', fact: r.fact } }
}
