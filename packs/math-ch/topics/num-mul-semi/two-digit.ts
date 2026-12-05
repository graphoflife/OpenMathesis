/**
 * Two-digit times two-digit (theory.md sections 1, 5 and 8 A, D): the
 * Malkreuz splits both factors, every pair of parts gives one cell, the row
 * sums give the product: 23 · 45 = 800 + 100 + 120 + 15 = 1035. Each cell
 * expands into num.mul.place, num.mul.tens or the times tables. Level 3 also
 * compensates (19 · 25 = 20 · 25 − 25), doubles and halves (25 · 16 = 50 · 8 =
 * 100 · 4) and multiplies by a three-digit number (24 · 135).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'
import { factStep } from '../num-times-tables/generators.ts'
import { same } from '../num-times-tables/helpers.ts'
import { TENS_GENERATOR } from '../num-times-tables/tens.ts'
import { PLACE_GENERATOR, type PlaceData } from './place.ts'
import {
  chain,
  crossScene,
  digitPlace,
  n,
  placeParts,
  product,
  roughly,
  splitEq,
  times,
} from './shared.ts'

/** a · b in the order shown. */
export interface Mul2Data {
  readonly a: number
  readonly b: number
  /** cross: Malkreuz; compensate: from the next full ten (19 · 25); halve: double and halve (25 · 16). */
  readonly way: 'cross' | 'compensate' | 'halve'
  /** The prompt shows the empty Malkreuz with the parts as heads. */
  readonly grid: boolean
}

export const MUL2_GENERATOR = 'num.mul2.semi.basic'

type Mul2Stage = 'tens' | 'any' | 'choose'

interface Mul2Level extends LevelDef {
  readonly stage: Mul2Stage
}

const MUL2_LEVELS: readonly Mul2Level[] = [
  {
    b: -0.8,
    stage: 'tens',
    names: same(
      'Mal Zehnerzahlen und kleine Paare: 23 · 40, 12 · 34',
      `Fois des dizaines entières et petites paires${NBSP}: 23 · 40, 12 · 34`,
      'Per decine intere e coppie piccole: 23 · 40, 12 · 34',
      'Times full tens and small pairs: 23 × 40, 12 × 34',
      'Giadas dieschers entirs e pèrs pitschens: 23 · 40, 12 · 34',
    ),
  },
  {
    b: 0,
    stage: 'any',
    names: same(
      'Zweistellig mal zweistellig: 23 · 45',
      `Deux chiffres fois deux chiffres${NBSP}: 23 · 45`,
      'Due cifre per due cifre: 23 · 45',
      'Two digits times two digits: 23 × 45',
      'Duas cifras giadas duas cifras: 23 · 45',
    ),
  },
  {
    b: 0.8,
    stage: 'choose',
    names: same(
      'Geschickt rechnen, auch dreistellig: 19 · 25, 25 · 16, 24 · 135',
      `Calculer habilement, aussi à trois chiffres${NBSP}: 19 · 25, 25 · 16, 24 · 135`,
      'Calcolare in modo furbo, anche a tre cifre: 19 · 25, 25 · 16, 24 · 135',
      'Choosing the way, also three digits: 19 × 25, 25 × 16, 24 × 135',
      'Quintar cun gir, era cun trais cifras: 19 · 25, 25 · 16, 24 · 135',
    ),
  },
]

const digitsOf = (v: number) => [...String(v)].map(Number)
const hasZero = (v: number) => digitsOf(v).includes(0)
const twoDigit = (v: number) => Number.isInteger(v) && v >= 11 && v <= 99
const fullTen = (v: number) => v % 10 === 0
/** 11–99, not a full ten. */
const splits = (v: number) => twoDigit(v) && !fullTen(v)
const near = (v: number) => twoDigit(v) && v >= 18 && v % 10 >= 8

/** Factors that are doubled (theory.md section 7: 25 · 16, 15 · 18, 50 · 24). */
const FIVES: readonly number[] = [15, 25, 35, 45, 50]

/**
 * Double the five-factor and halve the even one until it is easy: 25 · 16 =
 * 50 · 8 = 100 · 4. Pairs in the order of the task; undefined when it does
 * not end in an easy product (a full ten times one digit, or 100 times a number).
 */
export function halvingPairs(x: Pick<Mul2Data, 'a' | 'b'>): [number, number][] | undefined {
  const fiveFirst = FIVES.includes(x.a) && x.b % 2 === 0
  if (!fiveFirst && !(FIVES.includes(x.b) && x.a % 2 === 0)) return undefined
  let [f, e] = fiveFirst ? [x.a, x.b] : [x.b, x.a]
  const pairs: [number, number][] = [fiveFirst ? [f, e] : [e, f]]
  for (let i = 0; i < 4; i++) {
    f *= 2
    e /= 2
    pairs.push(fiveFirst ? [f, e] : [e, f])
    if (e % 2 !== 0 || (f % 10 === 0 && f !== 50)) break
  }
  return f % 10 === 0 && (e <= 9 || f % 100 === 0) ? pairs : undefined
}

function mul2Problems(x: Mul2Data, level: Mul2Level): string[] {
  const problems: string[] = []
  const { a, b } = x
  if (a === b) problems.push('two different factors')
  if (x.grid && x.way !== 'cross') problems.push('the grid belongs to the Malkreuz')
  switch (level.stage) {
    case 'tens': {
      const oneFull = (fullTen(a) && splits(b)) || (fullTen(b) && splits(a))
      const smallPair = splits(a) && splits(b) && a * b <= 999
      if (x.way !== 'cross' || !x.grid) problems.push('Malkreuz with grid')
      if (!(twoDigit(a) && twoDigit(b)) || !(oneFull || smallPair))
        problems.push('a full ten or a small pair')
      break
    }
    case 'any':
      if (x.way !== 'cross') problems.push('Malkreuz')
      if (!splits(a) || !splits(b) || a < 12 || b < 12) problems.push('two digits, no full ten')
      if (Math.max(a % 10, b % 10) < 3) problems.push('a ones digit of 3 or more')
      break
    case 'choose':
      if (x.grid) problems.push('no grid at level 3')
      if (x.way === 'compensate' && !((near(a) && splits(b)) || (near(b) && splits(a))))
        problems.push('one factor 1–2 below a full ten')
      if (x.way === 'halve') {
        const even = FIVES.includes(a) ? b : a
        if (!halvingPairs(x) || !splits(even)) problems.push('a doubling and halving pair')
      }
      if (x.way === 'cross' && (!splits(a) || b < 101 || b > 999 || hasZero(b) || a * b > 99999))
        problems.push('two digits times three digits')
      break
  }
  return problems
}

function pickData(stage: Mul2Stage, rng: Rng): Mul2Data {
  const two = () => 10 * rng.int(1, 9) + rng.int(1, 9)
  switch (stage) {
    case 'tens': {
      if (rng.chance(0.5)) {
        const split = two()
        const full = 10 * rng.int(2, 9)
        return rng.chance(0.7)
          ? { a: split, b: full, way: 'cross', grid: true }
          : { a: full, b: split, way: 'cross', grid: true }
      }
      return { a: 10 + rng.int(1, 9), b: two(), way: 'cross', grid: true }
    }
    case 'any':
      return { a: two(), b: two(), way: 'cross', grid: rng.chance(0.5) }
    case 'choose': {
      const kind = rng.int(1, 3)
      if (kind === 1) {
        const f = 10 * rng.int(2, 9) - rng.int(1, 2)
        const g = two()
        return rng.chance(0.7)
          ? { a: f, b: g, way: 'compensate', grid: false }
          : { a: g, b: f, way: 'compensate', grid: false }
      }
      if (kind === 2) {
        // Only even factors whose chain ends in an easy product (15 · 18, not 15 · 22).
        const f = rng.pick(FIVES)
        const evens = Array.from({ length: 44 }, (_, i) => 12 + 2 * i).filter(
          (v) => splits(v) && halvingPairs({ a: f, b: v }),
        )
        const e = rng.pick(evens)
        return rng.chance(0.6)
          ? { a: f, b: e, way: 'halve', grid: false }
          : { a: e, b: f, way: 'halve', grid: false }
      }
      return {
        a: two(),
        b: 100 * rng.int(1, 9) + 10 * rng.int(1, 9) + rng.int(1, 9),
        way: 'cross',
        grid: false,
      }
    }
  }
}

const FALLBACK: Readonly<Record<Mul2Stage, Mul2Data>> = {
  tens: { a: 23, b: 40, way: 'cross', grid: true },
  any: { a: 23, b: 45, way: 'cross', grid: false },
  choose: { a: 19, b: 25, way: 'compensate', grid: false },
}

// Explanation pieces -----------------------------------------------------------------

/** One cell of the Malkreuz: 20 · 40 = 800, expanding into the skill behind it. */
function cellStep(r: number, c: number, t: Toolkit): Step {
  const dr = digitPlace(r)
  const dc = digitPlace(c)
  const said = t.say('num.mul2.semi.step.cell', { eq: product(r, c) })
  if (dr.place === 0 && dc.place === 0) return factStep(said, { a: r, b: c, missing: 'none' })
  // 10 · 5, 1 · 40 and 10 · 100 need no expansion.
  if (dr.digit < 2 || dc.digit < 2) return said
  if (dr.place + dc.place === 1) {
    const tensFirst = dr.place === 1
    const data = {
      k: tensFirst ? dc.digit : dr.digit,
      m: tensFirst ? dr.digit : dc.digit,
      tensFirst,
      inverse: false,
    }
    const sub = { skill: 'num.mul.tens', generator: TENS_GENERATOR, data }
    return { ...said, uses: sub.skill, sub }
  }
  const data: PlaceData = {
    a0: dr.digit,
    za: dr.place,
    b0: dc.digit,
    zb: dc.place,
    missing: 'none',
  }
  const sub = { skill: 'num.mul.place', generator: PLACE_GENERATOR, data }
  return { ...said, uses: sub.skill, sub }
}

function crossSteps(x: Mul2Data, t: Toolkit): Step[] {
  const rows = placeParts(x.a)
  const cols = placeParts(x.b)
  const cells = rows.map((r) => cols.map((c) => r * c))
  const rowSums = cells.map((row) => row.reduce((s, v) => s + v, 0))
  const p = x.a * x.b
  const both = rows.length > 1 && cols.length > 1
  const steps: Step[] = [
    {
      ...(both
        ? t.say('num.mul2.semi.step.cross', { splitA: splitEq(x.a), splitB: splitEq(x.b) })
        : t.say('num.mul2.semi.step.cross-one', {
            split: splitEq(rows.length > 1 ? x.a : x.b),
            whole: rows.length > 1 ? x.b : x.a,
          })),
      scene: crossScene(t, rows, cols, 0),
    },
  ]
  let filled = 0
  for (const r of rows) {
    for (const c of cols) {
      filled++
      steps.push({ ...cellStep(r, c, t), scene: crossScene(t, rows, cols, filled) })
    }
  }
  if (both) {
    steps.push({
      ...t.say('num.mul2.semi.step.rows', {
        first: E.eq(E.add(...cells[0]!.map(n)), n(rowSums[0]!)),
        second: E.eq(E.add(...cells[1]!.map(n)), n(rowSums[1]!)),
      }),
      uses: 'num.add1000.semi',
    })
  }
  const addends = both ? rowSums : cells.flat()
  steps.push({
    ...t.say('num.mul2.semi.step.total', { eq: E.eq(E.add(...addends.map(n)), n(p)) }),
    uses: 'num.add1000.semi',
  })
  steps.push(
    t.say('num.mul1.semi.step.result', {
      result: product(x.a, x.b),
      estimate: product(roughly(x.a), roughly(x.b)),
    }),
  )
  return steps
}

/** The factor that is 1–2 below a full ten, the other factor, and the order of the task. */
function nearSplit(x: Mul2Data) {
  const nearFirst = near(x.a) && splits(x.b)
  const f = nearFirst ? x.a : x.b
  const g = nearFirst ? x.b : x.a
  const r = Math.ceil(f / 10) * 10
  const ord = (u: number, v: number) => (nearFirst ? times(u, v) : times(v, u))
  return { f, g, r, c: r - f, ord }
}

function compensateSteps(x: Mul2Data, t: Toolkit): Step[] {
  const { f, g, r, c, ord } = nearSplit(x)
  const k = r / 10
  const round =
    k < 10
      ? t.say('num.mul2.semi.step.round', {
          r,
          eq: E.eq(ord(r, g), n(r * g)),
          small: E.eq(ord(k, g), n(k * g)),
        })
      : t.say('num.mul1.semi.step.round', { r, eq: E.eq(ord(r, g), n(r * g)) })
  return [
    t.say('num.mul1.semi.step.near', { n: f, r, eq: E.eq(n(f), E.sub(n(r), n(c))) }),
    { ...round, uses: 'num.mul1.semi' },
    t.say('num.mul1.semi.step.too-much', { r, c, n: f, d: g, eq: E.eq(ord(c, g), n(c * g)) }),
    t.say('num.mul1.semi.step.take-away', {
      eq: E.eq(E.sub(n(r * g), n(c * g)), n(x.a * x.b)),
    }),
    t.say('common.result', { result: product(x.a, x.b) }),
  ]
}

function halveSteps(x: Mul2Data, t: Toolkit): Step[] {
  const pairs = halvingPairs(x) ?? [[x.a, x.b]]
  const [u, v] = pairs[pairs.length - 1]!
  const five = FIVES.includes(x.a) ? x.a : x.b
  const even = five === x.a ? x.b : x.a
  const said = t.say('num.mul2.semi.step.easy', { eq: product(u, v) })
  // The last product: 30 · 9 expands into num.mul.tens; 100 · 4 needs nothing.
  const [full, digit] = u % 10 === 0 ? [u, v] : [v, u]
  const easy: Step =
    full % 100 !== 0 && digit >= 2 && digit <= 9
      ? (() => {
          const sub = {
            skill: 'num.mul.tens',
            generator: TENS_GENERATOR,
            data: { k: digit, m: full / 10, tensFirst: u === full, inverse: false },
          }
          return { ...said, uses: sub.skill, sub }
        })()
      : said
  return [
    t.say('num.mul2.semi.step.halve', {
      five,
      even,
      chain: chain(
        t,
        pairs.map(([p, q]) => times(p, q)),
      ),
    }),
    easy,
    t.say('common.result', { result: product(x.a, x.b) }),
  ]
}

// Generator --------------------------------------------------------------------------

export const mul2Generator = defineGenerator({
  id: MUL2_GENERATOR,
  skill: 'num.mul2.semi',
  levels: MUL2_LEVELS,
  generate(level, rng): Mul2Data {
    for (let i = 0; i < 200; i++) {
      const x = pickData(level.stage, rng)
      if (mul2Problems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: mul2Problems,
  answer: (x) => ({ kind: 'number', value: rat(x.a * x.b) }),
  bugs(x) {
    const p = x.a * x.b
    const tensA = Math.floor(x.a / 10) % 10
    const onesA = x.a % 10
    const tensB = Math.floor(x.b / 10) % 10
    const onesB = x.b % 10
    return distinctBugs(numberValue(p), [
      {
        tag: 'num.mul2.semi.tens-and-ones-only',
        answer: numberValue(10 * tensA * (x.b - onesB) + onesA * onesB),
      },
      onesA * onesB !== 0
        ? { tag: 'num.mul2.semi.ones-part-dropped', answer: numberValue(p - onesA * onesB) }
        : undefined,
      tensA * tensB !== 0
        ? { tag: 'num.mul.place.zero-missing', answer: numberValue(p - 90 * tensA * tensB) }
        : undefined,
    ])
  },
  render(x, t) {
    if (x.grid) {
      return {
        ...t.say('num.mul2.semi.prompt.grid', { expr: times(x.a, x.b) }),
        scenes: [crossScene(t, placeParts(x.a), placeParts(x.b), 0)],
        input: { kind: 'number' },
      }
    }
    return { ...t.say('common.calculate', { expr: times(x.a, x.b) }), input: { kind: 'number' } }
  },
  explain(x, t): Step[] {
    if (x.way === 'compensate') return compensateSteps(x, t)
    if (x.way === 'halve') return halveSteps(x, t)
    return crossSteps(x, t)
  },
  hints(x, t): Said[] {
    if (x.way === 'compensate') {
      const { f, g, r, c, ord } = nearSplit(x)
      return [
        t.say('num.mul1.semi.hint.near', { n: f, r, mul: ord(r, g) }),
        t.say('num.mul1.semi.hint.back', { n: f, r, c, d: g }),
      ]
    }
    if (x.way === 'halve') {
      const pairs = halvingPairs(x) ?? [[x.a, x.b]]
      const [u, v] = pairs[pairs.length - 1]!
      const five = FIVES.includes(x.a) ? x.a : x.b
      return [
        t.say('num.mul2.semi.hint.halve', { five, even: five === x.a ? x.b : x.a }),
        t.say('num.mul2.semi.hint.easy', { mul: times(u, v) }),
      ]
    }
    const rows = placeParts(x.a)
    const cols = placeParts(x.b)
    return [
      t.say('num.mul2.semi.hint.cross', { a: x.a, b: x.b }),
      t.say('num.mul2.semi.hint.cells', {
        count: rows.length * cols.length,
        first: times(rows[0]!, cols[0]!),
      }),
      t.say('num.mul2.semi.hint.add', {
        sum: E.add(...rows.flatMap((r) => cols.map((c) => n(r * c)))),
      }),
    ]
  },
  feedback(tag, x, t) {
    const tensA = Math.floor(x.a / 10) % 10
    const onesA = x.a % 10
    const tensB = Math.floor(x.b / 10) % 10
    const onesB = x.b % 10
    switch (tag) {
      case 'num.mul2.semi.tens-and-ones-only':
        return t.say('num.mul2.semi.feedback.all-cells', {
          a: x.a,
          b: x.b,
          count: placeParts(x.a).length * placeParts(x.b).length,
          estimate: product(roughly(x.a), roughly(x.b)),
        })
      case 'num.mul2.semi.ones-part-dropped':
        return t.say('num.mul2.semi.feedback.ones-dropped', {
          eq: product(onesA, onesB),
          digit: (onesA * onesB) % 10,
        })
      case 'num.mul.place.zero-missing':
        return t.say('num.mul2.semi.feedback.zero-missing', {
          k: tensA,
          m: tensB,
          s: tensA * tensB,
          eq: product(10 * tensA, 10 * tensB),
        })
      default:
        return undefined
    }
  },
})
