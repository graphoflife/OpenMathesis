/**
 * Adding and subtracting decimals (theory.md): stages 2–5 of section 3 as four
 * levels, the bug rules of section 6, the place-value table of section 4 and
 * the column method of section 5 (estimate first, point under point, fill
 * empty places with 0).
 *
 * Numbers are stored as written (digits and decimal places), so the data stays
 * exact; values are computed with core rationals, never with floating point.
 */
import { E, R, rat, type Equation, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type PlaceValueTableScene,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** A decimal as written: m · 10^−p, where p is the number of decimal places (no trailing zero). */
export interface Dec {
  readonly m: number
  readonly p: number
}

export interface DecAddSubData {
  /** Two terms, or three for a sum. */
  readonly terms: readonly Dec[]
  /** 'sub' only with two terms. */
  readonly op: 'add' | 'sub'
}

type Stage = 'aligned' | 'carry' | 'unequal' | 'thousandths'

interface DecLevel extends LevelDef {
  readonly stage: Stage
  /** Every term and the result stay below this value. */
  readonly max: number
}

const LEVELS: readonly DecLevel[] = [
  {
    b: -1.2,
    stage: 'aligned',
    max: 20,
    names: same(
      'Gleich viele Dezimalstellen, ohne Übertrag',
      'Même nombre de chiffres après la virgule, sans retenue',
      'Stesso numero di cifre dopo la virgola, senza riporto',
      'Same number of decimal places, no carrying',
      'Tuttina bleras cifras suenter il punct, senza transport',
    ),
  },
  {
    b: -0.4,
    stage: 'carry',
    max: 20,
    names: same(
      'Übertrag oder Entbündeln über den Punkt',
      'Retenue ou échange au passage de la virgule',
      'Riporto o cambio oltre la virgola',
      'Carrying or exchanging across the point',
      'Transport u barat sur il punct',
    ),
  },
  {
    b: 0.4,
    stage: 'unequal',
    max: 100,
    names: same(
      'Verschieden viele Dezimalstellen',
      'Nombres de chiffres après la virgule différents',
      'Numero diverso di cifre dopo la virgola',
      'Different numbers of decimal places',
      'Different bleras cifras suenter il punct',
    ),
  },
  {
    b: 1,
    stage: 'thousandths',
    max: 1000,
    names: same(
      'Tausendstel und drei Zahlen',
      'Millièmes et trois nombres',
      'Millesimi e tre numeri',
      'Thousandths and three numbers',
      'Millavels e trais dumbers',
    ),
  },
]

// Arithmetic on written decimals ------------------------------------------------------

const ten = (k: number): number => 10 ** k
const valueOf = (x: Dec): Rational => rat(x.m, ten(x.p))
const wholeOf = (x: Dec): number => Math.floor(x.m / ten(x.p))
/** The digits after the point read as a whole number ("05" → 5). */
const decimalDigitsOf = (x: Dec): number => x.m % ten(x.p)
const wholeDigitCount = (x: Dec): number => String(wholeOf(x)).length
const placesOf = (d: DecAddSubData): number => Math.max(...d.terms.map((x) => x.p))
/** x in units of 10^−P. */
const scaled = (x: Dec, P: number): number => x.m * ten(P - x.p)
/** Digit of x at place k (0 = ones, −1 = tenths); 0 beyond its digits. */
const digitAt = (x: Dec, k: number): number => (k < -x.p ? 0 : Math.floor(x.m / ten(k + x.p)) % 10)

function combine(op: 'add' | 'sub', values: readonly number[]): number {
  return op === 'add' ? values.reduce((s, v) => s + v, 0) : values[0]! - values[1]!
}

/** The result as written in the column method: P decimal places, trailing zeros kept. */
function resultDec(d: DecAddSubData): Dec {
  const P = placesOf(d)
  return {
    m: combine(
      d.op,
      d.terms.map((x) => scaled(x, P)),
    ),
    p: P,
  }
}

const resultOf = (d: DecAddSubData): Rational => valueOf(resultDec(d))

function exprOf(d: DecAddSubData): Expr {
  const nums = d.terms.map((x) => E.num(valueOf(x)))
  return d.op === 'add' ? E.add(...nums) : E.sub(nums[0]!, nums[1]!)
}

/** A carry (addition) or an exchange (subtraction) in any column. */
function regroups(d: DecAddSubData): boolean {
  const P = placesOf(d)
  const top = Math.max(...d.terms.map(wholeDigitCount)) - 1
  for (let k = -P; k <= top; k++) {
    const digits = d.terms.map((x) => digitAt(x, k))
    if (d.op === 'add' ? digits.reduce((s, v) => s + v, 0) > 9 : digits[0]! < digits[1]!) {
      return true
    }
  }
  return false
}

/** Sum of the decimal parts in units of 10^−P (addition). */
function decimalSum(d: DecAddSubData): number {
  const P = placesOf(d)
  return d.terms.reduce((s, x) => s + (scaled(x, P) % ten(P)), 0)
}

/** True if a carry or an exchange crosses the point. */
function crossesPoint(d: DecAddSubData): boolean {
  const P = placesOf(d)
  if (d.op === 'add') return decimalSum(d) >= ten(P)
  const [a, b] = d.terms as [Dec, Dec]
  return scaled(a, P) % ten(P) < scaled(b, P) % ten(P)
}

/** Each term rounded to a whole number (half up), for the estimate. */
const rounded = (x: Dec): number => Math.floor((2 * x.m + ten(x.p)) / (2 * ten(x.p)))

/** The estimate with whole numbers, or undefined when it says nothing (a term rounds to 0). */
function estimate(d: DecAddSubData): { readonly eq: Equation; readonly value: number } | undefined {
  const r = d.terms.map(rounded)
  const value = combine(d.op, r)
  if (r.some((v) => v === 0) || value <= 0) return undefined
  const nums = r.map((v) => E.num(v))
  const lhs = d.op === 'add' ? E.add(...nums) : E.sub(nums[0]!, nums[1]!)
  return { eq: E.eq(lhs, E.num(value)), value }
}

// Bugs (theory.md section 6) ----------------------------------------------------------

function bugsOf(d: DecAddSubData): BugDef[] {
  const P = placesOf(d)
  const list: (BugDef | undefined)[] = []
  // Digit strings aligned at the right: 3.45 + 2.7 = 3.72.
  const right = combine(
    d.op,
    d.terms.map((x) => x.m),
  )
  if (right >= 0) {
    list.push({ tag: 'dec.addsub.align-right', answer: numberValue(rat(right, ten(P))) })
  }
  // Whole parts and decimal digit strings as two numbers: 3.45 + 2.7 = 5.52.
  const wholes = combine(d.op, d.terms.map(wholeOf))
  const decimals = combine(d.op, d.terms.map(decimalDigitsOf))
  if (wholes >= 0 && decimals >= 0) {
    const k = decimals === 0 ? 0 : String(decimals).length
    list.push({
      tag: 'dec.addsub.separate-parts',
      answer: numberValue(rat(wholes * ten(k) + decimals, ten(k))),
    })
  }
  if (d.op === 'sub') {
    const [a, b] = d.terms as [Dec, Dec]
    // Places the first number lacks are copied from the second: 5 − 1.25 = 4.25.
    if (b.p > a.p) {
      const shift = ten(b.p - a.p)
      const head = a.m - Math.floor(b.m / shift)
      if (head >= 0) {
        list.push({
          tag: 'dec.addsub.empty-place-copied',
          answer: numberValue(R.add(rat(head, ten(a.p)), rat(b.m % shift, ten(b.p)))),
        })
      }
    }
    // Each column |top − bottom|, no exchanging: 6.15 − 2.38 = 4.23.
    const A = scaled(a, P)
    const B = scaled(b, P)
    let n = 0
    for (let f = 1; f <= Math.max(A, B); f *= 10) {
      n += Math.abs((Math.floor(A / f) % 10) - (Math.floor(B / f) % 10)) * f
    }
    list.push({ tag: 'dec.addsub.smaller-from-larger', answer: numberValue(rat(n, ten(P))) })
  }
  return distinctBugs(numberValue(resultOf(d)), list)
}

// Levels --------------------------------------------------------------------------------

function problems(d: DecAddSubData, level: DecLevel): string[] {
  const n = d.terms.length
  if (n < 2 || n > 3 || (d.op === 'sub' && n !== 2)) return ['two terms, or three in a sum']
  const out: string[] = []
  for (const x of d.terms) {
    if (!Number.isInteger(x.m) || x.m <= 0 || !Number.isInteger(x.p) || x.p < 0 || x.p > 3) {
      out.push('a term is not a positive decimal with up to three places')
    } else if (x.p > 0 && x.m % 10 === 0) out.push('a term has a trailing zero')
    else if (x.m >= 100000) out.push('a term has more than five digits')
    else if (R.compare(valueOf(x), rat(level.max)) >= 0) out.push('a term is too large')
  }
  if (out.length > 0) return out
  const values = d.terms.map(valueOf)
  if (values.some((v, i) => values.slice(0, i).some((w) => R.eq(v, w)))) {
    out.push('two terms are equal')
  }
  const result = resultOf(d)
  if (R.sign(result) <= 0) out.push('the result is not positive')
  if (R.compare(result, rat(level.max)) >= 0) out.push('the result is too large')
  const ps = d.terms.map((x) => x.p)
  const P = placesOf(d)
  const equal = ps.every((p) => p === ps[0])
  switch (level.stage) {
    case 'aligned':
      if (n !== 2 || !equal || P < 1 || P > 2 || regroups(d)) {
        out.push('not two numbers with equal places and no carrying')
      }
      break
    case 'carry':
      if (n !== 2 || !equal || P < 1 || P > 2 || !crossesPoint(d)) {
        out.push('no carry or exchange across the point')
      }
      break
    case 'unequal':
      if (n !== 2 || equal || P > 2) out.push('not two numbers with different places')
      break
    case 'thousandths':
      if (equal || !(n === 3 ? P >= 2 : P === 3)) {
        out.push('not three numbers or thousandths with different places')
      }
      break
  }
  if (level.stage !== 'aligned' && bugsOf(d).length === 0) {
    out.push('no listed mistake differs from the answer')
  }
  return out
}

/** A random decimal below `below` with exactly p places (a whole number is at least 2). */
function randomDec(rng: Rng, p: number, below: number): Dec {
  let m = rng.int(p === 0 ? 2 : 1, below * ten(p) - 1)
  if (p > 0 && m % 10 === 0) m += rng.int(1, 9)
  return { m, p }
}

/** Larger term first, so the difference is positive. */
function ordered(a: Dec, b: Dec): [Dec, Dec] {
  return R.compare(valueOf(a), valueOf(b)) >= 0 ? [a, b] : [b, a]
}

const PLACE_PAIRS: readonly (readonly [readonly [number, number], number])[] = [
  [[1, 2], 3],
  [[2, 1], 3],
  [[0, 2], 2],
  [[2, 0], 2],
  [[0, 1], 1],
  [[1, 0], 1],
]

function candidate(level: DecLevel, rng: Rng): DecAddSubData {
  const op = rng.chance(0.5) ? 'add' : 'sub'
  switch (level.stage) {
    case 'aligned':
    case 'carry': {
      const p = rng.int(1, 2)
      const a = randomDec(rng, p, op === 'add' ? 12 : 19)
      const b = randomDec(rng, p, op === 'add' ? 12 : 19)
      return { terms: op === 'add' ? [a, b] : ordered(a, b), op }
    }
    case 'unequal': {
      if (op === 'sub' && rng.chance(0.3)) {
        // Change from a round amount: 10 − 3.65.
        const whole = rng.pick([5, 10, 20, 50])
        return { terms: [{ m: whole, p: 0 }, randomDec(rng, 2, whole)], op }
      }
      const [pa, pb] = rng.weighted(PLACE_PAIRS)
      const a = randomDec(rng, pa, 60)
      const b = randomDec(rng, pb, 40)
      return { terms: op === 'add' ? [a, b] : ordered(a, b), op }
    }
    case 'thousandths': {
      if (rng.chance(0.5)) {
        const terms = [1, 2, 3].map(() => randomDec(rng, rng.int(1, 3), 20))
        return { terms, op: 'add' }
      }
      const other = randomDec(rng, rng.int(0, 2), 60)
      const thousandths = randomDec(rng, 3, 40)
      const pair: [Dec, Dec] = rng.chance(0.5) ? [other, thousandths] : [thousandths, other]
      return { terms: op === 'add' ? pair : ordered(...pair), op }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, DecAddSubData>> = {
  aligned: {
    terms: [
      { m: 23, p: 1 },
      { m: 45, p: 1 },
    ],
    op: 'add',
  },
  carry: {
    terms: [
      { m: 28, p: 1 },
      { m: 15, p: 1 },
    ],
    op: 'add',
  },
  unequal: {
    terms: [
      { m: 345, p: 2 },
      { m: 27, p: 1 },
    ],
    op: 'add',
  },
  thousandths: {
    terms: [
      { m: 235, p: 2 },
      { m: 875, p: 3 },
      { m: 14, p: 1 },
    ],
    op: 'add',
  },
}

// Pictures and texts ---------------------------------------------------------------------

/**
 * Place-value table of the column method. `filled`: empty places after the
 * point are written as 0; `withResult`: the result row is shown.
 */
export function columnTable(
  d: DecAddSubData,
  filled: boolean,
  withResult: boolean,
): PlaceValueTableScene {
  const P = placesOf(d)
  const result = resultDec(d)
  const top = Math.max(...[...d.terms, result].map(wholeDigitCount)) - 1
  const places: number[] = []
  for (let k = top; k >= -P; k--) places.push(k)
  const row = (x: Dec): (number | null)[] =>
    places.map((k) => {
      if (k >= 0) return k < wholeDigitCount(x) ? digitAt(x, k) : null
      if (-k <= x.p) return digitAt(x, k)
      return filled ? 0 : null
    })
  const sign = d.op === 'add' ? '+' : '−'
  const rows: PlaceValueTableScene['rows'][number][] = d.terms.map((x, i) =>
    i === 0 ? { digits: row(x) } : { digits: row(x), op: sign },
  )
  if (withResult) rows.push({ digits: row(result), op: '=' })
  return { type: 'place-value-table', places, rows }
}

/** "2.7 = 2.70": a number and the same number with P decimal places. */
export function padded(t: Toolkit, x: Dec, P: number): Said {
  const digits: number[] = []
  for (let k = -1; k >= -P; k--) digits.push(digitAt(x, k))
  return t.say('dec.addsub.padded', {
    short: valueOf(x),
    long: t.num(valueOf(x), { minFractionDigits: P }),
    whole: wholeOf(x),
    digits: digits.join(' '),
  })
}

/** The terms that need zeros, each as "2.7 = 2.70", joined by commas. */
function fillList(t: Toolkit, d: DecAddSubData, terms: readonly Dec[] = d.terms): Said {
  const P = placesOf(d)
  const items = terms.filter((x) => x.p < P).map((x) => padded(t, x, P))
  return {
    text: items.map((s) => s.text).join(', '),
    spoken: items.map((s) => s.spoken).join(', '),
  }
}

function computeSaid(t: Toolkit, d: DecAddSubData): Said {
  const P = placesOf(d)
  if (d.op === 'sub') {
    return t.say(crossesPoint(d) ? 'dec.addsub.step.sub-exchange' : 'dec.addsub.step.sub')
  }
  if (!crossesPoint(d)) return t.say('dec.addsub.step.add')
  const tenths = Math.floor(decimalSum(d) / ten(P - 1))
  const ones = Math.floor(tenths / 10)
  const rest = tenths % 10
  return rest === 0
    ? t.say('dec.addsub.step.add-carry-whole', { tenths, ones })
    : t.say('dec.addsub.step.add-carry', { tenths, ones, rest })
}

export const decAddSubGenerator = defineGenerator({
  id: 'dec.addsub.basic',
  skill: 'dec.addsub',
  levels: LEVELS,
  generate(level, rng): DecAddSubData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: (d) => ({ kind: 'number', value: resultOf(d) }),
  bugs: bugsOf,
  render: (d, t) => ({
    ...t.say('common.calculate', { expr: exprOf(d) }),
    input: { kind: 'number', keypad: 'decimal' },
  }),
  explain(d, t) {
    const P = placesOf(d)
    const steps: Step[] = []
    const est = estimate(d)
    if (est) steps.push(t.say('dec.addsub.step.estimate', { est: est.eq }))
    steps.push({ ...t.say('dec.addsub.step.align'), scene: columnTable(d, false, false) })
    if (d.terms.some((x) => x.p < P)) {
      steps.push({
        ...t.say('dec.addsub.step.fill', { list: fillList(t, d) }),
        scene: columnTable(d, true, false),
      })
    }
    steps.push({
      ...computeSaid(t, d),
      scene: columnTable(d, true, true),
      uses: d.op === 'add' ? 'num.add1000.semi' : 'num.sub1000.semi',
    })
    const result = resultOf(d)
    if (d.op === 'sub') {
      const [a, b] = d.terms as [Dec, Dec]
      steps.push(
        t.say('dec.addsub.step.check', {
          eq: E.eq(E.add(E.num(result), E.num(valueOf(b))), E.num(valueOf(a))),
        }),
      )
    }
    steps.push(t.say('common.result', { result: E.eq(exprOf(d), E.num(result)) }))
    return steps
  },
  hints(d, t) {
    const out: Said[] = []
    const est = estimate(d)
    if (est) out.push(t.say('dec.addsub.hint.estimate', { approx: est.value }))
    out.push(t.say('dec.addsub.hint.align'))
    if (d.terms.some((x) => x.p < placesOf(d))) {
      out.push(t.say('dec.addsub.step.fill', { list: fillList(t, d) }))
    }
    return out
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.addsub.align-right': {
        const est = estimate(d)
        const list = fillList(t, d)
        return est
          ? t.say('dec.addsub.feedback.align-right', { approx: est.value, list })
          : t.say('dec.addsub.feedback.align-right-fill', { list })
      }
      case 'dec.addsub.separate-parts':
        return t.say('dec.addsub.feedback.separate-parts')
      case 'dec.addsub.empty-place-copied':
        return t.say('dec.addsub.feedback.empty-place-copied', {
          list: fillList(t, d, d.terms.slice(0, 1)),
        })
      case 'dec.addsub.smaller-from-larger':
        return t.say('dec.addsub.feedback.smaller-from-larger')
      default:
        return undefined
    }
  },
})
