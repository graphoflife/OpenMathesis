/**
 * A practice session from its first problem to its summary (PLAN.md 8.3, 8.4): which view comes
 * after which. Every step is a function from one feed to the next; `SessionScreen` shows the feed
 * and saves the learner. Where the problems come from is the `ProblemSource` (feed.ts).
 */
import type { Rng } from '@openmathesis/core'
import {
  answerItem,
  endSession,
  introduceFact,
  recordSkip,
  sessionProgress,
  startSession,
  summarizeSession,
  testOut,
  type Answered,
  type Choice,
  type EngineContext,
  type LearnerState,
  type SessionPlan,
  type SessionState,
  type SessionSummary,
} from '@openmathesis/engine'
import { generateInstance, type Instance } from '@openmathesis/pack-sdk'
import { randomId } from '../platform/index.ts'
import { getCurriculum, type ProblemResult } from './engine.ts'
import { serveProblem, type ProblemSource } from './feed.ts'
import { attemptOf, factToIntroduce, GENERATORS, lessonFor } from './packContent.ts'

export interface ProblemStep {
  readonly kind: 'problem'
  readonly n: number
  readonly choice: Choice
  readonly instance: Instance
  /** The engine asked for a guided item and the lesson before it was read to the end. */
  readonly guided?: boolean
}
/** A new word or card shown before it is asked (WordIntro); the session asks it later. */
export interface WordStep {
  readonly kind: 'word'
  readonly problem: ProblemStep
  readonly fact: string
}
/**
 * The lesson before a skill's first item (LessonFlow); `then` waits behind it. `attempt`: the easy
 * item to try first; without it the learner is close to the skill and sees only the gist.
 */
export interface LessonStep {
  readonly kind: 'lesson'
  readonly skill: string
  readonly then: ProblemStep | WordStep
  readonly attempt?: Instance
}
export type View =
  | ProblemStep
  | WordStep
  | LessonStep
  /** After three misses on a skill: its theory, offered and never forced. */
  | { readonly kind: 'offer'; readonly skill: string }
  | { readonly kind: 'theory'; readonly skill: string }
  | { readonly kind: 'summary'; readonly summary: SessionSummary }
  | { readonly kind: 'empty' }

/** Everything the session screen shows, changed as a whole by each step. */
export interface Feed {
  readonly learner: LearnerState
  readonly session: SessionState
  readonly recent: readonly Instance[]
  readonly served: number
  /** Skills whose theory was shown in this session. */
  readonly taught: readonly string[]
  /** Problems skipped in this session (PLAN.md 8.4). */
  readonly skipped: number
  /** A lesson to offer before the next problem. */
  readonly offer?: string | undefined
  readonly view: View
  /** Share of a timed session done when the view was made. */
  readonly progress?: number | undefined
}

/** What a session draws its problems with. */
export interface Drawing {
  readonly source: ProblemSource
  readonly rng: Rng
}

/** `taught`: skills whose theory was shown just before the session. */
export function openFeed(
  learner: LearnerState,
  plan: SessionPlan,
  taught: readonly string[],
  drawing: Drawing,
  ctx: EngineContext,
): Feed {
  const session = startSession(getCurriculum(), learner, plan, ctx)
  return serve({ learner, session, recent: [], served: 0, taught, skipped: 0 }, drawing, ctx)
}

/** "Weiter üben": a new session with the same plan. */
export function openAgain(feed: Feed, drawing: Drawing, ctx: EngineContext): Feed {
  const session = startSession(getCurriculum(), feed.learner, feed.session.plan, ctx)
  return serve({ ...feed, session, offer: undefined }, drawing, ctx)
}

/** The next problem from the source (scheduler or playlist), behind its lesson or word. */
function serve(feed: Omit<Feed, 'view'>, { source, rng }: Drawing, ctx: EngineContext): Feed {
  const progress = sessionProgress(feed.session, ctx.now)
  const picked = source(feed.learner, feed.session, feed.served, ctx, rng)
  const out = serveProblem(picked, feed.learner, feed.recent, ctx, feed.session)
  if (!out) return { ...feed, view: { kind: 'empty' }, progress }
  const { choice, instance, recent } = out
  const served = feed.served + 1
  const problem: ProblemStep = { kind: 'problem', n: served, choice, instance }
  // A word or card met for the first time is shown before it is asked.
  const fact = factToIntroduce(choice, instance, feed.learner, feed.session)
  const then: ProblemStep | WordStep =
    fact === undefined ? problem : { kind: 'word', problem, fact }
  const next = { ...feed, recent, served, progress }
  // A skill's first item comes after its lesson (PLAN.md 18 B), whatever served it, a playlist's
  // fixed item too (`choice.lesson`). Once per session (the theory before a round counts).
  const { skill, lesson } = choice
  if (!lesson || !lessonFor(skill) || feed.taught.includes(skill)) return { ...next, view: then }
  const attempt =
    lesson === 'full'
      ? { attempt: generateInstance(GENERATORS.get(choice.generator)!, 0, `try-${randomId()}`) }
      : {}
  return {
    ...next,
    taught: [...feed.taught, skill],
    view: { kind: 'lesson', skill, then, ...attempt },
  }
}

/** The problem on screen is over: the learner model learns from it; the view stays. */
export function settleProblem(
  feed: Feed,
  { instance, choice }: ProblemStep,
  result: ProblemResult,
  ctx: EngineContext,
): { feed: Feed; step: Answered } {
  const attempt = attemptOf(instance, choice.skill, result, ctx)
  const step = answerItem(getCurriculum(), feed.learner, feed.session, choice, attempt, ctx)
  const { learner, session, offerLesson } = step
  const offer = offerLesson && lessonFor(offerLesson) ? offerLesson : feed.offer
  return {
    step,
    feed: { ...feed, learner, session, offer, progress: sessionProgress(session, ctx.now) },
  }
}

/** "Weiter": a lesson to offer, the next problem, or the end when nothing is left. */
export function advance(feed: Feed, drawing: Drawing, ctx: EngineContext): Feed {
  if (feed.session.over) return closeFeed(feed, false, ctx)
  if (feed.offer) return { ...feed, offer: undefined, view: { kind: 'offer', skill: feed.offer } }
  return serveOrClose(feed, drawing, ctx)
}

/** A problem skipped is no answer: only the skip rate moves. */
export function skipProblem(feed: Feed, drawing: Drawing, ctx: EngineContext): Feed {
  const learner = recordSkip(feed.learner)
  return serveOrClose({ ...feed, learner, skipped: feed.skipped + 1 }, drawing, ctx)
}

function serveOrClose(feed: Feed, drawing: Drawing, ctx: EngineContext): Feed {
  if (feed.session.over) return closeFeed(feed, false, ctx)
  const next = serve(feed, drawing, ctx)
  return next.view.kind === 'empty' && feed.session.items.length > 0
    ? closeFeed(feed, false, ctx)
    : next
}

/** After "Neues Wort": the word goes into the session's queue and the next item comes. */
export function wordShown(
  feed: Feed,
  { problem, fact }: WordStep,
  drawing: Drawing,
  ctx: EngineContext,
): Feed {
  return serve(
    { ...feed, session: introduceFact(feed.session, problem.choice, fact) },
    drawing,
    ctx,
  )
}

/**
 * The lesson was read to the end, or left with "Kenne ich schon": then the skill is tested out at
 * its top level instead of the easiest item (PLAN.md 18 A). A skill of cards has its own way
 * through new cards, and a playlist keeps its items.
 */
export function lessonDone(
  feed: Feed,
  { skill, then }: LessonStep,
  read: boolean,
  drawing: Drawing,
  ctx: EngineContext,
): Feed {
  if (then.kind === 'word') return { ...feed, view: then }
  const { reason, fact, guided } = then.choice
  if (!read && reason !== 'script' && fact === undefined) {
    const session = testOut(feed.session, skill)
    return serve({ ...feed, session, served: feed.served - 1 }, drawing, ctx)
  }
  return { ...feed, view: read && guided ? { ...then, guided } : then }
}

/** The end: the session goes into the learner's traits, and its summary is shown. */
export function closeFeed(feed: Feed, quit: boolean, ctx: EngineContext): Feed {
  const curriculum = getCurriculum()
  const learner = endSession(curriculum, feed.learner, feed.session, ctx, quit)
  const summary = summarizeSession(curriculum, learner, feed.session, ctx)
  return { ...feed, learner, view: { kind: 'summary', summary } }
}
