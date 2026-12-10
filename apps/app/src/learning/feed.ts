/**
 * The practice loop's shared steps (PLAN.md 18 E). Where the next problem comes from is a
 * `ProblemSource`: the scheduler, or a playlist's fixed items. How a picked choice becomes a
 * problem on screen is `serveProblem`: a level the device has a voice for, an instance not seen a
 * moment ago, and the window of recent instances. The session screen and the level check both use
 * it; the engine's `answerItem` settles an answer.
 */
import type { Rng } from '@openmathesis/core'
import {
  nextItem,
  scriptedChoice,
  type Choice,
  type EngineContext,
  type LearnerState,
  type SessionState,
} from '@openmathesis/engine'
import { generateInstance, type Instance } from '@openmathesis/pack-sdk'
import { platform, randomId } from '../platform/index.ts'
import { getCurriculum, NO_REPEAT } from './engine.ts'
import { GENERATORS, instanceFor, usableChoice } from './packContent.ts'

/** A choice and, for a fixed item, the seed of its problem. */
export interface Picked<C extends ServedChoice = Choice> {
  readonly choice: C
  readonly seed?: string
}

type ServedChoice = Pick<Choice, 'skill' | 'generator' | 'level' | 'fact'>

/** The next problem of a session: the `served`-th, or none when the session has nothing left. */
export type ProblemSource = (
  learner: LearnerState,
  session: SessionState,
  served: number,
  ctx: EngineContext,
  rng: Rng,
) => Picked | undefined

/** The scheduler's pick (PLAN.md 8.3). */
export const schedulerSource: ProblemSource = (learner, session, _served, ctx, rng) => {
  const choice = nextItem(getCurriculum(), learner, session, ctx, rng)
  return choice && { choice }
}

/** A fixed sequence of problems (a playlist, PLAN.md 8.10): the `served`-th item. */
export type Script = (
  served: number,
) => { skill: string; generator: string; level: number; seed?: string } | undefined

/** A playlist's items as a source: the engine turns each into an honest choice (`scriptedChoice`). */
export function scriptSource(script: Script): ProblemSource {
  return (learner, _session, served, ctx) => {
    const item = script(served)
    if (!item) return undefined
    const choice = scriptedChoice(getCurriculum(), learner, item, ctx)
    return item.seed ? { choice, seed: item.seed } : { choice }
  }
}

export interface Served<C extends ServedChoice> {
  readonly choice: C
  readonly instance: Instance
  /** The recent instances with this one, for the next pick's "not again". */
  readonly recent: readonly Instance[]
}

/**
 * A picked choice as a problem: a listening level without the voice it needs becomes another level
 * or generator; a fixed item keeps its seed; otherwise an instance not among the recent ones (and,
 * for cards, the card the engine named). Undefined when nothing was picked.
 */
export function serveProblem<C extends ServedChoice>(
  picked: Picked<C> | undefined,
  learner: LearnerState | undefined,
  recent: readonly Instance[],
  ctx: EngineContext,
  session?: SessionState,
): Served<C> | undefined {
  if (!picked) return undefined
  const choice = usableChoice(picked.choice, (lang) => platform.speech.canSpeak(lang))
  const instance = picked.seed
    ? generateInstance(GENERATORS.get(choice.generator)!, choice.level, picked.seed)
    : instanceFor(choice, learner, recent, randomId, ctx.now, session)
  return { choice, instance, recent: [...recent.slice(-NO_REPEAT), instance] }
}
