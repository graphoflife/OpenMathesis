/**
 * calc.int.apply (theory.md sections 3 and 7, extended skill): five levels.
 * 1. Stock from a rate: a tank filling (L/min) or a path from a speed (m/s).
 * 2. Mean value of a function on [a, b], also 2/π for sin and cos.
 * 3. Volume of rotation of c·xⁿ about the x-axis (π in the answer).
 * 4. Volume of rotation of c·√x or of a line x + k.
 * 5. What ∫₀ᵀ r(t) dt means (choice), and the mean flow rate of a tank.
 */
import { E, PI, R, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  definiteM,
  ex,
  fX,
  nb,
  num,
  pib,
  polyAnti,
  polyAt,
  polyExpr,
  polyInt,
  polyMul,
  q,
  ratExpr,
  result,
  rotate,
  said,
  scaled,
  shownIndex,
  type Poly,
} from './notation.ts'

export type Ctx = 'tank' | 'path'

export type ApplyData =
  /** Stock at T from the rate r(t) and the stock s0 at 0. */
  | {
      readonly form: 'stock'
      readonly ctx: Ctx
      readonly r: Poly
      readonly T: number
      readonly s0: number
    }
  /** Mean of the polynomial p on [lo, hi]. */
  | { readonly form: 'mean'; readonly p: Poly; readonly lo: number; readonly hi: number }
  /** Mean of c·sin on [0, π] or c·cos on [0, π/2]: 2c/π. */
  | { readonly form: 'mean-trig'; readonly fn: 'sin' | 'cos'; readonly c: number }
  /** V = π∫p² on [lo, hi]. */
  | { readonly form: 'volume'; readonly p: Poly; readonly lo: number; readonly hi: number }
  /** f = c·√x on [lo, hi], lo and hi squares. */
  | { readonly form: 'volume-sqrt'; readonly c: number; readonly lo: number; readonly hi: number }
  /** What ∫₀ᵀ r dt means for a tank (choice among four, rotated). */
  | { readonly form: 'meaning'; readonly T: number; readonly rot: number }
  /** Mean flow rate of a tank on [0, T]. */
  | { readonly form: 'mean-rate'; readonly r: Poly; readonly T: number }

type Stage = 'stock' | 'mean' | 'volume' | 'volume2' | 'mixed'

interface ApplyLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly ApplyLevel[] = [
  {
    b: -1.2,
    stage: 'stock',
    names: localized(
      'Bestand aus der Änderungsrate',
      'Stock à partir du taux de variation',
      'Quantità dal tasso di variazione',
      'Stock from the rate of change',
      'Stock ord la rata da midada',
    ),
  },
  {
    b: -0.5,
    stage: 'mean',
    names: localized(
      'Mittelwert einer Funktion',
      'Valeur moyenne d’une fonction',
      'Valore medio di una funzione',
      'Mean value of a function',
      'Valur mesauna d’ina funcziun',
    ),
  },
  {
    b: 0.1,
    stage: 'volume',
    names: localized(
      'Rotationsvolumen einer Potenz',
      'Volume de révolution d’une puissance',
      'Volume di rotazione di una potenza',
      'Volume of revolution of a power',
      'Volumen da rotaziun d’ina potenza',
    ),
  },
  {
    b: 0.7,
    stage: 'volume2',
    names: localized(
      'Rotationsvolumen mit Wurzel oder Summe',
      'Volume de révolution avec racine ou somme',
      'Volume di rotazione con radice o somma',
      'Volume of revolution with a root or a sum',
      'Volumen da rotaziun cun ragisch u summa',
    ),
  },
  {
    b: 1.3,
    stage: 'mixed',
    names: localized(
      'Bedeutung und Mittelwert einer Rate',
      'Sens et moyenne d’un taux',
      'Significato e media di un tasso',
      'Meaning and mean of a rate',
      'Muntada e media d’ina rata',
    ),
  },
]

export const APPLY_TAG = {
  volumeNoPi: 'calc.int.apply.volume-no-pi',
  volumeNotSquared: 'calc.int.apply.volume-not-squared',
  volumeSquareOfIntegral: 'calc.int.apply.volume-square-of-integral',
  stockWithoutInitial: 'calc.int.apply.stock-without-initial',
  rateTimesTime: 'calc.int.apply.rate-times-time',
  meanNoDivision: 'calc.int.apply.mean-no-division',
  meanOfEndpoints: 'calc.int.apply.mean-of-endpoints',
} as const

const K = 'calc.int.apply'
const MEANINGS = ['change', 'stock', 'mean', 'rate'] as const

// The mathematics --------------------------------------------------------------------------

/** f as a polynomial for volume items with c·√x: f² = c²·x. */
const sqrtSquare = (c: number): Poly => [q(0), q(c * c)]
/** ∫ c·√x from lo to hi, lo and hi squares: (2c/3)(hi^(3/2) − lo^(3/2)). */
const sqrtInt = (c: number, lo: number, hi: number): Rational =>
  q(2 * c * (Math.sqrt(hi) ** 3 - Math.sqrt(lo) ** 3), 3)

const change = (r: Poly, T: number): Rational => polyInt(r, 0, T)

function volumeOf(d: Extract<ApplyData, { form: 'volume' | 'volume-sqrt' }>): Rational {
  return d.form === 'volume'
    ? polyInt(polyMul(d.p, d.p), d.lo, d.hi)
    : polyInt(sqrtSquare(d.c), d.lo, d.hi)
}

const piExpr = (r: Rational): Expr => scaled(r, PI)

/** A rate in t with decimal coefficients, as in a word problem: 0.3t² + 0.6t + 3. */
function rateExpr(p: Poly): Expr {
  const terms = p
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => c.n !== 0)
    .reverse()
    .map(({ c, i }) => {
      const power = i === 0 ? undefined : i === 1 ? E.v('t') : E.pow(E.v('t'), i)
      if (!power) return num(c)
      return R.eq(c, R.ONE) ? power : E.mul(num(c), power)
    })
  return terms.length === 1 ? terms[0]! : E.add(...terms)
}

function answerOf(d: ApplyData): AnswerSpec {
  switch (d.form) {
    case 'stock':
      return { kind: 'number', value: R.add(q(d.s0), change(d.r, d.T)) }
    case 'mean':
      return { kind: 'expression', value: ratExpr(R.div(polyInt(d.p, d.lo, d.hi), q(d.hi - d.lo))) }
    case 'mean-trig':
      return { kind: 'expression', value: E.frac(E.num(2 * d.c), PI) }
    case 'volume':
    case 'volume-sqrt':
      return { kind: 'expression', value: piExpr(volumeOf(d)) }
    case 'meaning':
      return { kind: 'choice', count: 4, correct: shownIndex(0, d.rot, 4) }
    case 'mean-rate':
      return { kind: 'number', value: R.div(change(d.r, d.T), q(d.T)) }
  }
}

const xv = (e: Expr) => ({ kind: 'expression' as const, value: e })

function bugsOf(d: ApplyData): BugDef[] {
  const spec = answerOf(d)
  switch (d.form) {
    case 'stock':
      return distinctBugs(numberValue(spec.kind === 'number' ? spec.value : q(0)), [
        { tag: APPLY_TAG.stockWithoutInitial, answer: numberValue(change(d.r, d.T)) },
        {
          tag: APPLY_TAG.rateTimesTime,
          answer: numberValue(R.mul(polyAt(d.r, q(d.T)), q(d.T))),
        },
      ])
    case 'mean': {
      const correct = R.div(polyInt(d.p, d.lo, d.hi), q(d.hi - d.lo))
      return distinctBugs(xv(ratExpr(correct)), [
        { tag: APPLY_TAG.meanNoDivision, answer: xv(ratExpr(polyInt(d.p, d.lo, d.hi))) },
        {
          tag: APPLY_TAG.meanOfEndpoints,
          answer: xv(ratExpr(R.div(R.add(polyAt(d.p, q(d.lo)), polyAt(d.p, q(d.hi))), q(2)))),
        },
      ])
    }
    case 'mean-trig':
      return distinctBugs(xv(E.frac(E.num(2 * d.c), PI)), [
        { tag: APPLY_TAG.meanNoDivision, answer: xv(num(d.fn === 'sin' ? 2 * d.c : d.c)) },
        { tag: APPLY_TAG.meanOfEndpoints, answer: xv(ratExpr(d.fn === 'sin' ? q(0) : q(d.c, 2))) },
      ])
    case 'volume':
    case 'volume-sqrt': {
      const V = volumeOf(d)
      const intF = d.form === 'volume' ? polyInt(d.p, d.lo, d.hi) : sqrtInt(d.c, d.lo, d.hi)
      return distinctBugs(xv(piExpr(V)), [
        { tag: APPLY_TAG.volumeNoPi, answer: xv(ratExpr(V)) },
        { tag: APPLY_TAG.volumeNotSquared, answer: xv(piExpr(intF)) },
        { tag: APPLY_TAG.volumeSquareOfIntegral, answer: xv(piExpr(R.mul(intF, intF))) },
      ])
    }
    case 'meaning':
      return [
        {
          tag: APPLY_TAG.stockWithoutInitial,
          answer: { kind: 'choice', index: shownIndex(1, d.rot, 4) },
        },
        {
          tag: APPLY_TAG.meanNoDivision,
          answer: { kind: 'choice', index: shownIndex(2, d.rot, 4) },
        },
      ]
    case 'mean-rate': {
      const correct = R.div(change(d.r, d.T), q(d.T))
      return distinctBugs(numberValue(correct), [
        { tag: APPLY_TAG.meanNoDivision, answer: numberValue(change(d.r, d.T)) },
        {
          tag: APPLY_TAG.meanOfEndpoints,
          answer: numberValue(R.div(R.add(polyAt(d.r, q(0)), polyAt(d.r, q(d.T))), q(2))),
        },
      ])
    }
  }
}

// Generation -------------------------------------------------------------------------------

/** A tank's rate 0.3m·t² + 0.2j·t + a0 (L/min): every value below has one decimal at most. */
function tankRate(rng: Rng): Poly {
  const m = rng.int(0, 3)
  const j = m === 0 ? rng.int(1, 5) : rng.int(0, 5)
  return [q(rng.int(1, 8)), q(j, 5), q(3 * m, 10)]
}

function candidate(level: ApplyLevel, rng: Rng): ApplyData {
  switch (level.stage) {
    case 'stock': {
      if (rng.chance(0.5))
        return {
          form: 'stock',
          ctx: 'tank',
          r: tankRate(rng),
          T: rng.int(2, 12),
          s0: 10 * rng.int(2, 50),
        }
      return {
        form: 'stock',
        ctx: 'path',
        r: [q(rng.int(0, 5)), q(rng.int(1, 6), 2)],
        T: rng.int(2, 20),
        s0: 5 * rng.int(0, 20),
      }
    }
    case 'mean': {
      if (rng.chance(0.25))
        return { form: 'mean-trig', fn: rng.pick(['sin', 'cos'] as const), c: rng.int(1, 5) }
      const lo = rng.int(-2, 2)
      const hi = lo + rng.pick([1, 2, 3, 4, 6])
      const a2 = rng.int(1, 3) * (rng.chance(0.7) ? 1 : -1)
      return { form: 'mean', p: [q(rng.int(-5, 5)), q(rng.int(-4, 4)), q(a2)], lo, hi }
    }
    case 'volume': {
      const n = rng.int(1, 2)
      const p: Rational[] = Array.from({ length: n + 1 }, () => q(0))
      p[n] = rng.pick([q(1), q(1), q(2), q(3), q(1, 2)])
      const lo = rng.chance(0.7) ? 0 : 1
      return { form: 'volume', p, lo, hi: lo + rng.int(1, n === 2 ? 2 : 3) }
    }
    case 'volume2': {
      if (rng.chance(0.5)) {
        const [lo, hi] = rng.pick([
          [0, 1],
          [0, 4],
          [0, 9],
          [1, 4],
          [4, 9],
          [1, 9],
        ] as const)
        return { form: 'volume-sqrt', c: rng.int(1, 3), lo, hi }
      }
      return {
        form: 'volume',
        p: [q(rng.int(1, 4)), q(rng.pick([1, 1, 2]))],
        lo: 0,
        hi: rng.int(1, 3),
      }
    }
    case 'mixed':
      return rng.chance(0.5)
        ? { form: 'meaning', T: rng.int(2, 15), rot: rng.int(0, 3) }
        : { form: 'mean-rate', r: tankRate(rng), T: rng.int(2, 10) }
  }
}

const FORMS: Readonly<Record<Stage, readonly ApplyData['form'][]>> = {
  stock: ['stock'],
  mean: ['mean', 'mean-trig'],
  volume: ['volume'],
  volume2: ['volume', 'volume-sqrt'],
  mixed: ['meaning', 'mean-rate'],
}

function problems(d: ApplyData, level: ApplyLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'stock':
    case 'mean-rate': {
      if (d.r.some((c) => R.sign(c) < 0)) out.push('the rate is not negative')
      const v = answerOf(d)
      if (v.kind === 'number' && R.decimalPlaces(v.value) === undefined)
        out.push('a decimal result')
      break
    }
    case 'mean': {
      const m = R.div(polyInt(d.p, d.lo, d.hi), q(d.hi - d.lo))
      if (m.d > 12) out.push('mean with a small denominator')
      if (d.p.length < 3) out.push('a quadratic')
      break
    }
    case 'volume':
      if (level.stage === 'volume' && d.p.filter((c) => c.n !== 0).length !== 1)
        out.push('one power')
      if (d.lo < 0 || d.lo >= d.hi) out.push('0 ≤ a < b')
      if (R.toNumber(volumeOf(d)) > 500) out.push('volume up to 500π')
      break
    case 'volume-sqrt':
      if (![0, 1, 4, 9].includes(d.lo) || ![1, 4, 9].includes(d.hi) || d.lo >= d.hi)
        out.push('bounds are squares')
      break
    case 'meaning':
      if (d.rot < 0 || d.rot > 3) out.push('rotation')
      break
    default:
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, ApplyData>> = {
  stock: { form: 'stock', ctx: 'tank', r: [q(2), q(0), q(3, 10)], T: 10, s0: 50 },
  mean: { form: 'mean', p: [q(0), q(0), q(1)], lo: 0, hi: 3 },
  volume: { form: 'volume', p: [q(0), q(0), q(1)], lo: 0, hi: 1 },
  volume2: { form: 'volume-sqrt', c: 1, lo: 0, hi: 4 },
  mixed: { form: 'meaning', T: 6, rot: 1 },
}

// Texts ------------------------------------------------------------------------------------

const rT = E.v('r(t)')
const vT = E.v('v(t)')
const UNIT: Readonly<Record<Ctx, string>> = { tank: 'L', path: 'm' }

function render(d: ApplyData, t: Toolkit): Prompt {
  const exprInput = { kind: 'expression' as const, variables: [] }
  switch (d.form) {
    case 'stock':
      return {
        ...t.say(`${K}.prompt.stock.${d.ctx}`, {
          r: said(ex(t, E.eq(d.ctx === 'tank' ? rT : vT, rateExpr(d.r)))),
          s0: d.s0,
          T: d.T,
        }),
        input: { kind: 'number', keypad: 'decimal', unit: { text: UNIT[d.ctx] } },
      }
    case 'mean':
      return {
        ...t.say(`${K}.prompt.mean`, {
          f: said(ex(t, E.eq(fX, polyExpr(d.p)))),
          a: d.lo,
          b: d.hi,
        }),
        input: exprInput,
      }
    case 'mean-trig':
      return {
        ...t.say(`${K}.prompt.mean`, {
          f: said(ex(t, E.eq(fX, scaled(q(d.c), E.fn(d.fn, E.v('x')))))),
          a: 0,
          b: said(ex(t, d.fn === 'sin' ? PI : E.frac(PI, E.num(2)))),
        }),
        input: exprInput,
      }
    case 'volume':
    case 'volume-sqrt': {
      const f = d.form === 'volume' ? polyExpr(d.p) : scaled(q(d.c), E.fn('sqrt', E.v('x')))
      return {
        ...t.say(`${K}.prompt.volume`, { f: said(ex(t, E.eq(fX, f))), a: d.lo, b: d.hi }),
        details: t.say(`${K}.details.volume`),
        input: exprInput,
      }
    }
    case 'meaning': {
      const options = MEANINGS.map((m) => t.msg(`${K}.option.meaning`, { m, T: d.T }))
      return {
        ...t.say(`${K}.prompt.meaning`, {
          int: said(definiteM(t, rT, nb(0), nb(d.T), 't')),
          T: d.T,
        }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
    case 'mean-rate':
      return {
        ...t.say(`${K}.prompt.mean-rate`, {
          r: said(ex(t, E.eq(rT, rateExpr(d.r)))),
          T: d.T,
        }),
        input: { kind: 'number', keypad: 'decimal', unit: { text: 'L/min' } },
      }
  }
}

/** ∫₀ᵀ r dt = [R]₀ᵀ = value. */
function changeStep(t: Toolkit, r: Poly, T: number, key: string): Step {
  const R0 = rateExpr(polyAnti(r))
  return {
    ...t.say(key),
    math: `${definiteM(t, rateExpr(r), nb(0), nb(T), 't').tex} = \\left[ ${t.latex(R0)} \\right]_{0}^{${T}} = ${t.latex(num(change(r, T)))}`,
  }
}

function explain(d: ApplyData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'stock': {
      const total = R.add(q(d.s0), change(d.r, d.T))
      return [
        changeStep(t, d.r, d.T, `${K}.step.change.${d.ctx}`),
        {
          ...t.say(`${K}.step.stock.${d.ctx}`),
          math: `${d.s0} + ${t.latex(num(change(d.r, d.T)))} = ${t.latex(num(total))}`,
        },
        t.say(`${K}.step.stock-result.${d.ctx}`, { v: total }),
      ]
    }
    case 'mean': {
      const I = polyInt(d.p, d.lo, d.hi)
      const m = R.div(I, q(d.hi - d.lo))
      return [
        {
          ...t.say(`${K}.step.mean-integral`),
          math: `${definiteM(t, polyExpr(d.p), nb(d.lo), nb(d.hi)).tex} = \\left[ ${t.latex(polyExpr(polyAnti(d.p)))} \\right]_{${d.lo}}^{${d.hi}} = ${t.latex(ratExpr(I))}`,
        },
        {
          ...t.say(`${K}.step.mean-divide`, { len: d.hi - d.lo }),
          math: `m = \\frac{1}{${d.hi - d.lo}} \\cdot ${t.latex(ratExpr(I))} = ${t.latex(ratExpr(m))}`,
        },
        result(t, ratExpr(m)),
      ]
    }
    case 'mean-trig': {
      const f = scaled(q(d.c), E.fn(d.fn, E.v('x')))
      const hi = d.fn === 'sin' ? pib(1) : pib(1, 2)
      const I = d.fn === 'sin' ? 2 * d.c : d.c
      const len = d.fn === 'sin' ? PI : E.frac(PI, E.num(2))
      const value = E.frac(E.num(2 * d.c), PI)
      return [
        {
          ...t.say(`${K}.step.mean-integral`),
          math: `${definiteM(t, f, pib(0), hi).tex} = ${I}`,
        },
        {
          ...t.say(`${K}.step.mean-divide-pi`),
          math: `m = ${I} : ${t.latex(len)} = ${t.latex(value)}`,
        },
        result(t, value),
      ]
    }
    case 'volume':
    case 'volume-sqrt': {
      const sq = d.form === 'volume' ? polyMul(d.p, d.p) : sqrtSquare(d.c)
      const V = volumeOf(d)
      return [
        t.say(`${K}.step.discs`),
        {
          ...t.say(`${K}.step.square`),
          math: `\\left(${t.latex(fX)}\\right)^{2} = ${t.latex(polyExpr(sq))}`,
        },
        {
          ...t.say(`${K}.step.volume-integral`),
          math: `${definiteM(t, polyExpr(sq), nb(d.lo), nb(d.hi)).tex} = \\left[ ${t.latex(polyExpr(polyAnti(sq)))} \\right]_{${d.lo}}^{${d.hi}} = ${t.latex(ratExpr(V))}`,
        },
        {
          ...t.say(`${K}.step.times-pi`),
          math: `V = \\pi \\cdot ${t.latex(ratExpr(V))} = ${t.latex(piExpr(V))}`,
        },
        result(t, piExpr(V)),
      ]
    }
    case 'meaning':
      return [
        t.say(`${K}.step.meaning-sum`),
        t.say(`${K}.step.meaning-units`),
        t.say(`${K}.step.meaning-result`, { T: d.T }),
      ]
    case 'mean-rate': {
      const I = change(d.r, d.T)
      const m = R.div(I, q(d.T))
      return [
        changeStep(t, d.r, d.T, `${K}.step.change.tank`),
        {
          ...t.say(`${K}.step.mean-divide`, { len: d.T }),
          math: `m = \\frac{${t.latex(num(I))}}{${d.T}} = ${t.latex(num(m))}`,
        },
        t.say(`${K}.step.mean-rate-result`, { v: m }),
      ]
    }
  }
}

function hints(d: ApplyData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'stock':
      return [t.say(`${K}.hint.change`), t.say(`${K}.hint.stock`)]
    case 'mean':
    case 'mean-trig':
    case 'mean-rate':
      return [t.say(`${K}.hint.mean`), t.say(`${K}.hint.mean-check`)]
    case 'volume':
    case 'volume-sqrt':
      return [t.say(`${K}.hint.volume`), t.say(`${K}.hint.square-first`)]
    case 'meaning':
      return [t.say(`${K}.hint.meaning`), t.say(`${K}.hint.units`)]
  }
}

function feedback(tag: string, _d: ApplyData, t: Toolkit): Said | undefined {
  const tail = tag.slice(`${K}.`.length)
  return (Object.values(APPLY_TAG) as string[]).includes(tag)
    ? t.say(`${K}.feedback.${tail}`)
    : undefined
}

export const calcIntApplyGenerator = defineGenerator({
  id: 'calc.int.apply.basic',
  skill: 'calc.int.apply',
  levels: LEVELS,
  generate(level, rng): ApplyData {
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

/** Examples for lessons and the summary. */
export const TANK_EXAMPLE: ApplyData = FALLBACK.stock
export const MEAN_X2: ApplyData = FALLBACK.mean
export const SQRT_VOLUME: ApplyData = FALLBACK.volume2
