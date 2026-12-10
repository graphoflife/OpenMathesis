import { describe, expect, it } from 'vitest'
import { checkAnswer } from './answer.ts'
import { derivative, isAntiderivative } from './calculus.ts'
import { toLatex, toText, type Expr } from './expr.ts'
import { NOTATION } from './notation.ts'
import { parseExpr } from './parse.ts'
import { equivalent, evaluateFloat } from './evaluate.ts'

const de = NOTATION['de-CH']

function p(text: string): Expr {
  const r = parseExpr(text, { euler: true })
  if (!r.ok) throw new Error(`${text}: ${r.error}`)
  return r.value
}

describe('functions and constants in the parser', () => {
  it('reads function words, brackets and implicit arguments', () => {
    expect(toText(p('sin x'), de)).toBe('sin(x)')
    expect(toText(p('sin(2x)'), de)).toBe('sin(2x)')
    expect(toText(p('sin 2x'), de)).toBe('sin(2x)')
    expect(toText(p('2sin x'), de)).toBe('2 sin(x)')
    expect(toText(p('x sin x'), de)).toBe('x sin(x)')
    expect(toText(p('ln(x) + 1'), de)).toBe('ln(x) + 1')
    expect(toText(p('√x'), de)).toBe('√x')
    expect(toText(p('√(x+1)'), de)).toBe('√(x + 1)')
    expect(toText(p('|x - 1|'), de)).toBe('|x − 1|')
    expect(toText(p('2π'), de)).toBe('2π')
    expect(toText(p('e^x'), de)).toBe('e^(x)')
  })

  it('reads the LaTeX that MathLive writes', () => {
    expect(equivalent(p('\\sin\\left(x\\right)'), p('sin x'))).toBe(true)
    expect(equivalent(p('\\sqrt{x}'), p('x^{\\frac{1}{2}}'))).toBe(true)
    expect(equivalent(p('\\sqrt[3]{x}'), p('x^{\\frac{1}{3}}'))).toBe(true)
    expect(equivalent(p('\\left|x\\right|'), p('|x|'))).toBe(true)
    expect(equivalent(p('\\pi'), p('π'))).toBe(true)
    expect(equivalent(p('\\exponentialE^{x}'), p('exp(x)'))).toBe(true)
    expect(equivalent(p('\\ln x'), p('ln(x)'))).toBe(true)
  })

  it('squares the sine with sin^2(x) and sin(x)^2', () => {
    expect(equivalent(p('sin^2(x)'), p('(sin x)^2'))).toBe(true)
    expect(equivalent(p('sin(x)^2'), p('(sin x)^2'))).toBe(true)
    expect(equivalent(p('sin x^2'), p('sin(x^2)'))).toBe(true)
  })

  it('keeps e a letter unless asked', () => {
    const r = parseExpr('e^x')
    expect(r.ok && r.value.t === 'pow' && r.value.base.t).toBe('var')
  })

  it('renders LaTeX for KaTeX', () => {
    expect(toLatex(p('sin(2x)'), de)).toBe('\\sin\\left(2x\\right)')
    expect(toLatex(p('√(x+1)'), de)).toBe('\\sqrt{x + 1}')
    expect(toLatex(p('2π'), de)).toBe('2\\pi')
    expect(toLatex(p('e^x'), de)).toBe('\\mathrm{e}^{x}')
  })
})

describe('numeric equivalence', () => {
  it('knows the identities students use', () => {
    expect(equivalent(p('sin(x)^2 + cos(x)^2'), p('1'))).toBe(true)
    expect(equivalent(p('ln(x^2)'), p('2ln(x)'))).toBe(true)
    expect(equivalent(p('e^(2x)'), p('(e^x)^2'))).toBe(true)
    expect(equivalent(p('log(100x)'), p('2 + log(x)'))).toBe(true)
    expect(equivalent(p('sin(2x)'), p('2sin(x)cos(x)'))).toBe(true)
  })

  it('tells different functions apart', () => {
    expect(equivalent(p('sin(2x)'), p('2sin(x)'))).toBe(false)
    expect(equivalent(p('ln(x) + 1'), p('ln(x + 1)'))).toBe(false)
    expect(equivalent(p('e^x'), p('x^e'))).toBe(false)
  })

  it('evaluates odd roots of negatives as real numbers', () => {
    expect(evaluateFloat(p('(-8)^(1/3)'))).toBeCloseTo(-2)
    expect(evaluateFloat(p('ln(-1)'))).toBeNaN()
  })

  it('compares powers with a letter in the exponent', () => {
    expect(equivalent(p('2^n · 2'), p('2^(n+1)'))).toBe(true)
    expect(equivalent(p('2^n · 2'), p('2^(n+2)'))).toBe(false)
  })
})

describe('derivative', () => {
  const d = (text: string) => derivative(p(text), 'x')
  const dText = (text: string) => toText(d(text), de)

  it('collects polynomial derivatives', () => {
    expect(dText('x^3 - 4x^2 + 7')).toBe('3x² − 8x')
    expect(dText('5')).toBe('0')
    expect(dText('(2x + 1)^2')).toBe('8x + 4')
  })

  it('applies product, quotient and chain rule', () => {
    const cases: [string, string][] = [
      ['x sin x', 'sin x + x cos x'],
      ['sin(x)/x', '(x cos x - sin x)/x^2'],
      ['sin(3x^2)', '6x cos(3x^2)'],
      ['e^(2x)', '2e^(2x)'],
      ['ln(x^2 + 1)', '2x/(x^2 + 1)'],
      ['√x', '1/(2√x)'],
      ['tan x', '1/cos(x)^2'],
      ['2^x', '2^x ln(2)'],
      ['x^x', 'x^x (ln(x) + 1)'],
      ['arctan(2x)', '2/(1 + 4x^2)'],
      ['1/x', '-1/x^2'],
      ['log(x)', '1/(x ln(10))'],
    ]
    for (const [f, expected] of cases) expect(equivalent(d(f), p(expected)), f).toBe(true)
  })

  it('treats other letters as constants', () => {
    expect(equivalent(d('a x^2 + b x + c'), p('2a x + b'))).toBe(true)
    expect(toText(derivative(p('t^2 + x'), 't'), de)).toBe('2t')
  })

  it('tidies the result', () => {
    expect(dText('sin(3x)')).toBe('3 cos(3x)')
    expect(dText('e^x')).toBe('e^(x)')
    expect(dText('-cos(x)')).toBe('sin(x)')
  })
})

describe('isAntiderivative', () => {
  it('accepts any antiderivative, with or without a constant', () => {
    expect(isAntiderivative(p('x^3/3'), p('x^2'), 'x')).toBe(true)
    expect(isAntiderivative(p('x^3/3 + C'), p('x^2'), 'x')).toBe(true)
    expect(isAntiderivative(p('-cos(x) + 5'), p('sin x'), 'x')).toBe(true)
    expect(isAntiderivative(p('ln|x|'), p('1/x'), 'x')).toBe(true)
    expect(isAntiderivative(p('e^(2x)/2'), p('e^(2x)'), 'x')).toBe(true)
  })

  it('refuses a wrong factor or a derivative instead of an antiderivative', () => {
    expect(isAntiderivative(p('x^3'), p('x^2'), 'x')).toBe(false)
    expect(isAntiderivative(p('cos(x)'), p('sin x'), 'x')).toBe(false)
    expect(isAntiderivative(p('2x'), p('x^2'), 'x')).toBe(false)
  })
})

describe('expression answers with e', () => {
  it('reads a typed e as Euler’s number when the answer uses it', () => {
    const spec = { kind: 'expression' as const, value: p('2e^(2x)') }
    expect(checkAnswer(spec, { kind: 'text', text: '2e^(2x)' }).verdict).toBe('correct')
    expect(checkAnswer(spec, { kind: 'text', text: '2·exp(2x)' }).verdict).toBe('correct')
    expect(checkAnswer(spec, { kind: 'text', text: 'e^(2x)' }).verdict).toBe('wrong')
  })
})

describe('number answers with a tolerance', () => {
  it('accepts a result off by the tolerance, not more', () => {
    const spec = {
      kind: 'number' as const,
      value: { n: 573, d: 100 },
      places: 2,
      tolerance: { n: 1, d: 100 },
    }
    expect(checkAnswer(spec, { kind: 'text', text: '5.73' }).verdict).toBe('correct')
    expect(checkAnswer(spec, { kind: 'text', text: '5.74' }).verdict).toBe('correct')
    expect(checkAnswer(spec, { kind: 'text', text: '5.75' }).verdict).toBe('wrong')
  })
})

describe('negative fractions as text', () => {
  it('reads −(1/9) the way a negative fraction is written', () => {
    const spec = { kind: 'fraction' as const, value: { n: -1, d: 9 } }
    expect(checkAnswer(spec, { kind: 'text', text: '−(1/9)' }).verdict).toBe('correct')
    expect(checkAnswer(spec, { kind: 'text', text: '-1/9' }).verdict).toBe('correct')
    const half = { kind: 'fraction' as const, value: { n: -3, d: 2 } }
    expect(checkAnswer(half, { kind: 'text', text: '−(3/2)' }).verdict).toBe('correct')
  })
})

describe('terms defined only far from 0', () => {
  it('compares ln(x − 7) on the points where it is defined', () => {
    expect(equivalent(p('ln(x - 7)'), p('ln(x-7)'))).toBe(true)
    expect(equivalent(p('ln(2x - 14)'), p('ln(2) + ln(x - 7)'))).toBe(true)
    expect(equivalent(p('ln(x - 7)'), p('ln(x - 6)'))).toBe(false)
    expect(equivalent(p('√(x - 20)'), p('(x - 20)^(1/2)'))).toBe(true)
  })
})

describe('fromNumber', () => {
  it('reads a rounded float as the decimal it shows', async () => {
    const { fromNumber } = await import('./rational.ts')
    expect(fromNumber(Math.round(4492.93 * 100) / 100)).toEqual({ n: 449293, d: 100 })
    expect(fromNumber(-0.1 - 0.2)).toEqual({ n: -3, d: 10 })
  })
})
