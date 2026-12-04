import { describe, expect, it } from 'vitest'
import { checkAnswer, sameAnswer, type AnswerSpec, type BugAnswer } from './answer.ts'
import * as E from './expr.ts'
import { add, mul, num, v } from './expr.ts'
import { rat } from './rational.ts'

const text = (t: string) => ({ kind: 'text' as const, text: t })

describe('number answers', () => {
  const spec: AnswerSpec = { kind: 'number', value: rat(13) }
  const bugs: BugAnswer[] = [
    { tag: 'num.add20.cross.count-on-includes-start', answer: { kind: 'number', value: rat(12) } },
  ]

  it('accepts the value in any notation', () => {
    expect(checkAnswer(spec, text('13'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text(' 13.0 '))).toEqual({ verdict: 'correct' })
  })

  it('tags known misconceptions and marks the rest wrong', () => {
    expect(checkAnswer(spec, text('12'), bugs)).toEqual({
      verdict: 'bug',
      tag: 'num.add20.cross.count-on-includes-start',
    })
    expect(checkAnswer(spec, text('14'), bugs)).toEqual({ verdict: 'wrong' })
  })

  it('asks for a plain number instead of a calculation', () => {
    expect(checkAnswer(spec, text('8+5'))).toEqual({ verdict: 'wrongForm', issue: 'notSimplified' })
  })

  it('does not count unreadable input', () => {
    expect(checkAnswer(spec, text(''))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, text('1.2.3'))).toEqual({ verdict: 'unreadable' })
  })

  it('checks decimal places for money', () => {
    const money: AnswerSpec = { kind: 'number', value: rat(61, 10), places: 2 }
    expect(checkAnswer(money, text('6.10'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(money, text('6,10'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(money, text('6.1'))).toEqual({ verdict: 'wrongForm', issue: 'places' })
  })
})

describe('fraction answers', () => {
  const spec: AnswerSpec = { kind: 'fraction', value: rat(5, 12), reduced: true }
  const bugs: BugAnswer[] = [
    { tag: 'frac.add.num-and-den', answer: { kind: 'fraction', value: rat(2, 10) } },
  ]

  it('accepts boxes, plain text and LaTeX', () => {
    expect(checkAnswer(spec, { kind: 'fraction', num: '5', den: '12' })).toEqual({
      verdict: 'correct',
    })
    expect(checkAnswer(spec, text('5/12'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('\\frac{5}{12}'))).toEqual({ verdict: 'correct' })
  })

  it('asks to reduce an unreduced result', () => {
    expect(checkAnswer(spec, text('10/24'))).toEqual({ verdict: 'wrongForm', issue: 'notReduced' })
  })

  it('matches bugs by value, also unreduced', () => {
    expect(checkAnswer(spec, text('2/10'), bugs)).toEqual({
      verdict: 'bug',
      tag: 'frac.add.num-and-den',
    })
    expect(checkAnswer(spec, text('1/5'), bugs)).toEqual({
      verdict: 'bug',
      tag: 'frac.add.num-and-den',
    })
  })

  it('handles mixed numbers', () => {
    const above: AnswerSpec = {
      kind: 'fraction',
      value: rat(7, 4),
      reduced: true,
      mixed: 'require',
    }
    expect(checkAnswer(above, { kind: 'fraction', whole: '1', num: '3', den: '4' })).toEqual({
      verdict: 'correct',
    })
    expect(checkAnswer(above, text('1 3/4'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(above, text('1\\frac{3}{4}'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(above, text('7/4'))).toEqual({ verdict: 'wrongForm', issue: 'notMixed' })
    const allow: AnswerSpec = { kind: 'fraction', value: rat(7, 4), reduced: true }
    expect(checkAnswer(allow, text('7/4'))).toEqual({ verdict: 'correct' })
  })

  it('asks for a fraction when a decimal was typed', () => {
    const half: AnswerSpec = { kind: 'fraction', value: rat(1, 2) }
    expect(checkAnswer(half, text('0.5'))).toEqual({
      verdict: 'wrongForm',
      issue: 'fractionExpected',
    })
    const whole: AnswerSpec = { kind: 'fraction', value: rat(2) }
    expect(checkAnswer(whole, text('2'))).toEqual({ verdict: 'correct' })
  })
})

describe('expression answers', () => {
  const spec: AnswerSpec = {
    kind: 'expression',
    value: add(mul(num(2), v('x')), mul(num(2), v('y')), num(1)),
    collected: true,
  }
  const bugs: BugAnswer[] = [
    {
      tag: 'term.collect.minus-to-rest',
      answer: { kind: 'expression', value: add(mul(num(4), v('x')), mul(num(2), v('y')), num(1)) },
    },
  ]

  it('accepts any collected equivalent form', () => {
    expect(checkAnswer(spec, text('2x + 2y + 1'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('1 + 2y + 2x'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('2\\cdot x+2y+1'))).toEqual({ verdict: 'correct' })
  })

  it('asks to finish collecting', () => {
    expect(checkAnswer(spec, text('3x - x + 2y + 1'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notCollected',
    })
  })

  it('asks to factor out what is left', () => {
    const factored: AnswerSpec = {
      kind: 'expression',
      value: E.mul(E.num(3), E.group(E.add(E.mul(E.num(2), E.v('x')), E.num(3)))),
      factored: true,
    }
    expect(checkAnswer(factored, text('3(2x + 3)'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(factored, text('(2x + 3) * 3'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(factored, text('6x + 9'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notFactored',
    })
    const squares: AnswerSpec = {
      kind: 'expression',
      value: E.add(E.pow(E.v('x'), 2), E.num(-9)),
      factored: true,
    }
    expect(checkAnswer(squares, text('(x + 3)(x - 3)'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(squares, text('x^2 - 9'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notFactored',
    })
    const twice: AnswerSpec = {
      kind: 'expression',
      value: E.add(E.mul(E.num(4), E.v('a')), E.num(8)),
      factored: true,
    }
    expect(checkAnswer(twice, text('2(2a + 4)'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notFactored',
    })
    expect(checkAnswer(twice, text('4(a + 2)'))).toEqual({ verdict: 'correct' })
    const variable: AnswerSpec = {
      kind: 'expression',
      value: E.add(E.pow(E.v('x'), 2), E.mul(E.num(5), E.v('x'))),
      factored: true,
    }
    expect(checkAnswer(variable, text('x(x + 5)'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(variable, text('1(x^2 + 5x)'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notFactored',
    })
  })

  it('tags bugs by equivalence', () => {
    expect(checkAnswer(spec, text('4x + 2y + 1'), bugs)).toEqual({
      verdict: 'bug',
      tag: 'term.collect.minus-to-rest',
    })
    expect(checkAnswer(spec, text('2x + y'), bugs)).toEqual({ verdict: 'wrong' })
  })
})

describe('other kinds', () => {
  it('checks choices', () => {
    const spec: AnswerSpec = { kind: 'choice', count: 3, correct: 1 }
    expect(checkAnswer(spec, { kind: 'choice', index: 1 })).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, { kind: 'choice', index: 2 })).toEqual({ verdict: 'wrong' })
    expect(checkAnswer(spec, { kind: 'choice', index: 5 })).toEqual({ verdict: 'unreadable' })
  })

  it('checks division with remainder', () => {
    const spec: AnswerSpec = { kind: 'quotientRemainder', divisor: 5, quotient: 9, remainder: 2 }
    expect(checkAnswer(spec, { kind: 'quotientRemainder', quotient: '9', remainder: '2' })).toEqual(
      {
        verdict: 'correct',
      },
    )
    expect(checkAnswer(spec, text('9 R 2'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('8 R 7'))).toEqual({
      verdict: 'wrongForm',
      issue: 'remainderTooLarge',
    })
    expect(checkAnswer(spec, text('9 R 3'))).toEqual({ verdict: 'wrong' })
  })

  it('compares answer values', () => {
    expect(
      sameAnswer({ kind: 'number', value: rat(1, 2) }, { kind: 'fraction', value: rat(2, 4) }),
    ).toBe(true)
    expect(
      sameAnswer(
        { kind: 'expression', value: add(v('x'), v('x')) },
        { kind: 'expression', value: mul(num(2), v('x')) },
      ),
    ).toBe(true)
  })
})
