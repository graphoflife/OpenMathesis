/**
 * calc.diff.tangent (theory.md sections 3 and 7): five levels.
 * 1. The slope m = f'(a) of the tangent to a polynomial.
 * 2. Its y-intercept q = f(a) − m·a.
 * 3. The whole tangent y = m·x + q (the term after a printed "y =").
 * 4. The tangent to c/x or c·√x.
 * 5. Where the tangent meets the x-axis (its zero, a number).
 */
import { E, R, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  eqM,
  ex,
  exprBug,
  fAt,
  fPrime,
  fx,
  nonzero,
  num,
  numberBugs,
  over,
  put,
  said,
  scaled,
  sum,
  x,
  xPow,
  type M,
} from './notation.ts'

/** A polynomial c0 + c1·x + c2·x² + c3·x³, c/x or c·√x. */
export type TFn =
  | { readonly kind: 'poly'; readonly co: readonly number[] }
  | { readonly kind: 'recip'; readonly c: number }
  | { readonly kind: 'root'; readonly c: number }

export interface TangentData {
  readonly form: 'slope' | 'intercept' | 'line' | 'zero'
  readonly fn: TFn
  readonly a: number
}

type Stage = 'slope' | 'intercept' | 'line' | 'special' | 'zero'

interface TangentLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TangentLevel[] = [
  {
    b: -1.1,
    stage: 'slope',
    names: localized(
      'Die Steigung der Tangente',
      'La pente de la tangente',
      'La pendenza della tangente',
      'The slope of the tangent',
      'La pendenza da la tangenta',
    ),
  },
  {
    b: -0.5,
    stage: 'intercept',
    names: localized(
      'Der y-Achsenabschnitt',
      'L’ordonnée à l’origine',
      'L’intercetta',
      'The y-intercept',
      'Il segment da l’axa y',
    ),
  },
  {
    b: 0.1,
    stage: 'line',
    names: localized(
      'Die Tangentengleichung',
      'L’équation de la tangente',
      'L’equazione della tangente',
      'The equation of the tangent',
      'L’equaziun da la tangenta',
    ),
  },
  {
    b: 0.7,
    stage: 'special',
    names: localized(
      'Tangenten an 1/x und √x',
      'Tangentes à 1/x et √x',
      'Tangenti a 1/x e √x',
      'Tangents to 1/x and √x',
      'Tangentas a 1/x e √x',
    ),
  },
  {
    b: 1.2,
    stage: 'zero',
    names: localized(
      'Die Nullstelle der Tangente',
      'Le zéro de la tangente',
      'Lo zero della tangente',
      'The zero of the tangent',
      'Il punct zero da la tangenta',
    ),
  },
]

export const TANGENT_TAG = {
  slopeIsValue: 'calc.diff.tangent.slope-is-value',
  qIsValue: 'calc.diff.tangent.q-is-value',
  noIntercept: 'calc.diff.tangent.no-intercept',
  pointForm: 'calc.diff.tangent.point-form-no-value',
} as const

const K = 'calc.diff.tangent'

// Mathematics ----------------------------------------------------------------------------

export function fExpr(fn: TFn): Expr {
  switch (fn.kind) {
    case 'poly':
      return sum([...fn.co.keys()].reverse().map((n) => scaled(fn.co[n]!, xPow(n))))
    case 'recip':
      return over(fn.c, x)!
    case 'root':
      return scaled(fn.c, E.fn('sqrt', x))!
  }
}

export function dExpr(fn: TFn): Expr {
  switch (fn.kind) {
    case 'poly':
      return sum(
        [...fn.co.keys()]
          .reverse()
          .filter((n) => n > 0)
          .map((n) => scaled(n * fn.co[n]!, xPow(n - 1))),
      )
    case 'recip':
      return over(-fn.c, E.pow(x, E.num(2)))!
    case 'root':
      return over(rat(fn.c, 2), E.fn('sqrt', x))!
  }
}

const sqrtInt = (a: number) => Math.round(Math.sqrt(a))

export function fValue(fn: TFn, a: number): Rational {
  switch (fn.kind) {
    case 'poly':
      return fn.co.reduce((s, c, n) => R.add(s, rat(c * a ** n)), rat(0))
    case 'recip':
      return rat(fn.c, a)
    case 'root':
      return rat(fn.c * sqrtInt(a))
  }
}

export function slopeOf(fn: TFn, a: number): Rational {
  switch (fn.kind) {
    case 'poly':
      return fn.co.reduce((s, c, n) => (n === 0 ? s : R.add(s, rat(n * c * a ** (n - 1)))), rat(0))
    case 'recip':
      return rat(-fn.c, a * a)
    case 'root':
      return rat(fn.c, 2 * sqrtInt(a))
  }
}

const interceptOf = (fn: TFn, a: number): Rational =>
  R.sub(fValue(fn, a), R.mul(slopeOf(fn, a), rat(a)))

/** m·x + q as an expression. */
export const lineExpr = (m: Rational, q: Rational): Expr => sum([scaled(m, x), scaled(q)])

const zeroOf = (d: TangentData): Rational =>
  R.sub(rat(d.a), R.div(fValue(d.fn, d.a), slopeOf(d.fn, d.a)))

function answerOf(d: TangentData): AnswerSpec {
  const m = slopeOf(d.fn, d.a)
  switch (d.form) {
    case 'slope':
      return { kind: 'number', value: m }
    case 'intercept':
      return { kind: 'number', value: interceptOf(d.fn, d.a) }
    case 'line':
      return { kind: 'expression', value: lineExpr(m, interceptOf(d.fn, d.a)) }
    case 'zero':
      return { kind: 'number', value: zeroOf(d) }
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function bugsOf(d: TangentData): BugDef[] {
  const fa = fValue(d.fn, d.a)
  const m = slopeOf(d.fn, d.a)
  const a = rat(d.a)
  switch (d.form) {
    case 'slope':
      return numberBugs(m, undefined, [{ tag: TANGENT_TAG.slopeIsValue, value: fa }])
    case 'intercept':
      return numberBugs(interceptOf(d.fn, d.a), undefined, [
        { tag: TANGENT_TAG.slopeIsValue, value: R.sub(fa, R.mul(fa, a)) },
        { tag: TANGENT_TAG.qIsValue, value: fa },
        { tag: TANGENT_TAG.pointForm, value: R.neg(R.mul(m, a)) },
      ])
    case 'line':
      return distinctBugs({ kind: 'expression', value: lineExpr(m, interceptOf(d.fn, d.a)) }, [
        exprBug(TANGENT_TAG.slopeIsValue, lineExpr(fa, R.sub(fa, R.mul(fa, a)))),
        exprBug(TANGENT_TAG.qIsValue, lineExpr(m, fa)),
        exprBug(TANGENT_TAG.noIntercept, lineExpr(m, rat(0))),
        exprBug(TANGENT_TAG.pointForm, lineExpr(m, R.neg(R.mul(m, a)))),
      ])
    case 'zero':
      // The zero of the line with slope f(a) through the point: a − 1; of m·(x − a): a.
      return numberBugs(zeroOf(d), undefined, [
        { tag: TANGENT_TAG.slopeIsValue, value: fa.n === 0 ? undefined : R.sub(a, rat(1)) },
        { tag: TANGENT_TAG.pointForm, value: a },
      ])
  }
}

// Generation -----------------------------------------------------------------------------

function quadratic(rng: Rng): TFn {
  return { kind: 'poly', co: [rng.int(-6, 6), rng.int(-5, 5), nonzero(rng, 3)] }
}

function cubic(rng: Rng): TFn {
  return { kind: 'poly', co: [rng.int(-4, 4), rng.int(-4, 4), 0, rng.pick([1, -1])] }
}

function candidate(level: TangentLevel, rng: Rng): TangentData {
  const a = rng.pick([-3, -2, -1, 1, 2, 3, 4])
  switch (level.stage) {
    case 'slope':
    case 'intercept':
      return { form: level.stage, fn: quadratic(rng), a }
    case 'line':
      return { form: 'line', fn: rng.chance(0.7) ? quadratic(rng) : cubic(rng), a }
    case 'special':
      return rng.chance(0.5)
        ? {
            form: 'line',
            fn: { kind: 'recip', c: nonzero(rng, 6) },
            a: rng.pick([1, 2, 3, -1, -2]),
          }
        : { form: 'line', fn: { kind: 'root', c: rng.pick([1, 2, 4, 6]) }, a: rng.pick([1, 4, 9]) }
    case 'zero':
      return { form: 'zero', fn: quadratic(rng), a }
  }
}

const isTerminating = (den: number): boolean => {
  let n = den
  while (n % 2 === 0) n /= 2
  while (n % 5 === 0) n /= 5
  return n === 1
}

function problems(d: TangentData, level: TangentLevel): string[] {
  const out: string[] = []
  const special = d.fn.kind !== 'poly'
  const formAt: Record<Stage, TangentData['form']> = {
    slope: 'slope',
    intercept: 'intercept',
    line: 'line',
    special: 'line',
    zero: 'zero',
  }
  if (d.form !== formAt[level.stage]) out.push(`form ${d.form} not at this level`)
  if ((level.stage === 'special') !== special) out.push('1/x and √x only at the special level')
  if (d.a === 0) out.push('a ≠ 0 (q would be f(a))')
  if (d.fn.kind === 'root' && sqrtInt(d.a) ** 2 !== d.a) out.push('a a square number')
  if (d.fn.kind === 'poly') {
    if (d.a < -3 || d.a > 4) out.push('a from −3 to 4')
    if (Math.abs(fValue(d.fn, d.a).n) > 60) out.push('|f(a)| ≤ 60')
  }
  const m = slopeOf(d.fn, d.a)
  if (d.form === 'zero') {
    if (m.n === 0) out.push('slope not 0')
    else if (fValue(d.fn, d.a).n === 0) out.push('f(a) ≠ 0')
    else if (!isTerminating(zeroOf(d).d)) out.push('zero a terminating decimal')
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, TangentData>> = {
  slope: { form: 'slope', fn: { kind: 'poly', co: [0, 1, 1] }, a: 2 },
  intercept: { form: 'intercept', fn: { kind: 'poly', co: [0, 1, 1] }, a: 2 },
  line: { form: 'line', fn: { kind: 'poly', co: [0, 1, 1] }, a: 2 },
  special: { form: 'line', fn: { kind: 'recip', c: 1 }, a: 2 },
  zero: { form: 'zero', fn: { kind: 'poly', co: [0, 0, 1] }, a: 3 },
}

// Texts ----------------------------------------------------------------------------------

const y = E.v('y')

function render(d: TangentData, t: Toolkit): Prompt {
  const args = {
    f: said(eqM(ex(t, fx), ex(t, fExpr(d.fn)))),
    a: d.a,
    p: said(point(t, d)),
  }
  switch (d.form) {
    case 'slope':
      return {
        ...t.say(`${K}.prompt.slope`, args),
        input: { kind: 'number', keypad: 'signed', before: `$m =$` },
      }
    case 'intercept':
      return {
        ...t.say(`${K}.prompt.intercept`, args),
        details: t.say(`${K}.details.intercept`),
        input: { kind: 'number', keypad: 'signed', before: `$q =$` },
      }
    case 'line':
      return {
        ...t.say(`${K}.prompt.line`, args),
        input: { kind: 'expression', variables: ['x'], before: `$y =$` },
      }
    case 'zero':
      return {
        ...t.say(`${K}.prompt.zero`, args),
        input: { kind: 'number', keypad: 'signed', before: `$x =$` },
      }
  }
}

/** The point (a | f(a)) as M. */
function point(t: Toolkit, d: TangentData): M {
  const px = E.num(d.a)
  const py = num(fValue(d.fn, d.a))
  return {
    tex: `\\left(${t.latex(px)} \\mid ${t.latex(py)}\\right)`,
    sp: t.say(`${K}.sp.point`, { x: t.speak(px), y: t.speak(py) }).spoken,
  }
}

function explain(d: TangentData, t: Toolkit): Step[] {
  const a = E.num(d.a)
  const fa = fValue(d.fn, d.a)
  const m = slopeOf(d.fn, d.a)
  const q = interceptOf(d.fn, d.a)
  const steps: Step[] = []
  if (d.form !== 'slope') {
    steps.push({
      ...t.say(`${K}.step.value`, { a: d.a }),
      math: chain(t, [fAt(t, a), put(fExpr(d.fn), a), num(fa)]).tex,
    })
  }
  steps.push({
    ...t.say(`${K}.step.derivative`),
    math: eqM(fPrime(t), ex(t, dExpr(d.fn))).tex,
  })
  steps.push({
    ...t.say(`${K}.step.slope`, { a: d.a }),
    math: `m = ${chain(t, [fPrime(t, a), put(dExpr(d.fn), a), num(m)]).tex}`,
  })
  if (d.form === 'slope') return steps
  const aShown = d.a < 0 ? E.group(a) : a
  const mShown = m.d === 1 && m.n >= 0 ? num(m) : E.group(num(m))
  steps.push({
    ...t.say(`${K}.step.intercept`),
    math: `q = ${
      chain(t, [
        E.sub(fAt(t, a), E.mul(E.v('m'), aShown)),
        E.sub(num(fa), E.mul(mShown, aShown)),
        num(q),
      ]).tex
    }`,
  })
  if (d.form === 'intercept') return steps
  const line = lineExpr(m, q)
  steps.push({ ...t.say(`${K}.step.line`), math: t.latex(E.eq(y, line)) })
  if (d.form === 'line') {
    steps.push(t.say(`${K}.step.check`, { a: d.a, fa: said(ex(t, num(fa))) }))
    // The last step shows the answer.
    steps.push(t.say('common.result', { result: E.eq(y, line) }))
    return steps
  }
  steps.push({
    ...t.say(`${K}.step.zero`),
    math: `${t.latex(E.eq(E.num(0), line))} \\quad\\Rightarrow\\quad x = ${t.latex(E.num(zeroOf(d)))}`,
  })
  return steps
}

function hints(d: TangentData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'slope':
      return [t.say(`${K}.hint.slope`), t.say(`${K}.hint.derive-first`)]
    case 'intercept':
      return [t.say(`${K}.hint.point`), t.say(`${K}.hint.intercept`)]
    case 'line':
      return [t.say(`${K}.hint.three-steps`), t.say(`${K}.hint.intercept`)]
    case 'zero':
      return [t.say(`${K}.hint.three-steps`), t.say(`${K}.hint.zero`)]
  }
}

function feedback(tag: string, d: TangentData, t: Toolkit): Said | undefined {
  const args = {
    a: d.a,
    fa: said(ex(t, num(fValue(d.fn, d.a)))),
    m: said(ex(t, num(slopeOf(d.fn, d.a)))),
  }
  switch (tag) {
    case TANGENT_TAG.slopeIsValue:
      return t.say(`${K}.feedback.slope-is-value`, args)
    case TANGENT_TAG.qIsValue:
      return t.say(`${K}.feedback.q-is-value`, args)
    case TANGENT_TAG.noIntercept:
      return t.say(`${K}.feedback.no-intercept`, args)
    case TANGENT_TAG.pointForm:
      return t.say(`${K}.feedback.point-form-no-value`, args)
    default:
      return undefined
  }
}

export const calcDiffTangentGenerator = defineGenerator({
  id: 'calc.diff.tangent.basic',
  skill: 'calc.diff.tangent',
  levels: LEVELS,
  generate(level, rng): TangentData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** The note's example: f(x) = x² + x at a = 2, y = 5x − 4. */
export const TANGENT_EXAMPLE: TangentData = FALLBACK.line
export const RECIP_TANGENT: TangentData = FALLBACK.special
