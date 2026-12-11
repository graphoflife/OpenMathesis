/**
 * num.ops.laws (theory.md sections 1, 3 stages 9–12, 5, 6 and 8 D):
 * calculating cleverly with the laws of arithmetic. Pairs to full hundreds,
 * round products, splitting and gathering a factor, compensation, and naming
 * the law. The app checks only the value; the clever way is shown, not required.
 */
import { E, rat, type AnswerValue, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type AreaModelScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'

export const LAWS_GENERATOR = 'num.ops.laws.basic'

export type Law = 'comm' | 'assoc' | 'dist'
export const LAWS: readonly Law[] = ['comm', 'assoc', 'dist']

export type LawsData =
  /** Sum with pairs to a full hundred or thousand; `terms` in the order shown. */
  | { readonly form: 'add'; readonly terms: readonly number[] }
  /** Product of three factors, two of them a round pair. */
  | { readonly form: 'mul'; readonly factors: readonly [number, number, number] }
  /** a · (b · c) with a · b round. */
  | { readonly form: 'assoc'; readonly a: number; readonly b: number; readonly c: number }
  /** k · (a + b) shown as k · m, m = a + b (a full tens). */
  | {
      readonly form: 'split'
      readonly k: number
      readonly a: number
      readonly b: number
      readonly kFirst: boolean
    }
  /** a · m + b · m with a + b = 10. */
  | { readonly form: 'gather'; readonly a: number; readonly b: number; readonly m: number }
  /** k · (a ± b) shown as k · m, a a full tens or hundred, b 1 or 2. */
  | {
      readonly form: 'comp'
      readonly k: number
      readonly a: number
      readonly op: '+' | '−'
      readonly b: number
      readonly kFirst: boolean
    }
  /** Which law does the equation show? Numbers x, y, z; `flip` swaps the sides. */
  | {
      readonly form: 'law'
      readonly law: Law
      readonly op: '+' | '·'
      readonly x: number
      readonly y: number
      readonly z: number
      readonly flip: boolean
    }

type LawsStage = 'add' | 'mul' | 'dist' | 'comp'

interface LawsLevel extends LevelDef {
  readonly stage: LawsStage
}

const LAWS_LEVELS: readonly LawsLevel[] = [
  {
    b: -0.9,
    stage: 'add',
    names: localized(
      'Geschickt addieren',
      'Additionner astucieusement',
      'Addizionare in modo furbo',
      'Adding cleverly',
      'Addir cun giudizi',
    ),
  },
  {
    b: -0.2,
    stage: 'mul',
    names: localized(
      'Geschickt multiplizieren',
      'Multiplier astucieusement',
      'Moltiplicare in modo furbo',
      'Multiplying cleverly',
      'Multiplitgar cun giudizi',
    ),
  },
  {
    b: 0.5,
    stage: 'dist',
    names: localized(
      'Zerlegen und zusammenfassen',
      'Décomposer et regrouper',
      'Scomporre e raggruppare',
      'Splitting and gathering',
      'Decomponer e rimnar',
    ),
  },
  {
    b: 1.2,
    stage: 'comp',
    names: localized(
      'Fast runde Zahlen: ausgleichen',
      'Nombres presque ronds : compenser',
      'Numeri quasi tondi: compensare',
      'Nearly round numbers: compensating',
      'Dumbers quasi radunds: cumpensar',
    ),
  },
]

/** Pairs whose product is a power of ten or 200 (section 7). */
const MUL_PAIRS: readonly (readonly [number, number])[] = [
  [2, 5],
  [4, 25],
  [2, 50],
  [5, 20],
  [8, 25],
  [8, 125],
]

/** A factor that does not make another round pair: 3–37 without 5s and 10s (3–9 next to 125). */
function plainFactor(rng: Rng, big: boolean): number {
  const pool = big
    ? [3, 6, 7, 9]
    : [3, 6, 7, 9, 11, 12, 13, 14, 16, 17, 18, 19, 21, 23, 24, 26, 27, 29, 31, 33, 37]
  return rng.pick(pool)
}

/** A two-digit number that is not a full ten: 11–99. */
const notTen = (rng: Rng, lo: number, hi: number) => {
  for (;;) {
    const v = rng.int(lo, hi)
    if (v % 10 !== 0) return v
  }
}

/** A pair x + y = full, neither a full ten. */
function addPair(rng: Rng): [number, number] {
  const full = rng.weighted([
    [100, 5],
    [200, 2],
    [1000, 2],
  ] as const)
  const x =
    full === 1000
      ? 5 * (2 * rng.int(10, 89) + 1)
      : notTen(rng, full === 100 ? 11 : 101, full === 100 ? 89 : 189)
  return [x, full - x]
}

/** Three terms with one pair at the ends, or four with two crossed pairs: 38 + 47 + 62. */
function addTerms(rng: Rng): number[] {
  for (let i = 0; i < 100; i++) {
    const [a, b] = addPair(rng)
    let terms: number[]
    if (rng.chance(0.6)) {
      const x = notTen(rng, 11, 99)
      terms = rng.chance(0.5) ? [a, x, b] : [b, x, a]
    } else {
      const [c, d] = addPair(rng)
      terms = rng.pick([
        [a, c, b, d],
        [c, a, d, b],
        [a, d, b, c],
      ])
    }
    if (addProblems(terms).length === 0) return terms
  }
  return [38, 47, 62]
}

const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0)
const isFull = (v: number) => v === 100 || v === 200 || v === 1000

/** The pairs in an addition: indices whose sum is a full hundred or thousand. */
function addPairs(terms: readonly number[]): [number, number][] {
  const pairs: [number, number][] = []
  const used = new Set<number>()
  terms.forEach((x, i) => {
    if (used.has(i)) return
    const j = terms.findIndex((y, k) => k > i && !used.has(k) && isFull(x + y))
    if (j >= 0) {
      pairs.push([i, j])
      used.add(i).add(j)
    }
  })
  return pairs
}

function addProblems(terms: readonly number[]): string[] {
  const problems: string[] = []
  const pairs = addPairs(terms)
  if (pairs.length === 0 || pairs.length * 2 < terms.length - 1)
    problems.push('pairs to full hundreds')
  if (pairs.some(([i, j]) => j === i + 1)) problems.push('a pair is not side by side')
  if (terms.some((x) => x % 10 === 0)) problems.push('no full tens')
  return problems
}

function lawItem(rng: Rng): LawsData {
  const law = rng.pick(LAWS)
  const flip = rng.chance(0.5)
  if (law === 'dist')
    return {
      form: 'law',
      law,
      op: '·',
      x: rng.int(3, 9),
      y: 10 * rng.int(1, 4),
      z: rng.int(1, 9),
      flip,
    }
  if (rng.chance(0.5)) {
    const [x, y] = addPair(rng)
    return { form: 'law', law, op: '+', x: notTen(rng, 11, 99), y: x, z: y, flip }
  }
  const [x, y] = rng.pick(MUL_PAIRS)
  return { form: 'law', law, op: '·', x: plainFactor(rng, x === 8 && y === 125), y: x, z: y, flip }
}

// Values ---------------------------------------------------------------------------------

function lawsValue(d: LawsData): number | undefined {
  switch (d.form) {
    case 'add':
      return sum(d.terms)
    case 'mul':
      return d.factors[0] * d.factors[1] * d.factors[2]
    case 'assoc':
      return d.a * d.b * d.c
    case 'split':
      return d.k * (d.a + d.b)
    case 'gather':
      return (d.a + d.b) * d.m
    case 'comp':
      return d.k * (d.op === '+' ? d.a + d.b : d.a - d.b)
    case 'law':
      return undefined
  }
}

const compM = (d: { a: number; op: '+' | '−'; b: number }) => (d.op === '+' ? d.a + d.b : d.a - d.b)

// Display --------------------------------------------------------------------------------

const prod = (k: number, m: number, kFirst: boolean) =>
  kFirst ? E.mul(E.num(k), E.num(m)) : E.mul(E.num(m), E.num(k))

function lawsExpr(d: Exclude<LawsData, { form: 'law' }>): Expr {
  switch (d.form) {
    case 'add':
      return E.add(...d.terms.map((v) => E.num(v)))
    case 'mul':
      return E.mul(...d.factors.map((v) => E.num(v)))
    case 'assoc':
      return E.mul(E.num(d.a), E.group(E.mul(E.num(d.b), E.num(d.c))))
    case 'split':
      return prod(d.k, d.a + d.b, d.kFirst)
    case 'gather':
      return E.add(E.mul(E.num(d.a), E.num(d.m)), E.mul(E.num(d.b), E.num(d.m)))
    case 'comp':
      return prod(d.k, compM(d), d.kFirst)
  }
}

/** The equation of a law item. */
function lawEq(d: Extract<LawsData, { form: 'law' }>): Equation {
  const { x, y, z } = d
  const op = (...xs: Expr[]) => (d.op === '+' ? E.add(...xs) : E.mul(...xs))
  let left: Expr
  let right: Expr
  switch (d.law) {
    case 'comm':
      left = op(E.num(y), E.num(x), E.num(z))
      right = op(E.num(y), E.num(z), E.num(x))
      break
    case 'assoc':
      left = op(E.group(op(E.num(x), E.num(y))), E.num(z))
      right = op(E.num(x), E.group(op(E.num(y), E.num(z))))
      break
    case 'dist':
      left = E.mul(E.num(x), E.group(E.add(E.num(y), E.num(z))))
      right = E.add(E.mul(E.num(x), E.num(y)), E.mul(E.num(x), E.num(z)))
      break
  }
  return d.flip ? E.eq(right, left) : E.eq(left, right)
}

/** k · m split as k · a ± k · b, on a rectangle (section 4). */
function areaScene(t: Toolkit, k: number, a: number, op: '+' | '−', b: number): AreaModelScene {
  if (op === '+') {
    return {
      type: 'area-model',
      rows: [t.num(k)],
      cols: [t.num(a), t.num(b)],
      colSizes: [4, 1],
      cells: [[t.num(k * a), t.num(k * b)]],
    }
  }
  // a − b: the rectangle k by a, the last strip b is one too many.
  return {
    type: 'area-model',
    rows: [t.num(k)],
    cols: [t.num(a - b), t.num(b)],
    colSizes: [4, 1],
    cells: [[t.num(k * (a - b)), t.num(k * b)]],
  }
}

/** "7 · 3 = 21" with the times-table fact behind it when it is one. */
function productStep(said: Said, a: number, b: number): Step {
  return a >= 2 && a <= 10 && b >= 2 && b <= 10 ? factStep(said, { a, b, missing: 'none' }) : said
}

// Checks ---------------------------------------------------------------------------------

function lawsProblems(d: LawsData, level: LawsLevel): string[] {
  const forms: Record<LawsStage, readonly LawsData['form'][]> = {
    add: ['add'],
    mul: ['mul', 'assoc'],
    dist: ['split', 'gather', 'law'],
    comp: ['comp', 'law'],
  }
  const problems: string[] = []
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  const v = lawsValue(d)
  if (v !== undefined && v > 10000) problems.push('value up to 10000')
  switch (d.form) {
    case 'add':
      problems.push(...addProblems(d.terms))
      break
    case 'mul':
      if (
        !d.factors.some((x, i) =>
          d.factors.some((y, j) => i < j && j - i === 2 && [100, 10, 200, 1000].includes(x * y)),
        )
      )
        problems.push('a round pair at the ends')
      break
    case 'assoc':
      if (![10, 100, 200, 1000].includes(d.a * d.b)) problems.push('a · b is round')
      break
    case 'split':
      if (d.a % 10 !== 0 || d.b < 1 || d.b > 9) problems.push('tens and ones')
      break
    case 'gather':
      if (d.a + d.b !== 10 || d.m % 10 === 0) problems.push('a + b = 10')
      break
    case 'comp':
      if (![20, 50, 100, 200].includes(d.a) || d.b < 1 || d.b > 2)
        problems.push('near a round number')
      break
    case 'law':
      if (d.law === 'dist' && d.op !== '·') problems.push('distributive law with a product')
      break
  }
  return problems
}

// Generator ------------------------------------------------------------------------------

export const lawsGenerator = defineGenerator({
  id: LAWS_GENERATOR,
  skill: 'num.ops.laws',
  levels: LAWS_LEVELS,
  generate(level, rng): LawsData {
    switch (level.stage) {
      case 'add':
        return { form: 'add', terms: addTerms(rng) }
      case 'mul': {
        const [x, y] = rng.shuffle(rng.pick(MUL_PAIRS))
        const k = plainFactor(rng, x === 125 || y === 125)
        if (rng.chance(0.35)) return { form: 'assoc', a: x!, b: y!, c: k }
        return { form: 'mul', factors: [x!, k, y!] }
      }
      case 'dist': {
        const kind = rng.weighted([
          ['split', 45],
          ['gather', 30],
          ['law', 25],
        ] as const)
        if (kind === 'law') return lawItem(rng)
        if (kind === 'gather') {
          const a = rng.int(1, 9)
          return { form: 'gather', a, b: 10 - a, m: notTen(rng, 11, 99) }
        }
        return {
          form: 'split',
          k: rng.int(3, 9),
          a: 10 * rng.int(1, 4),
          b: rng.int(1, 9),
          kFirst: rng.chance(0.5),
        }
      }
      case 'comp':
        if (rng.chance(0.25)) return lawItem(rng)
        return {
          form: 'comp',
          k: rng.int(3, 9),
          a: rng.pick([20, 50, 100, 100, 200]),
          op: rng.chance(0.6) ? '−' : '+',
          b: rng.pick([1, 1, 2]),
          kFirst: rng.chance(0.5),
        }
    }
  },
  check: lawsProblems,
  answer(d) {
    if (d.form === 'law')
      return { kind: 'choice', count: LAWS.length, correct: LAWS.indexOf(d.law) }
    return { kind: 'number', value: rat(lawsValue(d)!) }
  },
  bugs(d) {
    switch (d.form) {
      case 'split':
        return distinctBugs(numberValue(lawsValue(d)!), [
          { tag: 'num.ops.laws.first-term-only', answer: numberValue(d.k * d.a + d.b) },
        ])
      case 'comp': {
        const first = d.op === '+' ? d.k * d.a + d.b : d.k * d.a - d.b
        const wrong = d.op === '+' ? d.k * d.a - d.k * d.b : d.k * d.a + d.k * d.b
        return distinctBugs(numberValue(lawsValue(d)!), [
          { tag: 'num.ops.laws.first-term-only', answer: numberValue(first) },
          { tag: 'num.ops.laws.compensate-wrong-way', answer: numberValue(wrong) },
        ])
      }
      case 'assoc': {
        const correct: AnswerValue = numberValue(lawsValue(d)!)
        return distinctBugs(correct, [
          {
            tag: 'num.ops.laws.distributed-over-product',
            answer: numberValue(d.a * d.b * d.a * d.c),
          },
        ])
      }
      default:
        return []
    }
  },
  render(d, t) {
    if (d.form === 'law') {
      return {
        ...t.say('num.ops.laws.prompt.law', { eq: lawEq(d) }),
        input: { kind: 'choice', options: LAWS.map((law) => t.msg(`num.ops.laws.law.${law}`)) },
      }
    }
    return {
      ...t.say('num.ops.laws.prompt.clever', { term: lawsExpr(d) }),
      input: { kind: 'number' },
    }
  },
  explain(d, t): Step[] {
    const v = lawsValue(d)
    switch (d.form) {
      case 'add': {
        const pairs = addPairs(d.terms)
        const inPair = new Set(pairs.flat())
        const rest = d.terms.filter((_, i) => !inPair.has(i))
        const pairExpr = ([i, j]: [number, number]) => E.add(E.num(d.terms[i]!), E.num(d.terms[j]!))
        const regrouped = E.add(
          ...pairs.map((p) => E.group(pairExpr(p))),
          ...rest.map((v) => E.num(v)),
        )
        const fulls = pairs.map(([i, j]) => d.terms[i]! + d.terms[j]!)
        return [
          {
            ...t.say(
              pairs.length === 1 ? 'num.ops.laws.step.add-pair' : 'num.ops.laws.step.add-pairs',
              {
                p1: E.eq(pairExpr(pairs[0]!), E.num(fulls[0]!)),
                ...(pairs[1] ? { p2: E.eq(pairExpr(pairs[1]), E.num(fulls[1]!)) } : {}),
              },
            ),
            math: t.latex(E.eq(lawsExpr(d), regrouped)),
          },
          {
            ...t.say('num.ops.laws.step.rest', {
              calc: E.eq(E.add(...[...fulls, ...rest].map((v) => E.num(v))), E.num(v!)),
            }),
            math: `= ${t.latex(E.add(...[...fulls, ...rest].map((v) => E.num(v))))} = ${t.latex(E.num(v!))}`,
          },
        ]
      }
      case 'mul':
      case 'assoc': {
        const [x, k, y] = d.form === 'mul' ? d.factors : [d.a, d.c, d.b]
        const p = x * y
        return [
          {
            ...t.say(d.form === 'mul' ? 'num.ops.laws.step.mul-pair' : 'num.ops.laws.step.assoc', {
              pair: E.eq(E.mul(E.num(x), E.num(y)), E.num(p)),
            }),
            math: t.latex(E.eq(lawsExpr(d), E.mul(E.group(E.mul(E.num(x), E.num(y))), E.num(k)))),
          },
          {
            ...t.say('num.ops.laws.step.rest', {
              calc: E.eq(E.mul(E.num(p), E.num(k)), E.num(v!)),
            }),
            math: `= ${t.latex(E.mul(E.num(p), E.num(k)))} = ${t.latex(E.num(v!))}`,
          },
        ]
      }
      case 'split': {
        const m = d.a + d.b
        return [
          {
            ...t.say('num.ops.laws.step.split', {
              m,
              parts: E.add(E.num(d.a), E.num(d.b)),
              eq: E.eq(
                prod(d.k, m, d.kFirst),
                E.add(prod(d.k, d.a, d.kFirst), prod(d.k, d.b, d.kFirst)),
              ),
            }),
            scene: areaScene(t, d.k, d.a, '+', d.b),
          },
          productStep(
            t.say('num.ops.laws.step.part', {
              calc: E.eq(prod(d.k, d.b, d.kFirst), E.num(d.k * d.b)),
            }),
            d.kFirst ? d.k : d.b,
            d.kFirst ? d.b : d.k,
          ),
          {
            ...t.say('num.ops.laws.step.rest', {
              calc: E.eq(E.add(E.num(d.k * d.a), E.num(d.k * d.b)), E.num(v!)),
            }),
            math: t.latex(E.eq(lawsExpr(d), E.num(v!))),
          },
        ]
      }
      case 'gather':
        return [
          {
            ...t.say('num.ops.laws.step.gather', {
              m: d.m,
              sum: E.eq(E.add(E.num(d.a), E.num(d.b)), E.num(10)),
            }),
            math: t.latex(
              E.eq(lawsExpr(d), E.mul(E.group(E.add(E.num(d.a), E.num(d.b))), E.num(d.m))),
            ),
          },
          {
            ...t.say('num.ops.laws.step.rest', {
              calc: E.eq(E.mul(E.num(10), E.num(d.m)), E.num(v!)),
            }),
            math: `= ${t.latex(E.mul(E.num(10), E.num(d.m)))} = ${t.latex(E.num(v!))}`,
          },
        ]
      case 'comp': {
        const m = compM(d)
        const big = prod(d.k, d.a, d.kFirst)
        const small = prod(d.k, d.b, d.kFirst)
        return [
          {
            ...t.say('num.ops.laws.step.comp', {
              op: d.op === '+' ? 'plus' : 'minus',
              m,
              a: d.a,
              b: d.b,
              big: E.eq(big, E.num(d.a * d.k)),
              small: E.eq(small, E.num(d.b * d.k)),
            }),
            math: t.latex(
              E.eq(prod(d.k, m, d.kFirst), d.op === '+' ? E.add(big, small) : E.sub(big, small)),
            ),
            scene: areaScene(t, d.k, d.a, d.op, d.b),
          },
          {
            ...t.say('num.ops.laws.step.rest', {
              calc: E.eq(
                d.op === '+'
                  ? E.add(E.num(d.a * d.k), E.num(d.b * d.k))
                  : E.sub(E.num(d.a * d.k), E.num(d.b * d.k)),
                E.num(v!),
              ),
            }),
            math: `= ${t.latex(E.num(v!))}`,
          },
        ]
      }
      case 'law':
        return [
          t.say(`num.ops.laws.step.law-${d.law}`, { eq: lawEq(d), x: d.x }),
          t.say('num.ops.laws.step.law-name', { law: t.say(`num.ops.laws.law.${d.law}`) }),
        ]
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'add': {
        const [i, j] = addPairs(d.terms)[0]!
        return [
          t.say('num.ops.laws.hint.add'),
          t.say('num.ops.laws.hint.first', { calc: E.add(E.num(d.terms[i]!), E.num(d.terms[j]!)) }),
        ]
      }
      case 'mul':
        return [
          t.say('num.ops.laws.hint.mul'),
          t.say('num.ops.laws.hint.first', {
            calc: E.mul(E.num(d.factors[0]), E.num(d.factors[2])),
          }),
        ]
      case 'assoc':
        return [
          t.say('num.ops.laws.hint.assoc'),
          t.say('num.ops.laws.hint.first', { calc: E.mul(E.num(d.a), E.num(d.b)) }),
        ]
      case 'split':
        return [
          t.say('num.ops.laws.hint.split', { m: d.a + d.b, parts: E.add(E.num(d.a), E.num(d.b)) }),
          t.say('num.ops.laws.hint.both', {
            a: prod(d.k, d.a, d.kFirst),
            b: prod(d.k, d.b, d.kFirst),
          }),
        ]
      case 'gather':
        return [
          t.say('num.ops.laws.hint.gather', { m: d.m }),
          t.say('num.ops.laws.hint.first', {
            calc: E.mul(E.group(E.add(E.num(d.a), E.num(d.b))), E.num(d.m)),
          }),
        ]
      case 'comp':
        return [
          t.say('num.ops.laws.hint.near', { m: compM(d), a: d.a }),
          t.say('num.ops.laws.hint.comp', {
            op: d.op === '+' ? 'plus' : 'minus',
            big: prod(d.k, d.a, d.kFirst),
            small: prod(d.k, d.b, d.kFirst),
          }),
        ]
      case 'law':
        return [t.say('num.ops.laws.hint.compare'), t.say('num.ops.laws.hint.laws')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.ops.laws.first-term-only': {
        if (d.form !== 'split' && d.form !== 'comp') return undefined
        const op = d.form === 'comp' ? d.op : '+'
        const inner = op === '+' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b))
        const big = prod(d.k, d.a, d.kFirst)
        const small = prod(d.k, d.b, d.kFirst)
        const whole = d.kFirst
          ? E.mul(E.num(d.k), E.group(inner))
          : E.mul(E.group(inner), E.num(d.k))
        return t.say('num.ops.laws.feedback.first-only', {
          k: d.k,
          eq: E.eq(whole, op === '+' ? E.add(big, small) : E.sub(big, small)),
        })
      }
      case 'num.ops.laws.compensate-wrong-way':
        if (d.form !== 'comp') return undefined
        return t.say('num.ops.laws.feedback.wrong-way', {
          op: d.op === '+' ? 'plus' : 'minus',
          m: compM(d),
          a: d.a,
          big: prod(d.k, d.a, d.kFirst),
          small: prod(d.k, d.b, d.kFirst),
        })
      case 'num.ops.laws.distributed-over-product':
        if (d.form !== 'assoc') return undefined
        return t.say('num.ops.laws.feedback.over-product', {
          a: d.a,
          eq: E.eq(lawsExpr(d), E.mul(E.group(E.mul(E.num(d.a), E.num(d.b))), E.num(d.c))),
        })
      default:
        return undefined
    }
  },
})
