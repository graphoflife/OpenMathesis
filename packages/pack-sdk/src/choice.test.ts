import { describe, expect, it } from 'vitest'
import { checkAnswer, R } from '@openmathesis/core'
import { asChoice, CHOICE_OPTIONS } from './choice.ts'
import type { Problem } from './instance.ts'
import { createToolkit } from './toolkit.ts'

const t = createToolkit('de-CH', { 'de-CH': {}, 'fr-CH': {}, 'it-CH': {}, en: {}, rm: {} })
const instance = { generator: 'g', level: 0, seed: 's', data: {} }

const sum: Problem = {
  instance,
  prompt: { text: 'Berechne $37 + 9$.', spoken: '', input: { kind: 'number' } },
  answer: { kind: 'number', value: R.rat(46) },
  bugs: [{ tag: 'num.add.no-carry', answer: { kind: 'number', value: R.rat(36) } }],
}

describe('asChoice', () => {
  it('offers four distinct options with the right one and the known mistake', () => {
    const p = asChoice(sum, t, 'a')!
    expect(p.prompt.input.kind).toBe('choice')
    const options = p.prompt.input.kind === 'choice' ? p.prompt.input.options : []
    expect(options).toHaveLength(CHOICE_OPTIONS)
    expect(new Set(options).size).toBe(CHOICE_OPTIONS)
    expect(options).toContain('46')
    expect(options).toContain('36')
    expect(p.answer.kind === 'choice' && options[p.answer.correct]).toBe('46')
  })

  it('keeps the bug tag on the mistaken option', () => {
    const p = asChoice(sum, t, 'b')!
    const options = p.prompt.input.kind === 'choice' ? p.prompt.input.options : []
    const index = options.indexOf('36')
    expect(checkAnswer(p.answer, { kind: 'choice', index }, p.bugs)).toEqual({
      verdict: 'bug',
      tag: 'num.add.no-carry',
    })
  })

  it('is deterministic for a seed and shuffles across seeds', () => {
    expect(asChoice(sum, t, 'a')).toEqual(asChoice(sum, t, 'a'))
    const positions = new Set(
      ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((s) => {
        const p = asChoice(sum, t, s)!
        return p.answer.kind === 'choice' ? p.answer.correct : -1
      }),
    )
    expect(positions.size).toBeGreaterThan(1)
  })

  it('shows fractions as math and never a negative option for a positive answer', () => {
    const frac: Problem = {
      instance,
      prompt: { text: 'Berechne.', spoken: '', input: { kind: 'fraction' } },
      answer: { kind: 'fraction', value: R.rat(1, 3), reduced: true },
      bugs: [],
    }
    const p = asChoice(frac, t, 'x')!
    const options = p.prompt.input.kind === 'choice' ? p.prompt.input.options : []
    expect(options).toContain('$\\frac{1}{3}$')
    expect(options.every((o) => !o.includes('-'))).toBe(true)
  })

  it('leaves terms and other inputs alone', () => {
    const term: Problem = {
      ...sum,
      prompt: { ...sum.prompt, input: { kind: 'expression', variables: ['x'] } },
    }
    expect(asChoice(term, t, 'a')).toBeUndefined()
  })
})
