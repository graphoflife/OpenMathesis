import { describe, expect, it } from 'vitest'
import { buildCurriculum } from './curriculum.ts'
import { CURRICULUM_INPUT, DAY, attempt, ctxAt, rng } from './fixture.test-util.ts'
import { newLearner, recordAttempt } from './learner.ts'
import { afterAttempt, attemptAt, nextItem, startSession, testOut } from './scheduler/index.ts'
import { EMPTY_SKILL, pTop } from './model.ts'
import type { Choice, LearnerState, SessionState } from './types.ts'

// PLAN.md 18 B: theory whenever something is new, whichever rule serves the skill.
const CURRICULUM = buildCurriculum({ ...CURRICULUM_INPUT, lessons: ['a', 'b', 'c', 'f'] })
const ctx = ctxAt(DAY, 2)

/** The first item of every skill in a session where everything is answered right. */
function firstItems(learner: LearnerState, count = 40): Map<string, Choice> {
  const r = rng('lessons')
  let session: SessionState = startSession(CURRICULUM, learner, { mode: 'endless' }, ctx)
  let l = learner
  const first = new Map<string, Choice>()
  for (let i = 0; i < count; i++) {
    const c = ctxAt(DAY, 2, i)
    const choice = nextItem(CURRICULUM, l, session, c, r)
    if (!choice) break
    if (!first.has(choice.skill)) first.set(choice.skill, choice)
    const fact = choice.fact?.reason === 'new' ? `card${i}` : choice.fact?.fact
    const a = attempt(
      choice.skill,
      'first',
      {
        generator: choice.generator,
        level: choice.level,
        ...(fact !== undefined ? { fact } : {}),
      },
      c,
    )
    const out = recordAttempt(CURRICULUM, l, a, c)
    l = out.learner
    session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
  }
  return first
}

describe('the lesson before a skill (phase 18 B)', () => {
  it('marks the first item of every skill with a lesson; a full one starts easy and guided', () => {
    const first = firstItems(newLearner(CURRICULUM, ctx))
    expect(first.size).toBeGreaterThan(1)
    for (const [skill, choice] of first) {
      if (!CURRICULUM.skills.get(skill)!.lesson) {
        expect(choice.lesson).toBeUndefined()
        continue
      }
      expect(choice.lesson, skill).toBeDefined()
      if (choice.lesson === 'full') {
        expect(choice.level, skill).toBe(0)
        expect(choice.guided, skill).toBe(true)
      }
    }
    // Skills above what the school year makes likely get the whole lesson.
    expect([...first.values()].some((c) => c.lesson === 'full')).toBe(true)
  })

  it('gives a learner already close to the skill the short lesson, at its own level', () => {
    let learner = newLearner(CURRICULUM, ctx)
    // Calibration-like evidence on f: strong, but no practice in the feed yet.
    learner = {
      ...learner,
      skills: { ...learner.skills, f: { ...EMPTY_SKILL, theta: 4, n: 3 } },
    }
    const first = firstItems(learner, 60)
    const f = first.get('f')
    expect(f?.lesson).toBe('short')
    expect(f?.guided).toBeUndefined()
  })

  it('never marks an item of a skill already practised', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const once = firstItems(learner, 1)
    const [skill] = [...once.keys()]
    const r = rng('again')
    let session = startSession(CURRICULUM, learner, { mode: 'endless', skills: [skill!] }, ctx)
    const c = nextItem(CURRICULUM, learner, session, ctx, r)!
    const a = attempt(c.skill, 'first', { generator: c.generator, level: c.level }, ctx)
    const out = recordAttempt(CURRICULUM, learner, a, ctx)
    session = afterAttempt(CURRICULUM, session, c, a, out.s).session
    const next = nextItem(CURRICULUM, out.learner, session, ctxAt(DAY, 2, 1), r)!
    expect(next.lesson).toBeUndefined()
  })
})

describe('a check before building on the prior (phase 18 A)', () => {
  it('asks a prerequisite known from the prior alone once, recorded like a level-check answer', () => {
    // Year 4 and never placed: a, b and c count as known from the school year alone.
    const c4 = ctxAt(DAY, 4)
    let learner = newLearner(CURRICULUM, c4)
    const r = rng('check')
    let session = startSession(CURRICULUM, learner, { mode: 'endless' }, c4)
    const checks: string[] = []
    for (let i = 0; i < 30; i++) {
      const c = ctxAt(DAY, 4, i)
      const choice = nextItem(CURRICULUM, learner, session, c, r)
      if (!choice) break
      const a = attemptAt(
        choice,
        attempt(choice.skill, 'first', { generator: choice.generator, level: choice.level }, c),
      )
      if (choice.reason === 'check') {
        checks.push(choice.skill)
        expect(choice.lesson).toBeUndefined()
        expect(a.check).toBe(true)
      }
      const out = recordAttempt(CURRICULUM, learner, a, c)
      // A check is evidence, not practice.
      if (choice.reason === 'check') {
        expect(out.learner.skills[choice.skill]?.practice ?? 0).toBe(
          learner.skills[choice.skill]?.practice ?? 0,
        )
      }
      learner = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    expect(checks.length).toBeGreaterThan(0)
    // Each prerequisite is checked once: the answer is its own evidence afterwards.
    expect(new Set(checks).size).toBe(checks.length)
  })
})

describe('test-out after "Kenne ich schon" (phase 18 A)', () => {
  const run = (right: boolean) => {
    const c3 = ctxAt(DAY, 3)
    let learner = newLearner(CURRICULUM, c3)
    let session = testOut(startSession(CURRICULUM, learner, { mode: 'endless' }, c3), 'd')
    const served: Choice[] = []
    for (let i = 0; i < 3; i++) {
      const c = ctxAt(DAY, 3, i)
      const choice = nextItem(CURRICULUM, learner, session, c, rng(`out-${i}`))!
      served.push(choice)
      const a = attemptAt(
        choice,
        attempt(
          choice.skill,
          right ? 'first' : 'missed',
          { generator: choice.generator, level: choice.level },
          c,
        ),
      )
      const out = recordAttempt(CURRICULUM, learner, a, c)
      learner = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    return { served, learner, session }
  }

  it('asks the skill at its top level, as checks, and then moves on', () => {
    const { served, learner, session } = run(true)
    const top = CURRICULUM.generators.get(served[0]!.generator)!.levels.length - 1
    expect(served.slice(0, 2).map((c) => [c.skill, c.reason, c.level])).toEqual([
      ['d', 'check', top],
      ['d', 'check', CURRICULUM.generators.get(served[1]!.generator)!.levels.length - 1],
    ])
    expect(served[2]!.reason).not.toBe('check')
    expect(session.testOut).toBeUndefined()
    expect(pTop(CURRICULUM, learner, 'd', ctxAt(DAY, 3))).toBeGreaterThan(0.75)
  })

  it('ends at the first miss', () => {
    const { served, session } = run(false)
    expect(served[0]!.reason).toBe('check')
    expect(served[1]!.reason === 'check' && served[1]!.skill === 'd').toBe(false)
    expect(session.testOut).toBeUndefined()
  })
})
