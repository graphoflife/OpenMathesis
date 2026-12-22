import { describe, expect, it } from 'vitest'
import { buildCurriculum } from '../curriculum.ts'
import { attempt, ctxAt, CURRICULUM, CURRICULUM_INPUT, DAY } from '../fixture.test-util.ts'
import { newLearner } from '../learner.ts'
import { recordAttempt } from '../record.ts'
import { afterAttempt } from './after.ts'
import { answerItem, scriptedChoice } from './answer.ts'
import { nextItem } from './next.ts'
import { startSession } from './session.ts'
import { createRng } from '@openmathesis/core'

const ctx = ctxAt(DAY, 2)

describe('one answered item as one step (phase 18 E)', () => {
  it('is recordAttempt and afterAttempt in one', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const session = startSession(CURRICULUM, learner, { mode: 'endless' }, ctx)
    const choice = nextItem(CURRICULUM, learner, session, ctx, createRng('answer'))!
    const a = attempt(choice.skill, 'first', { generator: choice.generator, level: choice.level })
    const step = answerItem(CURRICULUM, learner, session, choice, a, ctx)
    const out = recordAttempt(CURRICULUM, learner, a, ctx)
    expect(step.learner).toEqual(out.learner)
    expect(step.session).toEqual(afterAttempt(CURRICULUM, session, choice, a, out.s).session)
  })

  it('marks the answer to a check as evidence', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const session = startSession(CURRICULUM, learner, { mode: 'endless' }, ctx)
    const choice = {
      ...nextItem(CURRICULUM, learner, session, ctx, createRng('c'))!,
      reason: 'check' as const,
    }
    const a = attempt(choice.skill, 'first', { generator: choice.generator, level: choice.level })
    expect(answerItem(CURRICULUM, learner, session, choice, a, ctx).attempt.evidence).toBe('check')
  })
})

describe('a playlist item as a choice (phase 18 E)', () => {
  it('keeps the fixed level, predicts its success and asks for the lesson first', () => {
    const withLesson = buildCurriculum({ ...CURRICULUM_INPUT, lessons: ['b'] })
    const learner = newLearner(withLesson, ctx)
    const item = { skill: 'b', generator: withLesson.skills.get('b')!.generators[0]!, level: 1 }
    const choice = scriptedChoice(withLesson, learner, item, ctx)
    expect(choice).toMatchObject({ ...item, reason: 'script', lesson: 'full' })
    expect(choice.p).toBeGreaterThan(0)
    expect(choice.p).toBeLessThan(1)
  })
})
