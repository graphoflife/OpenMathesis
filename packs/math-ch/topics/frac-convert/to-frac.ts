/**
 * A decimal as a fraction (`dec.to-frac`, theory.md section 3): L1 tenths and hundredths; L2
 * reduced, up to thousandths; L3 above 1, mixed numbers; L4 repeating and rounded values, thirds
 * and sixths.
 */
import { E, gcd, R, rat, type AnswerValue, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr, NBSP, reducedExpr } from '../../src/lib.ts'
import type { ReduceData } from '../frac-equivalent/generators.ts'
import {
  approxSaid,
  coprime,
  digitCount,
  equalsRepeating,
  expansion,
  mathSaid,
  placeTable,
  pow10,
  repeatingSaid,
  roundTo,
  unitOf,
  validOrder,
} from './common.ts'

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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
