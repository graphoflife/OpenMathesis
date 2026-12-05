/**
 * Decimal times decimal (theory.md sections 3–8): tenths times tenths in the
 * 10 × 10 square (0.3 · 0.2 = 6 hundredths); then multiply as whole numbers,
 * give the product p + q places and check with an estimate; "where does the
 * point go?"; factors below 1 and "more or less than?".
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type AreaModelScene,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { decRelation } from '../dec-add-sub/lessons.ts'
import {
  decimalDigitsOf,
  decSaid,
  decValue,
  placeName,
  ten,
  wholeOf,
  type Dec,
} from '../dec-add-sub/numbers.ts'
import {
  decOf,
  estimate,
  hasTrailingZero,
  isDec,
  n,
  numberInput,
  numOf,
  rough,
  significant,
  times,
  wholeProduct,
} from './shared.ts'

/** 'bare': 2.45 · 3.2. 'point': the digits are given, where does the point go? 'size': more or less than a? */
export type DecMulForm = 'bare' | 'point' | 'size'

/** The answers of a 'size' item. */
export const SIZES = ['more', 'less', 'equal'] as const

export interface DecMulData {
  readonly form: DecMulForm
  readonly a: Dec
  readonly b: Dec
  /**
   * 'point': the decimal places given to the digits of the product in each option, in the order
   * shown. 'size': the indexes into SIZES in the order shown. 'bare': empty.
   */
  readonly options: readonly number[]
}

type DecMulStage = 'tenths' | 'one-place' | 'two-places' | 'size'

interface DecMulLevel extends LevelDef {
  readonly stage: DecMulStage
}

const LEVELS: readonly DecMulLevel[] = [
  {
    b: -1.1,
    stage: 'tenths',
    names: localized(
      'Zehntel mal Zehntel: 0.3 · 0.2',
      'Dixièmes fois dixièmes : 0,3 · 0,2',
      'Decimi per decimi: 0,3 · 0,2',
      'Tenths times tenths: 0.3 × 0.2',
      'Dieschavels giadas dieschavels: 0.3 · 0.2',
    ),
  },
  {
    b: -0.4,
    stage: 'one-place',
    names: localized(
      'Je eine Dezimalstelle: 1.5 · 2.4',
      'Un chiffre après la virgule chacun : 1,5 · 2,4',
      'Una cifra decimale ciascuno: 1,5 · 2,4',
      'One decimal place each: 1.5 × 2.4',
      'Mintgamai ina plazza decimala: 1.5 · 2.4',
    ),
  },
  {
    b: 0.3,
    stage: 'two-places',
    names: localized(
      'Bis zwei Dezimalstellen, wo steht der Punkt? 2.45 · 3.2',
      'Jusqu’à deux décimales, où va la virgule ? 2,45 · 3,2',
      'Fino a due cifre decimali, dove va la virgola? 2,45 · 3,2',
      'Up to two decimal places, where does the point go? 2.45 × 3.2',
      'Fin duas plazzas decimalas, nua stat il punct? 2.45 · 3.2',
    ),
  },
  {
    b: 0.9,
    stage: 'size',
    names: localized(
      'Faktoren unter 1: mehr oder weniger?',
      'Facteurs inférieurs à 1 : plus ou moins ?',
      'Fattori minori di 1: di più o di meno?',
      'Factors below 1: more or less?',
      'Facturs sut 1: dapli u pli pauc?',
    ),
  },
]

// Numbers --------------------------------------------------------------------------------

export const decMulResult = (d: DecMulData): Rational => R.mul(decValue(d.a), decValue(d.b))
const digitsProduct = (d: DecMulData) => d.a.m * d.b.m
const placesSum = (d: DecMulData) => d.a.p + d.b.p
const sizeAnswer = (d: DecMulData) =>
  R.compare(decValue(d.b), rat(1)) < 0 ? 1 : R.compare(decValue(d.b), rat(1)) > 0 ? 0 : 2

/** The four decimal places offered in a 'point' item: p + q, max(p, q), p + q + 1 and one more. */
export function pointShifts(p: number, q: number): number[] {
  const out = [p + q, Math.max(p, q), p + q + 1]
  for (const s of [p + q - 1, 0, p + q + 2]) {
    if (out.length < 4 && s >= 0 && !out.includes(s)) out.push(s)
  }
  return out
}

function problems(d: DecMulData, level: DecMulLevel): string[] {
  const out: string[] = []
  if (!isDec(d.a, 2) || !isDec(d.b, 2))
    return ['the factors are not decimals with up to two places']
  if (hasTrailingZero(d.a) || hasTrailingZero(d.b)) out.push('a trailing zero')
  if (significant(digitsProduct(d)) > 5) out.push('more than five significant digits')
  if (placesSum(d) > 3) out.push('more than three places in the product')
  if (d.form === 'bare' && d.options.length > 0) out.push('bare items have no options')
  if (d.form === 'point') {
    const sorted = [...d.options].sort((x, y) => x - y).join()
    const expected = pointShifts(d.a.p, d.b.p)
      .sort((x, y) => x - y)
      .join()
    if (sorted !== expected) out.push('the point options are not the four shifts')
  }
  if (d.form === 'size' && [...d.options].sort().join() !== '0,1,2')
    out.push('the size options are more, less, equal')
  const a = decValue(d.a)
  const b = decValue(d.b)
  switch (level.stage) {
    case 'tenths':
      if (d.form !== 'bare' || d.a.p !== 1 || d.b.p !== 1 || d.a.m > 9 || d.b.m > 9)
        out.push('tenths times tenths')
      break
    case 'one-place':
      if (d.form !== 'bare' || d.a.p !== 1 || d.b.p !== 1) out.push('one place each')
      if (wholeOf(d.a) === 0 && wholeOf(d.b) === 0) out.push('a whole part')
      if (wholeOf(d.a) > 9 || wholeOf(d.b) > 9) out.push('factors below 10')
      break
    case 'two-places':
      if (d.form === 'size') out.push('bare or point')
      if (Math.max(d.a.p, d.b.p) !== 2 || Math.min(d.a.p, d.b.p) !== 1)
        out.push('two and one place')
      if (wholeOf(d.a) === 0 || wholeOf(d.b) === 0 || wholeOf(d.a) > 9 || wholeOf(d.b) > 9)
        out.push('factors from 1 to below 10')
      break
    case 'size':
      if (d.form === 'point') out.push('bare or size')
      if (d.form === 'bare' && R.compare(b, rat(1)) >= 0) out.push('a factor below 1')
      if (d.form === 'size' && (R.eq(b, rat(1)) || R.compare(b, rat(2)) >= 0))
        out.push('the second factor near 1')
      if (R.compare(a, rat(1)) <= 0) out.push('the first factor above 1')
      break
  }
  return out
}

/** A decimal with exactly p places (the last not 0) from `lo` to below `hi`. */
function randomDec(rng: Rng, p: number, lo: number, hi: number): Dec {
  for (;;) {
    const m = rng.int(lo * ten(p), hi * ten(p) - 1)
    if (p === 0 || m % 10 !== 0) return { m, p }
  }
}

function candidate(level: DecMulLevel, rng: Rng): DecMulData {
  const bare = { form: 'bare' as const, options: [] as number[] }
  switch (level.stage) {
    case 'tenths': {
      if (rng.chance(0.25)) {
        // A product that ends in 0 (0.4 · 0.5 = 0.20 = 0.2).
        const even = rng.pick([2, 4, 6, 8])
        const pair = rng.shuffle([even, 5])
        return { a: { m: pair[0]!, p: 1 }, b: { m: pair[1]!, p: 1 }, ...bare }
      }
      return { a: { m: rng.int(1, 9), p: 1 }, b: { m: rng.int(1, 9), p: 1 }, ...bare }
    }
    case 'one-place': {
      const a = randomDec(rng, 1, 1, 10)
      const b = randomDec(rng, 1, rng.chance(0.3) ? 0 : 1, 10)
      if (rng.chance(0.25)) {
        // Last digits 5 and even: the product ends in 0.
        const fix = (x: Dec, digit: number): Dec => ({ m: x.m - (x.m % 10) + digit, p: 1 })
        return { a: fix(a, 5), b: fix(b, rng.pick([2, 4, 6, 8])), ...bare }
      }
      return rng.chance(0.5) ? { a, b, ...bare } : { a: b, b: a, ...bare }
    }
    case 'two-places': {
      const two = randomDec(rng, 2, 1, 10)
      const one = randomDec(rng, 1, 1, 10)
      const [a, b] = rng.chance(0.6) ? [two, one] : [one, two]
      if (rng.chance(0.4)) {
        return { form: 'point', a, b, options: rng.shuffle(pointShifts(a.p, b.p)) }
      }
      return { a, b, ...bare }
    }
    case 'size': {
      const a = rng.chance(0.6) ? { m: rng.int(6, 99), p: 0 } : randomDec(rng, 1, 2, 20)
      if (rng.chance(0.5)) {
        const b = rng.chance(0.75) ? randomDec(rng, rng.int(1, 2), 0, 1) : randomDec(rng, 1, 1, 2)
        return { form: 'size', a, b, options: rng.shuffle([0, 1, 2]) }
      }
      return { a, b: randomDec(rng, a.p === 0 ? rng.int(1, 2) : 1, 0, 1), ...bare }
    }
  }
}

const FALLBACK: Readonly<Record<DecMulStage, DecMulData>> = {
  tenths: { form: 'bare', a: { m: 3, p: 1 }, b: { m: 2, p: 1 }, options: [] },
  'one-place': { form: 'bare', a: { m: 15, p: 1 }, b: { m: 24, p: 1 }, options: [] },
  'two-places': { form: 'bare', a: { m: 245, p: 2 }, b: { m: 32, p: 1 }, options: [] },
  size: { form: 'size', a: { m: 24, p: 0 }, b: { m: 8, p: 1 }, options: [0, 1, 2] },
}

// Mistakes --------------------------------------------------------------------------------

/** A · B with its trailing zeros removed (7840 → 784). */
const strippedProduct = (d: DecMulData): number =>
  Number(String(digitsProduct(d)).replace(/0+$/, ''))

function separateParts(d: DecMulData): Rational {
  const m = decimalDigitsOf(d.a) * decimalDigitsOf(d.b)
  return R.add(rat(wholeOf(d.a) * wholeOf(d.b)), rat(m, ten(String(m).length)))
}

function bugsOf(d: DecMulData): BugDef[] {
  const ab = digitsProduct(d)
  if (d.form === 'size') {
    if (sizeAnswer(d) !== 1) return []
    return [
      { tag: 'dec.mul.makes-bigger', answer: { kind: 'choice', index: d.options.indexOf(0) } },
    ]
  }
  if (d.form === 'point') {
    const list: BugDef[] = [
      {
        tag: 'dec.mul.places-as-addition',
        answer: { kind: 'choice', index: d.options.indexOf(Math.max(d.a.p, d.b.p)) },
      },
    ]
    if (ab % 10 === 0) {
      list.push({
        tag: 'dec.mul.trailing-zero-dropped',
        answer: { kind: 'choice', index: d.options.indexOf(placesSum(d) + 1) },
      })
    }
    return list
  }
  const both = d.a.p >= 1 && d.b.p >= 1 && wholeOf(d.a) >= 1 && wholeOf(d.b) >= 1
  return distinctBugs(numberValue(decMulResult(d)), [
    {
      tag: 'dec.mul.places-as-addition',
      answer: numberValue(rat(ab, ten(Math.max(d.a.p, d.b.p)))),
    },
    both ? { tag: 'dec.mul.separate-parts', answer: numberValue(separateParts(d)) } : undefined,
    ab % 10 === 0
      ? {
          tag: 'dec.mul.trailing-zero-dropped',
          answer: numberValue(rat(strippedProduct(d), ten(placesSum(d)))),
        }
      : undefined,
  ])
}

// Texts -------------------------------------------------------------------------------------

const productExpr = (d: DecMulData) => times(numOf(d.a), numOf(d.b))

/** The unit square cut at a and b (tenths), the product in the corner: 0.3 · 0.2 = 0.06. */
export function unitSquare(t: Toolkit, x: number, y: number, ask = false): AreaModelScene {
  const tenth = (k: number) => t.num(rat(k, 10))
  return {
    type: 'area-model',
    rows: [tenth(x), tenth(10 - x)],
    cols: [tenth(y), tenth(10 - y)],
    rowSizes: [x, 10 - x],
    colSizes: [y, 10 - y],
    cells: [
      [ask ? '?' : t.num(rat(x * y, 100)), null],
      [null, null],
    ],
  }
}

/** The rectangle of a · b with whole and decimal parts: 1.5 · 2.4 = 2 + 0.4 + 1 + 0.2. */
export function partsRectangle(t: Toolkit, a: Dec, b: Dec): AreaModelScene {
  const parts = (x: Dec): Rational[] =>
    [rat(wholeOf(x)), rat(decimalDigitsOf(x), ten(x.p))].filter((v) => v.n !== 0)
  const pa = parts(a)
  const pb = parts(b)
  return {
    type: 'area-model',
    rows: pa.map((v) => t.num(v)),
    cols: pb.map((v) => t.num(v)),
    rowSizes: pa.map((v) => R.toNumber(v)),
    colSizes: pb.map((v) => R.toNumber(v)),
    cells: pa.map((u) => pb.map((v) => t.num(R.mul(u, v)))),
  }
}

/** The estimate with rough factors, when it differs from the item. */
function estimateOf(t: Toolkit, d: DecMulData): { said: Said; value: Rational } | undefined {
  const ra = rough(decValue(d.a))
  const rb = rough(decValue(d.b))
  if (R.eq(ra, decValue(d.a)) && R.eq(rb, decValue(d.b))) return undefined
  const value = R.mul(ra, rb)
  return { said: estimate(t, productExpr(d), times(E.num(ra), E.num(rb)), value), value }
}

/** "7.840 = 7.84" (or just "7.84" when no zero is dropped). */
function placedSaid(t: Toolkit, d: DecMulData): Said {
  const raw: Dec = { m: digitsProduct(d), p: placesSum(d) }
  const trimmed = decOf(decValue(raw))
  return trimmed.p === raw.p ? decSaid(t, raw) : decRelation(t, raw, '=', trimmed)
}

/** Tenths times tenths below 1 (0.3 · 0.2): the 10 × 10 square. */
const isTenths = (d: DecMulData) => d.a.p === 1 && d.b.p === 1 && d.a.m < 10 && d.b.m < 10

function placesStep(t: Toolkit, d: DecMulData): Said {
  return t.say('dec.mul.step.places', {
    count: E.eq(E.add(n(d.a.p), n(d.b.p)), n(placesSum(d))),
    s: placesSum(d),
    shown: placedSaid(t, d),
  })
}

export const decMulGenerator = defineGenerator({
  id: 'dec.mul.basic',
  skill: 'dec.mul',
  levels: LEVELS,
  generate(level, rng): DecMulData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'point') {
      return { kind: 'choice', count: 4, correct: d.options.indexOf(placesSum(d)) }
    }
    if (d.form === 'size') {
      return { kind: 'choice', count: 3, correct: d.options.indexOf(sizeAnswer(d)) }
    }
    return { kind: 'number', value: decMulResult(d) }
  },
  bugs: bugsOf,
  render(d, t) {
    switch (d.form) {
      case 'bare':
        return { ...t.say('common.calculate', { expr: productExpr(d) }), input: numberInput() }
      case 'point':
        return {
          ...t.say('dec.mul.prompt.point', {
            whole: E.eq(times(n(d.a.m), n(d.b.m)), n(digitsProduct(d))),
            expr: productExpr(d),
          }),
          input: {
            kind: 'choice',
            options: d.options.map((s) => t.math(E.num(rat(digitsProduct(d), ten(s))))),
          },
        }
      case 'size':
        return {
          ...t.say('dec.mul.prompt.size', { expr: productExpr(d), a: numOf(d.a) }),
          input: {
            kind: 'choice',
            options: d.options.map((i) =>
              t.msg('dec.mul.option', { size: SIZES[i]!, a: numOf(d.a) }),
            ),
          },
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const result = decMulResult(d)
    if (d.form === 'size') {
      const rel = sizeAnswer(d) === 1 ? 'less' : 'more'
      steps.push(t.say('dec.mul.step.compare-one', { a: numOf(d.a), b: numOf(d.b), rel }))
      steps.push(t.say('dec.mul.step.size', { a: numOf(d.a), expr: productExpr(d), rel }))
      steps.push(t.say('dec.mul.step.exact', { eq: E.eq(productExpr(d), E.num(result)) }))
      return steps
    }
    if (isTenths(d)) {
      const xy = d.a.m * d.b.m
      steps.push({
        ...t.say('dec.mul.step.square', {
          a: numOf(d.a),
          b: numOf(d.b),
          eq: E.eq(times(n(d.a.m), n(d.b.m)), n(xy)),
          k: xy,
        }),
        scene: unitSquare(t, d.a.m, d.b.m),
      })
      steps.push(
        t.say('dec.mul.step.tenths', {
          amount: t.say('dec.place.amount', { n: xy, unit: placeName(-2) }),
          x: E.num(result),
        }),
      )
      steps.push(t.say('common.result', { result: E.eq(productExpr(d), E.num(result)) }))
      return steps
    }
    const est = estimateOf(t, d)
    if (est) steps.push(t.say('dec.muldiv.step.estimate', { est: est.said }))
    if (d.form === 'bare') {
      steps.push(
        wholeProduct(
          t.say('dec.mul.step.whole', {
            eq: E.eq(times(n(d.a.m), n(d.b.m)), n(digitsProduct(d))),
          }),
          d.a.m,
          d.b.m,
        ),
      )
    }
    steps.push(placesStep(t, d))
    if (est) steps.push(t.say('dec.mul.step.fits', { rough: E.num(est.value) }))
    steps.push(t.say('common.result', { result: E.eq(productExpr(d), E.num(result)) }))
    return steps
  },
  hints(d, t) {
    switch (d.form) {
      case 'size':
        return [t.say('dec.mul.hint.one', { b: numOf(d.b) }), t.say('dec.mul.hint.size')]
      case 'point':
        return [t.say('dec.mul.hint.estimate'), t.say('dec.mul.hint.places')]
      default:
        return isTenths(d)
          ? [t.say('dec.mul.hint.square'), t.say('dec.mul.hint.places')]
          : [t.say('dec.mul.hint.whole'), t.say('dec.mul.hint.places')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'dec.mul.places-as-addition':
        return t.say('dec.mul.feedback.places-as-addition', {
          count: E.eq(E.add(n(d.a.p), n(d.b.p)), n(placesSum(d))),
        })
      case 'dec.mul.separate-parts': {
        const est = estimateOf(t, d)
        return t.say('dec.mul.feedback.separate-parts', {
          expr: productExpr(d),
          est: est ? est.said : { text: t.math(productExpr(d)), spoken: t.speak(productExpr(d)) },
        })
      }
      case 'dec.mul.trailing-zero-dropped':
        return t.say('dec.mul.feedback.trailing-zero-dropped', { shown: placedSaid(t, d) })
      case 'dec.mul.makes-bigger':
        return t.say('dec.mul.feedback.makes-bigger', { a: numOf(d.a), b: numOf(d.b) })
      default:
        return undefined
    }
  },
})
