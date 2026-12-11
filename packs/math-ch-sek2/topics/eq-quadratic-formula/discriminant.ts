/**
 * eq.quad.discriminant (theory.md sections 4 and 7): the discriminant decides the number of
 * solutions. Level 1: compute D. 2: how many solutions (none, one, two) from the normal form.
 * 3: the same with the normal form to make first or a < 0. 4: parameter for exactly one solution
 * (find c, or b > 0). 5: for which c two (or no) solutions; choose the range.
 */
import { E, R, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { formulaFeedback } from './formula.ts'
import {
  TAG,
  bracketed,
  coeffs,
  discriminant,
  discriminantCalc,
  dPlus4ac,
  dSquaredNegative,
  isZeroPoly,
  poly,
  polyExpr,
  polySub,
  x,
  xSquared,
  type Coeffs,
  type Poly,
  type Q,
} from './quad.ts'

export type DiscForm = 'compute' | 'count' | 'param-c' | 'param-b' | 'range'

/** One option of a range item: c < 9, c > 9, c ≤ 9, c = 9. */
export interface RangeOption {
  readonly rel: 'lt' | 'gt' | 'le' | 'eq'
  readonly v: number
}

export interface DiscData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: DiscForm
  /** compute and count: the equation as written. */
  readonly l: Poly
  readonly r: Poly
  /** param-c: a·x² + b·x + c; param-b: a·x² + b·x + k; range: x² + b·x + c. */
  readonly a?: number
  readonly b?: number
  readonly k?: number
  /** range: two solutions or none. */
  readonly want?: 'two' | 'none'
  readonly options?: readonly RangeOption[]
}

interface DiscLevel extends LevelDef {
  readonly stage: DiscData['stage']
}

const DISC_LEVELS: readonly DiscLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized('D berechnen', 'Calculer D', 'Calcolare D', 'Computing D', 'Quintar D'),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Wie viele Lösungen?',
      'Combien de solutions\u202f?',
      'Quante soluzioni?',
      'How many solutions?',
      'Quantas soluziuns?',
    ),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Zuerst die Normalform',
      'D’abord la forme générale',
      'Prima la forma normale',
      'Normal form first',
      'L’emprim la furma normala',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Genau eine Lösung',
      'Exactement une solution',
      'Esattamente una soluzione',
      'Exactly one solution',
      'Exactamain ina soluziun',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Für welche c?',
      'Pour quels c\u202f?',
      'Per quali c?',
      'For which c?',
      'Per tge c?',
    ),
  },
]

const COUNTS = ['none', 'one', 'two'] as const
type Count = (typeof COUNTS)[number]

const countOf = (D: Q): Count => (R.sign(D) < 0 ? 'none' : R.sign(D) === 0 ? 'one' : 'two')
const countIndex = (D: Q) => COUNTS.indexOf(countOf(D))

const studentCoeffs = (d: DiscData): Coeffs => {
  const p = polySub(d.l, d.r)
  return coeffs(p.c2, p.c1, p.c0)
}

const zeroPoly = poly(0, 0, 0)
const nonzero = (rng: Rng, max: number) => rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

// Generating -----------------------------------------------------------------------------

/** a·x² + b·x + c with D of the wanted sign; |a| ≤ 5, |b| ≤ 12, |c| ≤ 20. */
function triple(rng: Rng, want: Count, negativeA: boolean): [number, number, number] {
  const sa = negativeA ? -1 : 1
  if (want === 'one') {
    // (p·x − q)², times −1 for a < 0.
    const p = rng.weighted([
      [1, 0.6],
      [2, 0.3],
      [3, 0.1],
    ] as const)
    const q = nonzero(rng, p === 1 ? 6 : 3)
    return [sa * p * p, sa * -2 * p * q, sa * q * q]
  }
  for (let i = 0; i < 200; i++) {
    const a = sa * rng.int(1, 4)
    const b = nonzero(rng, 12)
    const c = nonzero(rng, 20)
    const D = b * b - 4 * a * c
    if (want === 'two' ? D > 0 : D < 0) return [a, b, c]
  }
  return want === 'two' ? [sa, 5, sa * -6] : [sa, 2, sa * 5]
}

function bodyOf(stage: DiscData['stage'], rng: Rng): DiscData {
  switch (stage) {
    case 1: {
      for (let i = 0; i < 100; i++) {
        const a = nonzero(rng, 5)
        const b = nonzero(rng, 12)
        const c = nonzero(rng, 20)
        // Mostly b < 0 or a·c < 0, where the signs are the hurdle.
        if (b > 0 && a * c > 0 && rng.chance(0.7)) continue
        return { stage, form: 'compute', l: poly(a, b, c), r: zeroPoly }
      }
      return { stage, form: 'compute', l: poly(1, -2, -15), r: zeroPoly }
    }
    case 2: {
      const want = rng.pick(COUNTS)
      return { stage, form: 'count', l: poly(...triple(rng, want, false)), r: zeroPoly }
    }
    case 3: {
      const want = rng.pick(COUNTS)
      const kind = rng.pick(['moved-const', 'moved-terms', 'negative'] as const)
      const [a, b, c] = triple(rng, want, kind === 'negative')
      if (kind === 'moved-const')
        return { stage, form: 'count', l: poly(a, b, 0), r: poly(0, 0, -c) }
      if (kind === 'moved-terms')
        return { stage, form: 'count', l: poly(a, 0, c), r: poly(0, -b, 0) }
      return { stage, form: 'count', l: poly(a, b, c), r: zeroPoly }
    }
    case 4: {
      if (rng.chance(0.65)) {
        // a·x² + b·x + c with b = 2a·j: c = a·j².
        const a = rng.weighted([
          [1, 0.7],
          [2, 0.2],
          [3, 0.1],
        ] as const)
        const j = nonzero(rng, a === 1 ? 10 : 4)
        return { stage, form: 'param-c', l: zeroPoly, r: zeroPoly, a, b: 2 * a * j }
      }
      const a = rng.pick([1, 4, 9])
      const k = rng.int(1, 5)
      return { stage, form: 'param-b', l: zeroPoly, r: zeroPoly, a, k: k * k }
    }
    case 5: {
      const b = 2 * nonzero(rng, 10)
      const v = (b * b) / 4
      const want = rng.chance(0.6) ? 'two' : 'none'
      const right: RangeOption['rel'] = want === 'two' ? 'lt' : 'gt'
      const other: RangeOption['rel'] = want === 'two' ? 'gt' : 'lt'
      const options: RangeOption[] = rng.shuffle([
        { rel: right, v },
        { rel: other, v },
        { rel: rng.chance(0.5) ? 'eq' : 'le', v },
        { rel: right, v: b * b },
      ])
      return { stage, form: 'range', l: zeroPoly, r: zeroPoly, b, want, options }
    }
  }
}

function discFits(d: DiscData, level: DiscLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  if (d.form === 'compute' || d.form === 'count') {
    const co = studentCoeffs(d)
    const [a, b, c] = [co.a, co.b, co.c].map(R.toNumber) as [number, number, number]
    if (a === 0 || b === 0 || c === 0) problems.push('a, b and c not 0')
    if (Math.abs(a) > 9 || Math.abs(b) > 24 || Math.abs(c) > 36) problems.push('small coefficients')
    if (level.stage === 3 && isZeroPoly(d.r) && a > 0) problems.push('normal form first or a < 0')
    if (level.stage === 2 && (!isZeroPoly(d.r) || a < 0)) problems.push('normal form, a > 0')
  }
  if (level.stage === 1 && d.form !== 'compute') problems.push('compute D')
  if ((level.stage === 2 || level.stage === 3) && d.form !== 'count') problems.push('count')
  if (level.stage === 4) {
    if (d.form === 'param-c' && (!d.a || !d.b || d.b % (2 * d.a) !== 0 || Math.abs(d.b) > 20))
      problems.push('b even, at most 20, c whole')
    if (d.form === 'param-b' && (![1, 4, 9].includes(d.a ?? 0) || !d.k))
      problems.push('a from 1, 4, 9')
    if (d.form !== 'param-c' && d.form !== 'param-b') problems.push('parameter')
  }
  if (level.stage === 5) {
    if (d.form !== 'range' || !d.b || d.b % 2 !== 0 || Math.abs(d.b) > 20)
      problems.push('b even ≤ 20')
    if ((d.options ?? []).length !== 4) problems.push('four options')
  }
  return problems
}

// Answers --------------------------------------------------------------------------------

/** c for exactly one solution: b²/(4a). */
const paramC = (d: DiscData) => rat(d.b! * d.b!, 4 * d.a!)
/** b > 0 for exactly one solution: √(4·a·k). */
const paramB = (d: DiscData) => Math.round(Math.sqrt(4 * d.a! * d.k!))

const rangeCorrect = (d: DiscData) =>
  (d.options ?? []).findIndex(
    (o) => o.v === (d.b! * d.b!) / 4 && o.rel === (d.want === 'two' ? 'lt' : 'gt'),
  )

function discAnswer(d: DiscData) {
  switch (d.form) {
    case 'compute':
      return { kind: 'number' as const, value: discriminant(studentCoeffs(d)) }
    case 'count':
      return {
        kind: 'choice' as const,
        count: 3,
        correct: countIndex(discriminant(studentCoeffs(d))),
      }
    case 'param-c':
      return { kind: 'number' as const, value: paramC(d) }
    case 'param-b':
      return { kind: 'number' as const, value: rat(paramB(d)) }
    case 'range':
      return { kind: 'choice' as const, count: 4, correct: rangeCorrect(d) }
  }
}

function discBugs(d: DiscData): BugDef[] {
  switch (d.form) {
    case 'compute': {
      const co = studentCoeffs(d)
      return distinctBugs(numberValue(discriminant(co)), [
        R.sign(co.b) < 0
          ? { tag: TAG.bSquared, answer: numberValue(dSquaredNegative(co)) }
          : undefined,
        R.sign(R.mul(co.a, co.c)) < 0
          ? { tag: TAG.minus4ac, answer: numberValue(dPlus4ac(co)) }
          : undefined,
      ])
    }
    case 'count': {
      const co = studentCoeffs(d)
      const D = discriminant(co)
      const choice = (D2: Q) => ({ kind: 'choice' as const, index: countIndex(D2) })
      const k = R.sign(d.r.c0) !== 0 && R.sign(d.r.c1) === 0 ? d.r.c0 : undefined
      return distinctBugs({ kind: 'choice', index: countIndex(D) }, [
        R.sign(D) === 0 ? { tag: TAG.zeroNone, answer: { kind: 'choice', index: 0 } } : undefined,
        R.sign(co.b) < 0 ? { tag: TAG.bSquared, answer: choice(dSquaredNegative(co)) } : undefined,
        R.sign(R.mul(co.a, co.c)) < 0
          ? { tag: TAG.minus4ac, answer: choice(dPlus4ac(co)) }
          : undefined,
        k !== undefined
          ? {
              tag: TAG.rightSide,
              answer: choice(R.sub(R.mul(co.b, co.b), R.mul(rat(4), R.mul(co.a, k)))),
            }
          : undefined,
      ])
    }
    case 'param-c':
      return distinctBugs(numberValue(paramC(d)), [
        { tag: TAG.forgot4a, answer: numberValue(d.b! * d.b!) },
      ])
    case 'param-b':
      return distinctBugs(numberValue(paramB(d)), [
        { tag: TAG.forgot4a, answer: numberValue(4 * d.a! * d.k!) },
      ])
    case 'range': {
      const index = (d.options ?? []).findIndex((o) => o.v === d.b! * d.b!)
      return distinctBugs({ kind: 'choice', index: rangeCorrect(d) }, [
        index >= 0 ? { tag: TAG.forgot4a, answer: { kind: 'choice', index } } : undefined,
      ])
    }
  }
}

// Rendering ------------------------------------------------------------------------------

const cVar = E.v('c')
const bVar = E.v('b')

/** a·x² + b·x + c with one letter for the parameter. */
function paramExpr(d: DiscData): Expr {
  const ax2 = d.a === 1 || d.a === undefined ? xSquared : E.mul(E.num(d.a), xSquared)
  if (d.form === 'param-b') return E.add(ax2, E.mul(bVar, x), E.num(d.k!))
  const b = d.b!
  const bx = Math.abs(b) === 1 ? x : E.mul(E.num(Math.abs(b)), x)
  return E.add(ax2, b < 0 ? E.neg(bx) : bx, cVar)
}

const equation = (d: DiscData) =>
  d.form === 'compute' || d.form === 'count'
    ? E.eq(polyExpr(d.l), polyExpr(d.r))
    : E.eq(paramExpr(d), E.num(0))

function optionLatex(t: Toolkit, o: RangeOption): string {
  const rel = { lt: '<', gt: '>', le: '\\le', eq: '=' }[o.rel]
  return `$${t.latex(cVar)} ${rel} ${t.latex(E.num(o.v))}$`
}

// Explaining -----------------------------------------------------------------------------

function dSteps(t: Toolkit, co: Coeffs): Step[] {
  const D = discriminant(co)
  return [
    t.say('eq.quad.formula.step.abc', { a: co.a, b: co.b, c: co.c }),
    {
      ...t.say('eq.quad.formula.step.d', { value: D }),
      math: `D = b^2 - 4ac = ${t.latex(discriminantCalc(co))} = ${t.latex(E.num(D))}`,
    },
  ]
}

function explainDisc(d: DiscData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'compute':
      return dSteps(t, studentCoeffs(d))
    case 'count': {
      const steps: Step[] = []
      const p = polySub(d.l, d.r)
      if (!isZeroPoly(d.r))
        steps.push(t.say('eq.quad.formula.step.to-zero', { eq: E.eq(polyExpr(p), E.num(0)) }))
      const co = studentCoeffs(d)
      steps.push(...dSteps(t, co))
      const D = discriminant(co)
      steps.push(t.say('eq.quad.discriminant.step.count', { count: countOf(D), d: D }))
      return steps
    }
    case 'param-c': {
      const a = d.a!
      const b = d.b!
      const value = paramC(d)
      const calc = E.sub(E.pow(bracketed(rat(b)), 2), E.mul(E.num(4 * a), cVar))
      return [
        t.say('eq.quad.discriminant.step.one-means-zero'),
        t.say('eq.quad.discriminant.step.d-param', { eq: E.eq(calc, E.num(0)) }),
        t.say('eq.quad.discriminant.step.solve-param', {
          eq: E.eq(E.mul(E.num(4 * a), cVar), E.num(b * b)),
          result: E.eq(cVar, E.num(value)),
        }),
      ]
    }
    case 'param-b': {
      const a = d.a!
      const k = d.k!
      const calc = E.sub(E.pow(bVar, 2), E.mul(E.num(4), E.num(a), E.num(k)))
      return [
        t.say('eq.quad.discriminant.step.one-means-zero'),
        t.say('eq.quad.discriminant.step.d-param', { eq: E.eq(calc, E.num(0)) }),
        t.say('eq.quad.discriminant.step.solve-b', {
          eq: E.eq(E.pow(bVar, 2), E.num(4 * a * k)),
          result: E.eq(bVar, E.num(paramB(d))),
        }),
      ]
    }
    case 'range': {
      const b = d.b!
      const v = (b * b) / 4
      const calc = E.sub(E.pow(bracketed(rat(b)), 2), E.mul(E.num(4), cVar))
      return [
        t.say('eq.quad.discriminant.step.range-d', { want: d.want!, d: calc }),
        {
          ...t.say('eq.quad.discriminant.step.range', { want: d.want!, v, b2: b * b }),
          math: optionLatex(t, { rel: d.want === 'two' ? 'lt' : 'gt', v }).slice(1, -1),
        },
      ]
    }
  }
}

function discHints(d: DiscData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'compute':
    case 'count': {
      const co = studentCoeffs(d)
      const first = !isZeroPoly(d.r)
        ? t.say('eq.quad.formula.hint.to-zero')
        : t.say('eq.quad.discriminant.hint.d')
      return [first, t.say('eq.quad.formula.hint.abc', { a: co.a, b: co.b, c: co.c })]
    }
    case 'param-c':
    case 'param-b':
      return [
        t.say('eq.quad.discriminant.hint.one'),
        t.say('eq.quad.discriminant.hint.param', { which: d.form === 'param-c' ? 'c' : 'b' }),
      ]
    case 'range':
      return [
        t.say('eq.quad.discriminant.hint.range', { want: d.want! }),
        t.say('eq.quad.discriminant.hint.range-solve', {
          d: E.sub(E.pow(bracketed(rat(d.b!)), 2), E.mul(E.num(4), cVar)),
        }),
      ]
  }
}

function discFeedback(tag: string, d: DiscData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.zeroNone:
      return t.say('eq.quad.discriminant.feedback.zero-means-none')
    case TAG.forgot4a:
      return t.say('eq.quad.discriminant.feedback.forgot-4a', {
        which: d.form === 'param-b' ? 'b' : 'c',
      })
    default: {
      const k = R.sign(d.r.c0) !== 0 && R.sign(d.r.c1) === 0 ? d.r.c0 : undefined
      return formulaFeedback(tag, studentCoeffs(d), t, false, k)
    }
  }
}

// Generator ------------------------------------------------------------------------------

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof DISC_LEVELS)[number]['stage'], DiscData>> = {
  1: {
    stage: 1,
    form: 'compute',
    l: { c2: { n: 3, d: 1 }, c1: { n: 4, d: 1 }, c0: { n: -13, d: 1 } },
    r: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
  },
  2: {
    stage: 2,
    form: 'count',
    l: { c2: { n: 1, d: 1 }, c1: { n: -6, d: 1 }, c0: { n: 9, d: 1 } },
    r: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
  },
  3: {
    stage: 3,
    form: 'count',
    l: { c2: { n: 1, d: 1 }, c1: { n: -10, d: 1 }, c0: { n: 0, d: 1 } },
    r: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: -25, d: 1 } },
  },
  4: {
    stage: 4,
    form: 'param-c',
    l: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
    r: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
    a: 1,
    b: -2,
  },
  5: {
    stage: 5,
    form: 'range',
    l: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
    r: { c2: { n: 0, d: 1 }, c1: { n: 0, d: 1 }, c0: { n: 0, d: 1 } },
    b: -16,
    want: 'two',
    options: [
      { rel: 'le', v: 64 },
      { rel: 'gt', v: 64 },
      { rel: 'lt', v: 64 },
      { rel: 'lt', v: 256 },
    ],
  },
}

export const discriminantGenerator = defineGenerator({
  id: 'eq.quad.discriminant.basic',
  skill: 'eq.quad.discriminant',
  levels: DISC_LEVELS,
  candidate: (level, rng): DiscData => bodyOf(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 100,
  check: (d, level) => discFits(d, level),
  answer: discAnswer,
  bugs: discBugs,
  render(d, t) {
    const eq = equation(d)
    switch (d.form) {
      case 'compute':
        return {
          ...t.say('eq.quad.discriminant.prompt.compute', { eq }),
          input: { kind: 'number', keypad: 'signed', before: '$D =$' },
        }
      case 'count':
        return {
          ...t.say('eq.quad.discriminant.prompt.count', { eq }),
          input: {
            kind: 'choice',
            options: COUNTS.map((c) => t.msg('eq.quad.discriminant.option', { count: c })),
          },
        }
      case 'param-c':
        return {
          ...t.say('eq.quad.discriminant.prompt.param-c', { eq, c: cVar }),
          input: { kind: 'number', keypad: 'signed', before: `${t.math(cVar)} =` },
        }
      case 'param-b':
        return {
          ...t.say('eq.quad.discriminant.prompt.param-b', { eq, b: bVar }),
          input: { kind: 'number', before: `${t.math(bVar)} =` },
        }
      case 'range':
        return {
          ...t.say('eq.quad.discriminant.prompt.range', { eq, c: cVar, want: d.want! }),
          input: { kind: 'choice', options: (d.options ?? []).map((o) => optionLatex(t, o)) },
        }
    }
  },
  explain: explainDisc,
  hints: discHints,
  feedback: discFeedback,
})
