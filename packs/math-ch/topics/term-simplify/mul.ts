/**
 * Multiplying monomials (theory.md, skill term.mul, year 7): the sign first,
 * then numbers with numbers and letters with letters, equal letters counted
 * into a power. The five levels are the five stages of section 3. Letters a, b,
 * m, n, y (section 7: no x in products); coefficients 2–9, products up to 81.
 */
import {
  E,
  evaluate,
  rat,
  substitute,
  type Equation,
  type Expr,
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
import { distinctBugs } from '../../src/lib.ts'
import {
  keyOf,
  kindExpr,
  letterFactors,
  lettersOf,
  monoExpr,
  TAG as COLLECT_TAG,
} from './generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Data ---------------------------------------------------------------------------------

/** A factor as written: its signed number (±1 is not written before letters) and its letters ('a', 'mn', 'a2'). */
export interface MulFactor {
  readonly c: number
  readonly v: string
}

/** A product of factors as written; `sq`: the single factor is squared, (3a)². */
export interface MulData {
  readonly f: readonly MulFactor[]
  readonly sq?: boolean
}

export const MUL_TAG = {
  powerDropped: 'term.mul.power-dropped',
  addedInstead: 'term.mul.added-instead',
  signLost: 'term.mul.sign-lost',
  squareCoefficientKept: 'term.mul.square-coefficient-kept',
} as const

/** The factors multiplied: a square counts its factor twice. */
const factorsOf = (d: MulData): readonly MulFactor[] => (d.sq ? [d.f[0]!, d.f[0]!] : d.f)
const coefOf = (d: MulData) => factorsOf(d).reduce((p, f) => p * f.c, 1)
const keyOfData = (d: MulData) =>
  keyOf(
    factorsOf(d)
      .map((f) => f.v)
      .join(''),
  )
export const mulAnswer = (d: MulData): Expr => monoExpr(coefOf(d), keyOfData(d), true)
const lettersIn = (d: MulData) =>
  [...new Set(d.f.flatMap((f) => lettersOf(f.v).map(([l]) => l)))].sort()
const negatives = (d: MulData) => factorsOf(d).filter((f) => f.c < 0).length

// Writing --------------------------------------------------------------------------------

/** The positive part of a factor: [4, a] for 4a, [a] for a, [3] for 3. */
function positiveParts(f: MulFactor): Expr[] {
  const letters = letterFactors(f.v)
  const abs = Math.abs(f.c)
  return abs === 1 && letters.length > 0 ? letters : [E.num(abs), ...letters]
}

const single = (parts: readonly Expr[]): Expr => (parts.length === 1 ? parts[0]! : E.mul(...parts))

/** A negative factor as one node: −2a, −y, −3. */
function negativeFactor(f: MulFactor): Expr {
  const letters = letterFactors(f.v)
  if (letters.length === 0) return E.num(f.c)
  if (f.c === -1) return E.neg(single(letters))
  return E.mul(E.num(f.c), ...letters)
}

const factorNode = (f: MulFactor): Expr => (f.c < 0 ? negativeFactor(f) : single(positiveParts(f)))

/**
 * The product as written: 3 · 4a, 3b · 4a, 2a · a, (−2a) · 3b, (−y) · (−4y),
 * (3a)². A negative factor gets brackets (the first one explicitly, later ones
 * from the renderer); positive factors are flattened so the dots fall between them.
 */
export function productExpr(d: MulData): Expr {
  if (d.sq) return E.pow(E.group(factorNode(d.f[0]!)), 2)
  const args: Expr[] = []
  d.f.forEach((f, i) => {
    if (f.c < 0) args.push(i === 0 ? E.group(negativeFactor(f)) : negativeFactor(f))
    else args.push(...positiveParts(f))
  })
  return E.mul(...args)
}

// Bugs (theory.md section 6) -------------------------------------------------------------

const exprBug = (tag: string, value: Expr): BugDef => ({
  tag,
  answer: { kind: 'expression', value },
})

/** The highest power a letter has in one factor. */
function powerIn(v: string, letter: string): number {
  return lettersOf(v)
    .filter(([l]) => l === letter)
    .reduce((s, [, p]) => s + p, 0)
}

/** Letters that occur in two or more factors. */
function repeatedLetters(d: MulData): string[] {
  const fs = factorsOf(d)
  return lettersIn(d).filter((l) => fs.filter((f) => powerIn(f.v, l) > 0).length >= 2)
}

const sameLetterPart = (d: MulData) => {
  const fs = factorsOf(d)
  return fs[0]!.v !== '' && fs.every((f) => keyOf(f.v) === keyOf(fs[0]!.v))
}

function mulBugs(d: MulData): BugDef[] {
  const fs = factorsOf(d)
  const coef = coefOf(d)
  const key = keyOfData(d)
  const out: (BugDef | undefined)[] = []
  const first = d.f[0]!
  if (d.sq && Math.abs(first.c) !== 1)
    out.push(
      exprBug(MUL_TAG.squareCoefficientKept, monoExpr(first.c, keyOf(first.v + first.v), true)),
    )
  if (repeatedLetters(d).length > 0) {
    const dropped = lettersIn(d)
      .map((l) => {
        const p = Math.max(...fs.map((f) => powerIn(f.v, l)))
        return p === 1 ? l : `${l}${p}`
      })
      .join('')
    out.push(exprBug(MUL_TAG.powerDropped, monoExpr(coef, keyOf(dropped), true)))
  }
  if (sameLetterPart(d)) {
    const sum = fs.reduce((s, f) => s + f.c, 0)
    if (sum !== 0) out.push(exprBug(MUL_TAG.addedInstead, monoExpr(sum, keyOf(fs[0]!.v), true)))
  }
  if (negatives(d) > 0) out.push(exprBug(MUL_TAG.signLost, monoExpr(-coef, key, true)))
  // The numbers added (4a · 5b = 9ab): only where at least two numbers are written.
  if (!sameLetterPart(d) && fs.filter((f) => Math.abs(f.c) > 1).length >= 2) {
    const sum = fs.reduce((s, f) => s + (Math.abs(f.c) > 1 ? Math.abs(f.c) : 0), 0)
    out.push(exprBug(COLLECT_TAG.productAdded, monoExpr(Math.sign(coef) * sum, key, true)))
  }
  return distinctBugs({ kind: 'expression', value: mulAnswer(d) }, out)
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5

interface MulLevel extends LevelDef {
  readonly stage: Stage
}

const MUL_LEVELS: readonly MulLevel[] = [
  {
    b: -1.1,
    stage: 1,
    names: same(
      'Zahl mal Term',
      'Nombre fois expression',
      'Numero per espressione',
      'Number times a term',
      'Dumber giada term',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: same(
      'Verschiedene Variablen',
      'Lettres différentes',
      'Lettere diverse',
      'Different letters',
      'Variablas differentas',
    ),
  },
  {
    b: 0.3,
    stage: 3,
    names: same(
      'Gleiche Variablen: Potenzen',
      'Mêmes lettres : puissances',
      'Lettere uguali: potenze',
      'Equal letters: powers',
      'Medemas variablas: potenzas',
    ),
  },
  {
    b: 0.9,
    stage: 4,
    names: same(
      'Negative Faktoren',
      'Facteurs négatifs',
      'Fattori negativi',
      'Negative factors',
      'Facturs negativs',
    ),
  },
  {
    b: 1.4,
    stage: 5,
    names: same(
      'Drei Faktoren und Quadrate',
      'Trois facteurs et carrés',
      'Tre fattori e quadrati',
      'Three factors and squares',
      'Trais facturs e quadrats',
    ),
  },
]

/** Letters that cannot be mistaken for digits or signs, without x (section 7). */
const LETTERS = ['a', 'b', 'm', 'n', 'y'] as const
const PAIRS = ['ab', 'mn'] as const

const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

function stage1(rng: Rng): MulData {
  const k = rng.int(2, 9)
  const mono = { c: rng.int(2, 9), v: rng.chance(0.75) ? rng.pick(LETTERS) : rng.pick(PAIRS) }
  const num = { c: k, v: '' }
  return { f: rng.chance(0.7) ? [num, mono] : [mono, num] }
}

function stage2(rng: Rng): MulData {
  const [p, q] = rng.sample(LETTERS, 2) as [string, string]
  return {
    f: [
      { c: rng.chance(0.2) ? 1 : rng.int(2, 9), v: p },
      { c: rng.int(2, 9), v: q },
    ],
  }
}

function stage3(rng: Rng): MulData {
  const v = rng.pick(LETTERS)
  const variant = rng.weighted([
    ['two', 0.6],
    ['one', 0.15],
    ['cube', 0.1],
    ['power', 0.15],
  ] as const)
  switch (variant) {
    case 'two':
      return {
        f: [
          { c: rng.int(2, 9), v },
          { c: rng.int(2, 9), v },
        ],
      }
    case 'one':
      return {
        f: [
          { c: rng.int(2, 9), v },
          { c: 1, v },
        ],
      }
    case 'cube':
      return rng.chance(0.5)
        ? {
            f: [
              { c: 1, v },
              { c: 1, v },
              { c: 1, v },
            ],
          }
        : {
            f: [
              { c: rng.int(2, 5), v },
              { c: rng.int(2, 5), v },
              { c: 1, v },
            ],
          }
    case 'power':
      return {
        f: [
          { c: rng.chance(0.4) ? 1 : rng.int(2, 5), v: `${v}2` },
          { c: rng.int(2, 9), v },
        ],
      }
  }
}

function stage4(rng: Rng): MulData {
  const sameLetter = rng.chance(0.4)
  const [p, q] = sameLetter ? [rng.pick(LETTERS), ''] : (rng.sample(LETTERS, 2) as [string, string])
  const size = () => (rng.chance(0.15) ? 1 : rng.int(2, 9))
  const c1 = sign(rng) * size()
  const c2 = sign(rng) * size()
  return {
    f: [
      { c: c1, v: p },
      { c: c2, v: sameLetter ? p : q },
    ],
  }
}

function stage5(rng: Rng): MulData {
  if (rng.chance(0.5)) {
    const v = rng.chance(0.7) ? rng.pick(LETTERS) : rng.pick(PAIRS)
    return { f: [{ c: (rng.chance(0.4) ? -1 : 1) * rng.int(2, 9), v }], sq: true }
  }
  const [p, q] = rng.sample(LETTERS, 2) as [string, string]
  const minus = rng.chance(0.25) ? rng.int(0, 2) : -1
  const order = rng.chance(0.5) ? [p, q, p] : [p, p, q]
  return {
    f: order.map((v, i) => ({ c: (i === minus ? -1 : 1) * rng.int(2, 5), v })),
  }
}

const STAGES: Record<Stage, (rng: Rng) => MulData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

const FALLBACK: Record<Stage, MulData> = {
  1: {
    f: [
      { c: 3, v: '' },
      { c: 4, v: 'a' },
    ],
  },
  2: {
    f: [
      { c: 3, v: 'a' },
      { c: 4, v: 'b' },
    ],
  },
  3: {
    f: [
      { c: 3, v: 'b' },
      { c: 4, v: 'b' },
    ],
  },
  4: {
    f: [
      { c: -2, v: 'a' },
      { c: 3, v: 'b' },
    ],
  },
  5: { f: [{ c: 3, v: 'a' }], sq: true },
}

function mulFits(d: MulData, level: MulLevel): string[] {
  const problems: string[] = []
  const fs = factorsOf(d)
  const coef = coefOf(d)
  if (d.f.length < 1 || d.f.length > 3) problems.push('1–3 factors')
  for (const [i, f] of d.f.entries()) {
    if (!Number.isInteger(f.c) || f.c === 0 || Math.abs(f.c) > 9) problems.push('numbers −9 to 9')
    if (!/^([abmny]\d?)*$/.test(f.v)) problems.push('letters a, b, m, n, y only')
    if (f.v === '' && Math.abs(f.c) === 1) problems.push('no factor 1')
    // A positive factor without a written number only first, or after the same letter (2a · a).
    if (i > 0 && f.c === 1 && f.v !== d.f[i - 1]!.v) problems.push('a letter after a letter')
  }
  if (Math.abs(coef) > 81) problems.push('product up to 81')
  if (!d.sq && fs.length === 2 && fs.every((f) => Math.abs(f.c) === 2))
    problems.push('2 · 2: product = sum')
  for (const l of lettersIn(d)) {
    if (fs.reduce((s, f) => s + powerIn(f.v, l), 0) > 3) problems.push('exponents up to 3')
  }
  if (lettersIn(d).length > 2) problems.push('at most two letters')
  const neg = d.f.some((f) => f.c < 0)
  const numberFactors = d.f.filter((f) => f.v === '').length
  switch (level.stage) {
    case 1:
      if (d.sq || d.f.length !== 2 || numberFactors !== 1) problems.push('a number times a term')
      if (neg) problems.push('no negative factors')
      break
    case 2:
      if (d.sq || d.f.length !== 2 || numberFactors > 0) problems.push('two terms')
      if (repeatedLetters(d).length > 0 || d.f.some((f) => lettersOf(f.v).length !== 1))
        problems.push('different single letters')
      if (neg) problems.push('no negative factors')
      break
    case 3:
      if (d.sq || lettersIn(d).length !== 1 || numberFactors > 0) problems.push('one letter')
      if (neg) problems.push('no negative factors')
      break
    case 4:
      if (d.sq || d.f.length !== 2 || numberFactors > 0) problems.push('two terms')
      if (!neg) problems.push('a negative factor')
      break
    case 5:
      if (d.sq ? Math.abs(d.f[0]!.c) < 2 : d.f.length !== 3)
        problems.push('three factors or a square')
      break
  }
  return problems
}

function generateMul(level: MulLevel, rng: Rng): MulData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (mulFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Explanation ----------------------------------------------------------------------------

/** a · a · a = a³ for a letter with its total power. */
function powerEq(d: MulData, letter: string): Equation | undefined {
  const p = factorsOf(d).reduce((s, f) => s + powerIn(f.v, letter), 0)
  if (p < 2) return undefined
  const v = E.v(letter)
  return E.eq(E.mul(...Array.from({ length: p }, () => v)), E.pow(v, p))
}

/** The numbers multiplied, without signs (the sign step comes first), or undefined if fewer than two. */
function numbersEq(d: MulData): Equation | undefined {
  const nums = factorsOf(d)
    .map((f) => Math.abs(f.c))
    .filter((c) => c !== 1)
  if (nums.length < 2) return undefined
  return E.eq(E.mul(...nums.map((n) => E.num(n))), E.num(Math.abs(coefOf(d))))
}

function explainMul(d: MulData, t: Toolkit): Step[] {
  const steps: Step[] = []
  if (d.sq) {
    const f = d.f[0]!
    steps.push(
      t.say('term.mul.step.square', { eq: E.eq(productExpr(d), productExpr({ f: [f, f] })) }),
    )
  }
  const count = negatives(d)
  if (count > 0) steps.push({ ...t.say('term.mul.step.sign', { count }), uses: 'int.muldiv' })
  const nums = numbersEq(d)
  if (nums) steps.push(t.say('term.mul.step.numbers', { eq: nums }))
  const repeated = repeatedLetters(d)
  for (const l of repeated) {
    const eq = powerEq(d, l)
    if (eq) steps.push(t.say('term.mul.step.power', { eq }))
  }
  if (repeated.length === 0 && d.f.filter((f) => f.v !== '').length > 1)
    steps.push(t.say('term.mul.step.letters', { letters: kindExpr(keyOfData(d)) }))
  steps.push(t.say('common.result', { result: E.eq(productExpr(d), mulAnswer(d)) }))
  return steps
}

function hintsMul(d: MulData, t: Toolkit): Said[] {
  const f = d.f[0]!
  const hints = [
    d.sq
      ? t.say('term.mul.hint.square', { eq: E.eq(productExpr(d), productExpr({ f: [f, f] })) })
      : t.say('term.mul.hint.split'),
  ]
  const repeated = repeatedLetters(d)
  const nums = numbersEq(d)
  if (negatives(d) > 0) hints.push(t.say('term.mul.hint.sign'))
  else if (repeated.length > 0) {
    const v = E.v(repeated[0]!)
    hints.push(t.say('term.mul.hint.power', { eq: E.eq(E.mul(v, v), E.pow(v, 2)) }))
  } else if (nums) hints.push(t.say('term.mul.hint.numbers', { product: nums.left }))
  return hints
}

/** Values for the test with a number: not 0, 1 or 2. */
const TEST_VALUE: Record<string, number> = { a: 5, b: 3, m: 5, n: 3, y: 5 }

function feedbackMul(tag: string, d: MulData, t: Toolkit): Said | undefined {
  switch (tag) {
    case MUL_TAG.powerDropped: {
      const l = repeatedLetters(d)[0]
      if (!l) return undefined
      const v = E.v(l)
      return t.say('term.mul.feedback.power-dropped', {
        v,
        eq: E.eq(E.mul(v, v), E.pow(v, 2)),
      })
    }
    case MUL_TAG.addedInstead: {
      const values = Object.fromEntries(lettersIn(d).map((l) => [l, rat(TEST_VALUE[l] ?? 5)]))
      const fs = factorsOf(d)
      const sum = fs.reduce((s, f) => s + f.c, 0)
      const wrong = monoExpr(sum, keyOf(fs[0]!.v), true)
      const valueOf = (e: Expr) => E.num(evaluate(e, values))
      const test = lettersIn(d).map((l) => E.eq(E.v(l), E.num(TEST_VALUE[l] ?? 5)))[0]!
      return t.say('term.mul.feedback.added-instead', {
        test,
        right: E.eq(substitute(productExpr(d), values), valueOf(productExpr(d))),
        wrong: E.eq(substitute(wrong, values), valueOf(wrong)),
      })
    }
    case MUL_TAG.signLost:
      return d.sq
        ? t.say('term.mul.feedback.sign-lost-square', {
            eq: E.eq(productExpr(d), productExpr({ f: [d.f[0]!, d.f[0]!] })),
          })
        : t.say('term.mul.feedback.sign-lost', { count: negatives(d) })
    case MUL_TAG.squareCoefficientKept: {
      const f = d.f[0]!
      return t.say('term.mul.feedback.square-coefficient-kept', {
        eq: E.eq(productExpr(d), productExpr({ f: [f, f] })),
        num: E.eq(E.mul(E.num(f.c), E.num(f.c)), E.num(f.c * f.c)),
      })
    }
    case COLLECT_TAG.productAdded: {
      const written = factorsOf(d)
        .map((f) => f.c)
        .filter((c) => Math.abs(c) > 1)
      return t.say('term.collect.feedback.product-added', {
        prod: productExpr(d),
        eq: E.eq(E.mul(...written.map((c) => E.num(c))), E.num(written.reduce((p, c) => p * c, 1))),
      })
    }
    default:
      return undefined
  }
}

export const mulGenerator = defineGenerator({
  id: 'term.mul.basic',
  skill: 'term.mul',
  levels: MUL_LEVELS,
  generate: (level, rng): MulData => generateMul(level, rng),
  check: (d, level) => mulFits(d, level),
  answer: (d) => ({ kind: 'expression', value: mulAnswer(d), collected: true }),
  bugs: mulBugs,
  render: (d, t) => ({
    ...t.say('term.mul.prompt', { term: productExpr(d) }),
    input: { kind: 'expression', variables: lettersIn(d) },
  }),
  explain: explainMul,
  hints: hintsMul,
  feedback: feedbackMul,
})
