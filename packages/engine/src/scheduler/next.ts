/**
 * The next item of a session (PLAN.md 8.3): the rules pick the skill, generator and level
 * (rules.ts); for a generator whose instances name a fact, the card to ask comes from words.ts.
 */
import type { Rng } from '@openmathesis/core'
import { LESSON_SHORT_P, TWIN_MIN_P } from '../config.ts'
import { predictAt, pTop, thetaOf } from '../model.ts'
import { dueFact, earliestRelearn, factTarget, mayIntroduce, waitingRelearn } from '../words.ts'
import type {
  Attempt,
  Choice,
  Curriculum,
  EngineContext,
  FactState,
  LearnerState,
  SessionState,
} from '../types.ts'
import { relearnChoice, sameGenerator } from './level.ts'
import { pickItem } from './rules.ts'
import { allowedSkills } from './session.ts'

/**
 * The next item of a session. Undefined only when the scope holds no
 * practicable skill. For a generator whose instances name a fact, the choice
 * also says which card to ask (words.ts).
 */
export function nextItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  rng: Rng,
): Choice | undefined {
  if (session.plan.words) return nextWordItem(curriculum, learner, session, ctx)
  const item = pickItem(curriculum, learner, session, ctx, rng)
  const picked = item && firstOfSkill(curriculum, learner, item, ctx)
  if (!picked || picked.fact || !curriculum.generators.get(picked.generator)?.facts) return picked
  const fact = factTarget(learner, session, picked.skill, picked.generator, ctx.now)
  // Enough new cards for now (the budget, or a few shown in a row): the cards just met come first.
  if (fact.reason === 'new' && !mayIntroduce(session, ctx.now)) {
    const early = earliestRelearn(session, new Set(allowedSkills(curriculum, session)))
    if (early) return relearnChoice(curriculum, learner, early, ctx)
  }
  return { ...picked, fact }
}

/**
 * "Wörter wiederholen": a session of cards only, no new ones and no other items. The relearning
 * queue first when its turn has come, then the most forgotten due card, then the queue early;
 * undefined when nothing is left, which ends the session.
 */
function nextWordItem(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
): Choice | undefined {
  const allowed = new Set(allowedSkills(curriculum, session))
  const waiting = waitingRelearn(session, allowed)
  if (waiting) return relearnChoice(curriculum, learner, waiting, ctx)
  const generatorOf = (skill: string, state: FactState) => {
    if (state.gen !== undefined && curriculum.generators.has(state.gen)) return state.gen
    return curriculum.skills.get(skill)!.generators.find((g) => curriculum.generators.get(g)!.facts)
  }
  const due = dueFact(learner, session, allowed, generatorOf, ctx.now)
  if (due) {
    const top = curriculum.generators.get(due.generator)!.levels.length - 1
    const c = sameGenerator(
      curriculum,
      learner,
      { ...due, level: top },
      'mix',
      'review',
      ctx,
      TWIN_MIN_P,
    )
    return { ...c, fact: { reason: 'due', fact: due.fact } }
  }
  const early = earliestRelearn(session, allowed)
  return early ? relearnChoice(curriculum, learner, early, ctx) : undefined
}

/**
 * The first item of a skill the learner has not practised (PLAN.md 18 B), whichever rule served
 * it: its lesson comes first, and unless the learner is already close it starts at the easiest
 * level of its generator, guided, instead of a test it is unlikely to pass.
 */
function firstOfSkill(
  curriculum: Curriculum,
  learner: LearnerState,
  picked: Choice,
  ctx: EngineContext,
): Choice {
  if ((learner.skills[picked.skill]?.practice ?? 0) > 0 || picked.twin || picked.fact) return picked
  // A check asks whether the learner can do it already: no lesson before it.
  if (picked.reason === 'check') return picked
  const close = pTop(curriculum, learner, picked.skill, ctx) >= LESSON_SHORT_P
  const lesson = curriculum.skills.get(picked.skill)!.lesson
  if (close) return lesson ? { ...picked, lesson: 'short' } : picked
  const theta = thetaOf(curriculum, learner, picked.skill, ctx).theta
  const p = predictAt(curriculum, theta, picked.generator, 0)
  return { ...picked, level: 0, p, ...(lesson ? { lesson: 'full', guided: true } : {}) }
}

/**
 * How the answer to a choice is recorded: a check (rules.ts) is evidence, a large step on θ and
 * no practice (`Attempt.check`); everything else as it is.
 */
export function attemptAt(choice: Choice, attempt: Attempt): Attempt {
  if (choice.reason !== 'check') return attempt
  return { ...attempt, check: true, ...(choice.testOut ? { testOut: true } : {}) }
}
