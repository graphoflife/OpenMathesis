import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { LOCALES, NOTATION, rat, toText } from '@openmathesis/core'
import { loadCatalog } from '../i18n/catalogs.ts'
import { createTranslator } from '../i18n/translator.ts'
import { describeResult } from './display.ts'
import { sample, valueAt } from './plot.ts'
import { evaluateLine, evaluateSheet, normalizeLine, type LineResult } from './evaluate.ts'

await Promise.all(LOCALES.map(loadCatalog))

const de = NOTATION['de-CH']

function termText(result: LineResult): string {
  if (result.kind !== 'term') throw new Error(`not a term: ${result.kind}`)
  return toText(result.expr, de)
}

describe('evaluateLine', () => {
  it('computes exactly, with fractions', () => {
    expect(evaluateLine('3/4 + 1/6')).toEqual({
      kind: 'number',
      value: rat(11, 12),
      decimal: false,
    })
    expect(evaluateLine('12 : 4 · 3')).toEqual({ kind: 'number', value: rat(9), decimal: false })
    expect(evaluateLine('12 / 4 * 3')).toEqual({ kind: 'number', value: rat(9), decimal: false })
    expect(evaluateLine('-3^2')).toMatchObject({ value: rat(-9) })
    expect(evaluateLine('(-3)²')).toMatchObject({ value: rat(9) })
  })

  it('notes when a line is written with decimals', () => {
    expect(evaluateLine('0.1 + 0.2')).toEqual({ kind: 'number', value: rat(3, 10), decimal: true })
    expect(evaluateLine('2,5 · 4')).toEqual({ kind: 'number', value: rat(10), decimal: true })
  })

  it('ignores a trailing equals sign and reads mixed numbers', () => {
    expect(evaluateLine('3/4 + 1/6 =')).toMatchObject({ kind: 'number', value: rat(11, 12) })
    expect(evaluateLine('2 3/4 + 1/4')).toMatchObject({ kind: 'number', value: rat(3) })
    expect(normalizeLine('2 3/4 =  ')).toBe('2\\frac{3}{4}')
    // Not a proper fraction: left as it is, and then not readable.
    expect(normalizeLine('2 5/4')).toBe('2 5/4')
  })

  it('collects terms', () => {
    expect(termText(evaluateLine('3x + 2 - x + 5'))).toBe('2x + 7')
    expect(termText(evaluateLine('(a + b)²'))).toBe('a² + 2ab + b²')
    expect(termText(evaluateLine('0.5x + 0.25x'))).toBe('0.75x')
    // Letters that cancel leave a number.
    expect(evaluateLine('x - x + 3')).toEqual({ kind: 'number', value: rat(3), decimal: false })
  })

  it('solves linear equations in one letter', () => {
    expect(evaluateLine('2x + 3 = 11')).toEqual({
      kind: 'solution',
      variable: 'x',
      value: rat(4),
      decimal: false,
    })
    expect(evaluateLine('x + 1 = x + 2')).toEqual({ kind: 'noSolution', variable: 'x' })
    expect(evaluateLine('2(y + 1) = 2y + 2')).toEqual({ kind: 'allNumbers', variable: 'y' })
    expect(evaluateLine('x = x')).toEqual({ kind: 'allNumbers', variable: 'x' })
  })

  it('says calmly what it cannot solve', () => {
    expect(evaluateLine('x² = 4')).toEqual({ kind: 'cannot', reason: 'cannotSolve' })
    expect(evaluateLine('1/x = 2')).toEqual({ kind: 'cannot', reason: 'cannotSolve' })
    expect(evaluateLine('x + y = 3')).toEqual({ kind: 'cannot', reason: 'manyVariables' })
    expect(evaluateLine('1/x + 1')).toEqual({ kind: 'cannot', reason: 'cannotCollect' })
    expect(evaluateLine('5 : 0')).toEqual({ kind: 'cannot', reason: 'divisionByZero' })
    expect(evaluateLine('x / (2 - 2)')).toEqual({ kind: 'cannot', reason: 'divisionByZero' })
    expect(evaluateLine('2^(1/2)')).toEqual({ kind: 'cannot', reason: 'notExact' })
  })

  it('checks statements without unknown letters', () => {
    expect(evaluateLine('3 · 4 = 12')).toMatchObject({ kind: 'statement', holds: true })
    expect(evaluateLine('3/4 + 1/6 = 10/12')).toMatchObject({
      kind: 'statement',
      holds: false,
      left: rat(11, 12),
      right: rat(5, 6),
    })
  })

  it('stores a letter alone on the left with a number on the right', () => {
    expect(evaluateLine('a = 3')).toEqual({
      kind: 'assign',
      name: 'a',
      value: rat(3),
      decimal: false,
    })
    expect(evaluateLine('b = 2 · 5 - 1/2')).toMatchObject({ kind: 'assign', value: rat(19, 2) })
    expect(evaluateLine('b = a + 1', { a: rat(2) })).toMatchObject({
      kind: 'assign',
      value: rat(3),
    })
    // A letter on both sides is an equation, not a store.
    expect(evaluateLine('a = 2a - 3')).toMatchObject({ kind: 'solution', value: rat(3) })
  })

  it('uses stored letters', () => {
    const values = { a: rat(3) }
    expect(evaluateLine('2a + 1', values)).toMatchObject({ kind: 'number', value: rat(7) })
    expect(evaluateLine('a·x = 6', values)).toMatchObject({
      kind: 'solution',
      variable: 'x',
      value: rat(2),
    })
    expect(termText(evaluateLine('a·b + b', values))).toBe('4b')
  })

  it('reads y = term in x as a function to draw (Rechenblatt v2)', () => {
    const line = evaluateLine('y = 2x + 1')
    expect(line.kind).toBe('function')
    if (line.kind !== 'function') return
    expect(toText(line.expr, de)).toBe('2x + 1')
    // Stored letters are put in, so a slider on `a` moves the graph.
    const moved = evaluateLine('y = a·x + 1', { a: rat(3) })
    expect(moved.kind === 'function' && valueAt(moved.expr, rat(2))).toEqual(rat(7))
    // A term with another free letter stays a term to collect, not a graph.
    expect(evaluateLine('y = a·x + 1').kind).not.toBe('function')
    expect(describeResult(line, 'de-CH', createTranslator('de-CH'))).toMatchObject({
      plain: 'y = 2x + 1',
      label: 'Graph',
    })
  })

  it('samples a graph with gaps where it has no value', () => {
    const line = evaluateLine('y = 1/x')
    if (line.kind !== 'function') throw new Error(line.kind)
    const points = sample(line.expr)
    expect(points).toHaveLength(161)
    expect(points[80]).toBeNull()
    expect(points[0]).toEqual([-10, -0.1])
    expect(valueAt(line.expr, rat(0))).toBeUndefined()
  })

  it('shows nothing for an unfinished line', () => {
    for (const text of ['', '   ', '3 +', '3 + ', '(3 + 4', '2^', '-', '3 ·', 'x = 2 +']) {
      const kind = evaluateLine(text).kind
      expect(kind === 'empty' || kind === 'unfinished', text).toBe(true)
    }
    // Before the right side is typed, the left side alone is shown.
    expect(termText(evaluateLine('2x + 3 = '))).toBe('2x + 3')
  })

  it('gives a hint for a line that cannot be read', () => {
    expect(evaluateLine('3 # 4')).toEqual({ kind: 'unreadable', hint: 'char', char: '#' })
    expect(evaluateLine('3 x 4')).toEqual({ kind: 'unreadable', hint: 'timesX' })
    expect(evaluateLine('3 4')).toEqual({ kind: 'unreadable', hint: 'generic' })
    expect(evaluateLine('3 + 4)')).toEqual({ kind: 'unreadable', hint: 'generic' })
    expect(evaluateLine('1234567890123456')).toEqual({ kind: 'unreadable', hint: 'tooLong' })
  })

  it('stops before a computation could take long', () => {
    const start = performance.now()
    expect(evaluateLine('1^(10^12)')).toEqual({ kind: 'cannot', reason: 'tooBig' })
    expect(evaluateLine('2^60')).toEqual({ kind: 'cannot', reason: 'tooBig' })
    expect(evaluateLine('99999999 · 99999999 · 99999999')).toEqual({
      kind: 'cannot',
      reason: 'tooBig',
    })
    expect(evaluateLine('(a+b+c+d+e+f+g+h+i+j+k+l+m)^20')).toEqual({
      kind: 'cannot',
      reason: 'tooBig',
    })
    expect(evaluateLine('(x + 1)^40')).toEqual({ kind: 'cannot', reason: 'tooBig' })
    expect(termText(evaluateLine('(x + 1)^5'))).toBe('x⁵ + 5x⁴ + 10x³ + 10x² + 5x + 1')
    expect(performance.now() - start).toBeLessThan(1000)
  })

  it('never throws and stays fast on any typed text', () => {
    const chars = fc.constantFrom(...'0123456789+-*/:^()=.,xyab ·−²'.split(''))
    fc.assert(
      fc.property(fc.array(chars, { maxLength: 24 }), (list) => {
        const start = performance.now()
        evaluateLine(list.join(''))
        return performance.now() - start < 200
      }),
      { numRuns: 500 },
    )
  })
})

describe('evaluateSheet', () => {
  it('lets later lines use letters stored above, and lists them', () => {
    const { results, variables } = evaluateSheet(['2a', 'a = 3', '2a', 'a = 5', '2a', 'b = 1/2'])
    expect(results[0]?.kind).toBe('term')
    expect(results[2]).toMatchObject({ kind: 'number', value: rat(6) })
    expect(results[4]).toMatchObject({ kind: 'number', value: rat(10) })
    expect(variables).toEqual([
      { name: 'a', value: rat(5), decimal: false, line: 3 },
      { name: 'b', value: rat(1, 2), decimal: false, line: 5 },
    ])
  })
})

describe('describeResult', () => {
  const t = createTranslator('de-CH')
  const view = (text: string, locale: 'de-CH' | 'fr-CH' = 'de-CH') =>
    describeResult(evaluateLine(text), locale, createTranslator(locale))

  it('shows a fraction with its mixed number and decimal', () => {
    expect(view('3/4 + 1')).toMatchObject({
      math: ['= \\frac{7}{4}', '= 1\\frac{3}{4}', '= 1.75'],
      plain: '7/4',
      insert: { text: '7/4', compound: true },
      tone: 'value',
    })
    expect(view('3/4 + 1/6')?.math).toEqual(['= \\frac{11}{12}', '\\approx 0.9167'])
    expect(view('1/3', 'fr-CH')?.math).toEqual(['= \\frac{1}{3}', '\\approx 0{,}3333'])
    expect(view('1/30000')?.math[1]).toBe('\\approx 0.0000333')
  })

  it('shows decimals first for a line with decimals, in the locale’s notation', () => {
    expect(view('0.5 + 0.25')).toMatchObject({ math: ['= 0.75', '= \\frac{3}{4}'], plain: '0.75' })
    expect(view('0.5 + 0.25', 'fr-CH')).toMatchObject({
      math: ['= 0{,}75', '= \\frac{3}{4}'],
      insert: { text: '0,75', compound: false },
    })
    expect(view('12000 · 3')?.math).toEqual(['= 36\\text{’}000'])
  })

  it('shows solutions, stored letters and statements', () => {
    expect(view('2x + 3 = 11')).toMatchObject({ math: ['x = 4'], plain: 'x = 4' })
    expect(view('2x = 7')?.math).toEqual(['x = \\frac{7}{2}', '= 3\\frac{1}{2}', '= 3.5'])
    expect(view('a = 3')).toMatchObject({ math: ['a = 3'], label: 'gemerkt' })
    expect(view('3 + 4 = 7')).toMatchObject({ text: 'Stimmt.', math: [] })
    expect(view('3 + 4 = 8')).toMatchObject({ text: 'Stimmt nicht:', math: ['7 \\neq 8'] })
  })

  it('says “no solution” and “every number” in words', () => {
    expect(view('x + 1 = x')?.text).toBe('Keine Lösung: Für keine Zahl $x$ stimmt die Gleichung.')
    expect(view('x + 1 = x')?.spoken).not.toContain('$')
    expect(view('2x = x + x')?.text).toContain('Jede Zahl')
  })

  it('inserts terms as text the parser reads back', () => {
    expect(view('x·x·x + x')?.insert).toEqual({ text: 'x^3 + x', compound: true })
    expect(view('2a + a')?.insert).toEqual({ text: '3a', compound: false })
  })

  it('shows nothing for an unfinished line and a calm hint otherwise', () => {
    expect(view('3 +')).toBeUndefined()
    expect(view('3 # 4')).toMatchObject({
      tone: 'hint',
      text: t('rechenblatt.hint.char', { char: '#' }),
    })
    expect(view('5 : 0')).toMatchObject({ tone: 'note', text: 'Durch 0 kann man nicht teilen.' })
  })

  it('announces results in words', () => {
    expect(view('3/4 + 1/6')?.spoken).toBe('Ergebnis: 11 Zwölftel')
    expect(view('2x + 3 = 11')?.spoken).toBe('x gleich 4')
  })
})
