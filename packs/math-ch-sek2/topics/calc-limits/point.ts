/**
 * calc.limit.point.basic (theory.md sections 3 and 7): the limit at a point.
 *
 * L1 read the limit from a value table approaching a from both sides (sometimes with a different
 * value f(a) in the table); L2 a quotient that can be substituted; L3 0/0 with (x − a)(x − s) over
 * (x − a): factor, cancel, substitute (sometimes with f(a) given as another value); L4 one-sided
 * limits: k·|x − a|/(x − a), a piecewise function at the join, and the sign at a pole (a choice of
 * +∞, −∞, 0 and "does not exist"); L5 cancelling with coefficients and a quadratic denominator.
 */
import {
  E,
  R,
  rat,
  UP,
  type AnswerSpec,
  type Expr,
  type Rational,
  type Rng,
  type UPoly,
} from '@openmathesis/core'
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
  bug,
  equals,
  factor,
  fAt,
  fx,
  infinity,
  lim,
  linExpr,
  nonzero,
  piecewise,
  poly,
  polyAt,
  value,
  valueOf,
  withValue,
  type Coeffs,
  type Side,
} from './shared.ts'

export type CalcLimitPointData =
  /** L1: values of m·x + c near a (f not defined at a, or f(a) = fa). */
  | {
      readonly form: 'table'
      readonly a: number
      readonly m: number
      readonly c: number
      readonly fa: number | null
    }
  /** L2: num/den with den(a) ≠ 0. */
  | { readonly form: 'substitute'; readonly a: number; readonly num: Coeffs; readonly den: Coeffs }
  /** L3: (x − a)(x − s) / (x − a), expanded; f(a) = fa given or not. */
  | { readonly form: 'gap'; readonly a: number; readonly s: number; readonly fa: number | null }
  /** L4: k·|x − a| / (x − a) from one side. */
  | {
      readonly form: 'abs'
      readonly a: number
      readonly k: number
      readonly side: 'left' | 'right'
    }
  /** L4: left piece for x < a, fa at a, right piece for x > a. */
  | {
      readonly form: 'piece'
      readonly a: number
      readonly left: Coeffs
      readonly right: Coeffs
      readonly fa: number
      readonly side: Side
    }
  /** L4: (x − p) / (x − a)^power near a. */
  | {
      readonly form: 'pole'
      readonly a: number
      readonly p: number
      readonly power: 1 | 2
      readonly side: Side
    }
  /** L5: k(x − a)(x − s) / (m(x − a)(x − r)), r null: k(x − a)(x − s) / (m(x − a)). */
  | {
      readonly form: 'harder'
      readonly a: number
      readonly s: number
      readonly k: number
      readonly m: number
      readonly r: number | null
    }

type Form = CalcLimitPointData['form']

interface PointLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly PointLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Aus einer Wertetabelle',
      'À partir d’un tableau de valeurs',
      'Da una tabella di valori',
      'From a value table',
      'Or d’ina tabella da valurs',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Durch Einsetzen',
      'En remplaçant',
      'Per sostituzione',
      'By substituting',
      'Cun metter si',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      '0/0: faktorisieren und kürzen',
      '0/0 : factoriser et simplifier',
      '0/0: scomporre e semplificare',
      '0/0: factor and cancel',
      '0/0: far facturs e scursanir',
    ),
  },
  {
    b: 0.6,
    stage: 4,
    names: localized(
      'Einseitige Grenzwerte und Polstellen',
      'Limites unilatérales et pôles',
      'Limiti unilaterali e poli',
      'One-sided limits and poles',
      'Valurs limitas d’ina vart e plazzas da pol',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Kürzen mit Koeffizienten',
      'Simplifier avec des coefficients',
      'Semplificare con i coefficienti',
      'Cancelling with coefficients',
      'Scursanir cun coefficients',
    ),
  },
]

const FORMS: Record<PointLevel['stage'], readonly Form[]> = {
  1: ['table'],
  2: ['substitute'],
  3: ['gap'],
  4: ['abs', 'piece', 'pole'],
  5: ['harder'],
}

export const POINT_TAG = {
  zero: 'calc.limit.point.zero-over-zero',
  sign: 'calc.limit.point.sign-in-factor',
  atValue: 'calc.limit.point.at-value',
  abs: 'calc.limit.point.abs-sign',
} as const

const K = 'calc.limit.point'

/** Pole options in this order. */
const POLE_OPTIONS = ['plus', 'minus', 'zero', 'none'] as const
type PoleOption = (typeof POLE_OPTIONS)[number]

// The mathematics ------------------------------------------------------------------------

/** The numerator of a gap or harder item: k(x − a)(x − s). */
export const gapNum = (d: { a: number; s: number }, k = 1): UPoly => UP.fromRoots(k, [d.a, d.s])

/** The denominator of a harder item: m(x − a)(x − r) or m(x − a). */
const harderDen = (d: CalcLimitPointData & { form: 'harder' }): UPoly =>
  UP.fromRoots(d.m, d.r === null ? [d.a] : [d.a, d.r])

/** The limit of a harder item: k(a − s) / (m(a − r)) or k(a − s) / m. */
const harderLimit = (d: CalcLimitPointData & { form: 'harder' }): Rational =>
  rat(d.k * (d.a - d.s), d.m * (d.r === null ? 1 : d.a - d.r))

/** The sign of the pole's values on a side (left/right), or of both sides. */
function poleSign(d: CalcLimitPointData & { form: 'pole' }, side: 'left' | 'right'): 1 | -1 {
  const n = Math.sign(d.a - d.p)
  const den = d.power === 2 || side === 'right' ? 1 : -1
  return n * den > 0 ? 1 : -1
}

function poleAnswer(d: CalcLimitPointData & { form: 'pole' }): PoleOption {
  if (d.side === 'both') {
    const l = poleSign(d, 'left')
    if (l !== poleSign(d, 'right')) return 'none'
    return l > 0 ? 'plus' : 'minus'
  }
  return poleSign(d, d.side) > 0 ? 'plus' : 'minus'
}

/** The limit (undefined for a pole). */
export function pointLimit(d: CalcLimitPointData): Rational | undefined {
  switch (d.form) {
    case 'table':
      return rat(d.m * d.a + d.c)
    case 'substitute':
      return rat(polyAt(d.num, d.a), polyAt(d.den, d.a))
    case 'gap':
      return rat(d.a - d.s)
    case 'abs':
      return rat(d.side === 'left' ? -d.k : d.k)
    case 'piece':
      return rat(polyAt(d.side === 'right' ? d.right : d.left, d.a))
    case 'pole':
      return undefined
    case 'harder':
      return harderLimit(d)
  }
}

// Generating -----------------------------------------------------------------------------

function table(rng: Rng): CalcLimitPointData {
  const a = rng.int(1, 6)
  const m = rng.pick([1, 2, 3, -1, -2])
  const l = rng.int(1, 12)
  const fa = rng.chance(0.5) ? null : rng.int(1, 12)
  return { form: 'table', a, m, c: l - m * a, fa }
}

function substitute(rng: Rng): CalcLimitPointData {
  const a = rng.int(-5, 5)
  let dd = rng.int(-6, 6)
  if (a + dd === 0) dd = dd + (rng.chance(0.5) ? 1 : -1)
  const l = rng.int(-9, 9)
  const b = rng.int(-6, 6)
  const c = l * (a + dd) - a * a - b * a
  return { form: 'substitute', a, num: [1, b, c], den: [1, dd] }
}

function gap(rng: Rng): CalcLimitPointData {
  const a = nonzero(rng, 6)
  let s = rng.int(-6, 6)
  if (s === a) s = -a
  const fa = rng.chance(0.4) ? nonzero(rng, 9) : null
  return { form: 'gap', a, s, fa }
}

/** Two different pieces: one linear, one quadratic, both integer at a. */
function pieces(rng: Rng, a: number, equal: boolean): { left: number[]; right: number[] } {
  const lin = [nonzero(rng, 4), rng.int(-6, 6)]
  const quad = [rng.pick([1, -1]), rng.int(-4, 4), 0]
  const linFirst = rng.chance(0.5)
  const first = linFirst ? lin : quad
  const second = linFirst ? quad : lin
  const target = equal ? polyAt(first, a) : polyAt(first, a) + nonzero(rng, 5)
  const last = second.length - 1
  second[last] = target - polyAt(second, a) + second[last]!
  return { left: first, right: second }
}

function oneSided(rng: Rng): CalcLimitPointData {
  const form = rng.pick(['abs', 'piece', 'pole'] as const)
  const a = rng.int(-5, 5)
  if (form === 'abs') {
    return { form, a, k: nonzero(rng, 5), side: rng.pick(['left', 'right'] as const) }
  }
  if (form === 'piece') {
    const side = rng.pick(['left', 'right', 'both'] as const)
    const b = rng.int(-3, 4)
    const { left, right } = pieces(rng, b, side === 'both')
    const used = new Set([polyAt(left, b), polyAt(right, b)])
    let fa = rng.int(-9, 9)
    while (used.has(fa)) fa = fa + 1
    return { form, a: b, left, right, fa, side }
  }
  let p = rng.int(-6, 6)
  if (p === a) p = a + nonzero(rng, 3)
  return {
    form,
    a,
    p,
    power: rng.pick([1, 1, 2] as const),
    side: rng.pick(['left', 'right', 'both'] as const),
  }
}

function harder(rng: Rng): CalcLimitPointData {
  const a = nonzero(rng, 4)
  let s = rng.int(-5, 5)
  if (s === a) s = -a
  const k = rng.pick([1, 2, 2, 3, -2, -1])
  if (rng.chance(0.35)) {
    return { form: 'harder', a, s, k, m: rng.pick([2, 3, 4]), r: null }
  }
  let r = rng.int(-5, 5)
  if (r === a) r = 0
  return { form: 'harder', a, s, k, m: rng.pick([1, 1, 2]), r }
}

function candidate(stage: PointLevel['stage'], rng: Rng): CalcLimitPointData {
  switch (stage) {
    case 1:
      return table(rng)
    case 2:
      return substitute(rng)
    case 3:
      return gap(rng)
    case 4:
      return oneSided(rng)
    case 5:
      return harder(rng)
  }
}

function fits(d: CalcLimitPointData, level: PointLevel): string[] {
  const p: string[] = []
  if (!FORMS[level.stage].includes(d.form)) p.push(`form ${d.form} not in the level`)
  const l = pointLimit(d)
  switch (d.form) {
    case 'table':
      if (l === undefined || R.toNumber(l) < 1 || R.toNumber(l) > 12) p.push('a limit 1–12')
      if (d.fa !== null && l !== undefined && R.eq(rat(d.fa), l)) p.push('f(a) differs from L')
      if (d.a < 1 || d.a > 6) p.push('a in 1–6')
      break
    case 'substitute':
      if (polyAt(d.den, d.a) === 0) p.push('the denominator is not 0 at a')
      if (l === undefined || !R.isInteger(l)) p.push('an integer limit')
      if (Math.abs(d.num[2] ?? 0) > 30) p.push('a constant up to 30')
      if (Math.abs(d.a) > 5) p.push('a in −5–5')
      break
    case 'gap':
      if (d.s === d.a || d.a === 0) p.push('a ≠ 0 and two different roots')
      if (Math.abs(d.a) > 6 || Math.abs(d.s) > 6) p.push('roots in −6–6')
      if (d.fa !== null && d.fa === d.a - d.s) p.push('f(a) differs from L')
      break
    case 'abs':
      if (d.k === 0) p.push('k ≠ 0')
      break
    case 'piece': {
      const lv = polyAt(d.left, d.a)
      const rv = polyAt(d.right, d.a)
      if ((d.side === 'both') !== (lv === rv)) p.push('equal sides exactly for a two-sided limit')
      if (d.fa === lv || d.fa === rv) p.push('f(a) differs from both sides')
      if (d.left.some((c) => Math.abs(c) > 30) || d.right.some((c) => Math.abs(c) > 30))
        p.push('small coefficients')
      break
    }
    case 'pole':
      if (d.p === d.a) p.push('the numerator is not 0 at a')
      break
    case 'harder':
      if (d.s === d.a || d.r === d.a || d.k === 0 || d.m === 0) p.push('one common factor only')
      if (l === undefined || (R.sign(l) < 0 && !R.isInteger(l))) p.push('no negative fraction')
      if (l !== undefined && R.sign(l) === 0) p.push('a nonzero limit')
      if (l !== undefined && l.d > 6) p.push('a short fraction')
      if (d.r !== null && d.r === d.s) p.push('only (x − a) cancels')
      break
  }
  return p
}

// Writing --------------------------------------------------------------------------------

/** The function's term. */
function body(d: CalcLimitPointData): Expr {
  switch (d.form) {
    case 'table':
    case 'piece':
      return fx
    case 'substitute':
      return E.frac(poly(d.num), poly(d.den))
    case 'gap':
      return E.frac(UP.toExpr(gapNum(d)), linExpr(d.a))
    case 'abs': {
      const f = E.frac(E.term(Math.abs(d.k), E.fn('abs', linExpr(d.a)))!, linExpr(d.a))
      return d.k < 0 ? E.neg(f) : f
    }
    case 'pole':
      return E.frac(linExpr(d.p), d.power === 1 ? linExpr(d.a) : E.pow(E.group(linExpr(d.a)), 2))
    case 'harder':
      return E.frac(UP.toExpr(gapNum(d, d.k)), UP.toExpr(harderDen(d)))
  }
}

const sideOf = (d: CalcLimitPointData): Side =>
  d.form === 'abs' || d.form === 'piece' || d.form === 'pole' ? d.side : 'both'

const limitOf = (d: CalcLimitPointData): Expr => lim(body(d), d.a, sideOf(d))

/** The table's x values and f values (f(a) in the middle, or empty). */
const OFFSETS = [-0.1, -0.01, -0.001, 0.001, 0.01, 0.1]
const round4 = (v: number) => Math.round(v * 10000) / 10000

function tableRows(d: CalcLimitPointData & { form: 'table' }): (string | number | null)[][] {
  const xs = OFFSETS.map((h) => round4(d.a + h))
  const ys = OFFSETS.map((h) => round4(d.m * (d.a + h) + d.c))
  return [
    ['x', ...xs.slice(0, 3), d.a, ...xs.slice(3)],
    ['f(x)', ...ys.slice(0, 3), d.fa, ...ys.slice(3)],
  ]
}

function prompt(d: CalcLimitPointData, t: Toolkit): Said {
  const l = limitOf(d)
  switch (d.form) {
    case 'table':
      return t.say(`${K}.prompt.table`, {
        a: d.a,
        fa: d.fa === null ? 'none' : 'given',
        given: d.fa === null ? '' : E.eq(fAt(d.a), E.num(d.fa)),
        lim: l,
      })
    case 'substitute':
    case 'abs':
    case 'pole':
    case 'harder':
      return t.say(`${K}.prompt.${d.form === 'pole' ? 'pole' : 'limit'}`, { lim: l })
    case 'gap':
      if (d.fa === null) return t.say(`${K}.prompt.limit`, { lim: l })
      return t.say(`${K}.prompt.gap-value`, {
        f: E.eq(fx, body(d)),
        a: d.a,
        given: E.eq(fAt(d.a), E.num(d.fa)),
        lim: lim(fx, d.a),
      })
    case 'piece':
      return t.say(`${K}.prompt.piece`, {
        f: piecewise(t, [
          { e: poly(d.left), cond: { op: '<', at: d.a } },
          { e: E.num(d.fa), cond: { op: '=', at: d.a } },
          { e: poly(d.right), cond: { op: '>', at: d.a } },
        ]),
        lim: l,
      })
  }
}

function zeroStep(t: Toolkit, a: number): Step {
  return t.say(`${K}.step.zero`, { a, q: E.frac(0, 0) })
}

function explain(d: CalcLimitPointData, t: Toolkit): Step[] {
  const l = pointLimit(d)
  const result = (v: Rational) =>
    t.say(`${K}.step.result`, { eq: equals(t, limitOf(d), E.fractionExpr(v)) })
  switch (d.form) {
    case 'table': {
      const rows = tableRows(d)
      const ys = rows[1]!
      const steps: Step[] = [
        t.say(`${K}.step.table-left`, {
          a: d.a,
          v1: ys[1] as number,
          v2: ys[2] as number,
          v3: ys[3] as number,
          l: l!,
        }),
        t.say(`${K}.step.table-right`, {
          a: d.a,
          v1: ys[7] as number,
          v2: ys[6] as number,
          v3: ys[5] as number,
          l: l!,
        }),
      ]
      if (d.fa !== null)
        steps.push(t.say(`${K}.step.ignore-value`, { given: E.eq(fAt(d.a), E.num(d.fa)) }))
      steps.push(result(l!))
      return steps
    }
    case 'substitute': {
      const n = polyAt(d.num, d.a)
      const dn = polyAt(d.den, d.a)
      return [
        t.say(`${K}.step.substitute`, {
          a: d.a,
          eq: E.eq(E.frac(n, dn), E.fractionExpr(l!)),
        }),
        result(l!),
      ]
    }
    case 'gap': {
      const steps: Step[] = [
        zeroStep(t, d.a),
        t.say(`${K}.step.factor`, {
          eq: E.eq(UP.toExpr(gapNum(d)), E.mul(factor(d.a), factor(d.s))),
        }),
        t.say(`${K}.step.cancel`, {
          f: factor(d.a),
          a: d.a,
          eq: E.eq(E.frac(E.mul(factor(d.a), factor(d.s)), linExpr(d.a)), linExpr(d.s)),
        }),
        t.say(`${K}.step.insert`, {
          eq: E.eq(E.add(E.num(d.a), E.neg(valueOf(d.s))), E.num(d.a - d.s)),
        }),
      ]
      if (d.fa !== null)
        steps.push(t.say(`${K}.step.ignore-value`, { given: E.eq(fAt(d.a), E.num(d.fa)) }))
      steps.push(result(l!))
      return steps
    }
    case 'harder': {
      const numF = E.term(d.k, E.mul(factor(d.a), factor(d.s)))!
      const denF =
        d.r === null
          ? E.mul(E.num(d.m), factor(d.a))
          : E.mul(...(d.m === 1 ? [] : [E.num(d.m)]), factor(d.a), factor(d.r))
      const restNum = d.k === 1 ? linExpr(d.s) : E.term(d.k, factor(d.s))!
      const restDen =
        d.r === null ? E.num(d.m) : d.m === 1 ? linExpr(d.r) : E.mul(E.num(d.m), factor(d.r))
      const nAt = d.k * (d.a - d.s)
      const dAt = d.m * (d.r === null ? 1 : d.a - d.r)
      return [
        zeroStep(t, d.a),
        t.say(`${K}.step.factor-both`, {
          num: E.eq(UP.toExpr(gapNum(d, d.k)), numF),
          den: E.eq(UP.toExpr(harderDen(d)), denF),
        }),
        t.say(`${K}.step.cancel`, {
          f: factor(d.a),
          a: d.a,
          eq: E.eq(E.frac(numF, denF), E.frac(restNum, restDen)),
        }),
        t.say(`${K}.step.insert`, {
          eq: E.eq(E.frac(nAt, dAt), E.fractionExpr(l!)),
        }),
        result(l!),
      ]
    }
    case 'abs':
      return [
        t.say(`${K}.step.abs-${d.side}`, {
          a: d.a,
          lin: linExpr(d.a),
          eq: E.eq(
            E.fn('abs', linExpr(d.a)),
            d.side === 'left' ? E.neg(E.group(linExpr(d.a))) : linExpr(d.a),
          ),
        }),
        t.say(`${K}.step.abs-cancel`, {
          side: d.side,
          a: d.a,
          eq: E.eq(body(d), E.num(R.toNumber(l!))),
        }),
        result(l!),
      ]
    case 'piece': {
      const lv = polyAt(d.left, d.a)
      const rv = polyAt(d.right, d.a)
      const steps: Step[] = []
      if (d.side !== 'right')
        steps.push(
          t.say(`${K}.step.piece-left`, {
            a: d.a,
            eq: E.eq(poly(d.left), E.num(lv)),
          }),
        )
      if (d.side !== 'left')
        steps.push(
          t.say(`${K}.step.piece-right`, {
            a: d.a,
            eq: E.eq(poly(d.right), E.num(rv)),
          }),
        )
      if (d.side === 'both') steps.push(t.say(`${K}.step.piece-equal`, { v: lv }))
      steps.push(
        t.say(`${K}.step.ignore-value`, { given: E.eq(fAt(d.a), E.num(d.fa)) }),
        result(l!),
      )
      return steps
    }
    case 'pole': {
      const n = d.a - d.p
      const steps: Step[] = [t.say(`${K}.step.pole`, { a: d.a, n, q: E.frac(n, 0) })]
      const sides: ('left' | 'right')[] = d.side === 'both' ? ['left', 'right'] : [d.side]
      for (const side of sides) {
        steps.push(
          t.say(`${K}.step.pole-side`, {
            side,
            a: d.a,
            power: d.power === 2 ? 'square' : 'plain',
            sign: d.power === 2 || side === 'right' ? 'pos' : 'neg',
            num: n > 0 ? 'pos' : 'neg',
            eq: equals(t, lim(body(d), d.a, side), infinity(poleSign(d, side))),
          }),
        )
      }
      const answer = poleAnswer(d)
      if (d.side === 'both')
        steps.push(
          answer === 'none'
            ? t.say(`${K}.step.pole-none`)
            : t.say(`${K}.step.result`, {
                eq: equals(t, limitOf(d), infinity(answer === 'plus' ? 1 : -1)),
              }),
        )
      return steps
    }
  }
}

function hints(d: CalcLimitPointData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'table':
      return [t.say(`${K}.hint.table`), t.say(`${K}.hint.table-value`, { a: d.a })]
    case 'substitute':
      return [
        t.say(`${K}.hint.substitute`, { a: d.a }),
        t.say(`${K}.hint.substitute-den`, { a: d.a }),
      ]
    case 'gap':
    case 'harder':
      return [t.say(`${K}.hint.zero`, { a: d.a }), t.say(`${K}.hint.factor`, { f: factor(d.a) })]
    case 'abs':
      return [
        t.say(`${K}.hint.abs`, { side: d.side, a: d.a }),
        t.say(`${K}.hint.abs-sign`, { side: d.side, lin: linExpr(d.a) }),
      ]
    case 'piece':
      return [t.say(`${K}.hint.piece`, { side: d.side, a: d.a }), t.say(`${K}.hint.piece-value`)]
    case 'pole':
      return [t.say(`${K}.hint.pole`, { a: d.a }), t.say(`${K}.hint.pole-sign`)]
  }
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], CalcLimitPointData>> = {
  1: { form: 'table', a: 1, m: -2, c: 7, fa: null },
  2: { form: 'substitute', a: 1, num: [1, 5, 6], den: [1, 3] },
  3: { form: 'gap', a: 1, s: -6, fa: -5 },
  4: { form: 'piece', a: 1, left: [1, -4, 0], right: [-3, -2], fa: 7, side: 'right' },
  5: { form: 'harder', a: 2, s: -4, k: 1, m: 1, r: 0 },
}

export const calcLimitPointGenerator = defineGenerator<CalcLimitPointData, PointLevel>({
  id: 'calc.limit.point.basic',
  skill: 'calc.limit.point',
  levels: LEVELS,
  candidate: (level, rng) => candidate(level.stage, rng),
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
  check: (d, level) => fits(d, level),
  answer(d): AnswerSpec {
    if (d.form === 'pole')
      return { kind: 'choice', count: 4, correct: POLE_OPTIONS.indexOf(poleAnswer(d)) }
    const l = pointLimit(d)!
    return R.isInteger(l)
      ? { kind: 'number', value: l }
      : { kind: 'fraction', value: l, mixed: 'allow' }
  },
  bugs(d): BugDef[] {
    const l = pointLimit(d)
    if (l === undefined) return []
    const correct = value(l)
    switch (d.form) {
      case 'table':
        return distinctBugs(correct, [
          bug(POINT_TAG.atValue, d.fa === null ? undefined : rat(d.fa)),
        ])
      case 'gap':
        return distinctBugs(correct, [
          bug(POINT_TAG.zero, rat(0)),
          d.s === 0 ? undefined : bug(POINT_TAG.sign, rat(d.a + d.s)),
          bug(POINT_TAG.atValue, d.fa === null ? undefined : rat(d.fa)),
        ])
      case 'harder': {
        const flippedDen = d.r === null ? 1 : d.a + d.r
        const flips = d.s !== 0 || (d.r !== null && d.r !== 0)
        return distinctBugs(correct, [
          bug(POINT_TAG.zero, rat(0)),
          flips && flippedDen !== 0
            ? bug(POINT_TAG.sign, rat(d.k * (d.a + d.s), d.m * flippedDen))
            : undefined,
        ])
      }
      case 'abs':
        return distinctBugs(correct, [bug(POINT_TAG.abs, R.neg(l))])
      case 'piece':
        return distinctBugs(correct, [bug(POINT_TAG.atValue, rat(d.fa))])
      default:
        return []
    }
  },
  render(d, t): Prompt {
    if (d.form === 'pole') {
      return {
        ...prompt(d, t),
        input: {
          kind: 'choice',
          options: POLE_OPTIONS.map((o) =>
            o === 'plus'
              ? withValue(t, infinity(1)).text
              : o === 'minus'
                ? withValue(t, infinity(-1)).text
                : o === 'zero'
                  ? t.math(E.num(0))
                  : t.msg(`${K}.option.none`),
          ),
        },
      }
    }
    const l = pointLimit(d)!
    const before = `${t.math(limitOf(d))} =`
    const scenes =
      d.form === 'table'
        ? { scenes: [{ type: 'table' as const, rows: tableRows(d), firstColumnHeader: true }] }
        : {}
    return {
      ...prompt(d, t),
      ...scenes,
      input: R.isInteger(l)
        ? { kind: 'number', keypad: 'signed', before }
        : { kind: 'fraction', before },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case POINT_TAG.zero:
        return t.say(`${K}.feedback.zero-over-zero`, {
          q: E.frac(0, 0),
          f: factor(d.a),
        })
      case POINT_TAG.sign:
        return d.form === 'gap' || d.form === 'harder'
          ? t.say(`${K}.feedback.sign-in-factor`, {
              eq: E.eq(E.mul(factor(d.a), factor(d.s)), UP.toExpr(gapNum(d))),
            })
          : undefined
      case POINT_TAG.atValue:
        return t.say(`${K}.feedback.at-value`, { a: d.a })
      case POINT_TAG.abs:
        return d.form === 'abs'
          ? t.say(`${K}.feedback.abs-sign`, { side: d.side, a: d.a, lin: linExpr(d.a) })
          : undefined
      default:
        return undefined
    }
  },
})
