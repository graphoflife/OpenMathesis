/**
 * Percent as hundredths (`pct.idea`, theory.md section 3): L1 percent are hundredths; L2 key
 * fractions as percent; L3 eighths, twentieths, thirds, thousandths; L4 above 100 %, below 1 %,
 * comparing (extended).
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
  distinctBugs,
  NNBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { ExpandData, ReduceData } from '../frac-equivalent/generators.ts'
import { approxSaid, coprime, hundredSquare, mathSaid, placesOf, pow10, roundTo } from './common.ts'
import type { FracToDecData } from './to-dec.ts'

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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
export function pctSaid(t: Toolkit, p: Rational): Said {
  return t.say('pct.idea.percent', { p })
}

/** "25\,\%" for displayed math, with the locale's spacing. */
export function pctLatex(t: Toolkit, p: Rational): string {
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
  if (i.form === 'frac') return mathSaid(t, E.frac(i.n, i.d))
  if (i.form === 'dec') return mathSaid(t, E.num(rat(i.n, i.d)))
  return pctSaid(t, percentOf(i.n, i.d))
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<PctLevel['stage'], PctData>> = {
  hundredths: { kind: 'convert', dir: 'dec-to-pct', n: 5, d: 100, places: -1 },
  benchmarks: { kind: 'convert', dir: 'frac-to-pct', n: 3, d: 4, places: -1 },
  any: { kind: 'convert', dir: 'frac-to-pct', n: 3, d: 4, places: -1 },
  beyond: { kind: 'convert', dir: 'dec-to-pct', n: 269, d: 100, places: -1 },
}

export const pctIdeaGenerator = defineGenerator({
  id: 'pct.idea.basic',
  skill: 'pct.idea',
  levels: PCT_LEVELS,
  candidate(level, rng): PctData {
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
    return data
  },
  fallback: (level) => FALLBACK[level.stage],
  attempts: 300,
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
        const shown = x.dir === 'frac-to-pct' ? E.frac(x.n, x.d) : E.num(v)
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
              h: E.frac(E.num(p), 100),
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
          ...t.say('pct.idea.step.hundredths', { pct: pctSaid(t, p), h: E.frac(h, 100) }),
          ...(square ? { scene: square } : {}),
        })
        if (gcd(h, 100) > 1) {
          const sub: ReduceData = { n: h, d: 100 }
          steps.push({
            ...t.say('pct.idea.step.reduce', {
              eq: E.eq(E.frac(h, 100), E.fractionExpr(rat(h, 100))),
            }),
            uses: 'frac.reduce',
            sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
          })
        }
        steps.push(t.say('pct.idea.step.result-frac', { pct: pctSaid(t, p), f: E.fractionExpr(v) }))
        return steps
      }
      case 'frac-to-pct': {
        const f = E.frac(x.n, x.d)
        if (100 % x.d === 0) {
          const k = 100 / x.d
          if (k > 1) {
            const sub: ExpandData = { n: x.n, d: x.d, k, missing: 'num' }
            steps.push({
              ...t.say('pct.idea.step.expand', { eq: E.eq(f, E.frac(x.n * k, 100)) }),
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
    const one = { h: E.frac(1, 100), d: E.num(rat(1, 100)) }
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
          t.say('pct.idea.hint.over100', { h: E.frac(R.toNumber(p), 100) }),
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
