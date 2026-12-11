/**
 * num.prime-factors (theory.md sections 1, 3, 5 and 7; year 7, extended): the
 * prime factorisation chosen from four products, a box in a factor tree, how
 * often a prime appears, and ggT and kgV from two factorisations.
 *
 * The answer kinds hold one number or one choice, so the factorisation itself
 * is picked from four products; the mistakes of theory.md section 6 are the
 * wrong ones.
 */
import {
  E,
  gcd,
  lcm,
  rat,
  type Equation,
  type Expr,
  type Rng,
  type AnswerValue,
} from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  type TreeNode,
  type TreeScene,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { isPrime, mathList, primeFactors, smallestPrime } from './helpers.ts'

export const PRIME_FACTORS_GENERATOR = 'num.prime-factors.basic'

/** A prime (or a wrong factor) with its exponent. */
export type Term = readonly [base: number, exp: number]

export type PrimeFactorsData =
  /** Which product is the prime factorisation of n? `power`: repeated primes as powers. */
  | {
      readonly form: 'choice'
      readonly n: number
      readonly power: boolean
      readonly options: readonly (readonly Term[])[]
    }
  /** The factor tree of n with one box asked; `ask` is the path (0 = left, 1 = right). */
  | { readonly form: 'tree'; readonly n: number; readonly ask: readonly number[] }
  /** How often the prime p appears in the factorisation of n. */
  | { readonly form: 'exponent'; readonly n: number; readonly p: number }
  /** ggT or kgV of a and b, with both factorisations given. */
  | { readonly form: 'gcd' | 'lcm'; readonly a: number; readonly b: number }

type PrimeFactorsStage = 'small' | 'powers' | 'large' | 'common'

interface PrimeFactorsLevel extends LevelDef {
  readonly stage: PrimeFactorsStage
}

const PRIME_FACTORS_LEVELS: readonly PrimeFactorsLevel[] = [
  {
    b: -0.8,
    stage: 'small',
    names: localized(
      'Zahlen bis 60 in Primfaktoren zerlegen',
      'Décomposer des nombres jusqu’à 60',
      'Scomporre numeri fino a 60',
      'Factorising numbers up to 60',
      'Decumponer dumbers fin 60',
    ),
  },
  {
    b: 0,
    stage: 'powers',
    names: localized(
      'Gleiche Primfaktoren als Potenz',
      'Facteurs premiers répétés en puissance',
      'Fattori primi ripetuti come potenza',
      'Repeated prime factors as powers',
      'Facturs primars repetids sco potenza',
    ),
  },
  {
    b: 0.7,
    stage: 'large',
    names: localized(
      'Grössere Zahlen bis 1000',
      'Des nombres plus grands, jusqu’à 1000',
      'Numeri più grandi fino a 1000',
      'Larger numbers up to 1000',
      'Dumbers pli gronds fin 1000',
    ),
  },
  {
    b: 1.4,
    stage: 'common',
    names: localized(
      'ggT und kgV aus den Primfaktoren',
      'PGDC et PPMC à partir des facteurs premiers',
      'MCD e mcm dai fattori primi',
      'Greatest common divisor and least common multiple from prime factors',
      'Il pli grond divisur e il pli pitschen multipel cuminaivel ord ils facturs primars',
    ),
  },
]

// Factorisations ----------------------------------------------------------------------

/** The factorisation of v as primes with exponents: 72 → 2³, 3². */
export function termsOf(v: number): Term[] {
  const out: [number, number][] = []
  for (const p of primeFactors(v)) {
    const last = out.at(-1)
    if (last && last[0] === p) last[1]++
    else out.push([p, 1])
  }
  return out
}

/** Each factor on its own: 2³ · 3 → 2, 2, 2, 3. */
const flat = (factors: readonly number[]): Term[] => factors.map((p) => [p, 1] as const)

/** Equal neighbours as powers: 2, 2, 3, 10 → 2², 3, 10 (in the given order). */
function grouped(factors: readonly number[]): Term[] {
  const out: [number, number][] = []
  for (const p of factors) {
    const last = out.at(-1)
    if (last && last[0] === p && p !== 1) last[1]++
    else out.push([p, 1])
  }
  return out
}

const valueOf = (terms: readonly Term[]) => terms.reduce((v, [p, k]) => v * p ** k, 1)
const keyOf = (terms: readonly Term[]) => terms.map(([p, k]) => `${p}^${k}`).join('*')

/** A product of terms: `2^3 · 3 · 5`. */
export function termsExpr(terms: readonly Term[]): Expr {
  const parts = terms.map(([p, k]) => (k === 1 ? E.num(p) : E.pow(E.num(p), k)))
  return parts.length === 1 ? parts[0]! : E.mul(...parts)
}

/** The prime factorisation, as single factors or with powers. */
const factorisation = (v: number, power: boolean): Term[] =>
  power ? termsOf(v) : flat(primeFactors(v))

/** n = … as an equation. */
export const factorEq = (v: number, power: boolean) =>
  E.eq(E.num(v), termsExpr(factorisation(v, power)))

// Factor trees ------------------------------------------------------------------------

export interface Split {
  readonly value: number
  readonly children?: readonly [Split, Split]
}

/** The tree whose every split is as even as possible: 60 = 6 · 10, 6 = 2 · 3, 10 = 2 · 5. */
export function splitTree(v: number): Split {
  if (isPrime(v)) return { value: v }
  let a = 1
  for (let d = 2; d * d <= v; d++) if (v % d === 0) a = d
  return { value: v, children: [splitTree(a), splitTree(v / a)] }
}

const depthOf = (s: Split): number =>
  s.children ? 1 + Math.max(depthOf(s.children[0]), depthOf(s.children[1])) : 1

/** All paths to nodes below the root. */
function pathsOf(s: Split, prefix: readonly number[] = []): number[][] {
  if (!s.children) return []
  return s.children.flatMap((c, i) => [[...prefix, i], ...pathsOf(c, [...prefix, i])])
}

const nodeAt = (s: Split, path: readonly number[]): Split | undefined =>
  path.reduce<Split | undefined>((node, i) => node?.children?.[i], s)

/** The tree as a scene; `ask` marks one box with "?". Primes are framed. */
export function treeScene(t: Toolkit, s: Split, ask?: readonly number[]): TreeScene {
  const node = (x: Split, path: readonly number[]): TreeNode => {
    const asked =
      ask !== undefined && ask.length === path.length && ask.every((v, i) => v === path[i])
    const children = x.children?.map((c, i) => node(c, [...path, i]))
    return {
      label: asked ? '?' : t.num(x.value),
      ...(!asked && isPrime(x.value) ? { tone: 'a' as const } : {}),
      ...(children ? { children } : {}),
    }
  }
  return { type: 'tree', kind: 'factor', root: node(s, []) }
}

// Choices -----------------------------------------------------------------------------

/** The wrong products of theory.md section 6, each with its tag. */
function bugOptions(v: number, power: boolean): { tag: string; terms: Term[] }[] {
  const primes = primeFactors(v)
  const shape = (factors: readonly number[]) => (power ? grouped(factors) : flat(factors))
  const out: { tag: string; terms: Term[] }[] = []
  const [a, b] = splitTree(v).children ?? []
  if (a && b) {
    const left = !isPrime(b.value)
      ? [...primeFactors(a.value), b.value]
      : !isPrime(a.value)
        ? [a.value, ...primeFactors(b.value)]
        : undefined
    if (left)
      out.push({
        tag: 'num.prime-factors.composite-left',
        terms: shape([...left].sort((x, y) => x - y)),
      })
  }
  const distinct = [...new Set(primes)]
  if (distinct.length < primes.length)
    out.push({ tag: 'num.prime-factors.factor-lost', terms: flat(distinct) })
  out.push({ tag: 'num.prime-factors.one-included', terms: [[1, 1], ...factorisation(v, power)] })
  if (power) {
    const swapped = termsOf(v).map(([p, k]): Term => (k >= 2 ? [k, p] : [p, k]))
    if (valueOf(swapped) !== v)
      out.push({ tag: 'num.prime-factors.base-exponent-swapped', terms: swapped })
  }
  return out
}

/** A product with the wrong value: one prime replaced by the next prime, or one more 2. */
function fillerOptions(v: number, power: boolean): Term[][] {
  const primes = primeFactors(v)
  const nextPrime = (p: number) => {
    let q = p + 1
    while (!isPrime(q)) q++
    return q
  }
  const shape = (factors: number[]) => {
    const sorted = factors.sort((x, y) => x - y)
    return power ? grouped(sorted) : flat(sorted)
  }
  return [
    shape(primes.map((p, i) => (i === primes.length - 1 ? nextPrime(p) : p))),
    shape([2, ...primes]),
    shape(primes.map((p, i) => (i === 0 ? nextPrime(p) : p))),
    shape(primes.slice(1)),
  ]
}

function choiceOptions(rng: Rng, v: number, power: boolean): Term[][] {
  const correct = factorisation(v, power)
  const options = [correct]
  const seen = new Set([keyOf(correct)])
  const add = (terms: Term[]) => {
    if (options.length < 4 && !seen.has(keyOf(terms)) && valueOf(terms) > 1) {
      seen.add(keyOf(terms))
      options.push(terms)
    }
  }
  for (const bug of rng.shuffle(bugOptions(v, power))) add(bug.terms)
  for (const filler of fillerOptions(v, power)) add(filler)
  return rng.shuffle(options)
}

// Numbers -----------------------------------------------------------------------------

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i)

/** Numbers 10–60 with two or three prime factors from 2, 3, 5, 7. */
const SMALL = range(10, 60).filter((v) => {
  const f = primeFactors(v)
  return (f.length === 2 || f.length === 3) && f.every((p) => p <= 7)
})

/** Numbers 24–200 with a repeated prime, all primes up to 7. */
const POWERS = range(24, 200).filter((v) => {
  const f = primeFactors(v)
  return f.length >= 3 && f.every((p) => p <= 7) && termsOf(v).some(([, k]) => k >= 2)
})

/** Numbers 100–1000 with a prime from 7 to 19, all primes up to 19, at most one from 11 on. */
const LARGE = range(100, 1000).filter((v) => {
  const f = primeFactors(v)
  return (
    f.length >= 3 &&
    f.every((p) => p <= 19) &&
    f.some((p) => p >= 7) &&
    f.filter((p) => p >= 11).length <= 1 &&
    depthOf(splitTree(v)) <= 5
  )
})
const LARGE_REPEATED = LARGE.filter((v) => termsOf(v).some(([, k]) => k >= 2))

/** ggT and kgV pairs: g · p and g · q with p, q coprime. */
function commonPair(rng: Rng): { a: number; b: number } {
  for (let i = 0; i < 100; i++) {
    const g = rng.pick([6, 12, 14, 15, 18, 20, 21, 24, 28, 30, 36, 42])
    const p = rng.int(2, 7)
    const q = rng.int(2, 7)
    if (p === q || gcd(p, q) !== 1) continue
    const [a, b] = [g * p, g * q]
    if (a < 30 || b < 30 || a > 300 || b > 300 || g * p * q > 1000) continue
    return { a, b }
  }
  return { a: 60, b: 84 }
}

function primeFactorsProblems(d: PrimeFactorsData, level: PrimeFactorsLevel): string[] {
  const problems: string[] = []
  const forms: Record<PrimeFactorsStage, readonly PrimeFactorsData['form'][]> = {
    small: ['choice', 'tree'],
    powers: ['choice', 'exponent'],
    large: ['choice', 'tree'],
    common: ['gcd', 'lcm'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  const pool: readonly number[] = { small: SMALL, powers: POWERS, large: LARGE, common: [] }[
    level.stage
  ]
  switch (d.form) {
    case 'choice': {
      if (!pool.includes(d.n)) problems.push('the number is not in the level')
      const correct = keyOf(factorisation(d.n, d.power))
      if (d.options.filter((o) => keyOf(o) === correct).length !== 1)
        problems.push('one correct product')
      if (new Set(d.options.map(keyOf)).size !== 4) problems.push('four different products')
      if (d.power !== (level.stage !== 'small')) problems.push('power form from level 2 on')
      break
    }
    case 'tree': {
      if (!pool.includes(d.n)) problems.push('the number is not in the level')
      const tree = splitTree(d.n)
      if (depthOf(tree) > 5) problems.push('at most five levels')
      if (d.ask.length === 0 || !nodeAt(tree, d.ask))
        problems.push('the asked box is below the root')
      break
    }
    case 'exponent':
      if (!pool.includes(d.n) || d.n % (d.p * d.p) !== 0 || !isPrime(d.p))
        problems.push('a repeated prime of a number in the level')
      break
    case 'gcd':
    case 'lcm':
      if (d.a === d.b || gcd(d.a, d.b) < 6 || lcm(d.a, d.b) > 1000)
        problems.push('a pair with ggT ≥ 6, kgV ≤ 1000')
      break
  }
  return problems
}

const exponentOf = (v: number, p: number) => primeFactors(v).filter((x) => x === p).length

const correctIndex = (d: PrimeFactorsData): number =>
  d.form === 'choice'
    ? d.options.findIndex((o) => keyOf(o) === keyOf(factorisation(d.n, d.power)))
    : -1

const answerOf = (d: PrimeFactorsData): number => {
  switch (d.form) {
    case 'tree':
      return nodeAt(splitTree(d.n), d.ask)!.value
    case 'exponent':
      return exponentOf(d.n, d.p)
    case 'gcd':
      return gcd(d.a, d.b)
    case 'lcm':
      return lcm(d.a, d.b)
    case 'choice':
      return correctIndex(d)
  }
}

/** The shared primes each once: 60 and 84 → 2 · 3 = 6 (theory.md: common-not-greatest). */
const sharedOnce = (a: number, b: number) =>
  [...new Set(primeFactors(gcd(a, b)))].reduce((v, p) => v * p, 1)

function commonDivisorBelow(a: number, b: number): number {
  const g = gcd(a, b)
  const once = sharedOnce(a, b)
  return once < g ? once : smallestPrime(g)
}

/** The terms of the ggT (smaller exponent) or kgV (larger exponent) of a and b. */
function commonTerms(a: number, b: number, which: 'gcd' | 'lcm'): Term[] {
  const primes = [...new Set([...primeFactors(a), ...primeFactors(b)])].sort((x, y) => x - y)
  const out: Term[] = []
  for (const p of primes) {
    const k =
      which === 'gcd'
        ? Math.min(exponentOf(a, p), exponentOf(b, p))
        : Math.max(exponentOf(a, p), exponentOf(b, p))
    if (k > 0) out.push([p, k])
  }
  return out
}

export const primeFactorsGenerator = defineGenerator({
  id: PRIME_FACTORS_GENERATOR,
  skill: 'num.prime-factors',
  levels: PRIME_FACTORS_LEVELS,
  generate(level, rng): PrimeFactorsData {
    switch (level.stage) {
      case 'small': {
        const v = rng.pick(SMALL)
        if (rng.chance(0.5))
          return { form: 'choice', n: v, power: false, options: choiceOptions(rng, v, false) }
        return { form: 'tree', n: v, ask: rng.pick(pathsOf(splitTree(v))) }
      }
      case 'powers': {
        const v = rng.pick(POWERS)
        if (rng.chance(0.65))
          return { form: 'choice', n: v, power: true, options: choiceOptions(rng, v, true) }
        const repeated = termsOf(v).filter(([, k]) => k >= 2)
        return { form: 'exponent', n: v, p: rng.pick(repeated)[0] }
      }
      case 'large': {
        const v = rng.pick(rng.chance(0.75) ? LARGE_REPEATED : LARGE)
        if (rng.chance(0.6))
          return { form: 'choice', n: v, power: true, options: choiceOptions(rng, v, true) }
        return { form: 'tree', n: v, ask: rng.pick(pathsOf(splitTree(v))) }
      }
      case 'common': {
        const { a, b } = commonPair(rng)
        return { form: rng.chance(0.5) ? 'gcd' : 'lcm', a, b }
      }
    }
  },
  check: primeFactorsProblems,
  answer: (d) =>
    d.form === 'choice'
      ? { kind: 'choice', count: 4, correct: correctIndex(d) }
      : { kind: 'number', value: rat(answerOf(d)) },
  bugs(d) {
    switch (d.form) {
      case 'choice': {
        const correct: AnswerValue = { kind: 'choice', index: correctIndex(d) }
        return distinctBugs(
          correct,
          bugOptions(d.n, d.power).map((bug) => {
            const index = d.options.findIndex((o) => keyOf(o) === keyOf(bug.terms))
            return index >= 0
              ? { tag: bug.tag, answer: { kind: 'choice' as const, index } }
              : undefined
          }),
        )
      }
      case 'gcd':
        return distinctBugs(numberValue(gcd(d.a, d.b)), [
          { tag: 'num.gcd.gave-lcm', answer: numberValue(lcm(d.a, d.b)) },
          { tag: 'num.gcd.common-not-greatest', answer: numberValue(commonDivisorBelow(d.a, d.b)) },
        ])
      case 'lcm':
        return distinctBugs(numberValue(lcm(d.a, d.b)), [
          { tag: 'num.lcm.product', answer: numberValue(d.a * d.b) },
          { tag: 'num.lcm.gave-gcd', answer: numberValue(gcd(d.a, d.b)) },
        ])
      default:
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'choice':
        return {
          ...t.say('num.prime-factors.prompt.choice', { n: d.n }),
          input: { kind: 'choice', options: d.options.map((o) => t.math(termsExpr(o))) },
        }
      case 'tree':
        return {
          ...t.say('num.prime-factors.prompt.tree', { n: d.n }),
          scenes: [treeScene(t, splitTree(d.n), d.ask)],
          input: { kind: 'number' },
        }
      case 'exponent':
        return {
          ...t.say('num.prime-factors.prompt.exponent', { n: d.n, p: d.p }),
          input: { kind: 'number' },
        }
      case 'gcd':
      case 'lcm':
        return {
          ...t.say(`num.prime-factors.prompt.${d.form}`, {
            a: d.a,
            b: d.b,
            fa: factorEq(d.a, true),
            fb: factorEq(d.b, true),
          }),
          input: { kind: 'number' },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'choice': {
        const steps: Step[] = [
          {
            ...t.say('num.prime-factors.step.tree', { n: d.n }),
            scene: treeScene(t, splitTree(d.n)),
          },
          t.say('num.prime-factors.step.collect', { eq: factorEq(d.n, false) }),
        ]
        if (d.power && termsOf(d.n).some(([, k]) => k >= 2))
          steps.push(t.say('num.prime-factors.step.power', { eq: factorEq(d.n, true) }))
        return steps
      }
      case 'tree': {
        const tree = splitTree(d.n)
        const node = nodeAt(tree, d.ask)!
        const parent = nodeAt(tree, d.ask.slice(0, -1))!
        const sibling = parent.children![1 - d.ask.at(-1)!]!
        const first: Said = node.children
          ? t.say('num.prime-factors.step.multiply', {
              eq: E.eq(
                E.mul(E.num(node.children[0].value), E.num(node.children[1].value)),
                E.num(node.value),
              ),
            })
          : t.say('num.prime-factors.step.divide', {
              eq: E.eq(E.divide(E.num(parent.value), E.num(sibling.value)), E.num(node.value)),
            })
        return [
          first,
          {
            ...t.say('num.prime-factors.step.tree-done', {
              x: node.value,
              eq: factorEq(d.n, false),
            }),
            scene: treeScene(t, tree),
          },
        ]
      }
      case 'exponent': {
        const k = exponentOf(d.n, d.p)
        const eqs: Equation[] = []
        let x = d.n
        for (let i = 0; i < k; i++) {
          eqs.push(E.eq(E.divide(E.num(x), E.num(d.p)), E.num(x / d.p)))
          x /= d.p
        }
        return [
          t.say('num.prime-factors.step.ladder', { p: d.p, list: mathList(t, eqs), rest: x }),
          t.say('num.prime-factors.step.count', { p: d.p, k, eq: factorEq(d.n, true) }),
        ]
      }
      case 'gcd':
      case 'lcm': {
        const terms = commonTerms(d.a, d.b, d.form)
        const value = d.form === 'gcd' ? gcd(d.a, d.b) : lcm(d.a, d.b)
        const result = E.eq(termsExpr(terms), E.num(value))
        return [
          t.say(d.form === 'gcd' ? 'num.prime-factors.step.shared' : 'num.prime-factors.step.all', {
            eq: result,
          }),
          d.form === 'gcd'
            ? t.say('num.gcd.step.result', { a: d.a, b: d.b, g: value })
            : t.say('num.lcm.step.result', { a: d.a, b: d.b, m: value }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'choice':
        return [
          t.say('num.prime-factors.hint.leaves'),
          t.say('num.prime-factors.hint.multiply', { n: d.n }),
        ]
      case 'tree': {
        const node = nodeAt(splitTree(d.n), d.ask)!
        return [
          t.say('num.prime-factors.hint.tree'),
          node.children
            ? t.say('num.prime-factors.hint.below')
            : t.say('num.prime-factors.hint.above'),
        ]
      }
      case 'exponent':
        return [
          t.say('num.prime-factors.hint.ladder', { p: d.p }),
          t.say('num.prime-factors.hint.count', { p: d.p }),
        ]
      case 'gcd':
        return [
          t.say('num.prime-factors.hint.gcd'),
          t.say('num.gcd.hint.which', { small: Math.min(d.a, d.b), big: Math.max(d.a, d.b) }),
        ]
      case 'lcm':
        return [
          t.say('num.prime-factors.hint.lcm'),
          t.say('num.lcm.hint.which', { small: Math.min(d.a, d.b), big: Math.max(d.a, d.b) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.gcd.gave-lcm':
        return d.form === 'gcd'
          ? t.say('num.gcd.feedback.gave-lcm', { l: lcm(d.a, d.b) })
          : undefined
      case 'num.gcd.common-not-greatest':
        return d.form === 'gcd'
          ? t.say('num.gcd.feedback.common-not-greatest', { c: commonDivisorBelow(d.a, d.b) })
          : undefined
      case 'num.lcm.product':
        return d.form === 'lcm' ? t.say('num.lcm.feedback.product', { p: d.a * d.b }) : undefined
      case 'num.lcm.gave-gcd':
        return d.form === 'lcm'
          ? t.say('num.lcm.feedback.gave-gcd', { g: gcd(d.a, d.b) })
          : undefined
    }
    if (d.form !== 'choice') return undefined
    const bug = bugOptions(d.n, d.power).find((b) => b.tag === tag)
    if (!bug) return undefined
    const wrong = termsExpr(bug.terms)
    switch (tag) {
      case 'num.prime-factors.composite-left': {
        const c = bug.terms.find(([p]) => !isPrime(p))![0]
        return t.say('num.prime-factors.feedback.composite', {
          c,
          eq: E.eq(E.num(c), termsExpr(flat(primeFactors(c)))),
        })
      }
      case 'num.prime-factors.factor-lost':
        return t.say('num.prime-factors.feedback.lost', {
          eq: bug.terms.length > 1 ? E.eq(wrong, E.num(valueOf(bug.terms))) : wrong,
          n: d.n,
        })
      case 'num.prime-factors.one-included':
        return t.say('num.prime-factors.feedback.one')
      case 'num.prime-factors.base-exponent-swapped':
        return t.say('num.prime-factors.feedback.swapped', {
          eq: E.eq(wrong, E.num(valueOf(bug.terms))),
          n: d.n,
        })
      default:
        return undefined
    }
  },
})
