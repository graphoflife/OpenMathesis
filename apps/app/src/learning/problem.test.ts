import { describe, expect, it } from 'vitest'
import type { AnswerInput } from '@openmathesis/core'
import { generateInstance, type AnyGenerator } from '@openmathesis/pack-sdk'
import { GENERATORS, toolkitFor } from './packContent.ts'
import {
  checkAnswer,
  editAnswer,
  isUntried,
  misread,
  notLearned,
  readRight,
  setupProblem,
  startProblem,
  toggleHelp,
  type ProblemState,
} from './problem.ts'

/** A generator with a typed number, so a wrong answer is easy to write. */
const gen: AnyGenerator = [...GENERATORS.values()].find((g) => {
  const problem = setupOf(g).problem
  return problem.answer.kind === 'number' && problem.prompt.input.kind === 'number' && !!g.hints
})!

function setupOf(g: AnyGenerator, calibration = false) {
  const instance = generateInstance(g, 0, 'seed')
  return setupProblem(g, instance, toolkitFor(g.id, 'de-CH'), { choice: false, calibration })
}

const setup = setupOf(gen)
const start = startProblem(setup, false, 1000)
const typed = (state: ProblemState, text: string) => editAnswer(state, { kind: 'text', text })
const wrong = (state: ProblemState) => typed(state, '987654321')
/** The right answer, found by its value. */
const solution: AnswerInput = (() => {
  for (let n = 0; n <= 10_000; n++) {
    const state = checkAnswer(setup, typed(start, String(n)), false, 1000)
    if (state.feedback?.kind === 'correct') return { kind: 'text', text: String(n) }
  }
  throw new Error('no whole-number answer')
})()
const answered = (state: ProblemState) => editAnswer(state, solution)

describe('one problem, from the first look to its result', () => {
  it('counts a right first answer, with the time it took', () => {
    const over = checkAnswer(setup, answered(start), false, 5000)
    expect(over.result).toEqual({ result: 'first', hints: 0, solution: false, ms: 4000 })
  })

  it('gives a second attempt and keeps the time of the first', () => {
    const retry = checkAnswer(setup, wrong(start), false, 3000)
    expect(retry.feedback?.kind).toBe('retry')
    expect(retry.result).toBeUndefined()
    expect(isUntried(retry)).toBe(false)
    const over = checkAnswer(setup, answered(retry), false, 9000)
    expect(over.result).toMatchObject({ result: 'second', ms: 2000 })
  })

  it('reveals the steps after two misses, which is no help the student asked for', () => {
    const retry = checkAnswer(setup, wrong(start), false, 3000)
    const over = checkAnswer(setup, wrong(retry), false, 4000)
    expect(over.feedback?.kind).toBe('reveal')
    expect(over.help).toMatchObject({ open: true, steps: setup.steps.length })
    expect(over.result).toMatchObject({ result: 'missed', solution: false })
  })

  it('counts opened steps as help: a right answer is no first try', () => {
    const helped: ProblemState = { ...start, help: { open: true, hints: 1, steps: 1 } }
    const over = checkAnswer(setup, answered(helped), false, 2000)
    expect(over.result).toMatchObject({ result: 'second', solution: true, hints: 1 })
  })

  it('opens the first hint, and keeps what was seen when the help closes', () => {
    const open = toggleHelp(setup, start)
    const hints = setup.hints.length > 0 ? 1 : 0
    expect(open.help).toEqual({ open: true, hints, steps: 0 })
    expect(toggleHelp(setup, open).help).toEqual({ open: false, hints, steps: 0 })
    expect(startProblem(setup, true, 0).help.open).toBe(true)
  })

  it('asks once whether handwriting was read right, and a misread counts nothing', () => {
    const asked = checkAnswer(setup, wrong(start), true, 3000)
    expect(asked.feedback?.kind).toBe('confirmRead')
    expect(isUntried(asked)).toBe(true)
    const corrected = answered(misread(asked))
    expect(corrected.feedback).toBeUndefined()
    expect(checkAnswer(setup, corrected, true, 5000).result?.result).toBe('first')
    // Read right: it counts; and after a misread the question does not come again.
    expect(readRight(setup, asked, 3000).feedback?.kind).toBe('retry')
    expect(checkAnswer(setup, wrong(misread(asked)), true, 4000).feedback?.kind).toBe('retry')
  })

  it('takes one answer in the level check, or "Noch nicht gelernt"', () => {
    const check = setupOf(gen, true)
    const over = checkAnswer(check, wrong(start), false, 3000)
    expect(over.feedback?.kind).toBe('noted')
    expect(over.result).toMatchObject({ result: 'missed', ms: 2000 })
    expect(notLearned(check, start, 6000).result).toMatchObject({ notLearned: true, ms: 5000 })
    expect(notLearned(check, over, 6000)).toBe(over)
  })
})
