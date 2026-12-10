/**
 * Multiplying and dividing negative numbers (`int.muldiv`, theory.md sections 3 and 5): L1 positive
 * times negative; L2 negative times negative; L3 division and the missing factor; L4 more factors,
 * tens and zero. "Sign first, then size".
 */
import { E, rat, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { factStep } from '../num-times-tables/generators.ts'
import {
  type IntMulDivData,
  listSaid,
  MINUS_WINS,
  nz,
  productExpr,
  quotientExpr,
  sameSigns,
  SIGN_DROPPED,
  SIGNED,
  signed,
  signFeedback,
  twoSigns,
} from './common.ts'

type MulStage = 'pos-neg' | 'neg-neg' | 'divide' | 'more'

interface MulLevel extends LevelDef {
  readonly stage: MulStage
}

const MUL_LEVELS: readonly MulLevel[] = [
  {
    b: -1.2,
    stage: 'pos-neg',
    names: localized(
      'Positiv mal negativ',
      'Positif fois négatif',
      'Positivo per negativo',
      'Positive times negative',
      'Positiv giada negativ',
    ),
  },
  {
    b: -0.4,
    stage: 'neg-neg',
    names: localized(
      'Negativ mal negativ',
      'Négatif fois négatif',
      'Negativo per negativo',
      'Negative times negative',
      'Negativ giada negativ',
    ),
  },
  {
    b: 0.4,
    stage: 'divide',
    names: localized(
      'Dividieren und fehlender Faktor',
      'Diviser et facteur manquant',
      'Dividere e fattore mancante',
      'Dividing and the missing factor',
      'Divider ed il factur che manca',
    ),
  },
  {
    b: 1.1,
    stage: 'more',
    names: localized(
      'Mehrere Faktoren, Zehner und null',
      'Plusieurs facteurs, dizaines et zéro',
      'Più fattori, decine e zero',
      'More factors, tens and zero',
      'Plirs facturs, diesch e nulla',
    ),
  },
]

const productOf = (fs: readonly number[]): number => fs.reduce((p, f) => p * f, 1) + 0

function numbersOf(d: IntMulDivData): number[] {
  switch (d.form) {
    case 'product':
    case 'sign':
      return [...d.factors]
    case 'quotient':
      return [d.a, d.b]
    case 'missing':
      return [d.known, d.product]
  }
}

function mulResult(d: IntMulDivData): number {
  switch (d.form) {
    case 'product':
    case 'sign':
      return productOf(d.factors)
    case 'quotient':
      return d.a / d.b + 0
    case 'missing':
      return d.product / d.known + 0
  }
}

const negativesOf = (nums: readonly number[]): number => nums.filter((n) => n < 0).length

/** Choice index of a sign item: positive, negative, zero. */
const signIndex = (v: number): number => (v > 0 ? 0 : v < 0 ? 1 : 2)
const SIGN_NAMES = ['positive', 'negative', 'zero'] as const

function mulProblems(d: IntMulDivData, level: MulLevel): string[] {
  const out: string[] = []
  const nums = numbersOf(d)
  if (nums.some((n) => !Number.isInteger(n))) return ['a number is not whole']
  if (negativesOf(nums) === 0) out.push('no negative number')
  const stage = level.stage
  const small = (m: number) => m >= 2 && m <= 10
  switch (d.form) {
    case 'product': {
      const f = d.factors
      const mags = f.map(Math.abs)
      const r = productOf(f)
      if (stage === 'pos-neg' || stage === 'neg-neg') {
        if (f.length !== 2) out.push('two factors expected')
        if (!mags.every(small)) out.push('factors 2 to 10 without the sign')
        if (stage === 'pos-neg' && negativesOf(f) !== 1) out.push('exactly one negative factor')
        if (stage === 'neg-neg' && negativesOf(f) === 2 && mags[0] === mags[1]) {
          out.push('no square (−a) · (−a)')
        }
      } else if (stage === 'more') {
        const zeros = f.filter((n) => n === 0).length
        const tens = mags.filter((m) => m >= 20 && m % 10 === 0).length
        if (zeros > 0) {
          if (zeros !== 1 || f.length > 3 || !mags.every((m) => m === 0 || small(m))) {
            out.push('a zero product: one 0 and factors 2 to 10')
          }
        } else if (tens > 0) {
          const ok = (m: number) => (m >= 2 && m <= 9) || (m >= 20 && m <= 90 && m % 10 === 0)
          if (f.length !== 2 || !mags.every(ok) || Math.abs(r) > 900) {
            out.push('tens: two factors, product up to 900')
          }
        } else {
          if (f.length < 3 || f.length > 4) out.push('three or four factors')
          if (mags.some((m) => m < 1 || m > 10)) out.push('factors up to 10')
          if (mags.filter((m) => m === 1).length > 1) out.push('at most one factor ±1')
          if (Math.abs(r) > 200) out.push('product above 200')
        }
      } else out.push('no products at this level')
      break
    }
    case 'quotient': {
      if (d.b === 0 || d.a % d.b !== 0) return [...out, 'not a whole-number quotient']
      const q = Math.abs(d.a / d.b)
      const m = Math.abs(d.b)
      if (stage === 'divide') {
        if (!small(q) || !small(m)) out.push('quotient and divisor 2 to 10')
      } else if (stage === 'more') {
        if (q < 11 || q > 30 || m < 2 || m > 9 || Math.abs(d.a) > 200) {
          out.push('a two-digit quotient, a one-digit divisor')
        }
      } else out.push('no quotients at this level')
      break
    }
    case 'missing': {
      if (stage !== 'divide') out.push('missing factors belong to level 2')
      if (d.known === 0 || d.product % d.known !== 0) return [...out, 'not a whole-number factor']
      if (!small(Math.abs(d.known)) || !small(Math.abs(d.product / d.known))) {
        out.push('factors 2 to 10')
      }
      break
    }
    case 'sign': {
      if (stage !== 'more') out.push('sign items belong to level 3')
      if (d.factors.length < 4 || d.factors.length > 5) out.push('four or five factors')
      if (d.factors.filter((n) => n === 0).length > 1) out.push('at most one 0')
      if (!d.factors.every((n) => n === 0 || small(Math.abs(n)))) out.push('factors 2 to 10')
      break
    }
  }
  return out
}

function mulCandidate(level: MulLevel, rng: Rng): IntMulDivData {
  switch (level.stage) {
    case 'pos-neg': {
      const a = rng.int(2, 10)
      const b = rng.int(2, 10)
      return { form: 'product', factors: rng.chance(0.5) ? [a, -b] : [-a, b] }
    }
    case 'neg-neg': {
      const [s1, s2] = rng.chance(0.5) ? [-1, -1] : twoSigns(rng)
      return { form: 'product', factors: [s1 * rng.int(2, 10), s2 * rng.int(2, 10)] }
    }
    case 'divide': {
      const [s1, s2] = twoSigns(rng)
      const b = rng.int(2, 10)
      const q = rng.int(2, 10)
      if (rng.chance(0.6)) return { form: 'quotient', a: s1 * q * b, b: s2 * b }
      const known = s1 * b
      return {
        form: 'missing',
        known,
        product: known * s2 * q,
        side: rng.chance(0.5) ? 'left' : 'right',
      }
    }
    case 'more': {
      const roll = rng.int(1, 20)
      if (roll <= 6) {
        const count = rng.chance(0.7) ? 3 : 4
        const max = count === 3 ? 7 : 5
        return {
          form: 'product',
          factors: Array.from({ length: count }, () => nz(rng, 1, max)),
        }
      }
      if (roll <= 9) {
        const [s1, s2] = twoSigns(rng)
        const a = 10 * rng.int(2, 9)
        const b = rng.chance(0.5) ? 10 * rng.int(2, 4) : rng.int(2, 9)
        return { form: 'product', factors: [s1 * a, s2 * b] }
      }
      if (roll <= 13) {
        const [s1, s2] = twoSigns(rng)
        const b = rng.int(2, 9)
        return { form: 'quotient', a: s1 * rng.int(11, 30) * b, b: s2 * b }
      }
      if (roll <= 17) {
        const count = rng.int(4, 5)
        const factors = Array.from({ length: count }, () => nz(rng, 2, 10))
        if (rng.chance(0.15)) factors[rng.int(0, count - 1)] = 0
        return { form: 'sign', factors }
      }
      const count = rng.int(2, 3)
      const factors = Array.from({ length: count }, () => nz(rng, 2, 10))
      factors[rng.int(0, count - 1)] = 0
      return { form: 'product', factors }
    }
  }
}

const MUL_FALLBACK: Readonly<Record<MulStage, IntMulDivData>> = {
  'pos-neg': { form: 'product', factors: [3, -4] },
  'neg-neg': { form: 'product', factors: [-3, -4] },
  divide: { form: 'quotient', a: -24, b: -6 },
  more: { form: 'product', factors: [-2, 3, -5] },
}

function mulBugs(d: IntMulDivData): BugDef[] {
  const r = mulResult(d)
  const anyNegative = negativesOf(numbersOf(d)) > 0
  if (d.form === 'sign') {
    return distinctBugs({ kind: 'choice', index: signIndex(r) }, [
      anyNegative && r > 0
        ? { tag: MINUS_WINS, answer: { kind: 'choice', index: signIndex(-1) } }
        : undefined,
      r < 0 ? { tag: SIGN_DROPPED, answer: { kind: 'choice', index: signIndex(1) } } : undefined,
    ])
  }
  return distinctBugs(numberValue(r), [
    anyNegative && r > 0 ? { tag: MINUS_WINS, answer: numberValue(-r) } : undefined,
    r < 0 ? { tag: SIGN_DROPPED, answer: numberValue(-r) } : undefined,
  ])
}

/** "(−3) · □ = 15" with the locale's multiplication sign. */
function boxedProduct(t: Toolkit, d: Extract<IntMulDivData, { form: 'missing' }>): Said {
  const sample = t.latex(E.mul(E.num(2), E.num(3)))
  const op = sample.slice(1, -1)
  const k = t.latex(signed(d.known))
  const left = d.side === 'left' ? `\\square${op}${k}` : `${k}${op}\\square`
  return { text: `$${left} = ${t.latex(E.num(d.product))}$`, spoken: '' }
}

function missingProduct(d: Extract<IntMulDivData, { form: 'missing' }>, m: number): Expr {
  return productExpr(d.side === 'left' ? [m, d.known] : [d.known, m])
}

/** p jumps of n from 0 on the number line: p · n as repeated addition. */
export function jumpScene(t: Toolkit, p: number, n: number): NumberLineScene {
  const r = p * n
  return {
    type: 'number-line',
    min: Math.floor((r - 1) / 5) * 5,
    max: 5,
    tick: 1,
    labelEvery: 5,
    marks: [
      { at: 0, tone: 'a' },
      { at: r, tone: 'c' },
    ],
    jumps: Array.from({ length: p }, (_, i) => ({
      from: i * n,
      to: (i + 1) * n,
      label: t.num(n),
    })),
  }
}

/** The sign step for two numbers: same signs give plus, different signs minus. */
function signStep(t: Toolkit, kind: 'mul' | 'div', a: number, b: number): Said {
  const s = sameSigns(a, b)
  return t.say(kind === 'mul' ? 'int.muldiv.step.sign-two' : 'int.muldiv.step.sign-divide', {
    same: s,
    sign: s === 'same' ? 'positive' : 'negative',
  })
}

function explainMul(d: IntMulDivData, t: Toolkit): Step[] {
  const r = mulResult(d)
  switch (d.form) {
    case 'product': {
      const expr = productExpr(d.factors)
      const result = t.say('common.result', { result: E.eq(expr, E.num(r)) })
      if (d.factors.includes(0)) return [t.say('int.muldiv.step.zero'), result]
      const mags = d.factors.map(Math.abs)
      if (d.factors.length === 2) {
        const [a, b] = d.factors as [number, number]
        const p = Math.max(a, b)
        const n = Math.min(a, b)
        const jumps = n < 0 && p > 0 && p <= 5 && Math.abs(r) <= 50
        const sign: Step = jumps
          ? { ...t.say('int.muldiv.step.sign-jumps', { p, n }), scene: jumpScene(t, p, n) }
          : signStep(t, 'mul', a, b)
        const size = t.say('int.muldiv.step.size', {
          eq: E.eq(E.mul(E.num(mags[0]!), E.num(mags[1]!)), E.num(Math.abs(r))),
        })
        const fact = mags.every((m) => m <= 10)
          ? factStep(size, { a: mags[0]!, b: mags[1]!, missing: 'none' })
          : size
        return [sign, fact, result]
      }
      const n = negativesOf(d.factors)
      const running: Equation[] = []
      let acc = mags[0]!
      for (const m of mags.slice(1)) {
        running.push(E.eq(E.mul(E.num(acc), E.num(m)), E.num(acc * m)))
        acc *= m
      }
      return [
        t.say('int.muldiv.step.sign-count', { n, parity: n % 2 === 0 ? 'even' : 'odd' }),
        t.say('int.muldiv.step.size-chain', { list: listSaid(t, running) }),
        result,
      ]
    }
    case 'quotient': {
      const q = Math.abs(r)
      const m = Math.abs(d.b)
      const size = t.say('int.muldiv.step.size-divide', {
        eq: E.eq(E.divide(E.num(Math.abs(d.a)), E.num(m)), E.num(q)),
      })
      return [
        signStep(t, 'div', d.a, d.b),
        q <= 10 ? factStep(size, { a: q, b: m, missing: 'a' }) : size,
        t.say('int.muldiv.step.check', { eq: E.eq(productExpr([r, d.b]), E.num(d.a)) }),
        t.say('common.result', { result: E.eq(quotientExpr(d.a, d.b), E.num(r)) }),
      ]
    }
    case 'missing': {
      const m = Math.abs(r)
      const k = Math.abs(d.known)
      const size = t.say('int.muldiv.step.size-divide', {
        eq: E.eq(E.divide(E.num(Math.abs(d.product)), E.num(k)), E.num(m)),
      })
      return [
        t.say('int.muldiv.step.missing', { expr: quotientExpr(d.product, d.known) }),
        signStep(t, 'div', d.product, d.known),
        factStep(size, { a: m, b: k, missing: 'a' }),
        t.say('int.muldiv.step.missing-result', {
          m: r,
          eq: E.eq(missingProduct(d, r), E.num(d.product)),
        }),
      ]
    }
    case 'sign': {
      if (d.factors.includes(0)) {
        return [
          t.say('int.muldiv.step.zero-sign'),
          t.say('int.muldiv.step.sign-answer', { sign: 'zero' }),
        ]
      }
      const n = negativesOf(d.factors)
      return [
        t.say('int.muldiv.step.count', { n }),
        t.say('int.muldiv.step.sign-answer', { sign: SIGN_NAMES[signIndex(r)]! }),
      ]
    }
  }
}

function renderMul(d: IntMulDivData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'product':
      return { ...t.say('common.calculate', { expr: productExpr(d.factors) }), input: SIGNED }
    case 'quotient':
      return { ...t.say('common.calculate', { expr: quotientExpr(d.a, d.b) }), input: SIGNED }
    case 'missing':
      return {
        ...t.say('int.muldiv.prompt.missing', {
          eq: boxedProduct(t, d),
          k: d.known,
          p: d.product,
          side: d.side,
        }),
        input: SIGNED,
      }
    case 'sign':
      return {
        ...t.say('int.muldiv.prompt.sign', { expr: productExpr(d.factors) }),
        input: {
          kind: 'choice',
          options: SIGN_NAMES.map((s) => t.msg('int.muldiv.option', { sign: s })),
        },
      }
  }
}

function hintsMul(d: IntMulDivData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'product':
      if (d.factors.includes(0))
        return [t.say('int.muldiv.hint.sign-first'), t.say('int.muldiv.hint.zero')]
      return [
        t.say('int.muldiv.hint.sign-first'),
        t.say(d.factors.length === 2 ? 'int.muldiv.hint.rule' : 'int.muldiv.hint.count'),
      ]
    case 'quotient':
      return [t.say('int.muldiv.hint.sign-first'), t.say('int.muldiv.hint.rule-divide')]
    case 'missing':
      return [
        t.say('int.muldiv.hint.missing'),
        t.say('int.muldiv.hint.missing-calc', { expr: quotientExpr(d.product, d.known) }),
      ]
    case 'sign':
      return [t.say('int.muldiv.hint.no-calc'), t.say('int.muldiv.hint.count')]
  }
}

function feedbackMul(tag: string, d: IntMulDivData, t: Toolkit): Said | undefined {
  if (tag !== MINUS_WINS && tag !== SIGN_DROPPED) return undefined
  switch (d.form) {
    case 'sign': {
      const n = negativesOf(d.factors)
      return t.say('int.muldiv.feedback.count', { n, parity: n % 2 === 0 ? 'even' : 'odd' })
    }
    case 'missing': {
      const wrong = -mulResult(d)
      return t.say('int.muldiv.feedback.missing', {
        eq: E.eq(missingProduct(d, wrong), E.num(d.known * wrong)),
        p: d.product,
      })
    }
    default:
      return signFeedback(tag, negativesOf(numbersOf(d)), t)
  }
}

export const intMulDivGenerator = defineGenerator({
  id: 'int.muldiv.basic',
  skill: 'int.muldiv',
  levels: MUL_LEVELS,
  candidate: mulCandidate,
  fallback: (level) => MUL_FALLBACK[level.stage],
  attempts: 300,
  check: mulProblems,
  answer(d) {
    const r = mulResult(d)
    return d.form === 'sign'
      ? { kind: 'choice', count: 3, correct: signIndex(r) }
      : { kind: 'number', value: rat(r) }
  },
  bugs: mulBugs,
  render: renderMul,
  explain: explainMul,
  hints: hintsMul,
  feedback: feedbackMul,
})
