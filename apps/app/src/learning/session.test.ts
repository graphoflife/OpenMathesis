import { describe, expect, it } from 'vitest'
import { createRng } from '@openmathesis/core'
import { newLearner, type SessionPlan } from '@openmathesis/engine'
import { engineContext, getCurriculum, type ProblemResult } from './engine.ts'
import { schedulerSource, scriptSource, type Script } from './feed.ts'
import { lessonFor } from './packContent.ts'
import {
  advance,
  closeFeed,
  lessonDone,
  openAgain,
  openFeed,
  settleProblem,
  skipProblem,
  type Feed,
  type LessonStep,
  type ProblemStep,
} from './session.ts'

const ctx = engineContext(3, Date.UTC(2026, 0, 12, 9))
const curriculum = getCurriculum()
const drawing = { source: schedulerSource, rng: createRng('session-test') }
/** A maths skill that is new to this learner: its lesson lets them try an easy item first. */
const taughtSkill = curriculum.skillOrder.find((id) => {
  const info = curriculum.skills.get(id)!
  if (!info.lesson || info.kind === 'fact' || !info.area.startsWith('num')) return false
  const plan: SessionPlan = { mode: 'endless', skills: [id] }
  const { view } = openFeed(newLearner(curriculum, ctx), plan, [], drawing, ctx)
  return view.kind === 'lesson' && view.skill === id && view.attempt !== undefined
})!
const generator = curriculum.skills.get(taughtSkill)!.generators[0]!

const right: ProblemResult = { result: 'first', hints: 0, solution: false, ms: 4000 }
const missed: ProblemResult = { ...right, result: 'missed' }
const open = (plan: SessionPlan = { mode: 'endless', skills: [taughtSkill] }) =>
  openFeed(newLearner(curriculum, ctx), plan, [], drawing, ctx)
/** Two fixed items of one skill, as a playlist. */
const script: Script = (served) =>
  served < 2 ? { skill: taughtSkill, generator, level: 0, seed: `s${served}` } : undefined
const scripted = { source: scriptSource(script), rng: createRng('script') }

/** Past the lesson, to the problem behind it. */
function toProblem(feed: Feed, from = drawing): Feed & { view: ProblemStep } {
  const at = feed.view.kind === 'lesson' ? lessonDone(feed, feed.view, true, from, ctx) : feed
  expect(at.view.kind).toBe('problem')
  return at as Feed & { view: ProblemStep }
}

describe('what comes after what in a session', () => {
  it('teaches a skill before its first item, with an easy item to try', () => {
    const feed = open()
    expect(feed.view).toMatchObject({ kind: 'lesson', skill: taughtSkill })
    const lesson = feed.view as LessonStep
    expect(lesson.attempt?.level).toBe(0)
    expect(feed.taught).toEqual([taughtSkill])
    // Read to the end: the waiting item, guided.
    expect(lessonDone(feed, lesson, true, drawing, ctx).view).toMatchObject({
      kind: 'problem',
      guided: true,
    })
  })

  it('tests a skill out after "Kenne ich schon", in place of the waiting item', () => {
    const feed = open()
    const after = lessonDone(feed, feed.view as LessonStep, false, drawing, ctx)
    expect(after.view).toMatchObject({ kind: 'problem', n: 1, choice: { reason: 'testOut' } })
    expect(after.session.testOut?.skill).toBe(taughtSkill)
  })

  it('does not show a lesson again that was shown before the session', () => {
    const plan: SessionPlan = { mode: 'endless', skills: [taughtSkill] }
    const feed = openFeed(newLearner(curriculum, ctx), plan, [taughtSkill], drawing, ctx)
    expect(feed.view.kind).toBe('problem')
  })

  it('keeps the items of a playlist after "Kenne ich schon" and ends after the last', () => {
    const plan: SessionPlan = { mode: 'endless' }
    let feed = openFeed(newLearner(curriculum, ctx), plan, [], scripted, ctx)
    const waiting = (feed.view as LessonStep).then
    feed = lessonDone(feed, feed.view as LessonStep, false, scripted, ctx)
    expect(feed.view).toBe(waiting)
    for (let i = 0; i < 2; i++) {
      const at = toProblem(feed, scripted)
      expect(at.view.instance.seed).toBe(`s${i}`)
      feed = advance(settleProblem(at, at.view, right, ctx).feed, scripted, ctx)
    }
    expect(feed.view).toMatchObject({ kind: 'summary', summary: { items: 2 } })
  })

  it('offers the lesson after three misses, once', () => {
    expect(lessonFor(taughtSkill)).toBeDefined()
    let feed = open({ mode: 'endless' })
    const at = toProblem(feed)
    const step: ProblemStep = {
      ...at.view,
      choice: { ...at.view.choice, skill: taughtSkill, generator, reason: 'slot' },
    }
    feed = at
    for (let i = 0; i < 3; i++) feed = settleProblem(feed, step, missed, ctx).feed
    expect(feed.offer).toBe(taughtSkill)
    const offered = advance(feed, drawing, ctx)
    expect(offered.view).toEqual({ kind: 'offer', skill: taughtSkill })
    expect(advance(offered, drawing, ctx).view.kind).not.toBe('offer')
  })

  it('counts a skip without an answer', () => {
    const at = toProblem(open())
    const after = skipProblem(at, drawing, ctx)
    expect(after.skipped).toBe(1)
    expect(after.session.items).toHaveLength(0)
    expect(after.learner).not.toBe(at.learner)
  })

  it('ends a round with its summary and starts another with the same plan', () => {
    const plan: SessionPlan = { mode: 'rounds', items: 2, skills: [taughtSkill] }
    let feed = open(plan)
    for (let i = 0; i < 2; i++) {
      const at = toProblem(feed)
      feed = advance(settleProblem(at, at.view, right, ctx).feed, drawing, ctx)
    }
    expect(feed.view).toMatchObject({ kind: 'summary', summary: { items: 2 } })
    const again = openAgain(feed, drawing, ctx)
    expect(again.session.plan).toEqual(plan)
    expect(again.session.items).toHaveLength(0)
  })

  it('shows the summary when the student leaves early', () => {
    const at = toProblem(open())
    const { feed } = settleProblem(at, at.view, right, ctx)
    expect(closeFeed(feed, true, ctx).view.kind).toBe('summary')
  })
})
