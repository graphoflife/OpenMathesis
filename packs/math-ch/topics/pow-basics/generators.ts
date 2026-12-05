/**
 * Evaluating powers (theory.md): stages 2–5 of `pow.eval` in section 3 as
 * five levels (stage 2 split into squares and cubes, then larger exponents),
 * the bug rules of section 6 and the explanations of section 8: write the
 * power as a product, decide the sign first, find what the exponent belongs
 * to, and the staircase for exponent 0.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Equation,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, fractionResult } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/**
 * - power: base^exp; a negative base is shown in brackets, (−3)⁴. `shown`
 *   says how the base is written (integer, decimal 0.2, fraction (2/3)).
 * - neg-power: −a^exp, the minus in front of the power.
 * - coef: c·a^exp. sum: a^exp + b^exp2. diff: k − a^exp.
 * - bracket-product: (c·a)^exp.
 */
export type PowEvalData =
  | {
      readonly form: 'power'
      readonly base: Rational
      readonly exp: number
      readonly shown: 'integer' | 'decimal' | 'fraction'
    }
  | { readonly form: 'neg-power'; readonly a: number; readonly exp: number }
  | { readonly form: 'coef'; readonly c: number; readonly a: number; readonly exp: number }
  | {
      readonly form: 'sum'
      readonly a: number
      readonly exp: number
      readonly b: number
      readonly exp2: number
    }
  | { readonly form: 'diff'; readonly k: number; readonly a: number; readonly exp: number }
  | {
      readonly form: 'bracket-product'
      readonly c: number
      readonly a: number
      readonly exp: number
    }

type PowerData = Extract<PowEvalData, { form: 'power' }>

type Stage = 'small' | 'larger' | 'negative' | 'scope' | 'special'

interface PowLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PowLevel[] = [
  {
    b: -1,
    stage: 'small',
    names: same(
      'Quadrat- und Kubikzahlen',
      'Carrés et cubes',
      'Quadrati e cubi',
      'Squares and cubes',
      'Quadrats e cubus',
    ),
  },
  {
    b: -0.3,
    stage: 'larger',
    names: same(
      'Grössere Hochzahlen',
      'Exposants plus grands',
      'Esponenti più grandi',
      'Larger exponents',
      'Exponents pli gronds',
    ),
  },
  {
    b: 0.3,
    stage: 'negative',
    names: same(
      'Negative Zahlen in Klammern',
      'Nombres négatifs entre parenthèses',
      'Numeri negativi tra parentesi',
      'Negative numbers in brackets',
      'Dumbers negativs en parantesas',
    ),
  },
  {
    b: 0.9,
    stage: 'scope',
    names: same(
      'Potenzen in Rechnungen',
      'Puissances dans des calculs',
      'Potenze nei calcoli',
      'Powers inside calculations',
      'Potenzas en quints',
    ),
  },
  {
    b: 1.4,
    stage: 'special',
    names: same(
      'Hochzahl 0 und 1, Brüche und Dezimalzahlen',
      'Exposants 0 et 1, fractions et nombres décimaux',
      'Esponenti 0 e 1, frazioni e numeri decimali',
      'Exponents 0 and 1, fractions and decimals',
      'Exponents 0 ed 1, fracziuns e dumbers decimals',
    ),
  },
]

// Number ranges (theory.md section 7) -------------------------------------------------

type Pair = readonly [number, number]

/** Squares to 12² and the cubes 2³, 3³, 10³; no 2² and no 4² (= 2⁴, hides a swap). */
const SMALL: readonly Pair[] = [
  ...[3, 5, 6, 7, 8, 9, 10, 11, 12].map((a) => [a, 2] as const),
  [2, 3],
  [3, 3],
  [10, 3],
]

/** Squares 13² to 15², 4³, 5³, powers of 2 to 2¹⁰ (not 2⁴), 3⁴ and 3⁵: results to 1024. */
const LARGER: readonly Pair[] = [
  [13, 2],
  [14, 2],
  [15, 2],
  [4, 3],
  [5, 3],
  ...[5, 6, 7, 8, 9, 10].map((n) => [2, n] as const),
  [3, 4],
  [3, 5],
]

/** (−a)ⁿ with a from 1 to 5, n from 2 to 5, |result| ≤ 1024, no (−2)². */
const NEGATIVE: readonly Pair[] = [
  [1, 2],
  [1, 3],
  [1, 4],
  [1, 5],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 2],
  [3, 3],
  [3, 4],
  [3, 5],
  [4, 2],
  [4, 3],
  [4, 4],
  [4, 5],
  [5, 2],
  [5, 3],
  [5, 4],
]

/** −aⁿ with an even exponent (with an odd one both readings agree). */
const NEG_POWER: readonly Pair[] = [
  ...[3, 4, 5, 6, 7, 8, 9].map((a) => [a, 2] as const),
  [2, 4],
  [3, 4],
  [4, 4],
  [5, 4],
]

const DECIMAL_BASES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12] as const

const has = (list: readonly Pair[], a: number, n: number): boolean =>
  list.some(([x, y]) => x === a && y === n)

/** Not 2² and not 2¹, where a·n = aⁿ. */
const coincides = (a: number, n: number): boolean => a === 2 && n <= 2

// Values and expressions --------------------------------------------------------------

const ipow = (a: number, n: number): number => R.pow(rat(a), n).n

function powerValue(d: PowerData): Rational {
  return R.pow(d.base, d.exp)
}

function valueOf(d: PowEvalData): Rational {
  switch (d.form) {
    case 'power':
      return powerValue(d)
    case 'neg-power':
      return rat(-ipow(d.a, d.exp))
    case 'coef':
      return rat(d.c * ipow(d.a, d.exp))
    case 'sum':
      return rat(ipow(d.a, d.exp) + ipow(d.b, d.exp2))
    case 'diff':
      return rat(d.k - ipow(d.a, d.exp))
    case 'bracket-product':
      return rat(ipow(d.c * d.a, d.exp))
  }
}

/** One factor as it appears in the product: −3 in brackets, 2/3 as a fraction. */
function factorExpr(d: PowerData): Expr {
  if (d.shown === 'fraction') return fracExpr(d.base.n, d.base.d)
  return d.base.n < 0 ? E.group(E.num(d.base)) : E.num(d.base)
}

function powerExpr(d: PowerData): Expr {
  const base =
    d.shown === 'fraction'
      ? E.group(fracExpr(d.base.n, d.base.d))
      : d.base.n < 0
        ? E.group(E.num(d.base))
        : E.num(d.base)
  return E.pow(base, d.exp)
}

const intPower = (a: number, n: number): PowerData => ({
  form: 'power',
  base: rat(a),
  exp: n,
  shown: 'integer',
})

const pow = (a: number, n: number): Expr => E.pow(E.num(a), n)

export function exprOf(d: PowEvalData): Expr {
  switch (d.form) {
    case 'power':
      return powerExpr(d)
    case 'neg-power':
      return E.neg(pow(d.a, d.exp))
    case 'coef':
      return E.mul(E.num(d.c), pow(d.a, d.exp))
    case 'sum':
      return E.add(pow(d.a, d.exp), pow(d.b, d.exp2))
    case 'diff':
      return E.sub(E.num(d.k), pow(d.a, d.exp))
    case 'bracket-product':
      return E.pow(E.group(E.mul(E.num(d.c), E.num(d.a))), d.exp)
  }
}

/** "3⁴ = 3·3·3·3". */
function productEq(d: PowerData): Equation {
  const factor = factorExpr(d)
  return E.eq(powerExpr(d), E.mul(...Array.from({ length: d.exp }, () => factor)))
}

/** The power whose exponent a student might multiply with: the (first) power of the data. */
function mainPower(d: PowEvalData): PowerData {
  switch (d.form) {
    case 'power':
      return d
    case 'bracket-product':
      return intPower(d.c * d.a, d.exp)
    default:
      return intPower(d.a, d.exp)
  }
}

const isFraction = (d: PowEvalData): boolean => d.form === 'power' && d.shown === 'fraction'

function answerValue(d: PowEvalData, value: Rational): AnswerValue {
  return isFraction(d) ? { kind: 'fraction', value } : { kind: 'number', value }
}

// Bugs (theory.md section 6) ----------------------------------------------------------

function bugsOf(d: PowEvalData): BugDef[] {
  const list: (BugDef | undefined)[] = []
  const bug = (tag: string, value: Rational): BugDef => ({ tag, answer: answerValue(d, value) })
  const times = (a: number, n: number): number => a * n
  switch (d.form) {
    case 'power':
      if (d.exp === 0) list.push(bug('pow.eval.zero-exponent-zero', rat(0)))
      list.push(bug('pow.eval.base-times-exponent', R.mul(d.base, rat(d.exp))))
      if (d.base.n < 0) list.push(bug('pow.eval.neg-base-wrong-sign', R.neg(powerValue(d))))
      break
    case 'neg-power':
      list.push(bug('pow.eval.base-times-exponent', rat(-times(d.a, d.exp))))
      list.push(bug('pow.eval.minus-taken-into-base', rat(ipow(d.a, d.exp))))
      break
    case 'coef':
      list.push(bug('pow.eval.base-times-exponent', rat(d.c * times(d.a, d.exp))))
      list.push(bug('pow.eval.product-before-power', rat(ipow(d.c * d.a, d.exp))))
      break
    case 'sum':
      list.push(bug('pow.eval.base-times-exponent', rat(times(d.a, d.exp) + times(d.b, d.exp2))))
      break
    case 'diff':
      list.push(bug('pow.eval.base-times-exponent', rat(d.k - times(d.a, d.exp))))
      break
    case 'bracket-product':
      list.push(bug('pow.eval.base-times-exponent', rat(times(d.c * d.a, d.exp))))
      break
  }
  return distinctBugs(answerValue(d, valueOf(d)), list)
}

// Levels --------------------------------------------------------------------------------

function problems(d: PowEvalData, level: PowLevel): string[] {
  const ok = ((): boolean => {
    switch (level.stage) {
      case 'small':
      case 'larger':
        return (
          d.form === 'power' &&
          d.shown === 'integer' &&
          d.base.d === 1 &&
          has(level.stage === 'small' ? SMALL : LARGER, d.base.n, d.exp)
        )
      case 'negative':
        return d.form === 'power' && d.shown === 'integer' && negativeFits(d)
      case 'scope':
        return scopeFits(d)
      case 'special':
        return d.form === 'power' && specialFits(d)
    }
  })()
  return ok ? [] : [`does not fit the level ${level.stage}`]
}

function negativeFits(d: PowerData): boolean {
  return d.base.d === 1 && d.base.n < 0 && has(NEGATIVE, -d.base.n, d.exp)
}

function scopeFits(d: PowEvalData): boolean {
  const small = (a: number, n: number) =>
    a >= 2 && a <= 9 && (n === 2 || n === 3) && !coincides(a, n)
  switch (d.form) {
    case 'power':
      return d.shown === 'integer' && negativeFits(d)
    case 'neg-power':
      return has(NEG_POWER, d.a, d.exp)
    case 'coef':
      return d.c >= 2 && d.c <= 5 && d.a >= 2 && d.a <= 5 && small(d.a, d.exp) && d.c !== d.a
    case 'sum':
      return (
        d.a !== d.b &&
        small(d.a, d.exp) &&
        small(d.b, d.exp2) &&
        ipow(d.a, d.exp) + ipow(d.b, d.exp2) <= 200 &&
        (d.exp === 2 || d.a <= 4) &&
        (d.exp2 === 2 || d.b <= 4)
      )
    case 'diff':
      return (
        has(SMALL, d.a, d.exp) &&
        d.k % 10 === 0 &&
        d.k > ipow(d.a, d.exp) &&
        d.k <= 200 &&
        !coincides(d.a, d.exp)
      )
    case 'bracket-product':
      return (
        d.c >= 2 &&
        d.c <= 5 &&
        d.a >= 2 &&
        d.a <= 5 &&
        d.c !== d.a &&
        (d.exp === 2 || (d.exp === 3 && d.c * d.a <= 6))
      )
  }
}

function specialFits(d: PowerData): boolean {
  const { n, d: den } = d.base
  switch (d.shown) {
    case 'integer':
      return den === 1 && (d.exp === 0 || d.exp === 1) && Math.abs(n) >= 2 && Math.abs(n) <= 20
    case 'decimal':
      return (d.exp === 2 || d.exp === 3) && DECIMAL_BASES.some((m) => R.eq(rat(m, 10), d.base))
    case 'fraction':
      return (d.exp === 2 || d.exp === 3) && n >= 1 && n <= 5 && den >= 2 && den <= 5 && n !== den
  }
}

function candidate(level: PowLevel, rng: Rng): PowEvalData {
  switch (level.stage) {
    case 'small':
    case 'larger': {
      const [a, n] = rng.pick(level.stage === 'small' ? SMALL : LARGER)
      return intPower(a, n)
    }
    case 'negative': {
      const [a, n] = rng.pick(NEGATIVE)
      return intPower(-a, n)
    }
    case 'scope': {
      const form = rng.weighted([
        ['neg-power', 3],
        ['power', 2],
        ['coef', 2],
        ['sum', 1.5],
        ['diff', 1],
        ['bracket-product', 1],
      ] as const)
      switch (form) {
        case 'neg-power': {
          const [a, exp] = rng.pick(NEG_POWER)
          return { form, a, exp }
        }
        case 'power': {
          // Mostly even exponents, the contrast to −aⁿ.
          const even = NEGATIVE.filter(([, n]) => n % 2 === 0)
          const [a, n] = rng.chance(0.7) ? rng.pick(even) : rng.pick(NEGATIVE)
          return intPower(-a, n)
        }
        case 'coef':
          return { form, c: rng.int(2, 5), a: rng.int(2, 5), exp: rng.int(2, 3) }
        case 'sum':
          return {
            form,
            a: rng.int(2, 9),
            exp: rng.chance(0.8) ? 2 : 3,
            b: rng.int(2, 9),
            exp2: rng.chance(0.8) ? 2 : 3,
          }
        case 'diff': {
          const [a, exp] = rng.pick(SMALL)
          const value = ipow(a, exp)
          return { form, k: 10 * (Math.floor(value / 10) + rng.int(1, 5)), a, exp }
        }
        case 'bracket-product':
          return { form, c: rng.int(2, 5), a: rng.int(2, 5), exp: rng.chance(0.8) ? 2 : 3 }
      }
      break
    }
    case 'special': {
      const kind = rng.weighted([
        ['zero', 3],
        ['one', 2],
        ['fraction', 3],
        ['decimal', 3],
      ] as const)
      switch (kind) {
        case 'zero':
        case 'one': {
          const a = rng.int(2, kind === 'zero' ? 12 : 20)
          return intPower(rng.chance(0.3) ? -a : a, kind === 'zero' ? 0 : 1)
        }
        case 'fraction':
          return {
            form: 'power',
            base: rat(rng.int(1, 5), rng.int(2, 5)),
            exp: rng.int(2, 3),
            shown: 'fraction',
          }
        case 'decimal':
          return {
            form: 'power',
            base: rat(rng.pick(DECIMAL_BASES), 10),
            exp: rng.int(2, 3),
            shown: 'decimal',
          }
      }
    }
  }
  return FALLBACK[level.stage]
}

const FALLBACK: Readonly<Record<Stage, PowEvalData>> = {
  small: intPower(5, 2),
  larger: intPower(3, 4),
  negative: intPower(-3, 4),
  scope: { form: 'neg-power', a: 3, exp: 2 },
  special: intPower(7, 0),
}

// Texts ---------------------------------------------------------------------------------

export function listSaid(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

/** a·a = a², a²·a = a³, …: "3·3 = 9, 9·3 = 27, 27·3 = 81". */
function partialProducts(a: number, n: number): Equation[] {
  const out: Equation[] = []
  let p = a
  for (let i = 2; i <= n; i++) {
    out.push(E.eq(E.mul(E.num(p), E.num(a)), E.num(p * a)))
    p *= a
  }
  return out
}

/** "3² = 9" with an expandable sub-solution when the power has an exponent of at least 2. */
function powerStep(t: Toolkit, key: string, a: number, n: number): Step {
  const said = t.say(key, { eq: E.eq(pow(a, n), E.num(ipow(a, n))) })
  return a >= 2 && n >= 2
    ? { ...said, sub: { skill: 'pow.eval', generator: 'pow.eval.basic', data: intPower(a, n) } }
    : said
}

/** The staircase a², a¹ for the exponent 0. */
function stairs(d: PowerData): Equation[] {
  return [2, 1].map((n) => E.eq(powerExpr({ ...d, exp: n }), E.num(R.pow(d.base, n))))
}

function explainPower(d: PowerData, t: Toolkit): Step[] {
  const value = powerValue(d)
  const result = t.say('common.result', { result: E.eq(powerExpr(d), E.num(value)) })
  if (d.exp === 0) {
    const base = E.num(d.base)
    return [
      t.say('pow.eval.step.stairs', { list: listSaid(t, stairs(d)), a: d.base }),
      t.say('pow.eval.step.zero', {
        eq: E.eq(powerExpr(d), E.divide(base, d.base.n < 0 ? E.group(base) : base)),
      }),
      result,
    ]
  }
  if (d.exp === 1) return [t.say('pow.eval.step.one'), result]
  const steps: Step[] = [t.say('pow.eval.step.product', { eq: productEq(d) })]
  if (d.shown === 'fraction') {
    const { n, d: den } = d.base
    const factors = (x: number) => E.mul(...Array.from({ length: d.exp }, () => E.num(x)))
    steps.push(
      t.say('pow.eval.step.fraction', {
        eq: E.eq(E.frac(factors(n), factors(den)), fracExpr(ipow(n, d.exp), ipow(den, d.exp))),
      }),
    )
    steps.push(fractionResult(t, powerExpr(d), ipow(d.base.n, d.exp), ipow(den, d.exp)))
    return steps
  }
  if (d.shown === 'decimal') {
    // The base without its decimal point: 0.3 → 3, 0.03 → 3, 1.2 → 12, 0.25 → 25.
    const places = R.decimalPlaces(d.base) ?? 0
    const m = R.mul(d.base, rat(10 ** places)).n
    steps.push(
      t.say('pow.eval.step.decimal', {
        eq: E.eq(E.pow(m < 0 ? E.group(E.num(m)) : E.num(m), d.exp), E.num(ipow(m, d.exp))),
        places: places * d.exp,
      }),
    )
    steps.push(result)
    return steps
  }
  if (d.base.n < 0) {
    steps.push(t.say('pow.eval.step.sign', { n: d.exp, parity: d.exp % 2 === 0 ? 'even' : 'odd' }))
    steps.push(powerStep(t, 'pow.eval.step.size', -d.base.n, d.exp))
  } else if (d.exp > 2) {
    steps.push({
      ...t.say('pow.eval.step.multiply', { list: listSaid(t, partialProducts(d.base.n, d.exp)) }),
      uses: 'num.mul.facts',
    })
  }
  steps.push(result)
  return steps
}

function explain(d: PowEvalData, t: Toolkit): Step[] {
  const result = t.say('common.result', { result: E.eq(exprOf(d), E.num(valueOf(d))) })
  switch (d.form) {
    case 'power':
      return explainPower(d, t)
    case 'neg-power':
      return [
        t.say('pow.eval.step.scope', {
          a: d.a,
          eq: E.eq(exprOf(d), E.neg(E.group(pow(d.a, d.exp)))),
        }),
        powerStep(t, 'pow.eval.step.power-first', d.a, d.exp),
        result,
      ]
    case 'coef': {
      const p = ipow(d.a, d.exp)
      return [
        powerStep(t, 'pow.eval.step.before-dot', d.a, d.exp),
        t.say('pow.eval.step.then', { eq: E.eq(E.mul(E.num(d.c), E.num(p)), E.num(d.c * p)) }),
        result,
      ]
    }
    case 'sum': {
      const p = ipow(d.a, d.exp)
      const q = ipow(d.b, d.exp2)
      return [
        t.say('pow.eval.step.before-dash', {
          count: 2,
          list: listSaid(t, [E.eq(pow(d.a, d.exp), E.num(p)), E.eq(pow(d.b, d.exp2), E.num(q))]),
        }),
        t.say('pow.eval.step.then', { eq: E.eq(E.add(E.num(p), E.num(q)), E.num(p + q)) }),
        result,
      ]
    }
    case 'diff': {
      const p = ipow(d.a, d.exp)
      return [
        {
          ...t.say('pow.eval.step.before-dash', {
            count: 1,
            list: listSaid(t, [E.eq(pow(d.a, d.exp), E.num(p))]),
          }),
          sub: { skill: 'pow.eval', generator: 'pow.eval.basic', data: intPower(d.a, d.exp) },
        },
        t.say('pow.eval.step.then', { eq: E.eq(E.sub(E.num(d.k), E.num(p)), E.num(d.k - p)) }),
        result,
      ]
    }
    case 'bracket-product': {
      const base = d.c * d.a
      return [
        t.say('pow.eval.step.bracket', {
          eq: E.eq(E.mul(E.num(d.c), E.num(d.a)), E.num(base)),
        }),
        powerStep(t, 'pow.eval.step.then', base, d.exp),
        result,
      ]
    }
  }
}

function hints(d: PowEvalData, t: Toolkit): Said[] {
  const write = (p: PowerData) => t.say('pow.eval.hint.write', { eq: productEq(p) })
  switch (d.form) {
    case 'power':
      if (d.exp === 0) {
        return [
          t.say('pow.eval.hint.down', { a: d.base }),
          t.say('pow.eval.hint.stairs', { list: listSaid(t, stairs(d)) }),
        ]
      }
      if (d.exp === 1) return [t.say('pow.eval.hint.one')]
      if (d.shown === 'fraction') return [write(d), t.say('pow.eval.hint.fraction')]
      if (d.shown === 'decimal') return [write(d), t.say('pow.eval.hint.decimal')]
      if (d.base.n < 0) return [t.say('pow.eval.hint.sign'), write(d)]
      return [t.say('pow.eval.hint.factors'), write(d)]
    case 'neg-power':
      return [
        t.say('pow.eval.hint.scope'),
        t.say('pow.eval.hint.write', {
          eq: E.eq(exprOf(d), E.neg(E.group(pow(d.a, d.exp)))),
        }),
      ]
    case 'bracket-product':
      return [t.say('pow.eval.hint.bracket')]
    default:
      return [t.say('pow.eval.hint.order'), write(mainPower(d))]
  }
}

function feedback(tag: string, d: PowEvalData, t: Toolkit): Said | undefined {
  const main = mainPower(d)
  switch (tag) {
    case 'pow.eval.base-times-exponent':
      return t.say('pow.eval.feedback.base-times-exponent', { eq: productEq(main) })
    case 'pow.eval.neg-base-wrong-sign':
      if (main.exp === 0) return zeroFeedback(main, t)
      if (main.exp === 1) return t.say('pow.eval.feedback.neg-base-one')
      return t.say('pow.eval.feedback.neg-base-wrong-sign', { eq: productEq(main) })
    case 'pow.eval.zero-exponent-zero':
      return zeroFeedback(main, t)
    case 'pow.eval.minus-taken-into-base':
      return d.form === 'neg-power'
        ? t.say('pow.eval.feedback.minus-taken-into-base', {
            a: d.a,
            eq: E.eq(exprOf(d), E.neg(E.group(pow(d.a, d.exp)))),
          })
        : undefined
    case 'pow.eval.product-before-power':
      return d.form === 'coef'
        ? t.say('pow.eval.feedback.product-before-power', {
            a: d.a,
            c: d.c,
            p: pow(d.a, d.exp),
          })
        : undefined
    default:
      return undefined
  }
}

function zeroFeedback(d: PowerData, t: Toolkit): Said {
  return t.say('pow.eval.feedback.zero-stairs', { list: listSaid(t, stairs(d)), a: d.base })
}

export const powEvalGenerator = defineGenerator({
  id: 'pow.eval.basic',
  skill: 'pow.eval',
  levels: LEVELS,
  generate(level, rng): PowEvalData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d): AnswerSpec {
    const value = valueOf(d)
    return isFraction(d)
      ? { kind: 'fraction', value, reduced: true, mixed: 'allow' }
      : { kind: 'number', value }
  },
  bugs: bugsOf,
  render(d, t) {
    const said = t.say('common.calculate', { expr: exprOf(d) })
    if (isFraction(d)) {
      return { ...said, input: { kind: 'fraction', mixed: R.compare(valueOf(d), R.ONE) > 0 } }
    }
    const signed =
      d.form === 'neg-power' || d.form === 'diff' || (d.form === 'power' && d.base.n < 0)
    const decimal = d.form === 'power' && d.shown === 'decimal'
    return {
      ...said,
      input: { kind: 'number', keypad: signed ? 'signed' : decimal ? 'decimal' : 'digits' },
    }
  },
  explain,
  hints,
  feedback,
})
