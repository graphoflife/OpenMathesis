/**
 * A fraction as a decimal (`frac.to-dec`, theory.md section 3): L1 denominators 10, 100, 1000; L2
 * expanding to tenths or hundredths; L3 eighths, or reduce first; L4 thirds and sixths, repeating
 * and rounded; L5 above 1, mixed numbers and improper fractions.
 */
import { E, gcd, R, rat, type AnswerValue, type Expr, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, NBSP, numberValue } from '../../src/lib.ts'
import type { ExpandData, ReduceData } from '../frac-equivalent/generators.ts'
import {
  approxSaid,
  coprime,
  cutTo,
  digitCount,
  equalsRepeating,
  expansion,
  mathSaid,
  nextDigit,
  placeTable,
  pow10,
  powerFor,
  repeatingLatex,
  repeatingSaid,
  roundTo,
  toDecRoute,
  unitOf,
  validOrder,
} from './common.ts'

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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
