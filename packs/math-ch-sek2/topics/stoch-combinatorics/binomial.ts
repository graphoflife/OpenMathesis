/**
 * comb.binomial (theory.md sections 4 and 6): choices without order and the binomial coefficient.
 * Level 1: C(n, 2) for handshakes and matches, n ≤ 20. 2: C(n, k), n ≤ 15, k from 3 to 5, in
 * context or bare. 3: symmetry and large n with small k (who stays home, a lottery 6 of 42;
 * calculator nCr allowed). 4: Pascal's triangle, a missing entry (`table`) or
 * C(n, k) + C(n, k + 1). 5: the coefficient of x^j in (ax + b)^n, n ≤ 6 (may be negative).
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  binom,
  binomSaid,
  binomTex,
  fact,
  factTex,
  factorialTex,
  falling,
  fallingTex,
  numTex,
  powSaid,
  signedTex,
} from './count.ts'
import { BINOMIAL_ORDERED } from './permutation.ts'

export const BINOM_TAG = {
  ordered: BINOMIAL_ORDERED,
  kFactorialOnly: 'comb.binomial.k-factorial-only',
  coefficientPowerIgnored: 'comb.binomial.coefficient-power-ignored',
} as const

export type BinomForm =
  'pairs' | 'choose' | 'bare' | 'sym' | 'stay' | 'lotto' | 'pascal' | 'pascal-sum' | 'coeff'
export type BinomCtx = 'handshake' | 'matches' | 'team' | 'books' | 'toppings' | 'trip' | 'bare'

export interface BinomData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: BinomForm
  readonly ctx: BinomCtx
  readonly n: number
  /** The k of C(n, k); coeff: the power j of x. */
  readonly k: number
  /** coeff: (a·x + b)^n. */
  readonly a?: number
  readonly b?: number
}

interface BinomLevel extends LevelDef {
  readonly stage: BinomData['stage']
}

const LEVELS: readonly BinomLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized('Paare', 'Paires', 'Coppie', 'Pairs', 'Pèrs'),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized('k aus n', 'k parmi n', 'n su k', 'k out of n', 'k ord n'),
  },
  {
    b: 0.1,
    stage: 3,
    names: localized(
      'Symmetrie und grosse Zahlen',
      'Symétrie et grands nombres',
      'Simmetria e numeri grandi',
      'Symmetry and large numbers',
      'Simmetria e gronds dumbers',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Pascalsches Dreieck',
      'Triangle de Pascal',
      'Triangolo di Tartaglia',
      "Pascal's triangle",
      'Triangul da Pascal',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Binomischer Lehrsatz',
      'Théorème du binôme',
      'Teorema binomiale',
      'Binomial theorem',
      'Teorem binomial',
    ),
  },
]

const nonzero = (rng: Rng, max: number) => rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)

function bodyOf(stage: BinomData['stage'], rng: Rng): BinomData {
  switch (stage) {
    case 1:
      return {
        stage,
        form: 'pairs',
        ctx: rng.pick(['handshake', 'matches'] as const),
        n: rng.int(4, 20),
        k: 2,
      }
    case 2: {
      const n = rng.int(6, 15)
      const k = rng.int(3, Math.min(5, n - 2))
      if (rng.chance(0.25)) return { stage, form: 'bare', ctx: 'bare', n, k }
      return { stage, form: 'choose', ctx: rng.pick(['team', 'books', 'toppings'] as const), n, k }
    }
    case 3: {
      const kind = rng.pick(['bare', 'stay', 'lotto'] as const)
      if (kind === 'lotto') {
        const k = rng.int(5, 6)
        return { stage, form: 'lotto', ctx: 'bare', n: rng.int(30, 45), k }
      }
      const n = rng.int(10, 30)
      const j = rng.int(1, 3)
      return kind === 'bare'
        ? { stage, form: 'sym', ctx: 'bare', n, k: n - j }
        : { stage, form: 'stay', ctx: 'trip', n, k: n - j }
    }
    case 4: {
      if (rng.chance(0.4)) {
        const n = rng.int(4, 7)
        return { stage, form: 'pascal', ctx: 'bare', n, k: rng.int(1, n - 1) }
      }
      const n = rng.int(5, 12)
      return { stage, form: 'pascal-sum', ctx: 'bare', n, k: rng.int(1, n - 2) }
    }
    case 5: {
      const n = rng.int(3, 6)
      const k = rng.int(1, n - 1)
      const a = rng.weighted([
        [2, 0.4],
        [3, 0.2],
        [-2, 0.2],
        [-1, 0.1],
        [-3, 0.1],
      ] as const)
      // Avoid a common factor such as (3x − 3): |b| ≠ |a| unless both are 1.
      const b0 = nonzero(rng, 3)
      const b = Math.abs(b0) === Math.abs(a) && Math.abs(a) > 1 ? Math.sign(b0) : b0
      return { stage, form: 'coeff', ctx: 'bare', n, k, a, b }
    }
  }
}

export function binomCount(d: BinomData): number {
  switch (d.form) {
    case 'pascal-sum':
      return binom(d.n + 1, d.k + 1)
    case 'coeff':
      return binom(d.n, d.k) * (d.a ?? 1) ** d.k * (d.b ?? 1) ** (d.n - d.k)
    default:
      return binom(d.n, d.k)
  }
}

function fits(d: BinomData, level: BinomLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  switch (level.stage) {
    case 1:
      if (d.form !== 'pairs' || d.k !== 2 || d.n > 20) problems.push('C(n, 2), n ≤ 20')
      break
    case 2:
      if (d.n > 15 || d.k < 3 || d.k > 5 || d.k > d.n - 2) problems.push('n ≤ 15, k from 3 to 5')
      break
    case 3:
      if (d.form === 'lotto' ? d.n > 45 || d.k > 6 : d.n - d.k > 3 || d.n - d.k < 1)
        problems.push('symmetry or C(n, k) up to C(45, 6)')
      break
    case 4:
      if (
        d.form === 'pascal' ? d.n > 7 || d.k < 1 || d.k >= d.n : d.form !== 'pascal-sum' || d.n > 12
      )
        problems.push('a row of Pascal up to n = 7, or a sum up to n = 12')
      break
    case 5:
      if (d.form !== 'coeff' || d.n > 6 || !d.a || !d.b || Math.abs(d.a) > 3 || Math.abs(d.b) > 3)
        problems.push('(ax + b)^n with n ≤ 6, a and b in −3…3')
      break
  }
  return problems
}

function binomBugs(d: BinomData) {
  const right = numberValue(binomCount(d))
  if (d.form === 'coeff') {
    const wrong = binom(d.n, d.k) * (d.b ?? 1) ** (d.n - d.k)
    return distinctBugs(right, [
      { tag: BINOM_TAG.coefficientPowerIgnored, answer: numberValue(wrong) },
    ])
  }
  if (d.form === 'pascal' || d.form === 'pascal-sum') return []
  const ordered = falling(d.n, d.k)
  const kOnly = d.n <= 15 ? fact(d.n) / fact(d.k) : undefined
  return distinctBugs(right, [
    ordered <= 1e12 && d.form !== 'stay' && d.form !== 'sym'
      ? { tag: BINOM_TAG.ordered, answer: numberValue(ordered) }
      : undefined,
    kOnly !== undefined && Number.isSafeInteger(kOnly)
      ? { tag: BINOM_TAG.kFactorialOnly, answer: numberValue(kOnly) }
      : undefined,
  ])
}

const x = E.v('x')

/** a·x + b as written. */
function linearExpr(a: number, b: number): Expr {
  const ax = Math.abs(a) === 1 ? x : E.mul(E.num(Math.abs(a)), x)
  const first = a < 0 ? E.neg(ax) : ax
  return b < 0 ? E.sub(first, E.num(-b)) : E.add(first, E.num(b))
}

const powerExpr = (d: BinomData) => E.pow(E.group(linearExpr(d.a ?? 1, d.b ?? 1)), d.n)
const xPower = (k: number) => (k === 1 ? x : E.pow(x, k))

/** Pascal's triangle rows 0…n, left-aligned, with "?" for C(n, k). */
export function pascalScene(n: number, ask?: number): Scene {
  const rows = Array.from({ length: n + 1 }, (_, r) =>
    Array.from({ length: n + 1 }, (_, c) => {
      if (c > r) return null
      if (r === n && c === ask) return '?'
      return binom(r, c)
    }),
  )
  return { type: 'table', rows }
}

/** C(n, k) = n·(n − 1)·…/k! = value, as LaTeX. */
function binomCalcTex(t: Toolkit, n: number, k: number): string {
  const j = Math.min(k, n - k)
  const head = j === k ? binomTex(n, k) : `${binomTex(n, k)} = ${binomTex(n, j)}`
  if (j === 0) return `${head} = 1`
  if (j === 1) return `${head} = ${numTex(t, n)}`
  return `${head} = \\frac{${fallingTex(n, j)}}{${factorialTex(j)}} = ${numTex(t, binom(n, k))}`
}

function binomPrompt(d: BinomData, t: Toolkit): Said {
  switch (d.form) {
    case 'pairs':
      return t.say('comb.binomial.prompt.pairs', { ctx: d.ctx, n: d.n })
    case 'choose':
      return t.say('comb.binomial.prompt.choose', { ctx: d.ctx, n: d.n, k: d.k })
    case 'bare':
    case 'sym':
      return t.say('comb.binomial.prompt.bare', { expr: binomSaid(t, d.n, d.k) })
    case 'stay':
      return t.say('comb.binomial.prompt.stay', { n: d.n, k: d.k })
    case 'lotto':
      return t.say('comb.binomial.prompt.lotto', { n: d.n, k: d.k })
    case 'pascal':
      return t.say('comb.binomial.prompt.pascal', { n: d.n })
    case 'pascal-sum':
      return t.say('comb.binomial.prompt.pascal-sum', {
        expr: {
          text: `$${binomTex(d.n, d.k)} + ${binomTex(d.n, d.k + 1)}$`,
          spoken: `${t.say('comb.read.binom', { n: d.n, k: d.k }).spoken} + ${t.say('comb.read.binom', { n: d.n, k: d.k + 1 }).spoken}`,
        },
      })
    case 'coeff':
      return t.say('comb.binomial.prompt.coeff', { term: xPower(d.k), expr: powerExpr(d) })
  }
}

function binomExplain(d: BinomData, t: Toolkit): Step[] {
  const total = binomCount(d)
  switch (d.form) {
    case 'pairs':
    case 'choose':
    case 'bare': {
      const ordered = falling(d.n, d.k)
      return [
        {
          ...t.say('comb.binomial.step.ordered', { k: d.k }),
          math: `${fallingTex(d.n, d.k)} = ${numTex(t, ordered)}`,
        },
        {
          ...t.say('comb.binomial.step.times', { k: d.k, kf: fact(d.k) }),
          math: `${factTex(d.k)} = ${factorialTex(d.k)} = ${numTex(t, fact(d.k))}`,
        },
        {
          ...t.say('comb.binomial.step.divide'),
          math: `${binomTex(d.n, d.k)} = \\frac{${numTex(t, ordered)}}{${numTex(t, fact(d.k))}} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'sym':
      return [
        t.say('comb.binomial.step.sym', { k: d.k, j: d.n - d.k }),
        { ...t.say('comb.binomial.step.compute'), math: binomCalcTex(t, d.n, d.k) },
      ]
    case 'stay':
      return [
        t.say('comb.binomial.step.stay', { k: d.k, j: d.n - d.k }),
        { ...t.say('comb.binomial.step.compute'), math: binomCalcTex(t, d.n, d.k) },
      ]
    case 'lotto':
      return [
        t.say('comb.binomial.step.lotto', { k: d.k }),
        { ...t.say('comb.binomial.step.calculator'), math: binomCalcTex(t, d.n, d.k) },
      ]
    case 'pascal': {
      const left = binom(d.n - 1, d.k - 1)
      const above = binom(d.n - 1, d.k)
      return [
        t.say('comb.binomial.step.pascal'),
        {
          ...t.say('comb.binomial.step.pascal-add', { left, above }),
          math: `${binomTex(d.n, d.k)} = ${binomTex(d.n - 1, d.k - 1)} + ${binomTex(d.n - 1, d.k)} = ${numTex(t, left)} + ${numTex(t, above)} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'pascal-sum': {
      const p = binom(d.n, d.k)
      const q = binom(d.n, d.k + 1)
      return [
        t.say('comb.binomial.step.pascal-rule'),
        {
          ...t.say('comb.binomial.step.compute'),
          math: `${binomTex(d.n, d.k)} + ${binomTex(d.n, d.k + 1)} = ${binomTex(d.n + 1, d.k + 1)} = ${numTex(t, total)}`,
        },
        {
          ...t.say('comb.binomial.step.pascal-check'),
          math: `${numTex(t, p)} + ${numTex(t, q)} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'coeff': {
      const a = d.a ?? 1
      const b = d.b ?? 1
      const j = d.n - d.k
      const c = binom(d.n, d.k)
      return [
        t.say('comb.binomial.step.coeff-choose', {
          n: d.n,
          k: d.k,
          j,
          ax: a === 1 ? x : E.mul(E.num(a), x),
          b,
          c,
        }),
        {
          ...t.say('comb.binomial.step.coeff'),
          math: `${binomTex(d.n, d.k)} \\cdot ${signedTex(t, a)}^{${d.k}} \\cdot ${signedTex(t, b)}^{${j}} = ${numTex(t, c)} \\cdot ${signedTex(t, a ** d.k)} \\cdot ${signedTex(t, b ** j)} = ${numTex(t, total)}`,
        },
      ]
    }
  }
}

function binomHints(d: BinomData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'pairs':
    case 'choose':
    case 'bare':
      return [
        t.say('comb.binomial.hint.order'),
        t.say('comb.binomial.hint.divide', { k: d.k, kf: fact(d.k) }),
      ]
    case 'sym':
      return [
        t.say('comb.binomial.hint.sym'),
        t.say('comb.binomial.hint.sym-small', {
          a: binomSaid(t, d.n, d.k),
          b: binomSaid(t, d.n, d.n - d.k),
        }),
      ]
    case 'stay':
      return [
        t.say('comb.binomial.hint.stay'),
        t.say('comb.binomial.hint.smaller', { j: d.n - d.k }),
      ]
    case 'lotto':
      return [t.say('comb.binomial.hint.order'), t.say('comb.binomial.hint.ncr')]
    case 'pascal':
    case 'pascal-sum':
      return [t.say('comb.binomial.hint.pascal'), t.say('comb.binomial.hint.pascal-rule')]
    case 'coeff':
      return [
        t.say('comb.binomial.hint.coeff', { n: d.n }),
        t.say('comb.binomial.hint.coeff-count', { k: d.k, c: binomSaid(t, d.n, d.k) }),
      ]
  }
}

export function binomFeedback(tag: string, d: BinomData, t: Toolkit): Said | undefined {
  switch (tag) {
    case BINOM_TAG.ordered:
      return t.say('comb.binomial.feedback.ordered', { k: d.k, kf: fact(d.k) })
    case BINOM_TAG.kFactorialOnly:
      return t.say('comb.binomial.feedback.k-factorial-only', { nk: d.n - d.k })
    case BINOM_TAG.coefficientPowerIgnored:
      return t.say('comb.binomial.feedback.coefficient-power-ignored', {
        a: d.a ?? 1,
        pow: powSaid(t, d.a ?? 1, d.k),
      })
    default:
      return undefined
  }
}

export const binomialGenerator = defineGenerator({
  id: 'comb.binomial.basic',
  skill: 'comb.binomial',
  levels: LEVELS,
  generate(level, rng): BinomData {
    return bodyOf(level.stage, rng)
  },
  check: (d, level) => fits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(binomCount(d)) }),
  bugs: binomBugs,
  render: (d, t) => ({
    ...binomPrompt(d, t),
    ...(d.form === 'pascal' ? { scenes: [pascalScene(d.n, d.k)] } : {}),
    input: d.form === 'coeff' ? { kind: 'number', keypad: 'signed' } : { kind: 'number' },
  }),
  explain: binomExplain,
  hints: binomHints,
  feedback: binomFeedback,
})
