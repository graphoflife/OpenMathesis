/**
 * alg.pow.rational (theory.md sections 3 and 7): five levels.
 * 1. a^(1/n) with a whole result (32^(1/5) = 2).
 * 2. a^(m/n) with a whole result (16^(3/4) = 8), sometimes the exponent asked (8^□ = 4).
 * 3. a negative exponent or a fraction as base (27^(−2/3) = 1/9; (4/9)^(3/2) = 8/27).
 * 4. Roots of x as one power: the exponent asked as a fraction (√x · ³√x = x^□, □ = 5/6).
 * 5. Partial root extraction (√72 = □ · √2), combining (√12 + √27 = □ · √3), and the root of
 *    a sum (√(9 + 16)).
 */
import {
  E,
  R,
  gcd,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Expr,
  type Rational,
  type Rng,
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
import { enterable, mathList, numExpr } from './shared.ts'

export type RationalData =
  /** (p/q)^(n) as base, exponent ±m/n: value (p/q)^(±m). q = 1: a whole base. */
  | {
      readonly form: 'power'
      readonly p: number
      readonly q: number
      readonly n: number
      readonly m: number
      readonly neg: boolean
      readonly ask: 'value' | 'exponent'
    }
  /**
   * mul: ⁿ¹√(x^a1) · ⁿ²√(x^a2); div: the quotient; nest: ⁿ²√(ⁿ¹√(x^a1)). `second: 'power'`
   * writes the second factor as x^(a2/n2).
   */
  | {
      readonly form: 'one-power'
      readonly op: 'mul' | 'div' | 'nest'
      readonly n1: number
      readonly a1: number
      readonly n2: number
      readonly a2: number
      readonly second: 'root' | 'power'
    }
  /** √(k²·s) (one k) or √(k1²·s) + √(k2²·s) = □ · √s. */
  | { readonly form: 'partial'; readonly s: number; readonly ks: readonly number[] }
  /** √(p² + q²) for a Pythagorean triple. */
  | { readonly form: 'sum-root'; readonly p: number; readonly q: number }

type Stage = 'unit' | 'whole' | 'reciprocal' | 'one-power' | 'roots'

interface RationalLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly RationalLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    names: localized(
      'Stammbruch als Hochzahl',
      'Fraction unitaire comme exposant',
      'Frazione unitaria come esponente',
      'Unit fractions as exponents',
      'Fracziun unitara sco exponent',
    ),
  },
  {
    b: -0.5,
    stage: 'whole',
    names: localized(
      'Bruch als Hochzahl, ganzes Ergebnis',
      'Fraction comme exposant, résultat entier',
      'Frazione come esponente, risultato intero',
      'Fractional exponents, whole results',
      'Fracziun sco exponent, resultat entir',
    ),
  },
  {
    b: 0.2,
    stage: 'reciprocal',
    names: localized(
      'Negative Hochzahl, Bruch als Basis',
      'Exposant négatif, fraction comme base',
      'Esponente negativo, frazione come base',
      'Negative exponents and fractions as bases',
      'Exponent negativ, fracziun sco basa',
    ),
  },
  {
    b: 0.8,
    stage: 'one-power',
    names: localized(
      'Wurzeln als eine Potenz',
      'Racines en une seule puissance',
      'Radici come una sola potenza',
      'Roots as one power',
      'Ragischs sco ina potenza',
    ),
  },
  {
    b: 1.3,
    stage: 'roots',
    names: localized(
      'Teilweise Wurzelziehen',
      'Extraire la racine en partie',
      'Estrarre in parte la radice',
      'Simplifying roots',
      'Prender la ragisch per part',
    ),
  },
]

const TRIPLES: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 15],
  [9, 12],
  [12, 16],
  [7, 24],
  [20, 21],
  [15, 20],
  [12, 5],
  [4, 3],
  [8, 6],
]
const SQUARE_FREE = [2, 3, 5, 6, 7] as const

const TAG = {
  factor: 'alg.pow.rational.exp-as-factor',
  swapped: 'alg.pow.rational.root-index-swapped',
  negative: 'alg.pow.rational.negative-sign',
  sum: 'alg.pow.rational.root-of-sum',
  fractionAdd: 'alg.pow.rational.exp-fraction-add',
  multiplied: 'alg.pow.rational.exp-multiplied',
} as const

// Values --------------------------------------------------------------------------------

type PowerData = Extract<RationalData, { form: 'power' }>
type OneData = Extract<RationalData, { form: 'one-power' }>

const baseOf = (d: PowerData): Rational => rat(d.p ** d.n, d.q ** d.n)
const expOf = (d: PowerData): Rational => rat(d.neg ? -d.m : d.m, d.n)
const valueOf = (d: PowerData): Rational => R.pow(rat(d.p, d.q), d.neg ? -d.m : d.m)

/** The exponents of the two factors and of the result. */
function exponents(d: OneData): { e1: Rational; e2: Rational; result: Rational } {
  const e1 = rat(d.a1, d.n1)
  if (d.op === 'nest') return { e1, e2: rat(1, d.n2), result: rat(d.a1, d.n1 * d.n2) }
  const e2 = rat(d.a2, d.n2)
  return { e1, e2, result: d.op === 'mul' ? R.add(e1, e2) : R.sub(e1, e2) }
}

const triple = (p: number, q: number): number => Math.round(Math.sqrt(p * p + q * q))

function partialAnswer(d: Extract<RationalData, { form: 'partial' }>): number {
  return d.ks.reduce((s, k) => s + k, 0)
}

function answerOf(d: RationalData): AnswerSpec {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent') return { kind: 'fraction', value: rat(d.m, d.n) }
      return d.q === 1 && !d.neg
        ? { kind: 'number', value: valueOf(d) }
        : { kind: 'fraction', value: valueOf(d), reduced: true }
    case 'one-power':
      return { kind: 'fraction', value: exponents(d).result }
    case 'partial':
      return { kind: 'number', value: rat(partialAnswer(d)) }
    case 'sum-root':
      return { kind: 'number', value: rat(triple(d.p, d.q)) }
  }
}

function asValue(spec: AnswerSpec, value: Rational): AnswerValue {
  return spec.kind === 'fraction' ? { kind: 'fraction', value } : { kind: 'number', value }
}

function correctValue(d: RationalData): AnswerValue {
  const spec = answerOf(d)
  return asValue(spec, (spec as { value: Rational }).value)
}

// Bugs (theory.md section 6) ------------------------------------------------------------

const SAFE = 1e12

function bugsOf(d: RationalData): BugDef[] {
  const spec = answerOf(d)
  const bug = (tag: string, value: Rational): BugDef => ({ tag, answer: asValue(spec, value) })
  const out: (BugDef | undefined)[] = []
  switch (d.form) {
    case 'power': {
      if (d.ask === 'exponent') {
        out.push(bug(TAG.swapped, rat(d.n, d.m)))
        break
      }
      out.push(bug(TAG.factor, R.mul(baseOf(d), expOf(d))))
      if ((d.n * d.n) % d.m === 0) {
        const k = (d.n * d.n) / d.m
        if (d.p ** k <= SAFE && d.q ** k <= SAFE) {
          const v = R.pow(rat(d.p, d.q), d.neg ? -k : k)
          if (v.d <= 100) out.push(bug(TAG.swapped, v))
        }
      }
      if (d.neg) out.push(bug(TAG.negative, R.neg(R.pow(rat(d.p, d.q), d.m))))
      break
    }
    case 'one-power':
      if (d.op === 'mul') {
        out.push(bug(TAG.fractionAdd, rat(d.a1 + d.a2, d.n1 + d.n2)))
        out.push(bug(TAG.multiplied, rat(d.a1 * d.a2, d.n1 * d.n2)))
      }
      break
    case 'sum-root':
      out.push(bug(TAG.sum, rat(d.p + d.q)))
      break
    case 'partial':
      break
  }
  return distinctBugs(
    correctValue(d),
    out.filter((b) => b && enterable(b.answer.kind, (b.answer as { value: Rational }).value)),
  )
}

// Generation ----------------------------------------------------------------------------

const ALLOWED: Readonly<Record<Stage, readonly RationalData['form'][]>> = {
  unit: ['power'],
  whole: ['power'],
  reciprocal: ['power'],
  'one-power': ['one-power'],
  roots: ['partial', 'sum-root'],
}

function problems(d: RationalData, level: RationalLevel): string[] {
  const out: string[] = []
  if (!ALLOWED[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  switch (d.form) {
    case 'power': {
      range(d.n, 2, 5, 'root index')
      if (d.p ** d.n > 1000 || d.q ** d.n > 1000) out.push('base above 1000')
      if (gcd(d.m, d.n) !== 1) out.push('exponent not reduced')
      if (level.stage === 'unit') {
        range(d.p, 2, 10, 'root value')
        if (d.m !== 1 || d.q !== 1 || d.neg) out.push('not a unit fraction')
        if (d.p === 2 && d.n === 2) out.push('4^(1/2): 4 · 1/2 is also 2')
      } else if (level.stage === 'whole') {
        range(d.p, 2, 5, 'root value')
        range(d.m, 2, 4, 'numerator')
        if (d.q !== 1 || d.neg) out.push('not a whole positive case')
        if (d.p ** d.m > 1000) out.push('result above 1000')
      } else {
        range(d.p, 1, 5, 'numerator of the base')
        range(d.q, 1, 5, 'denominator of the base')
        range(d.m, 1, 3, 'numerator')
        range(d.n, 2, 4, 'root index')
        if (d.ask !== 'value') out.push('exponent asked at level 3')
        if (gcd(d.p, d.q) !== 1 || d.p === d.q) out.push('base fraction not reduced')
        if (d.q === 1 && !d.neg) out.push('neither negative nor a fraction')
        if (d.p === 1 && d.q === 1) out.push('base 1')
      }
      break
    }
    case 'one-power': {
      const { result } = exponents(d)
      range(d.n1, 2, d.op === 'nest' ? 4 : 6, 'first root index')
      range(d.n2, 2, d.op === 'nest' ? 4 : 6, 'second root index')
      range(d.a1, 1, 5, 'first inner exponent')
      if (d.a1 % d.n1 === 0) out.push('first factor is a whole power')
      if (d.op === 'nest') {
        if (d.a2 !== 1 || d.second !== 'root') out.push('nest has one inner power')
      } else {
        range(d.a2, 1, 5, 'second inner exponent')
        if (d.a2 % d.n2 === 0) out.push('second factor is a whole power')
        if (d.second === 'power' && gcd(d.a2, d.n2) !== 1) out.push('written exponent not reduced')
      }
      if (R.isInteger(result) || R.sign(result) <= 0) out.push('result not a positive fraction')
      break
    }
    case 'partial': {
      if (!(SQUARE_FREE as readonly number[]).includes(d.s)) out.push('radicand not square-free')
      if (d.ks.length < 1 || d.ks.length > 2) out.push('one or two roots')
      for (const k of d.ks) {
        range(k, 2, 10, 'square factor root')
        if (k * k * d.s > 300) out.push('radicand above 300')
      }
      if (d.ks.length === 2 && d.ks[0] === d.ks[1]) out.push('equal roots')
      break
    }
    case 'sum-root':
      if (!TRIPLES.some(([p, q]) => p === d.p && q === d.q)) out.push('not a listed triple')
      break
  }
  return out
}

function powerCandidate(stage: Stage, rng: Rng): PowerData {
  switch (stage) {
    case 'unit': {
      const n = rng.weighted([
        [2, 3],
        [3, 3],
        [4, 2],
        [5, 1.5],
      ] as const)
      const top = Math.floor(1000 ** (1 / n) + 1e-9)
      return {
        form: 'power',
        p: rng.int(2, Math.min(10, top)),
        q: 1,
        n,
        m: 1,
        neg: false,
        ask: rng.chance(0.3) ? 'exponent' : 'value',
      }
    }
    case 'whole': {
      const n = rng.int(2, 5)
      const m = rng.int(2, 4)
      return {
        form: 'power',
        p: rng.int(2, 5),
        q: 1,
        n,
        m,
        neg: false,
        ask: rng.chance(0.3) ? 'exponent' : 'value',
      }
    }
    default: {
      const fraction = rng.chance(0.5)
      return {
        form: 'power',
        p: fraction ? rng.int(1, 5) : rng.int(2, 5),
        q: fraction ? rng.int(2, 5) : 1,
        n: rng.int(2, 4),
        m: rng.int(1, 3),
        neg: fraction ? rng.chance(0.5) : true,
        ask: 'value',
      }
    }
  }
}

function candidate(level: RationalLevel, rng: Rng): RationalData {
  switch (level.stage) {
    case 'unit':
    case 'whole':
    case 'reciprocal':
      return powerCandidate(level.stage, rng)
    case 'one-power': {
      const op = rng.weighted([
        ['mul', 3],
        ['div', 2],
        ['nest', 1],
      ] as const)
      if (op === 'nest')
        return {
          form: 'one-power',
          op,
          n1: rng.int(2, 4),
          a1: rng.int(1, 3),
          n2: rng.int(2, 4),
          a2: 1,
          second: 'root',
        }
      return {
        form: 'one-power',
        op,
        n1: rng.int(2, 6),
        a1: rng.int(1, 5),
        n2: rng.int(2, 6),
        a2: rng.int(1, 5),
        second: rng.chance(0.3) ? 'power' : 'root',
      }
    }
    case 'roots': {
      if (rng.chance(0.25)) {
        const [p, q] = rng.pick(TRIPLES)
        return { form: 'sum-root', p, q }
      }
      const s = rng.pick(SQUARE_FREE)
      const top = Math.min(10, Math.floor(Math.sqrt(300 / s)))
      const k1 = rng.int(2, top)
      if (rng.chance(0.5)) return { form: 'partial', s, ks: [k1] }
      return { form: 'partial', s, ks: [k1, rng.int(2, top)] }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, RationalData>> = {
  unit: { form: 'power', p: 2, q: 1, n: 5, m: 1, neg: false, ask: 'value' },
  whole: { form: 'power', p: 2, q: 1, n: 4, m: 3, neg: false, ask: 'value' },
  reciprocal: { form: 'power', p: 3, q: 1, n: 3, m: 2, neg: true, ask: 'value' },
  'one-power': { form: 'one-power', op: 'mul', n1: 2, a1: 1, n2: 3, a2: 1, second: 'root' },
  roots: { form: 'partial', s: 2, ks: [6] },
}

// Math pieces ---------------------------------------------------------------------------

const X = E.v('x')
/** a/n as written (not reduced). */
const fr = (a: number, n: number): Expr => E.frac(E.num(a), E.num(n))
/** x^a (a = 1: x). */
const xPow = (a: number): Expr => (a === 1 ? X : E.pow(X, a))
const xTo = (e: Expr): Expr => E.pow(X, e)
/** A fraction as a power base is bracketed: (4/9)^(3/2). */
const asBase = (e: Expr, fraction: boolean): Expr => (fraction ? E.group(e) : e)

const baseM = (d: PowerData): Expr => numExpr(baseOf(d))

function givenPower(d: PowerData, exp?: Expr): Expr {
  return E.pow(asBase(baseM(d), d.q !== 1), exp ?? numExpr(expOf(d)))
}

/** ⁿ√B written for the base of `d`. */
const rootOfBase = (d: PowerData): Expr => E.root(d.n, baseM(d))

/** B^(m/n) without the sign of the exponent. */
const positivePower = (d: PowerData): Expr =>
  E.pow(asBase(baseM(d), d.q !== 1), numExpr(rat(d.m, d.n)))

/** B^(m/n) = (ⁿ√B)^m, or ⁿ√B for m = 1. */
function meaning(d: PowerData): Expr {
  const r = rootOfBase(d)
  return E.chain('=', positivePower(d), d.m === 1 ? r : E.pow(E.group(r), d.m))
}

/** The first factor as written: ⁿ¹√(x^a1). */
const first = (d: OneData): Expr => E.root(d.n1, xPow(d.a1))

function secondM(d: OneData): Expr {
  return d.second === 'power' ? xTo(fr(d.a2, d.n2)) : E.root(d.n2, xPow(d.a2))
}

function givenOne(d: OneData): Expr {
  if (d.op === 'nest') return E.root(d.n2, first(d))
  return d.op === 'mul' ? E.dotted(first(d), secondM(d)) : E.divide(first(d), secondM(d))
}

/** √r. */
const sqrtOf = (r: number): Expr => E.root(2, E.num(r))
/** k√s. */
const kRoot = (k: number, s: number): Expr => E.mul(E.num(k), sqrtOf(s))

function partialGiven(d: Extract<RationalData, { form: 'partial' }>): Expr {
  return E.sum(d.ks.map((k) => sqrtOf(k * k * d.s)))
}

function sumRootGiven(d: Extract<RationalData, { form: 'sum-root' }>): Expr {
  return E.root(2, E.add(E.num(d.p * d.p), E.num(d.q * d.q)))
}

/** A chain without repeated pieces (1/5 = 1/5). */
function dedupe(t: Toolkit, parts: readonly Expr[]): Expr {
  const out: Expr[] = []
  for (const p of parts) if (!out.some((o) => t.latex(o) === t.latex(p))) out.push(p)
  return E.chain('=', ...out)
}

/** a1/n1 ± a2/n2 = c1/L ± c2/L = result. */
function fractionSum(t: Toolkit, d: OneData): Expr {
  const l = (d.n1 * d.n2) / gcd(d.n1, d.n2)
  const op = (a: Expr, b: Expr) => (d.op === 'div' ? E.sub(a, b) : E.add(a, b))
  const { result } = exponents(d)
  // Drop the middle when the denominators are already equal, and repeated pieces.
  return dedupe(t, [
    op(fr(d.a1, d.n1), fr(d.a2, d.n2)),
    op(fr((d.a1 * l) / d.n1, l), fr((d.a2 * l) / d.n2, l)),
    numExpr(result),
  ])
}

// Texts ---------------------------------------------------------------------------------

function render(d: RationalData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent')
        return {
          ...t.say('alg.pow.rational.prompt.exponent', {
            eq: E.chain('=', givenPower(d, E.BOX), numExpr(valueOf(d))),
          }),
          input: { kind: 'fraction' },
        }
      return {
        ...t.say('alg.pow.rational.prompt.value', { expr: givenPower(d) }),
        input:
          answerOf(d).kind === 'number'
            ? { kind: 'number', keypad: 'digits' }
            : { kind: 'fraction' },
      }
    case 'one-power':
      return {
        ...t.say('alg.pow.rational.prompt.one-power', {
          eq: E.chain('=', givenOne(d), xTo(E.BOX)),
        }),
        input: { kind: 'fraction' },
      }
    case 'partial':
      return {
        ...t.say('alg.pow.rational.prompt.partial', {
          eq: E.chain('=', partialGiven(d), E.dotted(E.BOX, sqrtOf(d.s))),
        }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'sum-root':
      return {
        ...t.say('alg.pow.rational.prompt.value', { expr: sumRootGiven(d) }),
        input: { kind: 'number', keypad: 'digits' },
      }
  }
}

const result = (t: Toolkit, e: Expr): Step => t.say('common.result', { result: e })

function explainPower(d: PowerData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const v = valueOf(d)
  if (d.ask === 'exponent') {
    const p = E.num(d.p)
    steps.push(
      t.say('alg.pow.rational.step.same-base', {
        p: d.p,
        eq1: E.chain('=', baseM(d), E.pow(p, d.n)),
        eq2: E.chain('=', numExpr(v), E.pow(p, d.m)),
      }),
    )
    steps.push(
      t.say('alg.pow.rational.step.compare', {
        n: d.n,
        m: d.m,
        eq: E.chain('=', E.BOX, fr(d.m, d.n)),
      }),
    )
    steps.push(result(t, E.chain('=', givenPower(d, numExpr(rat(d.m, d.n))), numExpr(v))))
    return steps
  }
  const positive = positivePower(d)
  const base = asBase(numExpr(rat(d.p, d.q)), d.q !== 1)
  const up = R.pow(rat(d.p, d.q), d.m)
  const recip = (e: Expr): Expr => E.frac(E.num(1), e)
  if (d.neg)
    steps.push(
      t.say('alg.pow.rational.step.negative', {
        eq: E.chain('=', givenPower(d), recip(positive)),
      }),
    )
  steps.push(
    t.say(d.m === 1 ? 'alg.pow.rational.step.meaning-root' : 'alg.pow.rational.step.meaning', {
      n: d.n,
      m: d.m,
      eq: meaning(d),
    }),
  )
  steps.push(
    t.say('alg.pow.rational.step.root', {
      eq: E.chain('=', rootOfBase(d), numExpr(rat(d.p, d.q))),
      check: E.chain('=', E.pow(base, d.n), baseM(d)),
    }),
  )
  if (d.m > 1)
    steps.push(
      t.say('alg.pow.rational.step.then', {
        eq: E.chain('=', E.pow(base, d.m), numExpr(up)),
      }),
    )
  if (d.neg)
    steps.push(
      t.say('alg.pow.rational.step.reciprocal', {
        eq: dedupe(t, [recip(positive), recip(numExpr(up)), numExpr(v)]),
      }),
    )
  steps.push(result(t, E.chain('=', givenPower(d), numExpr(v))))
  return steps
}

function explainOne(d: OneData, t: Toolkit): Step[] {
  const { result: r } = exponents(d)
  const steps: Step[] = []
  if (d.op === 'nest') {
    steps.push(
      t.say('alg.pow.rational.step.as-powers', {
        list: E.chain('=', first(d), xTo(fr(d.a1, d.n1))),
      }),
    )
    steps.push(
      t.say('alg.pow.rational.step.nest', {
        eq: E.chain(
          '=',
          E.pow(xTo(fr(d.a1, d.n1)), fr(1, d.n2)),
          xTo(E.mul(fr(d.a1, d.n1), fr(1, d.n2))),
          xTo(numExpr(r)),
        ),
      }),
    )
  } else {
    const rows = [E.chain('=', first(d), xTo(fr(d.a1, d.n1)))]
    if (d.second === 'root') rows.push(E.chain('=', secondM(d), xTo(fr(d.a2, d.n2))))
    steps.push(t.say('alg.pow.rational.step.as-powers', { list: mathList(t, rows) }))
    steps.push(
      t.say(d.op === 'mul' ? 'alg.pow.rational.step.add' : 'alg.pow.rational.step.subtract', {
        eq: fractionSum(t, d),
      }),
    )
  }
  steps.push(result(t, E.chain('=', givenOne(d), xTo(numExpr(r)))))
  return steps
}

function explainPartial(d: Extract<RationalData, { form: 'partial' }>, t: Toolkit): Step[] {
  const steps: Step[] = d.ks.map((k) =>
    t.say('alg.pow.rational.step.square-factor', {
      r: k * k * d.s,
      sq: k * k,
      eq: E.chain('=', sqrtOf(k * k * d.s), E.dotted(sqrtOf(k * k), sqrtOf(d.s)), kRoot(k, d.s)),
    }),
  )
  const total = partialAnswer(d)
  if (d.ks.length === 2)
    steps.push(
      t.say('alg.pow.rational.step.collect', {
        eq: E.chain('=', E.add(...d.ks.map((k) => kRoot(k, d.s))), kRoot(total, d.s)),
      }),
    )
  steps.push(result(t, E.chain('=', partialGiven(d), kRoot(total, d.s))))
  return steps
}

function explainSumRoot(d: Extract<RationalData, { form: 'sum-root' }>, t: Toolkit): Step[] {
  const s = d.p * d.p + d.q * d.q
  const c = triple(d.p, d.q)
  return [
    t.say('alg.pow.rational.step.add-first', {
      eq: E.chain('=', E.add(E.num(d.p * d.p), E.num(d.q * d.q)), E.num(s)),
    }),
    t.say('alg.pow.rational.step.then', { eq: E.chain('=', sqrtOf(s), E.num(c)) }),
    result(t, E.chain('=', sumRootGiven(d), E.num(c))),
  ]
}

function explain(d: RationalData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'power':
      return explainPower(d, t)
    case 'one-power':
      return explainOne(d, t)
    case 'partial':
      return explainPartial(d, t)
    case 'sum-root':
      return explainSumRoot(d, t)
  }
}

/**
 * ⁿ√(x^a) = x^(a/n) with letters. Core writes roots with a number as index
 * only, so the rule is written here and read by the topic.
 */
const rootRule = (t: Toolkit): Said => ({
  text: '$\\sqrt[n]{x^{a}} = x^{\\frac{a}{n}}$',
  spoken: t.msg('alg.pow.rational.sp.root-rule'),
})

function hints(d: RationalData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'power':
      if (d.ask === 'exponent')
        return [
          t.say('alg.pow.rational.hint.same-base', { b: baseM(d), v: numExpr(valueOf(d)) }),
          t.say('alg.pow.rational.hint.denominator'),
        ]
      return [
        d.neg
          ? t.say('alg.pow.rational.hint.negative')
          : t.say('alg.pow.rational.hint.denominator'),
        t.say('alg.pow.rational.hint.which', { n: d.n, b: baseM(d) }),
      ]
    case 'one-power':
      return [
        t.say('alg.pow.rational.hint.as-power', { rule: rootRule(t) }),
        t.say(`alg.pow.rational.hint.${d.op}`),
      ]
    case 'partial':
      return [
        t.say('alg.pow.rational.hint.square', { r: d.ks[0]! * d.ks[0]! * d.s }),
        t.say('alg.pow.rational.hint.pull'),
      ]
    case 'sum-root':
      return [t.say('alg.pow.rational.hint.sum'), t.say('alg.pow.rational.hint.no-law')]
  }
}

function feedback(tag: string, d: RationalData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.factor:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.exp-as-factor', {
        prod: E.dotted(baseM(d), numExpr(expOf(d))),
        eq: meaning(d),
      })
    case TAG.swapped:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.root-index-swapped', {
        n: d.n,
        m: d.m,
        eq: meaning(d),
      })
    case TAG.negative:
      if (d.form !== 'power') return undefined
      return t.say('alg.pow.rational.feedback.negative-sign', {
        eq: E.chain('=', E.pow(E.num(2), -1), fr(1, 2)),
      })
    case TAG.sum:
      if (d.form !== 'sum-root') return undefined
      return t.say('alg.pow.rational.feedback.root-of-sum', {
        eq: E.chain('=', E.add(E.num(d.p * d.p), E.num(d.q * d.q)), E.num(d.p * d.p + d.q * d.q)),
      })
    case TAG.fractionAdd:
      if (d.form !== 'one-power') return undefined
      return t.say('alg.pow.rational.feedback.exp-fraction-add', { eq: fractionSum(t, d) })
    case TAG.multiplied:
      if (d.form !== 'one-power') return undefined
      return t.say('alg.pow.rational.feedback.exp-multiplied', { eq: fractionSum(t, d) })
    default:
      return undefined
  }
}

export const algPowRationalGenerator = defineGenerator({
  id: 'alg.pow.rational.basic',
  skill: 'alg.pow.rational',
  levels: LEVELS,
  candidate,
  fallback: (level) => FALLBACK[level.stage],
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** Classic examples for lessons and the summary. */
export const EIGHT_TWO_THIRDS: RationalData = {
  form: 'power',
  p: 2,
  q: 1,
  n: 3,
  m: 2,
  neg: false,
  ask: 'value',
}
export const SQRT_TIMES_CBRT: RationalData = {
  form: 'one-power',
  op: 'mul',
  n1: 2,
  a1: 1,
  n2: 3,
  a2: 1,
  second: 'root',
}
export const SQRT_72: RationalData = { form: 'partial', s: 2, ks: [6] }
