/**
 * Semi-written division by a one-digit number (theory.md): split the dividend
 * into easy multiples of the divisor (456 : 3 → 300 + 150 + 6), divide each
 * part, add the partial results. Each part step expands into the times-table
 * fact behind it (150 : 3 = 50 because 5 · 3 = 15), with a missing factor.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { factStep } from '../num-times-tables/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** a : d, with a a multiple of d. */
export interface SemiData {
  /** Dividend. */
  readonly a: number
  /** Divisor, 2–9. */
  readonly d: number
}

const n = (v: number) => E.num(v)
const digitsOf = (v: number) => [...String(v)].map(Number)
const hasZero = (v: number) => String(v).includes('0')
const nonZeroDigits = (v: number) => digitsOf(v).filter((x) => x > 0).length
const everyDigitDivisible = (a: number, d: number) => digitsOf(a).every((x) => x % d === 0)

/** One line of the semi-written layout: part : d = quotient, with quotient = digit · 10^place. */
export interface Part {
  readonly place: number
  readonly digit: number
  readonly part: number
  readonly quotient: number
}

/**
 * The canonical split (theory.md section 6): the largest multiple of 100 · d,
 * then of 10 · d, then of d. It follows the digits of the quotient.
 */
export function partsOf(x: SemiData): Part[] {
  const q = x.a / x.d
  const digits = digitsOf(q)
  const parts: Part[] = []
  digits.forEach((digit, i) => {
    const place = digits.length - 1 - i
    if (digit === 0) return
    const quotient = digit * 10 ** place
    parts.push({ place, digit, part: quotient * x.d, quotient })
  })
  return parts
}

// Levels -------------------------------------------------------------------------------

type Stage = 'units' | 'digits' | 'two-digit' | 'three-digit' | 'zero-or-four'

interface SemiLevel extends LevelDef {
  readonly stage: Stage
}

const SEMI_LEVELS: readonly SemiLevel[] = [
  {
    b: -1.2,
    stage: 'units',
    names: same(
      'Zehner und Hunderter teilen',
      'Diviser des dizaines et des centaines',
      'Dividere decine e centinaia',
      'Dividing tens and hundreds',
      'Divider dieschers e tschientaners',
    ),
  },
  {
    b: -0.7,
    stage: 'digits',
    names: same(
      'Zweistellig, jede Ziffer teilbar',
      'Deux chiffres, chaque chiffre divisible',
      'Due cifre, ogni cifra divisibile',
      'Two digits, each digit divisible',
      'Duas cifras, mintga cifra divisibla',
    ),
  },
  {
    b: -0.1,
    stage: 'two-digit',
    names: same(
      'Zweistellig, in Vielfache zerlegen',
      'Deux chiffres, décomposer en multiples',
      'Due cifre, scomporre in multipli',
      'Two digits, split into multiples',
      'Duas cifras, decumponer en multipels',
    ),
  },
  {
    b: 0.5,
    stage: 'three-digit',
    names: same('Dreistellig', 'Trois chiffres', 'Tre cifre', 'Three digits', 'Trais cifras'),
  },
  {
    b: 1.1,
    stage: 'zero-or-four',
    names: same(
      'Mit Null im Ergebnis, bis vierstellig',
      'Avec un zéro dans le résultat, jusqu’à quatre chiffres',
      'Con uno zero nel risultato, fino a quattro cifre',
      'A zero in the result, up to four digits',
      'Cun ina nulla en il resultat, fin quatter cifras',
    ),
  },
]

function fits(x: SemiData, level: SemiLevel): boolean {
  const { a, d } = x
  if (!Number.isInteger(a) || !Number.isInteger(d) || d < 2 || d > 9 || a % d !== 0) return false
  const q = a / d
  switch (level.stage) {
    case 'units':
      return nonZeroDigits(q) === 1 && q >= 20 && q % 10 === 0 && a <= 999
    case 'digits':
      return a <= 99 && q >= 11 && q % 10 !== 0 && d <= 4 && everyDigitDivisible(a, d)
    case 'two-digit':
      return a <= 99 && q >= 12 && q % 10 !== 0 && d >= 3 && !everyDigitDivisible(a, d)
    case 'three-digit':
      return a >= 100 && a <= 999 && q >= 20 && !hasZero(q) && d >= 3 && !everyDigitDivisible(a, d)
    case 'zero-or-four':
      return (
        q >= 100 &&
        q <= 999 &&
        a <= 9999 &&
        (hasZero(q) || a >= 1000) &&
        nonZeroDigits(q) >= 2 &&
        d >= 3 &&
        !everyDigitDivisible(a, d)
      )
  }
}

/** A quotient q for the divisor d with q · d fitting the level, or undefined. */
function pickQuotient(stage: Stage, d: number, rng: Rng): number | undefined {
  switch (stage) {
    case 'units':
      // Hundreds only while the dividend stays below 1000 (600 : 3, 800 : 4).
      return d <= 4 && rng.chance(0.5) ? 100 * rng.int(2, Math.floor(9 / d)) : 10 * rng.int(2, 9)
    case 'digits': {
      const max = Math.floor(9 / d)
      return 10 * rng.int(1, max) + rng.int(1, max)
    }
    case 'two-digit': {
      const max = Math.floor(99 / d)
      return max < 12 ? undefined : rng.int(12, max)
    }
    case 'three-digit':
      return rng.int(Math.max(20, Math.ceil(100 / d)), Math.floor(999 / d))
    case 'zero-or-four': {
      if (rng.chance(0.5)) {
        // A zero digit in the quotient: 103, 260, 709.
        const h = rng.int(1, Math.min(9, Math.floor(9999 / (100 * d))))
        const [t, o] = rng.chance(0.5) ? [0, rng.int(1, 9)] : [rng.int(1, 9), 0]
        return 100 * h + 10 * t + o
      }
      // A four-digit dividend.
      return rng.int(Math.ceil(1000 / d), Math.min(999, Math.floor(9999 / d)))
    }
  }
}

const FALLBACK: Readonly<Record<Stage, SemiData>> = {
  units: { a: 240, d: 6 },
  digits: { a: 84, d: 4 },
  'two-digit': { a: 72, d: 3 },
  'three-digit': { a: 456, d: 3 },
  'zero-or-four': { a: 624, d: 6 },
}

// Explanation pieces -------------------------------------------------------------------

/** The step for one part: 150 : 3 = 50 because 15 tens : 3 = 5 tens; expands into 5 · 3 = 15. */
export function partStep(p: Part, d: number, t: Toolkit): Step {
  const eq = E.eq(E.divide(n(p.part), n(d)), n(p.quotient))
  const said =
    p.place === 0
      ? t.say('num.div1.semi.step.part', { eq })
      : t.say(p.place === 1 ? 'num.div1.semi.step.part-tens' : 'num.div1.semi.step.part-hundreds', {
          eq,
          n: p.digit * d,
          d,
          k: p.digit,
        })
  // d : d = 1 needs no expansion.
  return p.digit === 1 ? said : factStep(said, { a: p.digit, b: d, missing: 'a' })
}

/** Big jumps on the empty number line: 0 → 300 → 450 → 456, labelled 100 · 3, 50 · 3, 2 · 3. */
function jumpsScene(x: SemiData, parts: readonly Part[], t: Toolkit): NumberLineScene {
  const stops: number[] = []
  let at = 0
  for (const p of parts) {
    at += p.part
    stops.push(at)
  }
  return {
    type: 'number-line',
    min: 0,
    max: x.a,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: stops.map((s) => ({ at: s, tone: s === x.a ? ('c' as const) : ('a' as const) })),
    jumps: parts.map((p, i) => ({
      from: i === 0 ? 0 : stops[i - 1]!,
      to: stops[i]!,
      label: t.plain(E.mul(n(p.quotient), n(x.d))),
    })),
  }
}

/** The semi-written layout: the task, then one line per part. */
function layout(x: SemiData, parts: readonly Part[], t: Toolkit): string {
  const line = (a: number, q: number) =>
    t.latex(E.eq(E.divide(n(a), n(x.d)), n(q))).replace(' = ', ' &= ')
  const rows = [line(x.a, x.a / x.d), ...parts.map((p) => line(p.part, p.quotient))]
  return `\\begin{aligned} ${rows.join(' \\\\ ')} \\end{aligned}`
}

function splitEquation(x: SemiData, parts: readonly Part[]) {
  return E.eq(n(x.a), E.add(...parts.map((p) => n(p.part))))
}

/** The answer with the place-value digits of the quotient shifted (theory.md section 6). */
function droppedPartRemainder(x: SemiData): number {
  const digits = digitsOf(x.a)
  return digits.reduce(
    (sum, digit, i) => sum + Math.floor(digit / x.d) * 10 ** (digits.length - 1 - i),
    0,
  )
}

// Generator ----------------------------------------------------------------------------

export const semiGenerator = defineGenerator({
  id: 'num.div1.semi.basic',
  skill: 'num.div1.semi',
  levels: SEMI_LEVELS,
  generate(level, rng): SemiData {
    for (let i = 0; i < 200; i++) {
      const d =
        level.stage === 'digits'
          ? rng.int(2, 4)
          : level.stage === 'units'
            ? rng.int(2, 9)
            : rng.int(3, 9)
      const q = pickQuotient(level.stage, d, rng)
      if (q === undefined) continue
      const data = { a: q * d, d }
      if (fits(data, level)) return data
    }
    return FALLBACK[level.stage]
  },
  check: (x, level) => (fits(x, level) ? [] : ['does not fit the level']),
  answer: (x) => ({ kind: 'number', value: rat(x.a / x.d) }),
  bugs(x) {
    const q = x.a / x.d
    const dropped = droppedPartRemainder(x)
    const tens = Math.floor(q / 10) % 10
    return distinctBugs(numberValue(q), [
      dropped > 0
        ? { tag: 'num.div1.semi.dropped-part-remainder', answer: numberValue(dropped) }
        : undefined,
      tens > 0
        ? { tag: 'num.div1.semi.tens-as-ones', answer: numberValue(q - 9 * tens) }
        : undefined,
      hasZero(q)
        ? {
            tag: 'num.div1.semi.zero-dropped',
            answer: numberValue(Number(String(q).replace(/0/g, ''))),
          }
        : undefined,
    ])
  },
  render: (x, t) => ({
    ...t.say('common.calculate', { expr: E.divide(n(x.a), n(x.d)) }),
    input: { kind: 'number' },
  }),
  explain(x, t) {
    const q = x.a / x.d
    const parts = partsOf(x)
    const steps: Step[] = []
    if (parts.length > 1) {
      steps.push({
        ...t.say('num.div1.semi.step.split', { a: x.a, d: x.d, eq: splitEquation(x, parts) }),
        scene: jumpsScene(x, parts, t),
      })
    }
    for (const p of parts) steps.push(partStep(p, x.d, t))
    if (parts.length > 1) {
      steps.push(
        t.say('num.div1.semi.step.sum', {
          eq: E.eq(E.add(...parts.map((p) => n(p.quotient))), n(q)),
        }),
      )
    }
    steps.push({
      ...t.say('num.div1.semi.step.result', {
        result: E.eq(E.divide(n(x.a), n(x.d)), n(q)),
        check: E.eq(E.mul(n(q), n(x.d)), n(x.a)),
      }),
      ...(parts.length > 1 ? { math: layout(x, parts, t) } : {}),
    })
    return steps
  },
  hints(x, t): Said[] {
    const parts = partsOf(x)
    const first = parts[0]!
    if (parts.length === 1) {
      const key = first.place === 1 ? 'num.div1.semi.hint.tens' : 'num.div1.semi.hint.hundreds'
      return [
        t.say(key, { a: x.a, n: first.digit * x.d }),
        t.say('num.div1.semi.hint.fact', { n: first.digit * x.d, d: x.d }),
      ]
    }
    return [
      t.say('num.div1.semi.hint.split', { a: x.a, d: x.d }),
      t.say('num.div1.semi.hint.first', {
        eq: E.eq(E.divide(n(first.part), n(x.d)), n(first.quotient)),
        rest: x.a - first.part,
      }),
    ]
  },
  feedback(tag, x, t) {
    const parts = partsOf(x)
    switch (tag) {
      case 'num.div1.semi.dropped-part-remainder':
        return parts.length > 1
          ? t.say('num.div1.semi.feedback.dropped-part', { d: x.d, split: splitEquation(x, parts) })
          : t.say('num.div1.semi.feedback.check', { a: x.a, d: x.d })
      case 'num.div1.semi.tens-as-ones': {
        const tens = parts.find((p) => p.place === 1)
        if (!tens) return undefined
        return t.say('num.div1.semi.feedback.tens-as-ones', {
          n: tens.digit * x.d,
          d: x.d,
          k: tens.digit,
          eq: E.eq(E.divide(n(tens.part), n(x.d)), n(tens.quotient)),
        })
      }
      case 'num.div1.semi.zero-dropped': {
        const lead = parts[0]!
        return t.say('num.div1.semi.feedback.zero-dropped', {
          eq: E.eq(E.divide(n(lead.part), n(x.d)), n(lead.quotient)),
          lead: lead.quotient,
        })
      }
      default:
        return undefined
    }
  },
})
