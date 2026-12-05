/**
 * Fractions, decimals and percent (theory.md): a fraction as a decimal
 * (frac.to-dec), a decimal as a fraction (dec.to-frac) and percent as
 * hundredths (pct.idea). A number answer must end, so thirds and sixths are
 * asked rounded, as a choice or as the fraction (section 7, "Notation by
 * locale"). Levels follow section 3, mistakes the rules of section 6.
 */
import { E, gcd, R, rat, type AnswerValue, type Expr, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type DotFieldScene,
  type LevelDef,
  type PlaceValueTableScene,
  type Said,
  type Step,
  type Toolkit,
  speakMath,
} from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionValue,
  fracExpr,
  NBSP,
  NNBSP,
  numberValue,
  reducedExpr,
} from '../../src/lib.ts'
import type { ExpandData, ReduceData } from '../frac-equivalent/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const pow10 = (k: number) => 10 ** k
const digitCount = (n: number) => String(n).length

/** Place names for 1, 2, 3 decimal places (message select keys). */
export type Unit = 'tenths' | 'hundredths' | 'thousandths'
const UNITS: readonly Unit[] = ['tenths', 'hundredths', 'thousandths']
const unitOf = (places: number): Unit => UNITS[Math.min(Math.max(places, 1), 3) - 1]!

/** Proper numerators of d that share no divisor with it. */
function coprime(d: number): number[] {
  const out: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1) out.push(n)
  return out
}

/** The smallest of 10, 100, 1000 that d divides, if any. */
function powerFor(d: number): number | undefined {
  return [10, 100, 1000].find((p) => p % d === 0)
}

/**
 * How n/d becomes tenths, hundredths or thousandths: expand a/b by k to
 * a·k / P. Reduce first (a/b in lowest terms) only when d itself divides no
 * power of ten up to 1000; undefined when that does not help either (thirds).
 */
function toDecRoute(n: number, d: number) {
  const direct = powerFor(d)
  if (direct !== undefined) return { reduce: false, a: n, b: d, P: direct, k: direct / d }
  const f = rat(n, d)
  const P = powerFor(f.d)
  return P === undefined ? undefined : { reduce: true, a: f.n, b: f.d, P, k: P / f.d }
}

/** Decimal places of a terminating value (0 for a whole number). */
const placesOf = (v: Rational): number => R.decimalPlaces(v) ?? 0

/** v ≥ 0 rounded half up to p places. */
function roundTo(v: Rational, p: number): Rational {
  const s = pow10(p)
  return rat(Math.floor((2 * v.n * s + v.d) / (2 * v.d)), s)
}

/** v ≥ 0 with the digits after the p-th place cut off. */
function cutTo(v: Rational, p: number): Rational {
  const s = pow10(p)
  return rat(Math.floor((v.n * s) / v.d), s)
}

/** The digit after the p-th place of v ≥ 0. */
const nextDigit = (v: Rational, p: number): number => Math.floor((v.n * pow10(p + 1)) / v.d) % 10

/**
 * Math as a message argument. A mixed-number node has fields `n` and `d` and
 * would be taken for a Rational (by message arguments and by `t.speak`), so it
 * goes in as finished text, spoken with `speakMath`.
 */
function mathSaid(t: Toolkit, e: Expr): Said {
  return { text: t.math(e), spoken: speakMath(e, t.locale) }
}

/** "a = b = c" as one piece of math (an Equation has two sides only). */
export function chain(t: Toolkit, ...parts: readonly Expr[]): Said {
  const equals = t.speak(E.eq(E.num(0), E.num(0))).slice(2, -2)
  return {
    text: `$${parts.map((p) => t.latex(p)).join(' = ')}$`,
    spoken: parts.map((p) => speakMath(p, t.locale)).join(` ${equals} `),
  }
}

/** Digits of 0 ≤ v < 10 in a place-value table from the ones to the last place. */
function placeTable(v: Rational, places: number): PlaceValueTableScene {
  const cols = Array.from({ length: places + 1 }, (_, i) => (i === 0 ? 0 : -i))
  const scaled = Math.round((v.n * pow10(places)) / v.d)
  const digits = cols.map((p) => Math.floor(scaled / pow10(places + p)) % 10)
  return { type: 'place-value-table', places: cols, rows: [{ digits }] }
}

/** Hundred square with p cells shaded (p a whole number up to 100). */
function hundredSquare(p: number): DotFieldScene | undefined {
  if (!Number.isInteger(p) || p < 1 || p > 100) return undefined
  return { type: 'dot-field', rows: 10, cols: 10, squares: true, fill: [{ count: p, tone: 'a' }] }
}

// Repeating decimals ----------------------------------------------------------------------

interface Expansion {
  readonly whole: number
  /** Digits before the repeating part. */
  readonly pre: string
  /** The repeating digits (empty when the decimal ends). */
  readonly period: string
  /** The remainder that comes back. */
  readonly remainder: number
}

/** Long division n : d, stopped when a remainder comes back. */
function expansion(n: number, d: number): Expansion {
  const whole = Math.floor(n / d)
  let r = n % d
  const seen = new Map<number, number>()
  let digits = ''
  while (r !== 0 && !seen.has(r)) {
    seen.set(r, digits.length)
    r *= 10
    digits += String(Math.floor(r / d))
    r %= d
  }
  if (r === 0) return { whole, pre: digits, period: '', remainder: 0 }
  const at = seen.get(r)!
  return { whole, pre: digits.slice(0, at), period: digits.slice(at), remainder: r }
}

/** 0.1\overline{6}, with the locale's decimal sign. */
function repeatingLatex(t: Toolkit, n: number, d: number): string {
  const x = expansion(n, d)
  const sep = t.latex(E.num(rat(1, 10))).slice(1, -1)
  return `${x.whole}${sep}${x.pre}\\overline{${x.period}}`
}

/** A repeating decimal as text with its spoken form ("0.1, Periode 6"). */
function repeatingSaid(t: Toolkit, n: number, d: number): Said {
  const x = expansion(n, d)
  const start = rat(x.whole * pow10(x.pre.length) + Number(x.pre || '0'), pow10(x.pre.length))
  const bare = x.pre === '' ? 'yes' : 'no'
  return {
    text: `$${repeatingLatex(t, n, d)}$`,
    spoken: t.say('frac.to-dec.repeating', { start, bare, digits: x.period }).spoken,
  }
}

/** "f = 0.3̅" as one piece of math. */
function equalsRepeating(t: Toolkit, f: Expr, n: number, d: number): Said {
  return {
    text: `$${t.latex(f)} = ${repeatingLatex(t, n, d)}$`,
    spoken: t.say('frac.to-dec.equals', { f: mathSaid(t, f), rep: repeatingSaid(t, n, d) }).spoken,
  }
}

/** "x ≈ r" as one piece of math. */
function approxSaid(t: Toolkit, x: Expr, r: Rational): Said {
  return {
    text: `$${t.latex(x)} \\approx ${t.latex(E.num(r))}$`,
    spoken: t.say('frac.to-dec.approx', { x: mathSaid(t, x), r }).spoken,
  }
}

/** Choice items: `order[i]` is the base option shown at place i. */
function validOrder(order: readonly number[], count: number): boolean {
  return order.length === count && [...order].sort((a, b) => a - b).every((v, i) => v === i)
}

// Fraction to decimal -----------------------------------------------------------------------

export type Shown = 'proper' | 'mixed' | 'improper'
export type ToDecAsk = 'exact' | 'round' | 'choice'

/**
 * whole + n/d, shown as n/d, a mixed number or an improper fraction. 'round'
 * asks for `places` decimals; 'choice' shows four decimals in `order`.
 */
export interface FracToDecData {
  readonly n: number
  readonly d: number
  readonly whole: number
  readonly shown: Shown
  readonly ask: ToDecAsk
  readonly places: number
  readonly order: readonly number[]
}

type ToDecStage = 'ten' | 'expand' | 'eighths' | 'repeating' | 'above-one'

interface ToDecLevel extends LevelDef {
  readonly stage: ToDecStage
}

const TO_DEC_LEVELS: readonly ToDecLevel[] = [
  {
    b: -1.1,
    stage: 'ten',
    names: same(
      'Nenner 10, 100, 1000',
      'Dénominateurs 10, 100, 1000',
      'Denominatori 10, 100, 1000',
      'Denominators 10, 100, 1000',
      'Numnaders 10, 100, 1000',
    ),
  },
  {
    b: -0.5,
    stage: 'expand',
    names: same(
      'Auf Zehntel oder Hundertstel erweitern',
      'Amplifier en dixièmes ou en centièmes',
      'Amplificare in decimi o centesimi',
      'Expanding to tenths or hundredths',
      'Extender sin decimals u tschientavels',
    ),
  },
  {
    b: 0,
    stage: 'eighths',
    names: same(
      'Achtel, oder zuerst kürzen',
      'Huitièmes, ou d’abord simplifier',
      'Ottavi, o prima semplificare',
      'Eighths, or reduce first',
      'Otgavels, u l’emprim scursanir',
    ),
  },
  {
    b: 0.7,
    stage: 'repeating',
    names: same(
      'Drittel und Sechstel: Periode und Runden',
      `Tiers et sixièmes${NBSP}: période et arrondi`,
      'Terzi e sesti: periodo e arrotondamento',
      'Thirds and sixths: repeating and rounding',
      'Terzs e sisavels: perioda ed arrundar',
    ),
  },
  {
    b: 1,
    stage: 'above-one',
    names: same(
      'Grösser als 1: gemischte Zahlen und unechte Brüche',
      `Plus grand que 1${NBSP}: nombres mixtes et fractions impropres`,
      'Maggiore di 1: numeri misti e frazioni improprie',
      'Above 1: mixed numbers and improper fractions',
      'Pli grond che 1: dumbers maschadads e fracziuns nunvairas',
    ),
  },
]

const toDecValue = (x: FracToDecData): Rational => R.add(rat(x.whole), rat(x.n, x.d))

function toDecShown(x: FracToDecData): Expr {
  if (x.shown === 'mixed') return E.mixed(x.whole, x.n, x.d)
  if (x.shown === 'improper') return fracExpr(x.whole * x.d + x.n, x.d)
  return fracExpr(x.n, x.d)
}

/** The numerator as written: n, or whole · d + n for an improper fraction. */
const shownNumerator = (x: FracToDecData) => (x.shown === 'improper' ? x.whole * x.d + x.n : x.n)

const EXPAND_DENS = [2, 4, 5, 20, 25, 50]
const ABOVE_ONE_DENS = [2, 4, 5, 8, 10, 20]

function toDecFits(x: FracToDecData, level: ToDecLevel): boolean {
  if (x.n < 1 || x.n >= x.d || x.whole < 0 || x.whole > 3) return false
  const plain = x.shown === 'proper' && x.whole === 0 && x.ask === 'exact'
  const noChoice = x.order.length === 0 && x.places === 0
  switch (level.stage) {
    case 'ten':
      return plain && noChoice && [10, 100, 1000].includes(x.d) && x.n % 10 !== 0
    case 'expand':
      return plain && noChoice && EXPAND_DENS.includes(x.d) && gcd(x.n, x.d) === 1
    case 'eighths': {
      if (!plain || !noChoice) return false
      if (x.d === 8) return x.n % 2 === 1
      const f = rat(x.n, x.d)
      return gcd(x.n, x.d) > 1 && x.d <= 60 && !powerFor(x.d) && powerFor(f.d) !== undefined
    }
    case 'repeating': {
      if (x.shown !== 'proper' || x.whole !== 0 || ![3, 6].includes(x.d) || gcd(x.n, x.d) !== 1)
        return false
      if (x.ask === 'round') return x.order.length === 0 && x.places >= 1 && x.places <= 3
      return x.ask === 'choice' && x.places === 0 && validOrder(x.order, 4)
    }
    case 'above-one':
      return (
        x.whole >= 1 &&
        x.shown !== 'proper' &&
        x.ask === 'exact' &&
        noChoice &&
        ABOVE_ONE_DENS.includes(x.d) &&
        gcd(x.n, x.d) === 1
      )
  }
}

/** The four decimals of a choice item before shuffling; index 0 is the exact one. */
function toDecOptions(x: FracToDecData): Rational[] {
  const v = toDecValue(x)
  return [v, x.n === 1 ? rat(x.d, 10) : cutTo(v, 1), cutTo(v, 2), digitsJoined(x.n, x.d)]
}

/** a/b read as "a point b": 3/4 → 3.4. */
const digitsJoined = (a: number, b: number): Rational =>
  rat(a * pow10(digitCount(b)) + b, pow10(digitCount(b)))

function toDecOptionRich(t: Toolkit, x: FracToDecData, base: number): string {
  return base === 0 ? `$${repeatingLatex(t, x.n, x.d)}$` : t.math(E.num(toDecOptions(x)[base]!))
}

export const fracToDecGenerator = defineGenerator({
  id: 'frac.to-dec.basic',
  skill: 'frac.to-dec',
  levels: TO_DEC_LEVELS,
  generate(level, rng): FracToDecData {
    const base = {
      whole: 0,
      shown: 'proper' as Shown,
      ask: 'exact' as ToDecAsk,
      places: 0,
      order: [] as number[],
    }
    for (let i = 0; i < 200; i++) {
      let data: FracToDecData
      switch (level.stage) {
        case 'ten': {
          const d = rng.pick([10, 100, 100, 1000])
          const small = d > 10 && rng.chance(0.4)
          data = { ...base, n: rng.int(1, small ? d / 10 - 1 : d - 1), d }
          break
        }
        case 'expand': {
          const d = rng.pick(EXPAND_DENS)
          data = { ...base, n: rng.pick(coprime(d)), d }
          break
        }
        case 'eighths': {
          if (rng.chance(0.5)) {
            data = { ...base, n: rng.pick([1, 3, 5, 7]), d: 8 }
            break
          }
          // Reduce first: s · k is no divisor of 1000 (checked in toDecFits), s is.
          const s = rng.pick([2, 4, 5, 8, 10, 20])
          const k = rng.pick([3, 6])
          data = { ...base, n: rng.pick(coprime(s)) * k, d: s * k }
          break
        }
        case 'repeating': {
          const d = rng.pick([3, 6])
          const round = rng.chance(0.5)
          data = {
            ...base,
            n: rng.pick(coprime(d)),
            d,
            ask: round ? 'round' : 'choice',
            places: round ? rng.pick([1, 2, 2, 3]) : 0,
            order: round ? [] : rng.shuffle([0, 1, 2, 3]),
          }
          break
        }
        case 'above-one': {
          const d = rng.pick(ABOVE_ONE_DENS)
          data = {
            ...base,
            n: rng.pick(coprime(d)),
            d,
            whole: rng.int(1, 3),
            shown: rng.chance(0.5) ? 'mixed' : 'improper',
          }
          break
        }
      }
      if (toDecFits(data, level)) return data
    }
    return { ...base, n: 3, d: 4 }
  },
  check: (x, level) => (toDecFits(x, level) ? [] : ['does not fit the level']),
  answer(x) {
    const v = toDecValue(x)
    if (x.ask === 'round') return { kind: 'number', value: roundTo(v, x.places), places: x.places }
    if (x.ask === 'choice') return { kind: 'choice', count: 4, correct: x.order.indexOf(0) }
    return { kind: 'number', value: v }
  },
  bugs(x): BugDef[] {
    const v = toDecValue(x)
    if (x.ask === 'choice') {
      const tags: (string | undefined)[] = [
        undefined,
        x.n === 1 ? 'frac.to-dec.unit-den-digits' : undefined,
        'frac.to-dec.cut-off',
        'frac.to-dec.digits-joined',
      ]
      const out: BugDef[] = []
      x.order.forEach((b, index) => {
        const tag = tags[b]
        if (tag) out.push({ tag, answer: { kind: 'choice', index } })
      })
      return out
    }
    if (x.ask === 'round') {
      return distinctBugs(numberValue(roundTo(v, x.places)), [
        { tag: 'frac.to-dec.cut-off', answer: numberValue(cutTo(v, x.places)) },
      ])
    }
    const list: { tag: string; answer: AnswerValue }[] = []
    if (x.shown !== 'mixed')
      list.push({
        tag: 'frac.to-dec.digits-joined',
        answer: numberValue(digitsJoined(shownNumerator(x), x.d)),
      })
    if (x.shown === 'proper' && x.n === 1)
      list.push({
        tag: 'frac.to-dec.unit-den-digits',
        answer: numberValue(rat(x.d, pow10(digitCount(x.d)))),
      })
    const k = digitCount(x.d) - 1
    if (x.shown === 'proper' && x.d === pow10(k) && k >= 2 && x.n < pow10(k - 1))
      list.push({
        tag: 'frac.to-dec.zeros-ignored',
        answer: numberValue(rat(x.n, pow10(digitCount(x.n)))),
      })
    return distinctBugs(numberValue(v), list)
  },
  render(x, t) {
    const f = mathSaid(t, toDecShown(x))
    if (x.ask === 'round')
      return {
        ...t.say('frac.to-dec.prompt.round', { f, unit: unitOf(x.places) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    if (x.ask === 'choice')
      return {
        ...t.say('frac.to-dec.prompt.choice', { f }),
        input: { kind: 'choice', options: x.order.map((b) => toDecOptionRich(t, x, b)) },
      }
    return {
      ...t.say('frac.to-dec.prompt.exact', { f }),
      input: { kind: 'number', keypad: 'decimal' },
    }
  },
  explain(x, t) {
    const v = toDecValue(x)
    const shown = toDecShown(x)
    const steps: Step[] = []
    if (x.shown !== 'proper') {
      steps.push(
        t.say('frac.to-dec.step.whole', {
          eq: E.eq(shown, E.add(E.num(x.whole), fracExpr(x.n, x.d))),
        }),
      )
    }
    const f = rat(x.n, x.d)
    const route = toDecRoute(x.n, x.d)
    if (route === undefined) {
      const ex = expansion(x.n, x.d)
      steps.push(
        t.say('frac.to-dec.step.no-power', {
          d: x.d,
          expr: E.divide(E.num(x.n), E.num(x.d)),
        }),
        t.say('frac.to-dec.step.repeat', {
          r: ex.remainder,
          digits: ex.period,
          eq: equalsRepeating(t, shown, x.n, x.d),
        }),
      )
      if (x.ask === 'round') {
        const next = nextDigit(v, x.places)
        steps.push(
          t.say('frac.to-dec.step.round', {
            unit: unitOf(x.places),
            next,
            dir: next >= 5 ? 'up' : 'down',
            approx: approxSaid(t, shown, roundTo(v, x.places)),
          }),
        )
      } else {
        steps.push(
          t.say('frac.to-dec.step.exact', {
            rep: repeatingSaid(t, x.n, x.d),
            cut: E.num(cutTo(v, 2)),
          }),
        )
      }
      return steps
    }
    const { a, b, P, k } = route
    if (route.reduce) {
      const sub: ReduceData = { n: x.n, d: x.d }
      steps.push({
        ...t.say('frac.to-dec.step.reduce-first', {
          eq: E.eq(fracExpr(x.n, x.d), fracExpr(a, b)),
        }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
      })
    }
    if (k > 1) {
      const sub: ExpandData = { n: a, d: b, k, missing: 'num' }
      steps.push({
        ...t.say('frac.to-dec.step.expand', {
          prod: E.eq(E.mul(E.num(b), E.num(k)), E.num(P)),
          k,
          eq: E.eq(fracExpr(a, b), fracExpr(a * k, P)),
        }),
        uses: 'frac.expand',
        sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
      })
    }
    const places = digitCount(P) - 1
    steps.push({
      ...t.say('frac.to-dec.step.place', {
        f: fracExpr(a * k, P),
        m: a * k,
        unit: unitOf(places),
        eq: E.eq(fracExpr(a * k, P), E.num(f)),
      }),
      scene: placeTable(f, places),
    })
    if (b === 8) {
      steps.push(
        t.say('frac.to-dec.step.check-divide', {
          eq: E.eq(E.divide(E.num(a), E.num(8)), E.num(f)),
        }),
      )
    }
    if (x.whole > 0) {
      steps.push(
        t.say('frac.to-dec.step.add-whole', {
          eq: E.eq(E.add(E.num(x.whole), E.num(f)), E.num(v)),
        }),
      )
    }
    steps.push(t.say('common.result', { result: E.eq(shown, E.num(v)) }))
    return steps
  },
  hints(x, t) {
    const route = toDecRoute(x.n, x.d)
    if (route === undefined) {
      return [
        t.say('frac.to-dec.hint.divide', { expr: E.divide(E.num(x.n), E.num(x.d)) }),
        x.ask === 'round'
          ? t.say('frac.to-dec.hint.round', { unit: unitOf(x.places) })
          : t.say('frac.to-dec.hint.period'),
      ]
    }
    const hints: Said[] = []
    if (x.shown !== 'proper') {
      hints.push(
        t.say('frac.to-dec.hint.whole', {
          eq: E.eq(toDecShown(x), E.add(E.num(x.whole), fracExpr(x.n, x.d))),
        }),
      )
    }
    const { b, P, k } = route
    if (route.reduce) hints.push(t.say('frac.to-dec.hint.reduce-first'))
    if (k > 1) {
      hints.push(
        t.say('frac.to-dec.hint.expand', { d: b }),
        t.say('frac.to-dec.hint.target', { eq: E.eq(E.mul(E.num(b), E.num(k)), E.num(P)) }),
      )
    } else {
      hints.push(
        t.say('frac.to-dec.hint.unit', { d: P, unit: unitOf(digitCount(P) - 1) }),
        t.say('frac.to-dec.hint.places'),
      )
    }
    return hints
  },
  feedback(tag, x, t) {
    const v = toDecValue(x)
    const f = mathSaid(t, toDecShown(x))
    switch (tag) {
      case 'frac.to-dec.digits-joined':
        return t.say('frac.to-dec.feedback.digits-joined', {
          f,
          expr: E.divide(E.num(shownNumerator(x)), E.num(x.d)),
        })
      case 'frac.to-dec.unit-den-digits': {
        if (x.ask === 'choice')
          return t.say('frac.to-dec.feedback.unit-den-choice', {
            f,
            ten: E.eq(E.num(rat(x.d, 10)), fracExpr(x.d, 10)),
            rep: repeatingSaid(t, x.n, x.d),
          })
        const P = powerFor(x.d)!
        return t.say('frac.to-dec.feedback.unit-den-digits', {
          f,
          wrong: E.num(rat(x.d, pow10(digitCount(x.d)))),
          eq: E.eq(fracExpr(1, x.d), fracExpr(P / x.d, P)),
        })
      }
      case 'frac.to-dec.zeros-ignored':
        return t.say('frac.to-dec.feedback.zeros-ignored', {
          f,
          unit: unitOf(digitCount(x.d) - 1),
          eq: E.eq(fracExpr(x.n, x.d), E.num(v)),
        })
      case 'frac.to-dec.cut-off':
        if (x.ask === 'choice')
          return t.say('frac.to-dec.feedback.cut-off-choice', {
            cut: E.num(cutTo(v, 2)),
            f,
            rep: repeatingSaid(t, x.n, x.d),
          })
        return t.say('frac.to-dec.feedback.cut-off', {
          next: nextDigit(v, x.places),
          approx: approxSaid(t, toDecShown(x), roundTo(v, x.places)),
        })
      default:
        return undefined
    }
  },
})

// Decimal to fraction -----------------------------------------------------------------------

/**
 * 'finite': the decimal m / 10^p, answered as a fraction ('any' form, fully
 * 'reduced', or a 'mixed' number). 'benchmark': n/d (thirds, sixths) shown as a
 * repeating or a rounded decimal; four fractions to choose from in `order`.
 */
export type DecToFracData =
  | {
      readonly kind: 'finite'
      readonly m: number
      readonly p: number
      readonly form: 'any' | 'reduced' | 'mixed'
    }
  | {
      readonly kind: 'benchmark'
      readonly n: number
      readonly d: number
      readonly shown: 'repeating' | 'rounded'
      readonly order: readonly number[]
    }

type ToFracStage = 'read' | 'reduce' | 'above-one' | 'benchmark'

interface ToFracLevel extends LevelDef {
  readonly stage: ToFracStage
}

const TO_FRAC_LEVELS: readonly ToFracLevel[] = [
  {
    b: -1,
    stage: 'read',
    names: same(
      'Zehntel und Hundertstel',
      'Dixièmes et centièmes',
      'Decimi e centesimi',
      'Tenths and hundredths',
      'Decimals e tschientavels',
    ),
  },
  {
    b: -0.3,
    stage: 'reduce',
    names: same(
      'Gekürzt, bis Tausendstel',
      'Simplifié, jusqu’aux millièmes',
      'Semplificato, fino ai millesimi',
      'Reduced, up to thousandths',
      'Scursanì, fin millavels',
    ),
  },
  {
    b: 0.3,
    stage: 'above-one',
    names: same(
      'Grösser als 1: gemischte Zahlen',
      `Plus grand que 1${NBSP}: nombres mixtes`,
      'Maggiore di 1: numeri misti',
      'Above 1: mixed numbers',
      'Pli grond che 1: dumbers maschadads',
    ),
  },
  {
    b: 1,
    stage: 'benchmark',
    names: same(
      'Periode und gerundete Werte: Drittel und Sechstel',
      `Période et valeurs arrondies${NBSP}: tiers et sixièmes`,
      'Periodo e valori arrotondati: terzi e sesti',
      'Repeating and rounded values: thirds and sixths',
      'Perioda e valurs arrundadas: terzs e sisavels',
    ),
  },
]

/** Reduced denominators of the LP21 list (theory.md section 7). */
const LIST_DENS = [2, 4, 5, 8, 10, 20, 50, 100, 1000]

/** Whole part and the digits after the point (as a whole number) of m / 10^p. */
const splitDecimal = (m: number, p: number) => ({ w: Math.floor(m / pow10(p)), D: m % pow10(p) })

function toFracFits(x: DecToFracData, level: ToFracLevel): boolean {
  if (x.kind === 'benchmark') {
    return (
      level.stage === 'benchmark' &&
      [3, 6].includes(x.d) &&
      x.n >= 1 &&
      x.n < x.d &&
      gcd(x.n, x.d) === 1 &&
      validOrder(x.order, 4)
    )
  }
  if (x.p < 1 || x.p > 3) return false
  const { w, D } = splitDecimal(x.m, x.p)
  if (D < 1 || D % 10 === 0 || !LIST_DENS.includes(rat(D, pow10(x.p)).d)) return false
  switch (level.stage) {
    case 'read':
      return w === 0 && x.p <= 2 && x.form === 'any'
    case 'reduce':
      return w === 0 && x.form === 'reduced'
    case 'above-one':
      return w >= 1 && w <= 5 && x.form === 'mixed'
    case 'benchmark':
      return false
  }
}

/** Fractions near n/d, to choose from. */
const NEIGHBOURS: Readonly<Record<string, readonly [Rational, Rational]>> = {
  '1/3': [rat(1, 4), rat(3, 10)],
  '2/3': [rat(3, 4), rat(3, 5)],
  '1/6': [rat(1, 5), rat(1, 8)],
  '5/6': [rat(4, 5), rat(7, 8)],
}

/** The digits after the point as shown: "3" for 0.3̅, "16" for 0.16̅, "33" for 0.33. */
function shownDigits(x: { n: number; d: number; shown: 'repeating' | 'rounded' }): string {
  if (x.shown === 'rounded') {
    const r = roundTo(rat(x.n, x.d), 2)
    return String(Math.round((r.n * 100) / r.d)).padStart(2, '0')
  }
  const e = expansion(x.n, x.d)
  return e.pre + e.period
}

/** The four fractions of a benchmark item before shuffling; index 0 is correct, 1 the digits-as-den bug when there is one. */
function toFracOptions(x: Extract<DecToFracData, { kind: 'benchmark' }>): {
  values: Rational[]
  bugAt: number | undefined
} {
  const correct = rat(x.n, x.d)
  const digits = shownDigits(x)
  const asDen = rat(1, Number(digits))
  const [near, far] = NEIGHBOURS[`${x.n}/${x.d}`]!
  const candidates =
    x.shown === 'rounded'
      ? [correct, asDen, near, far]
      : [correct, asDen, rat(Number(digits), pow10(digits.length)), near, rat(x.n, 10 * x.d), far]
  const values: Rational[] = []
  for (const c of candidates) if (!values.some((v) => R.eq(v, c))) values.push(c)
  return { values: values.slice(0, 4), bugAt: R.eq(asDen, correct) ? undefined : 1 }
}

/** The shown decimal of a benchmark item as text. */
function benchmarkSaid(t: Toolkit, x: Extract<DecToFracData, { kind: 'benchmark' }>): Said {
  return x.shown === 'repeating'
    ? repeatingSaid(t, x.n, x.d)
    : mathSaid(t, E.num(roundTo(rat(x.n, x.d), 2)))
}

const finiteValue = (m: number, p: number) => rat(m, pow10(p))

export const decToFracGenerator = defineGenerator({
  id: 'dec.to-frac.basic',
  skill: 'dec.to-frac',
  levels: TO_FRAC_LEVELS,
  generate(level, rng): DecToFracData {
    if (level.stage === 'benchmark') {
      const d = rng.pick([3, 6])
      return {
        kind: 'benchmark',
        n: rng.pick(coprime(d)),
        d,
        shown: rng.chance(0.5) ? 'repeating' : 'rounded',
        order: rng.shuffle([0, 1, 2, 3]),
      }
    }
    const form = level.stage === 'read' ? 'any' : level.stage === 'reduce' ? 'reduced' : 'mixed'
    const reducible = level.stage !== 'read' && rng.chance(0.75)
    for (let i = 0; i < 300; i++) {
      const p = level.stage === 'read' ? rng.pick([1, 2, 2]) : rng.pick([1, 2, 2, 3])
      const D = rng.int(1, pow10(p) - 1)
      if (reducible && gcd(D, pow10(p)) === 1) continue
      const w = level.stage === 'above-one' ? rng.int(1, 5) : 0
      const data: DecToFracData = { kind: 'finite', m: w * pow10(p) + D, p, form }
      if (toFracFits(data, level)) return data
    }
    return { kind: 'finite', m: level.stage === 'above-one' ? 125 : 25, p: 2, form }
  },
  check: (x, level) => (toFracFits(x, level) ? [] : ['does not fit the level']),
  answer(x) {
    if (x.kind === 'benchmark') return { kind: 'choice', count: 4, correct: x.order.indexOf(0) }
    return {
      kind: 'fraction',
      value: finiteValue(x.m, x.p),
      reduced: x.form !== 'any',
      mixed: x.form === 'mixed' ? 'require' : 'forbid',
    }
  },
  bugs(x): BugDef[] {
    if (x.kind === 'benchmark') {
      const { bugAt } = toFracOptions(x)
      if (bugAt === undefined) return []
      return [
        {
          tag: 'dec.to-frac.digits-as-den',
          answer: { kind: 'choice', index: x.order.indexOf(bugAt) },
        },
      ]
    }
    const { w, D } = splitDecimal(x.m, x.p)
    const list: { tag: string; answer: AnswerValue }[] = []
    const l = digitCount(D)
    if (l < x.p)
      list.push({
        tag: 'dec.to-frac.zeros-ignored',
        answer: fractionValue(w * pow10(l) + D, pow10(l)),
      })
    if (w === 0) list.push({ tag: 'dec.to-frac.digits-as-den', answer: fractionValue(1, D) })
    if (w >= 1)
      list.push({ tag: 'dec.to-frac.whole-dropped', answer: fractionValue(D, pow10(x.p)) })
    return distinctBugs({ kind: 'fraction', value: finiteValue(x.m, x.p) }, list)
  },
  render(x, t) {
    if (x.kind === 'benchmark') {
      const { values } = toFracOptions(x)
      const options = x.order.map((b) => t.math(E.fractionExpr(values[b]!)))
      return x.shown === 'repeating'
        ? {
            ...t.say('dec.to-frac.prompt.repeating', { rep: benchmarkSaid(t, x) }),
            input: { kind: 'choice', options },
          }
        : {
            ...t.say('dec.to-frac.prompt.rounded', { r: benchmarkSaid(t, x) }),
            input: { kind: 'choice', options },
          }
    }
    const key =
      x.form === 'any'
        ? 'dec.to-frac.prompt.any'
        : x.form === 'reduced'
          ? 'dec.to-frac.prompt.reduced'
          : 'dec.to-frac.prompt.mixed'
    return {
      ...t.say(key, { x: E.num(finiteValue(x.m, x.p)) }),
      input: { kind: 'fraction', mixed: x.form === 'mixed' },
    }
  },
  explain(x, t) {
    if (x.kind === 'benchmark') {
      const f = fracExpr(x.n, x.d)
      const steps: Step[] = [
        t.say('dec.to-frac.step.known', {
          expr: E.divide(E.num(x.n), E.num(x.d)),
          eq: equalsRepeating(t, f, x.n, x.d),
        }),
      ]
      if (x.shown === 'rounded') {
        steps.push(
          t.say('dec.to-frac.step.rounded', {
            approx: approxSaid(t, f, roundTo(rat(x.n, x.d), 2)),
          }),
        )
      }
      steps.push(t.say('dec.to-frac.step.answer', { f: E.fractionExpr(rat(x.n, x.d)) }))
      return steps
    }
    const v = finiteValue(x.m, x.p)
    const { w, D } = splitDecimal(x.m, x.p)
    const P = pow10(x.p)
    const written = w > 0 ? E.mixed(w, D, P) : fracExpr(D, P)
    const steps: Step[] = [
      {
        ...t.say('dec.to-frac.step.place', {
          x: E.num(v),
          unit: unitOf(x.p),
          eq: E.eq(E.num(v), written),
        }),
        ...(w < 10 ? { scene: placeTable(v, x.p) } : {}),
      },
    ]
    if (gcd(D, P) > 1) {
      const sub: ReduceData = { n: D, d: P }
      steps.push({
        ...t.say('dec.to-frac.step.reduce', { eq: E.eq(fracExpr(D, P), reducedExpr(D, P)) }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
      })
    }
    steps.push(
      t.say('common.result', {
        result: E.eq(E.num(v), w > 0 ? E.mixedExpr(v) : E.fractionExpr(v)),
      }),
    )
    return steps
  },
  hints(x, t) {
    if (x.kind === 'benchmark') {
      return [
        t.say('dec.to-frac.hint.divide'),
        t.say('dec.to-frac.hint.thirds', { eq: equalsRepeating(t, fracExpr(1, x.d), 1, x.d) }),
      ]
    }
    const { w, D } = splitDecimal(x.m, x.p)
    const hints = [
      t.say('dec.to-frac.hint.last'),
      w > 0
        ? t.say('dec.to-frac.hint.read-whole', {
            x: E.num(finiteValue(x.m, x.p)),
            w,
            D,
            unit: unitOf(x.p),
          })
        : t.say('dec.to-frac.hint.read', { x: E.num(finiteValue(x.m, x.p)), D, unit: unitOf(x.p) }),
    ]
    if (x.form !== 'any' && gcd(D, pow10(x.p)) > 1) hints.push(t.say('dec.to-frac.hint.reduce'))
    return hints
  },
  feedback(tag, x, t) {
    if (x.kind === 'benchmark') {
      if (tag !== 'dec.to-frac.digits-as-den') return undefined
      return t.say('dec.to-frac.feedback.digits-as-den-choice', {
        wrong: fracExpr(1, Number(shownDigits(x))),
        x: benchmarkSaid(t, x),
      })
    }
    const v = finiteValue(x.m, x.p)
    const { w, D } = splitDecimal(x.m, x.p)
    switch (tag) {
      case 'dec.to-frac.zeros-ignored':
        return t.say('dec.to-frac.feedback.zeros-ignored', { x: E.num(v), unit: unitOf(x.p) })
      case 'dec.to-frac.digits-as-den':
        return t.say('dec.to-frac.feedback.digits-as-den', {
          x: E.num(v),
          wrong: fracExpr(1, D),
          D,
          unit: unitOf(x.p),
        })
      case 'dec.to-frac.whole-dropped':
        return t.say('dec.to-frac.feedback.whole-dropped', { x: E.num(v), w })
      default:
        return undefined
    }
  },
})

// Percent ------------------------------------------------------------------------------------

export type PctDir = 'pct-to-dec' | 'dec-to-pct' | 'frac-to-pct' | 'pct-to-frac'

export interface PctItem {
  readonly n: number
  readonly d: number
  readonly form: 'frac' | 'dec' | 'pct'
}

/**
 * 'convert': the value n/d in one form, asked in another; `places` ≥ 0 asks
 * for the percent rounded to that many places (thirds, sixths), −1 exact.
 * 'compare': which of three values in different forms is the largest.
 */
export type PctData =
  | {
      readonly kind: 'convert'
      readonly dir: PctDir
      readonly n: number
      readonly d: number
      readonly places: number
    }
  | { readonly kind: 'compare'; readonly items: readonly PctItem[] }

type PctStage = 'hundredths' | 'benchmarks' | 'any' | 'beyond'

interface PctLevel extends LevelDef {
  readonly stage: PctStage
}

const PCT_LEVELS: readonly PctLevel[] = [
  {
    b: -0.9,
    stage: 'hundredths',
    names: same(
      'Prozent sind Hundertstel',
      'Les pour cent sont des centièmes',
      'Le percentuali sono centesimi',
      'Percent are hundredths',
      'Procents èn tschientavels',
    ),
  },
  {
    b: -0.2,
    stage: 'benchmarks',
    names: same(
      'Wichtige Brüche in Prozent',
      'Fractions importantes en pour cent',
      'Frazioni importanti in percentuale',
      'Key fractions as percent',
      'Fracziuns impurtantas en procents',
    ),
  },
  {
    b: 0.5,
    stage: 'any',
    names: same(
      'Achtel, Zwanzigstel, Drittel; Tausendstel',
      `Huitièmes, vingtièmes, tiers${NNBSP}; millièmes`,
      'Ottavi, ventesimi, terzi; millesimi',
      'Eighths, twentieths, thirds; thousandths',
      'Otgavels, ventgavels, terzs; millavels',
    ),
  },
  {
    b: 1.2,
    extended: true,
    stage: 'beyond',
    names: same(
      `Über 100${NNBSP}%, unter 1${NNBSP}%, vergleichen`,
      `Plus de 100${NNBSP}%, moins de 1${NNBSP}%, comparer`,
      'Oltre il 100%, sotto l’1%, confrontare',
      'Above 100%, below 1%, comparing',
      `Sur 100${NNBSP}%, sut 1${NNBSP}%, cumparegliar`,
    ),
  },
]

const BENCHMARKS: readonly (readonly [number, number])[] = [
  [1, 2],
  [1, 4],
  [3, 4],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [1, 10],
  [3, 10],
  [7, 10],
  [9, 10],
  [1, 20],
  [1, 50],
  [1, 100],
]

/** The percent of a value: n/d · 100. */
const percentOf = (n: number, d: number): Rational => rat(100 * n, d)

/** "25 %" in the locale's form, spoken "25 Prozent". */
function pctSaid(t: Toolkit, p: Rational): Said {
  return t.say('pct.idea.percent', { p })
}

/** "25\,\%" for displayed math, with the locale's spacing. */
function pctLatex(t: Toolkit, p: Rational): string {
  const spaced = t.say('pct.idea.percent', { p: 1 }).text.includes(NNBSP)
  return `${t.latex(E.num(p))}${spaced ? '\\,' : ''}\\%`
}

function pctFits(x: PctData, level: PctLevel): boolean {
  if (x.kind === 'compare') {
    if (level.stage !== 'beyond' || x.items.length !== 3) return false
    const values = x.items.map((i) => rat(i.n, i.d))
    if (values.some((v) => R.decimalPlaces(v) === undefined || R.decimalPlaces(v)! > 3))
      return false
    if (new Set(x.items.map((i) => i.form)).size !== 3) return false
    const max = values.reduce((m, v) => (R.compare(v, m) > 0 ? v : m))
    return values.filter((v) => R.eq(v, max)).length === 1
  }
  const v = rat(x.n, x.d)
  if (x.n < 1 || x.d < 1) return false
  const p = percentOf(x.n, x.d)
  const exact = R.decimalPlaces(v) !== undefined
  switch (level.stage) {
    case 'hundredths':
      return (
        (x.dir === 'pct-to-dec' || x.dir === 'dec-to-pct') &&
        x.places === -1 &&
        x.d === 100 &&
        x.n < 100
      )
    case 'benchmarks':
      return (
        (x.dir === 'frac-to-pct' || x.dir === 'pct-to-frac') &&
        x.places === -1 &&
        BENCHMARKS.some(([a, b]) => a === x.n && b === x.d)
      )
    case 'any':
      if (R.compare(v, R.ONE) >= 0) return false
      if (x.dir === 'frac-to-pct')
        return exact
          ? x.places === -1 && gcd(x.n, x.d) === 1
          : [3, 6].includes(x.d) && x.places === 1
      if (x.dir === 'pct-to-frac') return x.places === -1 && x.d === 100 && gcd(x.n, 100) > 1
      if (x.dir === 'dec-to-pct') return x.places === -1 && exact && placesOf(v) === 3
      return false
    case 'beyond':
      if (x.places !== -1 || !exact || !(x.dir === 'dec-to-pct' || x.dir === 'pct-to-dec'))
        return false
      // Above 100 % (not whole) or below 1 %.
      return (
        (R.compare(p, rat(100)) > 0 && !R.isInteger(v) && R.compare(v, rat(3)) < 0) ||
        R.compare(p, R.ONE) < 0
      )
  }
}

function pctItem(rng: { pick<T>(items: readonly T[]): T }): readonly [number, number] {
  return rng.pick([
    [1, 4],
    [3, 8],
    [2, 5],
    [9, 20],
    [3, 5],
    [5, 8],
    [7, 10],
    [3, 4],
    [4, 5],
    [7, 8],
    [1, 2],
    [11, 20],
  ] as const)
}

/** An item of a comparison as math or percent text. */
function itemSaid(t: Toolkit, i: PctItem): Said {
  if (i.form === 'frac') return mathSaid(t, fracExpr(i.n, i.d))
  if (i.form === 'dec') return mathSaid(t, E.num(rat(i.n, i.d)))
  return pctSaid(t, percentOf(i.n, i.d))
}

export const pctIdeaGenerator = defineGenerator({
  id: 'pct.idea.basic',
  skill: 'pct.idea',
  levels: PCT_LEVELS,
  generate(level, rng): PctData {
    for (let i = 0; i < 300; i++) {
      let data: PctData
      switch (level.stage) {
        case 'hundredths': {
          const n = rng.chance(0.3)
            ? rng.pick([10, 20, 30, 40, 50, 60, 70, 80, 90, 5, 1])
            : rng.int(1, 99)
          data = {
            kind: 'convert',
            dir: rng.chance(0.5) ? 'pct-to-dec' : 'dec-to-pct',
            n,
            d: 100,
            places: -1,
          }
          break
        }
        case 'benchmarks': {
          const [n, d] = rng.pick(BENCHMARKS)
          data = {
            kind: 'convert',
            dir: rng.chance(0.5) ? 'frac-to-pct' : 'pct-to-frac',
            n,
            d,
            places: -1,
          }
          break
        }
        case 'any': {
          const dir = rng.pick(['frac-to-pct', 'frac-to-pct', 'pct-to-frac', 'dec-to-pct'] as const)
          if (dir === 'frac-to-pct') {
            const d = rng.pick([8, 20, 25, 50, 3, 6])
            data = {
              kind: 'convert',
              dir,
              n: rng.pick(coprime(d)),
              d,
              places: [3, 6].includes(d) ? 1 : -1,
            }
          } else if (dir === 'pct-to-frac') {
            data = { kind: 'convert', dir, n: rng.int(2, 98), d: 100, places: -1 }
          } else {
            data = { kind: 'convert', dir, n: rng.int(1, 999), d: 1000, places: -1 }
          }
          break
        }
        case 'beyond': {
          if (rng.chance(0.4)) {
            const items = rng.shuffle(['frac', 'dec', 'pct'] as const).map((form) => {
              const [n, d] = pctItem(rng)
              return { n, d, form }
            })
            data = { kind: 'compare', items }
            break
          }
          const dir = rng.chance(0.5) ? 'pct-to-dec' : 'dec-to-pct'
          data = rng.chance(0.6)
            ? { kind: 'convert', dir, n: rng.int(101, 299), d: 100, places: -1 }
            : { kind: 'convert', dir, n: rng.pick([1, 2, 3, 5, 7, 9]), d: 1000, places: -1 }
          break
        }
      }
      if (pctFits(data, level)) return data
    }
    return { kind: 'convert', dir: 'frac-to-pct', n: 3, d: 4, places: -1 }
  },
  check: (x, level) => (pctFits(x, level) ? [] : ['does not fit the level']),
  answer(x) {
    if (x.kind === 'compare') {
      const values = x.items.map((i) => rat(i.n, i.d))
      let best = 0
      values.forEach((v, i) => {
        if (R.compare(v, values[best]!) > 0) best = i
      })
      return { kind: 'choice', count: 3, correct: best }
    }
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    switch (x.dir) {
      case 'pct-to-dec':
        return { kind: 'number', value: v }
      case 'pct-to-frac':
        return { kind: 'fraction', value: v, reduced: true, mixed: 'forbid' }
      default:
        return x.places >= 0
          ? { kind: 'number', value: roundTo(p, x.places), places: x.places }
          : { kind: 'number', value: p }
    }
  },
  bugs(x): BugDef[] {
    if (x.kind === 'compare') return []
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    if (x.dir === 'pct-to-dec') {
      return distinctBugs(numberValue(v), [
        { tag: 'pct.idea.one-place', answer: numberValue(R.mul(v, rat(10))) },
        { tag: 'pct.idea.sign-only', answer: numberValue(p) },
      ])
    }
    if (x.dir === 'dec-to-pct') {
      const list: { tag: string; answer: AnswerValue }[] = []
      if (R.compare(v, R.ONE) < 0)
        list.push({
          tag: 'pct.idea.decimal-digits',
          answer: numberValue(R.mul(v, rat(pow10(placesOf(v))))),
        })
      list.push(
        { tag: 'pct.idea.one-place', answer: numberValue(R.mul(v, rat(10))) },
        { tag: 'pct.idea.sign-only', answer: numberValue(v) },
      )
      return distinctBugs(numberValue(p), list)
    }
    return []
  },
  render(x, t) {
    if (x.kind === 'compare') {
      return {
        ...t.say('pct.idea.prompt.largest'),
        input: { kind: 'choice', options: x.items.map((i) => itemSaid(t, i).text) },
      }
    }
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    const square = hundredSquare(R.toNumber(p))
    switch (x.dir) {
      case 'pct-to-dec':
        return {
          ...t.say('pct.idea.prompt.to-dec', { pct: pctSaid(t, p) }),
          ...(square && x.d === 100 && x.n <= 100 ? { scenes: [square] } : {}),
          input: { kind: 'number', keypad: 'decimal' },
        }
      case 'pct-to-frac':
        return {
          ...t.say('pct.idea.prompt.to-frac', { pct: pctSaid(t, p) }),
          input: { kind: 'fraction' },
        }
      default: {
        const shown = x.dir === 'frac-to-pct' ? fracExpr(x.n, x.d) : E.num(v)
        return {
          ...(x.places >= 0
            ? t.say('pct.idea.prompt.to-pct-round', { x: shown })
            : t.say('pct.idea.prompt.to-pct', { x: shown })),
          input: { kind: 'number', keypad: 'decimal', after: '%' },
        }
      }
    }
  },
  explain(x, t) {
    if (x.kind === 'compare') {
      const steps: Step[] = x.items
        .filter((i) => i.form !== 'pct')
        .map((i) =>
          t.say('pct.idea.step.item', { x: itemSaid(t, i), pct: pctSaid(t, percentOf(i.n, i.d)) }),
        )
      const values = x.items.map((i) => rat(i.n, i.d))
      let best = 0
      values.forEach((v, i) => {
        if (R.compare(v, values[best]!) > 0) best = i
      })
      steps.push(t.say('pct.idea.step.largest', { x: itemSaid(t, x.items[best]!) }))
      return steps
    }
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    const square = hundredSquare(R.toNumber(p))
    const steps: Step[] = []
    switch (x.dir) {
      case 'pct-to-dec':
        steps.push(
          {
            ...t.say('pct.idea.step.hundredths', {
              pct: pctSaid(t, p),
              h: E.frac(E.num(p), E.num(100)),
            }),
            ...(square ? { scene: square } : {}),
          },
          t.say('pct.idea.step.divide', {
            eq: E.eq(E.divide(E.num(p), E.num(100)), E.num(v)),
          }),
          t.say('pct.idea.step.result-dec', { pct: pctSaid(t, p), x: E.num(v) }),
        )
        return steps
      case 'dec-to-pct':
        steps.push(
          {
            ...t.say('pct.idea.step.times', { eq: E.eq(E.mul(E.num(v), E.num(100)), E.num(p)) }),
            ...(square ? { scene: square } : {}),
          },
          t.say('pct.idea.step.result-pct', { x: E.num(v), pct: pctSaid(t, p) }),
        )
        return steps
      case 'pct-to-frac': {
        // p is a whole number of percent here (pctFits).
        const h = R.toNumber(p)
        steps.push({
          ...t.say('pct.idea.step.hundredths', { pct: pctSaid(t, p), h: fracExpr(h, 100) }),
          ...(square ? { scene: square } : {}),
        })
        if (gcd(h, 100) > 1) {
          const sub: ReduceData = { n: h, d: 100 }
          steps.push({
            ...t.say('pct.idea.step.reduce', {
              eq: E.eq(fracExpr(h, 100), reducedExpr(h, 100)),
            }),
            uses: 'frac.reduce',
            sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
          })
        }
        steps.push(t.say('pct.idea.step.result-frac', { pct: pctSaid(t, p), f: E.fractionExpr(v) }))
        return steps
      }
      case 'frac-to-pct': {
        const f = fracExpr(x.n, x.d)
        if (100 % x.d === 0) {
          const k = 100 / x.d
          if (k > 1) {
            const sub: ExpandData = { n: x.n, d: x.d, k, missing: 'num' }
            steps.push({
              ...t.say('pct.idea.step.expand', { eq: E.eq(f, fracExpr(x.n * k, 100)) }),
              ...(square ? { scene: square } : {}),
              uses: 'frac.expand',
              sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
            })
          }
          steps.push(t.say('pct.idea.step.result-pct', { x: f, pct: pctSaid(t, p) }))
          return steps
        }
        if (x.places < 0) {
          const sub: FracToDecData = {
            n: x.n,
            d: x.d,
            whole: 0,
            shown: 'proper',
            ask: 'exact',
            places: 0,
            order: [],
          }
          steps.push(
            {
              ...t.say('pct.idea.step.to-dec', { eq: E.eq(f, E.num(v)) }),
              uses: 'frac.to-dec',
              sub: { skill: 'frac.to-dec', generator: 'frac.to-dec.basic', data: sub },
            },
            t.say('pct.idea.step.times', { eq: E.eq(E.mul(E.num(v), E.num(100)), E.num(p)) }),
            t.say('pct.idea.step.result-pct', { x: f, pct: pctSaid(t, p) }),
          )
          return steps
        }
        const r = roundTo(v, x.places + 2)
        const sub: FracToDecData = {
          n: x.n,
          d: x.d,
          whole: 0,
          shown: 'proper',
          ask: 'round',
          places: x.places + 2,
          order: [],
        }
        const pr = roundTo(p, x.places)
        steps.push(
          {
            ...t.say('pct.idea.step.to-dec-round', { approx: approxSaid(t, f, r) }),
            uses: 'frac.to-dec',
            sub: { skill: 'frac.to-dec', generator: 'frac.to-dec.basic', data: sub },
          },
          t.say('pct.idea.step.times', { eq: E.eq(E.mul(E.num(r), E.num(100)), E.num(pr)) }),
          t.say('pct.idea.step.result-approx', { x: mathSaid(t, f), pct: pctSaid(t, pr) }),
        )
        return steps
      }
    }
  },
  hints(x, t) {
    const one = { h: fracExpr(1, 100), d: E.num(rat(1, 100)) }
    if (x.kind === 'compare')
      return [t.say('pct.idea.hint.same-form'), t.say('pct.idea.hint.hundredths', one)]
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    switch (x.dir) {
      case 'pct-to-dec':
        return [t.say('pct.idea.hint.hundredths', one), t.say('pct.idea.hint.divide', { p })]
      case 'dec-to-pct':
        return [
          t.say('pct.idea.hint.hundredths', one),
          t.say('pct.idea.hint.times', { x: E.num(v) }),
        ]
      case 'pct-to-frac':
        return [
          t.say('pct.idea.hint.over100', { h: fracExpr(R.toNumber(p), 100) }),
          t.say('pct.idea.hint.reduce'),
        ]
      case 'frac-to-pct':
        return x.places >= 0
          ? [t.say('pct.idea.hint.via-decimal'), t.say('pct.idea.hint.round')]
          : [t.say('pct.idea.hint.expand'), t.say('pct.idea.hint.hundredths', one)]
    }
  },
  feedback(tag, x, t) {
    if (x.kind === 'compare') return undefined
    const v = rat(x.n, x.d)
    const p = percentOf(x.n, x.d)
    const toDec = x.dir === 'pct-to-dec'
    switch (tag) {
      case 'pct.idea.one-place':
        return toDec
          ? t.say('pct.idea.feedback.one-place-dec', { pct: pctSaid(t, p) })
          : t.say('pct.idea.feedback.one-place-pct', {
              eq: E.eq(E.mul(E.num(v), E.num(100)), E.num(p)),
            })
      case 'pct.idea.sign-only':
        return toDec
          ? t.say('pct.idea.feedback.sign-only-dec', { pct: pctSaid(t, p) })
          : t.say('pct.idea.feedback.sign-only-pct', { x: E.num(v) })
      case 'pct.idea.decimal-digits':
        return t.say('pct.idea.feedback.decimal-digits', {
          eq: E.eq(E.mul(E.num(v), E.num(100)), E.num(p)),
        })
      default:
        return undefined
    }
  },
})

export {
  pctLatex,
  pctSaid,
  placeTable,
  hundredSquare,
  repeatingLatex,
  repeatingSaid,
  equalsRepeating,
}
