import { describe, expect, it } from 'vitest'
import {
  answerValueOf,
  checkAnswer,
  parseCompound,
  parsePoint,
  sameAnswer,
  type AnswerSpec,
  type BugAnswer,
} from './answer.ts'
import * as E from './expr.ts'
import { add, mul, num, v } from './expr.ts'
import { parseExpr } from './parse.ts'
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

  it('reads exponents written as superscripts', () => {
    const power: AnswerSpec = { kind: 'expression', value: E.pow(E.v('a'), 7) }
    expect(checkAnswer(power, text('a⁷'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(power, text('a³ · a⁴'))).toEqual({ verdict: 'correct' })
    const negative: AnswerSpec = { kind: 'expression', value: E.pow(E.num(10), -12) }
    expect(checkAnswer(negative, text('10⁻¹²'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer({ kind: 'number', value: rat(128) }, text('2⁷'))).toEqual({
      verdict: 'wrongForm',
      issue: 'notSimplified',
    })
  })

  it('asks for one power per base', () => {
    const power: AnswerSpec = { kind: 'expression', value: E.pow(E.num(2), 7), onePower: true }
    expect(checkAnswer(power, text('2^7'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(power, text('2^{7}'))).toEqual({ verdict: 'correct' })
    for (const form of ['128', '2^3 * 2^4', '2 * 2^6', '4^3 * 2', '2^8 : 2'])
      expect(checkAnswer(power, text(form)), form).toEqual({
        verdict: 'wrongForm',
        issue: 'notOnePower',
      })
    expect(checkAnswer(power, text('2^12'))).toEqual({ verdict: 'wrong' })

    const letters: AnswerSpec = {
      kind: 'expression',
      value: E.mul(E.num(12), E.pow(E.v('a'), 5), E.v('b')),
      onePower: true,
    }
    expect(checkAnswer(letters, text('12a^5b'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(letters, text('12 b a^5'))).toEqual({ verdict: 'correct' })
    for (const form of ['3a^2 * 4a^3 b', '12a^5 b^2 : b', '12 a a^4 b'])
      expect(checkAnswer(letters, text(form)), form).toEqual({
        verdict: 'wrongForm',
        issue: 'notOnePower',
      })

    const cube: AnswerSpec = {
      kind: 'expression',
      value: E.mul(E.num(8), E.pow(E.v('x'), 3)),
      onePower: true,
    }
    expect(checkAnswer(cube, text('8x^3'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(cube, text('2^3 x^3'))).toMatchObject({ issue: 'notOnePower' })
    expect(checkAnswer(cube, text('(2x)^3'))).toMatchObject({ issue: 'notOnePower' })

    // A quotient that gives 1, and sums that stay as they are.
    const one: AnswerSpec = { kind: 'expression', value: E.num(1), onePower: true }
    expect(checkAnswer(one, text('1'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(one, text('10^0'))).toEqual({ verdict: 'correct' })
    const sum: AnswerSpec = {
      kind: 'expression',
      value: E.add(E.pow(E.v('a'), 3), E.pow(E.v('a'), 5)),
      onePower: true,
    }
    expect(checkAnswer(sum, text('a^5 + a^3'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(sum, text('a^2 a + a^5'))).toMatchObject({ issue: 'notOnePower' })

    // Negative exponents: a⁻³ is one power, 1/a³ is not (and the reverse).
    const inverse: AnswerSpec = { kind: 'expression', value: E.pow(E.v('a'), -3), onePower: true }
    expect(checkAnswer(inverse, text('a^{-3}'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(inverse, text('a^(-3)'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(inverse, text('1/a^3'))).toMatchObject({ issue: 'notOnePower' })
    expect(checkAnswer(inverse, text('a^2/a^5'))).toMatchObject({ issue: 'notOnePower' })
  })

  it('asks for scientific notation', () => {
    const big: AnswerSpec = {
      kind: 'expression',
      value: E.mul(E.num(rat(48, 10)), E.pow(E.num(10), 7)),
      scientific: true,
    }
    for (const form of ['4.8 * 10^7', '4,8 · 10^{7}', '4.8\\cdot10^{7}', '4.8 × 10⁷'])
      expect(checkAnswer(big, text(form)), form).toEqual({ verdict: 'correct' })
    for (const form of ['48000000', "48'000'000", '48 * 10^6', '0.48 * 10^8', '10^7 * 4.8'])
      expect(checkAnswer(big, text(form)), form).toEqual({
        verdict: 'wrongForm',
        issue: 'notScientific',
      })
    const small: AnswerSpec = {
      kind: 'expression',
      value: E.mul(E.num(rat(34, 10)), E.pow(E.num(10), -4)),
      scientific: true,
    }
    expect(checkAnswer(small, text('3.4 * 10^{-4}'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(small, text('0.00034'))).toMatchObject({ issue: 'notScientific' })
    expect(checkAnswer(small, text('34 * 10^{-5}'))).toMatchObject({ issue: 'notScientific' })
    const power: AnswerSpec = { kind: 'expression', value: E.pow(E.num(10), 5), scientific: true }
    expect(checkAnswer(power, text('10^5'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(power, text('1 * 10^5'))).toEqual({ verdict: 'correct' })
  })

  it('asks to write without negative exponents', () => {
    const spec: AnswerSpec = {
      kind: 'expression',
      value: E.frac(E.num(2), E.pow(E.v('x'), 3)),
      positiveExponents: true,
      onePower: true,
    }
    expect(checkAnswer(spec, text('2/x^3'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('\\frac{2}{x^{3}}'))).toEqual({ verdict: 'correct' })
    for (const form of ['2x^{-3}', '2 * x^(-3)', '2x^2 * x^{-5}'])
      expect(checkAnswer(spec, text(form)), form).toEqual({
        verdict: 'wrongForm',
        issue: 'negativeExponent',
      })
    expect(checkAnswer(spec, text('2x^2/x^5'))).toMatchObject({ issue: 'notOnePower' })
    const bug: BugAnswer = {
      tag: 'pow.negative.negative-value',
      answer: { kind: 'expression', value: E.mul(E.num(-2), E.pow(E.v('x'), 3)) },
    }
    expect(checkAnswer(spec, text('-2x^3'), [bug])).toEqual({
      verdict: 'bug',
      tag: 'pow.negative.negative-value',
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

  it('reads points typed as one string', () => {
    expect(parsePoint('(3|5)')).toEqual({ x: 3, y: 5 })
    expect(parsePoint('3|5')).toEqual({ x: 3, y: 5 })
    expect(parsePoint('(3;5)')).toEqual({ x: 3, y: 5 })
    expect(parsePoint('( -2 | 4,5 )')).toEqual({ x: -2, y: 4.5 })
    expect(parsePoint('(−2|4.5)')).toEqual({ x: -2, y: 4.5 })
    expect(parsePoint('(0,1 | 0)')).toEqual({ x: 0.1, y: 0 })
    expect(parsePoint('(3,5)')).toBeUndefined()
    expect(parsePoint('(3|5')).toBeUndefined()
    expect(parsePoint('3|5|7')).toBeUndefined()
    expect(parsePoint('(|5)')).toBeUndefined()
    expect(parsePoint('')).toBeUndefined()
  })

  it('checks points, with the swapped pair as a bug', () => {
    const spec: AnswerSpec = { kind: 'point', x: 3, y: -2.5 }
    const swapped: BugAnswer = { tag: 'swapped', answer: { kind: 'point', x: -2.5, y: 3 } }
    expect(checkAnswer(spec, { kind: 'point', x: '3', y: '-2,5' })).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, { kind: 'point', x: ' 3 ', y: '−2.5' })).toEqual({
      verdict: 'correct',
    })
    expect(checkAnswer(spec, text('(3 | -2,5)'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('3;-2.5'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, { kind: 'point', x: '-2,5', y: '3' }, [swapped])).toEqual({
      verdict: 'bug',
      tag: 'swapped',
    })
    expect(checkAnswer(spec, text('(-2,5|3)'), [swapped])).toEqual({
      verdict: 'bug',
      tag: 'swapped',
    })
    expect(checkAnswer(spec, { kind: 'point', x: '3', y: '2,5' }, [swapped])).toEqual({
      verdict: 'wrong',
    })
    expect(checkAnswer(spec, { kind: 'point', x: '3', y: '' })).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, text('(3,-2)'))).toEqual({ verdict: 'unreadable' })
    expect(answerValueOf(spec)).toEqual({ kind: 'point', x: 3, y: -2.5 })
    expect(sameAnswer({ kind: 'point', x: 1, y: 2 }, { kind: 'point', x: 1, y: 2 })).toBe(true)
    expect(sameAnswer({ kind: 'point', x: 1, y: 2 }, { kind: 'point', x: 2, y: 1 })).toBe(false)
  })

  it('reads compound quantities typed as one string', () => {
    expect(parseCompound('3 m 45 cm', ['m', 'cm'])).toEqual([3, 45])
    expect(parseCompound('3m45cm', ['m', 'cm'])).toEqual([3, 45])
    expect(parseCompound('2 h 15 min', ['h', 'min'])).toEqual([2, 15])
    expect(parseCompound('1 m 5 mm', ['m', 'mm'])).toEqual([1, 5])
    expect(parseCompound('2 kg 0,5 g', ['kg', 'g'])).toEqual([2, 0.5])
    expect(parseCompound('Fr. 3 Rp. 5', ['Fr.', 'Rp.'])).toBeUndefined()
    expect(parseCompound('3 Fr. 5 Rp.', ['Fr.', 'Rp.'])).toEqual([3, 5])
    expect(parseCompound('3 45', ['m', 'cm'])).toBeUndefined()
    expect(parseCompound('45 cm 3 m', ['m', 'cm'])).toBeUndefined()
  })

  it('checks compound answers part by part', () => {
    const spec: AnswerSpec = {
      kind: 'compound',
      parts: [
        { value: 3, unit: 'm' },
        { value: 45, unit: 'cm' },
      ],
    }
    const bug: BugAnswer = { tag: 'ten-not-hundred', answer: { kind: 'compound', values: [34, 5] } }
    expect(checkAnswer(spec, { kind: 'compound', parts: ['3', '45'] })).toEqual({
      verdict: 'correct',
    })
    expect(checkAnswer(spec, text('3 m 45 cm'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, { kind: 'compound', parts: ['2', '145'] })).toEqual({
      verdict: 'wrong',
    })
    expect(checkAnswer(spec, { kind: 'compound', parts: ['34', '5'] }, [bug])).toEqual({
      verdict: 'bug',
      tag: 'ten-not-hundred',
    })
    expect(checkAnswer(spec, { kind: 'compound', parts: ['3', ''] })).toEqual({
      verdict: 'unreadable',
    })
    expect(checkAnswer(spec, { kind: 'compound', parts: ['3'] })).toEqual({
      verdict: 'unreadable',
    })
    expect(answerValueOf(spec)).toEqual({ kind: 'compound', values: [3, 45] })
    expect(
      sameAnswer({ kind: 'compound', values: [3, 45] }, { kind: 'compound', values: [3, 45] }),
    ).toBe(true)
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

function expr(t: string): E.Expr {
  const r = parseExpr(t)
  if (!r.ok) throw new Error(t)
  return r.value
}

describe('antiderivative answers', () => {
  const spec: AnswerSpec = {
    kind: 'expression',
    value: expr('x^3/3 + 2x'),
    antiderivative: 'x',
  }
  const bugs: BugAnswer[] = [
    {
      tag: 'calc.int.forgot-divide',
      answer: { kind: 'expression', value: expr('x^3 + 2x') },
    },
  ]
  it('accepts any antiderivative, with or without + C', () => {
    expect(checkAnswer(spec, text('x^3/3 + 2x'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('1/3 x^3 + 2x + C'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('(x^3 + 6x + 7)/3'))).toEqual({ verdict: 'correct' })
  })
  it('matches bugs up to a constant too', () => {
    expect(checkAnswer(spec, text('x^3 + 2x + C'), bugs)).toMatchObject({ verdict: 'bug' })
    expect(checkAnswer(spec, text('x^2 + 2'), bugs)).toEqual({ verdict: 'wrong' })
  })
})

describe('sort answers', () => {
  const spec: AnswerSpec = { kind: 'sort', groups: [0, 1, 0, 1] }
  const bugs: BugAnswer[] = [
    { tag: 'nmg.plants.swapped-groups', answer: { kind: 'sort', groups: [1, 0, 1, 0] } },
  ]
  const sort = (groups: (number | null)[]) => ({ kind: 'sort' as const, groups })
  it('is correct when every item is in its group', () => {
    expect(checkAnswer(spec, sort([0, 1, 0, 1]))).toEqual({ verdict: 'correct' })
  })
  it('asks to place every item first, without counting a mistake', () => {
    expect(checkAnswer(spec, sort([0, null, 0, 1]))).toEqual({
      verdict: 'wrongForm',
      issue: 'incomplete',
    })
    expect(checkAnswer(spec, sort([1, null, 1, 1]))).toEqual({
      verdict: 'wrongForm',
      issue: 'incomplete',
    })
  })
  it('matches bugs and otherwise says wrong', () => {
    expect(checkAnswer(spec, sort([1, 0, 1, 0]), bugs)).toEqual({
      verdict: 'bug',
      tag: 'nmg.plants.swapped-groups',
    })
    expect(checkAnswer(spec, sort([0, 0, 0, 1]), bugs)).toEqual({ verdict: 'wrong' })
    expect(checkAnswer(spec, sort([2, 1, 0, 1]))).toEqual({ verdict: 'wrong' })
  })
  it('cannot read a malformed draft', () => {
    expect(checkAnswer(spec, sort([0, 1, 0]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, sort([0, 1, 0, 3]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, sort([0, 1, 0, -1]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, text('0 1 0 1'))).toEqual({ verdict: 'unreadable' })
  })
  it('has its value and compares values', () => {
    expect(answerValueOf(spec)).toEqual({ kind: 'sort', groups: [0, 1, 0, 1] })
    expect(sameAnswer(answerValueOf(spec), { kind: 'sort', groups: [0, 1, 0, 1] })).toBe(true)
    expect(sameAnswer(answerValueOf(spec), bugs[0]!.answer)).toBe(false)
  })
})

describe('order answers', () => {
  const spec: AnswerSpec = { kind: 'order', order: [2, 0, 3, 1] }
  const bugs: BugAnswer[] = [
    { tag: 'nmg.growth.reversed', answer: { kind: 'order', order: [1, 3, 0, 2] } },
  ]
  const order = (o: number[]) => ({ kind: 'order' as const, order: o })
  it('is correct in the right sequence', () => {
    expect(checkAnswer(spec, order([2, 0, 3, 1]))).toEqual({ verdict: 'correct' })
  })
  it('asks to place every item first', () => {
    expect(checkAnswer(spec, order([2, 0]))).toEqual({ verdict: 'wrongForm', issue: 'incomplete' })
    expect(checkAnswer(spec, order([]))).toEqual({ verdict: 'wrongForm', issue: 'incomplete' })
  })
  it('matches bugs and otherwise says wrong', () => {
    expect(checkAnswer(spec, order([1, 3, 0, 2]), bugs)).toEqual({
      verdict: 'bug',
      tag: 'nmg.growth.reversed',
    })
    expect(checkAnswer(spec, order([0, 1, 2, 3]), bugs)).toEqual({ verdict: 'wrong' })
  })
  it('cannot read repeated or unknown items', () => {
    expect(checkAnswer(spec, order([2, 2, 3, 1]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, order([2, 0, 3, 4]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, order([2, 0, 3, 1, 0]))).toEqual({ verdict: 'unreadable' })
  })
  it('has its value', () => {
    expect(answerValueOf(spec)).toEqual({ kind: 'order', order: [2, 0, 3, 1] })
    expect(sameAnswer(answerValueOf(spec), bugs[0]!.answer)).toBe(false)
  })
})

describe('text answers (typed words in a target language)', () => {
  const spec: AnswerSpec = {
    kind: 'text',
    accept: ['het huis'],
    article: { article: 'het', word: 'huis', articles: ['de', 'het'], tag: 'nl.words.article' },
  }

  it('ignores case, spaces and punctuation at the end', () => {
    expect(checkAnswer(spec, text('het huis'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('  Het   Huis. '))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(spec, text('HET HUIS!'))).toEqual({ verdict: 'correct' })
  })

  it('accepts every listed answer', () => {
    const greeting: AnswerSpec = { kind: 'text', accept: ['Goedemorgen!', 'Goede morgen!'] }
    expect(checkAnswer(greeting, text('goedemorgen'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(greeting, text('Goede morgen'))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(greeting, text('goedenavond'))).toEqual({ verdict: 'wrong' })
  })

  it('keeps apostrophes of either kind apart from the rest', () => {
    const s: AnswerSpec = { kind: 'text', accept: ['’s morgens'] }
    expect(checkAnswer(s, text("'s morgens"))).toEqual({ verdict: 'correct' })
  })

  it('names a missing or wrong article as a near miss', () => {
    const miss = {
      verdict: 'bug',
      tag: 'nl.words.article',
      article: { article: 'het', word: 'huis' },
    }
    expect(checkAnswer(spec, text('huis'))).toEqual(miss)
    expect(checkAnswer(spec, text('de huis'))).toEqual(miss)
    // Not an article of the language: wrong, not a near miss.
    expect(checkAnswer(spec, text('mooi huis'))).toEqual({ verdict: 'wrong' })
  })

  it('treats any word before the noun as an article when the language lists none', () => {
    const s: AnswerSpec = {
      kind: 'text',
      accept: ['het huis'],
      article: { article: 'het', word: 'huis', tag: 'nl.words.article' },
    }
    expect(checkAnswer(s, text('een huis'))).toMatchObject({ verdict: 'bug' })
  })

  it('accepts missing accents with a note', () => {
    const s: AnswerSpec = { kind: 'text', accept: ['één', 'een'] }
    expect(checkAnswer(s, text('een'))).toEqual({ verdict: 'correct' })
    const idea: AnswerSpec = { kind: 'text', accept: ['de ideeën'] }
    expect(checkAnswer(idea, text('de ideeen'))).toEqual({
      verdict: 'correct',
      note: { kind: 'accents', expected: 'de ideeën' },
    })
  })

  it('shows a typo in a long word instead of accepting it', () => {
    const s: AnswerSpec = { kind: 'text', accept: ['de appel'] }
    expect(checkAnswer(s, text('de apple'))).toEqual({ verdict: 'wrong' })
    const fiets: AnswerSpec = { kind: 'text', accept: ['de fiets'] }
    expect(checkAnswer(fiets, text('De fiest'))).toEqual({ verdict: 'wrong' })
    const school: AnswerSpec = { kind: 'text', accept: ['de school'] }
    // One letter off (substituted, missing, extra): a typo with the position in the typed text.
    expect(checkAnswer(school, text('de schol'))).toEqual({
      verdict: 'wrongForm',
      issue: 'typo',
      typo: { typed: 'de schol', at: 7 },
    })
    expect(checkAnswer(school, text('De sxhool.'))).toEqual({
      verdict: 'wrongForm',
      issue: 'typo',
      typo: { typed: 'De sxhool', at: 4 },
    })
    expect(checkAnswer(school, text('de schoool'))).toMatchObject({ issue: 'typo' })
    // A short word one letter off is simply wrong.
    expect(checkAnswer(spec, text('het hois'))).toEqual({ verdict: 'wrong' })
  })

  it('recognizes known wrong answers before anything else', () => {
    const bugs: BugAnswer[] = [
      { tag: 'nl.words.german', answer: { kind: 'text', text: 'das Haus' } },
    ]
    expect(checkAnswer(spec, text('Das Haus'), bugs)).toEqual({
      verdict: 'bug',
      tag: 'nl.words.german',
    })
    expect(checkAnswer(spec, text('de hond'), bugs)).toEqual({ verdict: 'wrong' })
  })

  it('cannot read an empty answer or another input', () => {
    expect(checkAnswer(spec, text('  '))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, { kind: 'choice', index: 0 })).toEqual({ verdict: 'unreadable' })
  })

  it('has the first accepted answer as its value', () => {
    expect(answerValueOf(spec)).toEqual({ kind: 'text', text: 'het huis' })
    expect(sameAnswer({ kind: 'text', text: 'Het huis.' }, answerValueOf(spec))).toBe(true)
  })
})

describe('tiles answers (a sentence from word tiles)', () => {
  // "Ik woon in Utrecht" with distractors; "in" twice to check interchangeable tiles.
  const spec: AnswerSpec = {
    kind: 'tiles',
    tiles: ['woon', 'in', 'Utrecht', 'Ik', 'wohne', 'in'],
    accept: [
      ['Ik', 'woon', 'in', 'Utrecht'],
      ['In', 'Utrecht', 'woon', 'ik'],
    ],
  }
  const tiles = (order: number[]) => ({ kind: 'tiles' as const, order })

  it('accepts the sentence', () => {
    expect(checkAnswer(spec, tiles([3, 0, 1, 2]))).toEqual({ verdict: 'correct' })
  })

  it('treats tiles with the same word as the same', () => {
    expect(checkAnswer(spec, tiles([3, 0, 5, 2]))).toEqual({ verdict: 'correct' })
  })

  it('accepts every listed order; case does not count', () => {
    const s: AnswerSpec = {
      kind: 'tiles',
      tiles: ['ga', 'morgen', 'ik', 'naar'],
      accept: [
        ['Ik', 'ga', 'morgen'],
        ['Morgen', 'ga', 'ik'],
      ],
    }
    expect(checkAnswer(s, tiles([2, 0, 1]))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(s, tiles([1, 0, 2]))).toEqual({ verdict: 'correct' })
    expect(checkAnswer(s, tiles([0, 2, 1]))).toEqual({ verdict: 'wrong' })
  })

  it('marks distractors and unfinished sentences wrong, known ones as bugs', () => {
    const bugs: BugAnswer[] = [
      {
        tag: 'nl.sentences.german-verb',
        answer: { kind: 'tiles', words: ['Ik', 'wohne', 'in', 'Utrecht'] },
      },
    ]
    expect(checkAnswer(spec, tiles([3, 4, 1, 2]), bugs)).toEqual({
      verdict: 'bug',
      tag: 'nl.sentences.german-verb',
    })
    expect(checkAnswer(spec, tiles([3, 0, 1]))).toEqual({ verdict: 'wrong' })
    expect(checkAnswer(spec, tiles([3, 0, 1, 2, 5]))).toEqual({ verdict: 'wrong' })
  })

  it('asks for tiles when none is placed', () => {
    expect(checkAnswer(spec, tiles([]))).toEqual({ verdict: 'wrongForm', issue: 'noTiles' })
  })

  it('cannot read a tile used twice or out of range', () => {
    expect(checkAnswer(spec, tiles([3, 3]))).toEqual({ verdict: 'unreadable' })
    expect(checkAnswer(spec, tiles([6]))).toEqual({ verdict: 'unreadable' })
  })

  it('has the first accepted sentence as its value', () => {
    expect(answerValueOf(spec)).toEqual({ kind: 'tiles', words: ['Ik', 'woon', 'in', 'Utrecht'] })
  })
})
