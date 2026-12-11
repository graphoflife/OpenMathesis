/**
 * fn.inverse.basic (theory.md section 4): inverse functions, typed after "f⁻¹(x) =".
 *
 * L1 f(x) = x + a and f(x) = ax; L2 f(x) = mx + q; L3 a fractional or decimal slope (2/3 x − 4,
 * 1.8x + 32) and f(x) = (x + a)/b; L4 one value f⁻¹(c) without the formula, from the rule or from a
 * table; L5 (extended) the inverse of √(x − a) on x ≥ a or of x² + a on x ≥ 0, where x² − type rules
 * are invertible (choice), and which point lies on the graph of f⁻¹ (choice, instead of the note's
 * three plotted curves).
 */
import {
  E,
  R,
  rat,
  type Expr,
  type Rational,
  type Rng,
  type AnswerSpec,
  type AnswerValue,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
  rotate,
} from '@openmathesis/pack-sdk'
import { constant, point, rotatedIndex, toR, x } from './shared.ts'

type Form = 'formula' | 'value' | 'table' | 'root' | 'square' | 'invertible' | 'point'
type Shape = 'lin' | 'dec' | 'div'

export interface FnInverseData {
  readonly form: Form
  /** formula: f(x) = m·x + q (lin), the same with a decimal m (dec), or (x + q)/b (div). */
  readonly shape: Shape
  /** m = mn / md. */
  readonly mn: number
  readonly md: number
  /** lin/dec: q; div: a in (x + a)/b; root/square: a; invertible: h; point: the x of the point. */
  readonly q: number
  /** div: b; value/table: x0 with f(x0) = c; point: the y of the point. */
  readonly b: number
  /** table: the first x of the table. */
  readonly x1: number
  /** Rotation of the choice options. */
  readonly rot: number
}

interface InverseLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly InverseLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'x + a und a · x',
      'x + a et a · x',
      'x + a e a · x',
      'x + a and a · x',
      'x + a ed a · x',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Lineare Funktionen',
      'Fonctions affines',
      'Funzioni lineari',
      'Linear functions',
      'Funcziuns linearas',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Brüche und Dezimalzahlen',
      'Fractions et nombres décimaux',
      'Frazioni e numeri decimali',
      'Fractions and decimals',
      'Fracziuns e dumbers decimals',
    ),
  },
  {
    b: 0.9,
    stage: 4,
    names: localized(
      'Ein Wert von f⁻¹',
      'Une valeur de f⁻¹',
      'Un valore di f⁻¹',
      'One value of f⁻¹',
      'Ina valur da f⁻¹',
    ),
  },
  {
    b: 1.5,
    stage: 5,
    extended: true,
    names: localized(
      'Wurzel, Quadrat, Spiegelung',
      'Racine, carré, symétrie',
      'Radice, quadrato, simmetria',
      'Root, square, reflection',
      'Ragisch, quadrat, spievlar',
    ),
  },
]

const TAG = {
  reciprocal: 'fn.inverse.reciprocal',
  order: 'fn.inverse.order-not-reversed',
  value: 'fn.inverse.value-not-inverse',
} as const

const nonZero = (rng: Rng, lo: number, hi: number) => {
  const v = rng.int(lo, hi - 1)
  return v >= 0 ? v + 1 : v
}
const BASE = { shape: 'lin', mn: 1, md: 1, q: 0, b: 0, x1: 0, rot: 0 } as const

function candidate(stage: InverseLevel['stage'], rng: Rng): FnInverseData {
  const rot = rng.int(0, 3)
  switch (stage) {
    case 1:
      return rng.chance(0.5)
        ? { ...BASE, form: 'formula', q: rng.pick([-1, 1]) * rng.int(2, 9), rot }
        : { ...BASE, form: 'formula', mn: rng.int(2, 9), rot }
    case 2:
      return {
        ...BASE,
        form: 'formula',
        mn: rng.pick([-1, 1]) * rng.int(2, 6),
        q: nonZero(rng, -12, 12),
        rot,
      }
    case 3: {
      const shape = rng.pick(['lin', 'lin', 'dec', 'div'] as const)
      if (shape === 'lin') {
        const [n, d] = rng.pick([
          [1, 2],
          [2, 3],
          [3, 2],
          [3, 4],
          [2, 5],
        ] as const)
        return {
          ...BASE,
          form: 'formula',
          mn: rng.pick([-1, 1]) * n,
          md: d,
          q: nonZero(rng, -9, 9),
          rot,
        }
      }
      if (shape === 'dec') {
        const [n, d] = rng.pick([
          [9, 5],
          [3, 2],
          [5, 2],
          [6, 5],
        ] as const)
        const q = n === 9 ? 32 : 2 * rng.int(1, 20)
        return { ...BASE, form: 'formula', shape, mn: n, md: d, q, rot }
      }
      return { ...BASE, form: 'formula', shape, q: nonZero(rng, -9, 9), b: rng.int(2, 6), rot }
    }
    case 4: {
      const mn = rng.pick([-1, 1]) * rng.int(2, 6)
      const q = nonZero(rng, -12, 12)
      if (rng.chance(0.65)) return { ...BASE, form: 'value', mn, q, b: rng.int(-10, 10), rot }
      const x1 = rng.int(-4, 2)
      return { ...BASE, form: 'table', mn, q, x1, b: x1 + rng.int(0, 3), rot }
    }
    case 5: {
      const form = rng.pick(['root', 'square', 'root', 'square', 'invertible', 'point'] as const)
      if (form === 'invertible') return { ...BASE, form, q: rng.int(-5, 5), rot }
      if (form === 'point') {
        const p = rng.pick([-1, 1]) * rng.int(2, 9)
        return { ...BASE, form, q: p, b: rng.pick([-1, 1]) * rng.int(2, 9), rot }
      }
      // x² + a with a < 0, so that √(x − a) can be checked at enough points.
      return { ...BASE, form, q: form === 'square' ? -rng.int(1, 9) : nonZero(rng, -9, 9), rot }
    }
  }
}

const slope = (d: FnInverseData): Rational => rat(d.mn, d.md)
const y = E.v('y')

/** f's term in the variable v. */
function fTerm(d: FnInverseData, v: Expr = x): Expr {
  switch (d.form) {
    case 'root':
      return E.fn('sqrt', E.sum([v, constant(-d.q)]))
    case 'square':
      return E.sum([E.pow(v, 2), constant(d.q)])
    case 'invertible':
      return d.q === 0 ? E.pow(v, 2) : E.pow(E.group(E.sum([v, constant(-d.q)])), 2)
    default:
      if (d.shape === 'div') return E.frac(E.sum([v, constant(d.q)]), d.b)
      if (d.shape === 'dec') return E.sum([E.mul(E.num(slope(d)), v), constant(d.q)])
      return E.sum([E.term(slope(d), v), constant(d.q)])
  }
}

/** f(v) for a linear rule. */
function fAt(d: FnInverseData, v: number | Rational): Rational {
  if (d.shape === 'div') return R.div(R.add(toR(v), rat(d.q)), rat(d.b))
  return R.add(R.mul(slope(d), toR(v)), rat(d.q))
}

/** f⁻¹'s term in x. */
function inverseTerm(d: FnInverseData): Expr {
  switch (d.form) {
    case 'root':
      return E.sum([E.pow(x, 2), constant(d.q)])
    case 'square':
      return E.fn('sqrt', E.sum([x, constant(-d.q)]))
    default:
      if (d.shape === 'div') return E.sum([E.term(d.b, x), constant(-d.q)])
      if (d.shape === 'dec') return E.frac(E.sum([x, constant(-d.q)]), E.num(slope(d)))
      if (d.md === 1 && Math.abs(d.mn) !== 1) {
        // (x − q)/m, with the sign in the numerator: (q − x)/3 for m = −3.
        const top =
          d.mn > 0 ? E.sum([x, constant(-d.q)]) : d.q === 0 ? E.neg(x) : E.add(E.num(d.q), E.neg(x))
        return E.frac(top, Math.abs(d.mn))
      }
      return E.sum([E.term(R.div(R.ONE, slope(d)), x), constant(R.div(rat(-d.q), slope(d)))])
  }
}

/** The c asked in f⁻¹(c). */
const asked = (d: FnInverseData) => fAt(d, d.b)

const isChoice = (d: FnInverseData) => d.form === 'invertible' || d.form === 'point'

function fits(d: FnInverseData, level: InverseLevel): string[] {
  const problems: string[] = []
  const m = slope(d)
  switch (level.stage) {
    case 1:
      if (d.form !== 'formula' || d.shape !== 'lin' || d.md !== 1) problems.push('x + a or ax')
      if (!((d.mn === 1 && d.q !== 0) || (d.q === 0 && d.mn >= 2 && d.mn <= 9)))
        problems.push('a in 2…9')
      break
    case 2:
      if (d.form !== 'formula' || d.shape !== 'lin' || d.md !== 1) problems.push('mx + q')
      if (Math.abs(d.mn) < 2 || Math.abs(d.mn) > 6 || d.q === 0 || Math.abs(d.q) > 12)
        problems.push('m in ±2…6, q in ±1…12')
      break
    case 3:
      if (d.form !== 'formula') problems.push('a formula')
      if (d.shape === 'div' && (d.b < 2 || d.b > 6 || d.q === 0)) problems.push('(x + a)/b')
      if (d.shape !== 'div' && (m.d === 1 || d.q === 0)) problems.push('a fractional slope')
      break
    case 4:
      if ((d.form !== 'value' && d.form !== 'table') || d.md !== 1 || d.shape !== 'lin')
        problems.push('f⁻¹(c) for a linear rule')
      if (Math.abs(d.b) > 10) problems.push('x0 in −10…10')
      if (d.form === 'table' && (d.b < d.x1 || d.b > d.x1 + 3)) problems.push('x0 in the table')
      if (Math.abs(R.toNumber(asked(d))) > 99) problems.push('c below 100')
      break
    case 5:
      if (d.form === 'point') {
        if (d.q === d.b || d.q === -d.b || d.q === 0 || d.b === 0)
          problems.push('a point off y = ±x')
      } else if (d.form === 'root' || d.form === 'square') {
        if (d.q === 0) problems.push('a ≠ 0')
        if (d.form === 'square' && d.q > 0) problems.push('x² + a with a < 0')
      } else if (d.form !== 'invertible') problems.push('an extended item')
      break
  }
  if (d.rot < 0 || d.rot > 3) problems.push('rotation 0–3')
  return problems
}

const FALLBACK: Record<InverseLevel['stage'], FnInverseData> = {
  1: { ...BASE, form: 'formula', q: 5 },
  2: { ...BASE, form: 'formula', mn: 3, q: -6 },
  3: { ...BASE, form: 'formula', mn: 2, md: 3, q: -4 },
  4: { ...BASE, form: 'value', mn: 2, q: 1, b: 3 },
  5: { ...BASE, form: 'root', q: 2 },
}

/** Choice options in their original order (the first is right), with the tag of each. */
function options(d: FnInverseData, t: Toolkit): { said: Said; tag?: string }[] {
  if (d.form === 'invertible') {
    return [
      { said: t.mathSaid(E.rel(x, '≥', E.num(d.q))) },
      { said: t.say('fn.concept.all-real') },
      { said: t.mathSaid(E.rel(x, '≥', E.num(d.q - 1))) },
      { said: t.say('fn.inverse.option.none') },
    ]
  }
  return [
    { said: point(t, d.b, d.q) },
    { said: point(t, -d.q, -d.b) },
    { said: point(t, rat(1, d.q), rat(1, d.b)), tag: TAG.reciprocal },
    { said: point(t, -d.b, -d.q) },
  ]
}

function optionTags(d: FnInverseData): (string | undefined)[] {
  return d.form === 'point' ? [undefined, undefined, TAG.reciprocal, undefined] : []
}

function answer(d: FnInverseData): AnswerSpec {
  if (isChoice(d)) return { kind: 'choice', count: 4, correct: rotatedIndex(0, 4, d.rot) }
  if (d.form === 'value' || d.form === 'table') return { kind: 'number', value: rat(d.b) }
  return { kind: 'expression', value: inverseTerm(d) }
}

const expr = (value: Expr): AnswerValue => ({ kind: 'expression', value })

function bugList(d: FnInverseData): BugDef[] {
  if (isChoice(d)) {
    return optionTags(d).flatMap((tag, i) =>
      tag ? [{ tag, answer: { kind: 'choice' as const, index: rotatedIndex(i, 4, d.rot) } }] : [],
    )
  }
  if (d.form === 'value' || d.form === 'table') {
    return distinctBugs(numberValue(d.b), [
      { tag: TAG.value, answer: numberValue(fAt(d, asked(d))) },
    ])
  }
  // 1/√(x − a) is checked only where x > a: leave it out when too few check points remain.
  const reciprocal =
    d.form === 'root' && d.q > 1
      ? undefined
      : { tag: TAG.reciprocal, answer: expr(E.frac(1, fTerm(d))) }
  let order: BugDef | undefined
  if (d.form === 'root')
    order = { tag: TAG.order, answer: expr(E.pow(E.group(E.sum([x, constant(d.q)])), 2)) }
  else if (d.form === 'square')
    order = { tag: TAG.order, answer: expr(E.sum([E.fn('sqrt', x), constant(-d.q)])) }
  else if (d.shape === 'div')
    order = { tag: TAG.order, answer: expr(E.sum([E.term(d.b, x), constant(-d.q * d.b)])) }
  else if (d.q !== 0 && !R.eq(slope(d), R.ONE))
    order = {
      tag: TAG.order,
      answer: expr(E.sum([E.term(R.div(R.ONE, slope(d)), x), constant(-d.q)])),
    }
  return distinctBugs(expr(inverseTerm(d)), [reciprocal, order])
}

/** Solving y = f(x) for x: the steps between, ending with x = … in y. */
function solveSteps(d: FnInverseData, t: Toolkit): Said {
  switch (d.form) {
    case 'root':
      return t.say('fn.inverse.step.solve-root', {
        eq1: E.eq(E.pow(y, 2), E.sum([x, constant(-d.q)])),
        eq2: E.eq(x, E.sum([E.pow(y, 2), constant(d.q)])),
      })
    case 'square':
      return t.say('fn.inverse.step.solve-square', {
        eq1: E.eq(E.pow(x, 2), E.sum([y, constant(-d.q)])),
        eq2: E.eq(x, E.fn('sqrt', E.sum([y, constant(-d.q)]))),
      })
    default: {
      if (d.shape === 'div') {
        return t.say('fn.inverse.step.solve', {
          eq1: E.eq(E.sum([x, constant(d.q)]), E.mul(E.num(d.b), y)),
          eq2: E.eq(x, E.sum([E.mul(E.num(d.b), y), constant(-d.q)])),
        })
      }
      const m = slope(d)
      const yq = E.sum([y, constant(-d.q)])
      if (R.eq(m, R.ONE)) return t.say('fn.inverse.step.solve1', { eq: E.eq(x, yq) })
      const mx = d.shape === 'dec' ? E.mul(E.num(m), x) : (E.term(m, x) ?? x)
      let solved: Expr
      if (d.shape === 'dec') solved = E.frac(d.q === 0 ? y : yq, E.num(m))
      else if (m.d === 1) solved = E.frac(d.q === 0 ? y : yq, E.num(m))
      else solved = E.mul(E.fractionExpr(R.div(R.ONE, m)), d.q === 0 ? y : E.group(yq))
      if (d.q === 0) return t.say('fn.inverse.step.solve1', { eq: E.eq(x, solved) })
      return t.say('fn.inverse.step.solve', { eq1: E.eq(mx, yq), eq2: E.eq(x, solved) })
    }
  }
}

const finv = (arg: Expr) => E.apply('f', arg, { inverse: true })

function explain(d: FnInverseData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'formula':
    case 'root':
    case 'square': {
      const eq = E.eq(finv(x), inverseTerm(d))
      // A check input with a whole value: the denominator of m, or b − a for (x + a)/b.
      const x0 = d.shape === 'div' ? d.b - d.q : d.md
      const v = fAt(d, x0)
      return [
        t.say('fn.inverse.step.y', { eq: E.eq(y, fTerm(d)) }),
        solveSteps(d, t),
        d.form === 'formula'
          ? t.say('fn.inverse.step.swap-check', {
              eq,
              eq1: E.eq(E.apply('f', E.num(x0)), E.fractionExpr(v)),
              eq2: E.eq(finv(E.fractionExpr(v)), E.num(x0)),
            })
          : t.say('fn.inverse.step.swap-domain', {
              eq,
              r: d.form === 'root' ? E.rel(x, '≥', E.num(0)) : E.rel(x, '≥', E.num(d.q)),
            }),
      ]
    }
    case 'value':
    case 'table': {
      const c = asked(d)
      const check = E.eq(E.apply('f', E.num(d.b)), E.fractionExpr(c))
      return [
        t.say('fn.inverse.step.ask', { expr: finv(E.fractionExpr(c)), c }),
        d.form === 'table'
          ? t.say('fn.inverse.step.table', { c, x0: d.b, check })
          : t.say('fn.inverse.step.solve-eq', {
              eq: E.eq(fTerm(d), E.fractionExpr(c)),
              x0: d.b,
              check,
            }),
      ]
    }
    case 'invertible': {
      const h = d.q
      return [
        t.say('fn.inverse.step.invertible', {
          h,
          eq: E.eq(E.apply('f', E.num(h - 1)), E.apply('f', E.num(h + 1))),
        }),
        t.say('fn.inverse.step.half', { r: E.rel(x, '≥', E.num(h)) }),
      ]
    }
    case 'point':
      return [
        t.say('fn.inverse.step.point', {
          eq1: E.eq(E.apply('f', E.num(d.q)), E.num(d.b)),
          eq2: E.eq(finv(E.num(d.b)), E.num(d.q)),
        }),
        t.say('fn.inverse.step.mirror', {
          eq: E.eq(y, x),
          a: point(t, d.q, d.b),
          b: point(t, d.b, d.q),
        }),
      ]
  }
}

function prompt(d: FnInverseData, t: Toolkit): Said {
  const rule = E.eq(E.apply('f', x), fTerm(d))
  switch (d.form) {
    case 'formula':
      return t.say('fn.inverse.prompt.formula', { rule })
    case 'root':
      return t.say('fn.inverse.prompt.restricted', { rule, r: E.rel(x, '≥', E.num(d.q)) })
    case 'square':
      return t.say('fn.inverse.prompt.restricted', { rule, r: E.rel(x, '≥', E.num(0)) })
    case 'value':
      return t.say('fn.inverse.prompt.value', { rule, expr: finv(E.fractionExpr(asked(d))) })
    case 'table':
      return t.say('fn.inverse.prompt.table', { expr: finv(E.fractionExpr(asked(d))) })
    case 'invertible':
      return t.say('fn.inverse.prompt.invertible', { rule })
    case 'point':
      return t.say('fn.inverse.prompt.point', {
        p: point(t, d.q, d.b),
        finv: E.pow(E.v('f'), -1),
      })
  }
}

function hints(d: FnInverseData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'formula':
    case 'root':
    case 'square':
      return [
        t.say('fn.inverse.hint.y', { eq: E.eq(y, fTerm(d)) }),
        t.say('fn.inverse.hint.reverse'),
      ]
    case 'value':
      return [
        t.say('fn.inverse.hint.which', { expr: finv(E.fractionExpr(asked(d))), c: asked(d) }),
        t.say('fn.inverse.hint.solve', { eq: E.eq(fTerm(d), E.fractionExpr(asked(d))) }),
      ]
    case 'table':
      return [
        t.say('fn.inverse.hint.which', { expr: finv(E.fractionExpr(asked(d))), c: asked(d) }),
        t.say('fn.inverse.hint.table', { c: asked(d) }),
      ]
    case 'invertible':
      return [
        t.say('fn.inverse.hint.one'),
        t.say('fn.inverse.hint.symmetric', {
          a: E.apply('f', E.num(d.q - 1)),
          b: E.apply('f', E.num(d.q + 1)),
        }),
      ]
    case 'point':
      return [t.say('fn.inverse.hint.undo'), t.say('fn.inverse.hint.mirror', { eq: E.eq(y, x) })]
  }
}

function tableScene(d: FnInverseData): TableScene {
  const xs = [0, 1, 2, 3].map((i) => d.x1 + i)
  return {
    type: 'table',
    rows: [
      ['x', ...xs],
      ['f(x)', ...xs.map((v) => R.toNumber(fAt(d, v)))],
    ],
    firstColumnHeader: true,
  }
}

export const fnInverseGenerator = defineGenerator({
  id: 'fn.inverse.basic',
  skill: 'fn.inverse',
  levels: LEVELS,
  generate(level, rng): FnInverseData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnInverseData, level) => fits(d, level),
  answer,
  bugs: bugList,
  render(d, t) {
    if (isChoice(d)) {
      return {
        ...prompt(d, t),
        input: { kind: 'choice', options: rotate(options(d, t), d.rot).map((o) => o.said.text) },
      }
    }
    if (d.form === 'value' || d.form === 'table') {
      return {
        ...prompt(d, t),
        ...(d.form === 'table' ? { scenes: [tableScene(d)] } : {}),
        input: {
          kind: 'number',
          keypad: 'signed',
          before: `${t.math(finv(E.fractionExpr(asked(d))))} =`,
        },
      }
    }
    return {
      ...prompt(d, t),
      input: { kind: 'expression', variables: ['x'], before: `${t.math(finv(x))} =` },
    }
  },
  explain,
  hints,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.reciprocal:
        return d.form === 'point'
          ? t.say('fn.inverse.feedback.reciprocal-point')
          : t.say('fn.inverse.feedback.reciprocal', { recip: E.frac(1, E.apply('f', x)) })
      case TAG.order:
        return t.say('fn.inverse.feedback.order')
      case TAG.value:
        return t.say('fn.inverse.feedback.value', {
          wrong: E.apply('f', E.fractionExpr(asked(d))),
          expr: finv(E.fractionExpr(asked(d))),
          c: asked(d),
        })
      default:
        return undefined
    }
  },
})
