/**
 * Semi-written addition to 1000 (theory.md sections 5–7). `explain` uses the
 * place value strategy (Stellenwerte extra): split both numbers, add hundreds,
 * tens and ones separately, then the partial results. Partial sums of two
 * digits expand into `num.add20.cross.basic` or `num.bonds10.basic`. When an
 * addend is 1–5 below a full hundred, `explain` compensates instead; a missing
 * addend is found by counting up.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { countUpJumps, rechenstrich } from '../num-add-sub-100/generators.ts'
import { boxed, type Add20Data, type BondData } from '../num-add-sub-20/generators.ts'

/** a + b; `missing` says which number the student finds. */
export interface Add1000Data {
  readonly a: number
  readonly b: number
  readonly missing: 'sum' | 'b'
}

interface Add1000Level extends LevelDef {
  readonly kind: 'no-carry' | 'one-carry' | 'two-carries' | 'mixed'
}

const ADD1000_LEVELS: readonly Add1000Level[] = [
  {
    b: -1,
    kind: 'no-carry',
    names: localized(
      'Ohne Übertrag',
      'Sans retenue',
      'Senza riporto',
      'No carrying',
      'Senza transport',
    ),
  },
  {
    b: -0.3,
    kind: 'one-carry',
    names: localized('Ein Übertrag', 'Une retenue', 'Un riporto', 'Carrying once', 'In transport'),
  },
  {
    b: 0.3,
    kind: 'two-carries',
    names: localized(
      'Zwei Überträge',
      'Deux retenues',
      'Due riporti',
      'Carrying twice',
      'Dus transports',
    ),
  },
  {
    b: 0.9,
    kind: 'mixed',
    names: localized(
      'Nullen, fast volle Hunderter, fehlende Zahl',
      'Zéros, presque une centaine entière, nombre manquant',
      'Zeri, quasi un centinaio intero, numero mancante',
      'Zeros, almost a full hundred, missing number',
      'Nullas, quasi ina tschientaina entira, dumber mancant',
    ),
  },
]

type Place = 'h' | 't' | 'u'
const PLACES: readonly (readonly [Place, number])[] = [
  ['h', 100],
  ['t', 10],
  ['u', 1],
]

/** Hundreds, tens and ones digit. */
const digits = (x: number) => [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10] as const
const fromDigits = (h: number, t: number, u: number) => 100 * h + 10 * t + u
const sumOf = (d: Add1000Data) => d.a + d.b
const answerOf = (d: Add1000Data) => (d.missing === 'b' ? d.b : sumOf(d))
const round10 = (x: number) => Math.round(x / 10) * 10

function carries(a: number, b: number): { ones: boolean; tens: boolean; hundreds: boolean } {
  const [ha, ta, ua] = digits(a)
  const [hb, tb, ub] = digits(b)
  const ones = ua + ub >= 10
  const tens = ta + tb + (ones ? 1 : 0) >= 10
  const hundreds = ha + hb + (tens ? 1 : 0) >= 10
  return { ones, tens, hundreds }
}

/** How far x lies below a full hundred, when that is 1 to 5. */
function belowHundred(x: number): number | undefined {
  const rest = x % 100
  return rest >= 95 ? 100 - rest : undefined
}

/** The addend just below a full hundred that `explain` compensates with, if any. */
function compensation(
  d: Add1000Data,
): { near: number; other: number; d: number; nearIsB: boolean } | undefined {
  for (const nearIsB of [true, false]) {
    const near = nearIsB ? d.b : d.a
    const other = nearIsB ? d.a : d.b
    const below = belowHundred(near)
    if (below !== undefined && other + near + below <= 1000) {
      return { near, other, d: below, nearIsB }
    }
  }
  return undefined
}

const placeSumIsTen = (a: number, b: number): boolean => {
  const [ha, ta, ua] = digits(a)
  const [hb, tb, ub] = digits(b)
  const c = carries(a, b)
  return ua + ub === 10 || ta + tb + (c.ones ? 1 : 0) === 10 || ha + hb + (c.tens ? 1 : 0) === 10
}

const sameDigits = (x: number) => {
  const [h, t, u] = digits(x)
  return h === t && t === u
}

function add1000Problems(d: Add1000Data, level: Add1000Level): string[] {
  const problems: string[] = []
  const sum = sumOf(d)
  const all = [...digits(d.a), ...digits(d.b)]
  const c = carries(d.a, d.b)
  if (d.a < 101 || d.b < 101 || d.a > 999 || d.b > 999 || sum > 1000)
    problems.push('addends must be three-digit with a sum up to 1000')
  if (d.a % 100 === 0 || d.b % 100 === 0 || d.a === d.b || sameDigits(d.a) || sameDigits(d.b))
    problems.push('no whole hundreds, identical addends or repeated digits')
  if (level.kind !== 'mixed') {
    if (d.missing !== 'sum' || all.includes(0) || sum > 999)
      problems.push('digits must be 1–9, the sum at most 999')
    // Full-hundred results and addends just below a full hundred belong to the last level.
    if (sum % 100 === 0 || belowHundred(d.a) !== undefined || belowHundred(d.b) !== undefined)
      problems.push('no full-hundred result, no addend just below a full hundred')
  }
  switch (level.kind) {
    case 'no-carry':
      if (c.ones || c.tens || all.includes(9)) problems.push('must not carry, digits 1–8')
      break
    case 'one-carry':
      if (c.ones === c.tens) problems.push('must carry exactly once')
      break
    case 'two-carries':
      if (!c.ones || !c.tens) problems.push('must carry from the ones and the tens')
      break
    case 'mixed':
      if (!c.ones && !c.tens) problems.push('must carry at least once')
      break
  }
  return problems
}

/** x and y with x + y at least 10 (both 2–9). */
function carryPair(rng: Rng): [number, number] {
  const x = rng.int(2, 9)
  return [x, rng.int(Math.max(2, 10 - x), 9)]
}

/** x and y from 1 with x + y at most max. */
function smallPair(rng: Rng, max: number): [number, number] {
  const x = rng.int(1, max - 1)
  return [x, rng.int(1, max - x)]
}

function twoCarries(rng: Rng): Add1000Data {
  const [ua, ub] = carryPair(rng)
  const ta = rng.int(1, 9)
  const tb = rng.int(Math.max(1, 9 - ta), 9)
  const [ha, hb] = smallPair(rng, 8)
  return { a: fromDigits(ha, ta, ua), b: fromDigits(hb, tb, ub), missing: 'sum' }
}

function mixed(rng: Rng): Add1000Data | undefined {
  const kind = rng.weighted<'zero' | 'near' | 'hundred' | 'missing'>([
    ['zero', 3],
    ['near', 3],
    ['hundred', 1],
    ['missing', 2],
  ])
  switch (kind) {
    case 'zero': {
      const ha = rng.int(1, 7)
      const digit = rng.int(1, 9)
      const a = rng.chance(0.5) ? fromDigits(ha, 0, digit) : fromDigits(ha, digit, 0)
      const b = fromDigits(rng.int(1, 8 - ha), rng.int(1, 9), rng.int(1, 9))
      return rng.chance(0.5) ? { a, b, missing: 'sum' } : { a: b, b: a, missing: 'sum' }
    }
    case 'near': {
      const near = 100 * rng.int(2, 9) - rng.int(1, 5)
      const other = fromDigits(rng.int(1, 8), rng.int(1, 9), rng.int(1, 9))
      return rng.chance(0.7)
        ? { a: other, b: near, missing: 'sum' }
        : { a: near, b: other, missing: 'sum' }
    }
    case 'hundred': {
      const hundreds = rng.weighted(
        [4, 5, 6, 7, 8, 9, 10].map((k) => [k, k === 10 ? 1 : 2] as const),
      )
      const a = fromDigits(rng.int(1, hundreds - 2), rng.int(0, 9), rng.int(1, 9))
      return { a, b: 100 * hundreds - a, missing: 'sum' }
    }
    case 'missing':
      return { ...twoCarries(rng), missing: 'b' }
  }
}

function pickAdd1000(level: Add1000Level, rng: Rng): Add1000Data | undefined {
  for (let i = 0; i < 100; i++) {
    let d: Add1000Data | undefined
    switch (level.kind) {
      case 'no-carry': {
        const [ha, hb] = smallPair(rng, 9)
        const [ta, tb] = smallPair(rng, 9)
        const [ua, ub] = smallPair(rng, 9)
        d = { a: fromDigits(ha, ta, ua), b: fromDigits(hb, tb, ub), missing: 'sum' }
        break
      }
      case 'one-carry': {
        const [ca, cb] = carryPair(rng)
        if (rng.chance(0.5)) {
          const [ta, tb] = smallPair(rng, 8)
          const [ha, hb] = smallPair(rng, 9)
          d = { a: fromDigits(ha, ta, ca), b: fromDigits(hb, tb, cb), missing: 'sum' }
        } else {
          const [ua, ub] = smallPair(rng, 9)
          const [ha, hb] = smallPair(rng, 8)
          d = { a: fromDigits(ha, ca, ua), b: fromDigits(hb, cb, ub), missing: 'sum' }
        }
        break
      }
      case 'two-carries':
        d = twoCarries(rng)
        break
      case 'mixed':
        d = mixed(rng)
        break
    }
    if (!d || add1000Problems(d, level).length > 0) continue
    // Place sums of exactly 10 now and then only (theory.md section 7), except
    // for the full-hundred results that are built from them.
    if (sumOf(d) % 100 !== 0 && placeSumIsTen(d.a, d.b) && rng.chance(0.7)) continue
    return d
  }
  return undefined
}

const ADD1000_FALLBACK: readonly Add1000Data[] = [
  { a: 324, b: 152, missing: 'sum' },
  { a: 346, b: 238, missing: 'sum' },
  { a: 368, b: 275, missing: 'sum' },
  { a: 368, b: 297, missing: 'sum' },
]

/** The non-zero place parts of x: 405 → [400, 5]. */
const partsOf = (x: number): number[] =>
  PLACES.map(([, value], i) => digits(x)[i]! * value).filter((p) => p > 0)

const splitEq = (x: number) => E.eq(E.num(x), E.add(...partsOf(x).map((v) => E.num(v))))
const plus = (x: number, y: number): Expr => E.add(E.num(x), E.num(y))

/** The partial sum of one place, with its fact to 20 as a sub-step. */
function placeStep(d: Add1000Data, place: Place, index: number, value: number, t: Toolkit): Step {
  const da = digits(d.a)[index]!
  const db = digits(d.b)[index]!
  const total = (da + db) * value
  if (da === 0 || db === 0) return t.say('num.add1000.semi.step.place', { place, eq: E.num(total) })
  const eq = E.eq(plus(da * value, db * value), E.num(total))
  const said =
    place === 'u'
      ? t.say('num.add1000.semi.step.place', { place, eq })
      : t.say('num.add1000.semi.step.place-like', {
          place,
          eq,
          fact: E.eq(plus(da, db), E.num(da + db)),
        })
  if (da + db > 10) {
    const sub: Add20Data = { a: da, b: db, missing: 'sum' }
    return {
      ...said,
      uses: 'num.add20.cross',
      sub: { skill: 'num.add20.cross', generator: 'num.add20.cross.basic', data: sub },
    }
  }
  if (da + db === 10) {
    const sub: BondData = { whole: 10, part: da }
    return {
      ...said,
      uses: 'num.bonds10',
      sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: sub },
    }
  }
  return said
}

/** The partial sums of the place value strategy: 500, 130, 13 (without zeros). */
function partialSums(d: Add1000Data): number[] {
  return PLACES.map(([, value], i) => (digits(d.a)[i]! + digits(d.b)[i]!) * value).filter(
    (p) => p > 0,
  )
}

function resultStep(d: Add1000Data, t: Toolkit): Step {
  const ea = round10(d.a)
  const eb = round10(d.b)
  return t.say('num.add1000.semi.step.result', {
    result: E.eq(plus(d.a, d.b), E.num(sumOf(d))),
    estimate: E.eq(plus(ea, eb), E.num(ea + eb)),
  })
}

function placeValueSteps(d: Add1000Data, t: Toolkit): Step[] {
  const [ha, ta, ua] = digits(d.a)
  const [hb, tb, ub] = digits(d.b)
  return [
    {
      ...t.say('num.add1000.semi.step.split', { first: splitEq(d.a), second: splitEq(d.b) }),
      scene: {
        type: 'base-ten-blocks',
        groups: [
          { hundreds: ha, tens: ta, ones: ua, tone: 'a' },
          { hundreds: hb, tens: tb, ones: ub, tone: 'b' },
        ],
      },
    },
    ...PLACES.flatMap(([place, value], i) =>
      digits(d.a)[i]! + digits(d.b)[i]! > 0 ? [placeStep(d, place, i, value, t)] : [],
    ),
    {
      ...t.say('num.add1000.semi.step.partials', {
        eq: E.eq(E.add(...partialSums(d).map((v) => E.num(v))), E.num(sumOf(d))),
      }),
      uses: 'num.add100.nocross',
    },
    resultStep(d, t),
  ]
}

function compensationSteps(
  d: Add1000Data,
  c: NonNullable<ReturnType<typeof compensation>>,
  t: Toolkit,
): Step[] {
  const round = c.near + c.d
  const x = c.other + round
  return [
    t.say('num.add1000.semi.step.almost', {
      near: c.near,
      round,
      eq: E.eq(E.num(c.near), E.sub(E.num(round), E.num(c.d))),
    }),
    t.say('num.add1000.semi.step.round', {
      round,
      eq: E.eq(c.nearIsB ? plus(c.other, round) : plus(round, c.other), E.num(x)),
    }),
    {
      ...t.say('num.add1000.semi.step.take-back', {
        d: c.d,
        eq: E.eq(E.sub(E.num(x), E.num(c.d)), E.num(sumOf(d))),
      }),
      scene: rechenstrich([
        [c.other, x],
        [x, sumOf(d)],
      ]),
    },
    resultStep(d, t),
  ]
}

function countUpSteps(d: Add1000Data, t: Toolkit): Step[] {
  const sum = sumOf(d)
  const jumps = countUpJumps(d.a, sum, 100)
  const steps: Step[] = [
    { ...t.say('num.add1000.semi.step.count-up', { a: d.a, sum }), scene: rechenstrich(jumps) },
    ...jumps.map(([from, to]) =>
      t.say('num.add1000.semi.step.jump', { from, to, eq: E.eq(plus(from, to - from), E.num(to)) }),
    ),
  ]
  if (jumps.length > 1) {
    steps.push(
      t.say('num.add1000.semi.step.together', {
        eq: E.eq(E.add(...jumps.map(([from, to]) => E.num(to - from))), E.num(d.b)),
      }),
    )
  }
  steps.push(t.say('common.result', { result: E.eq(plus(d.a, d.b), E.num(sum)) }))
  return steps
}

export const add1000SemiGenerator = defineGenerator({
  id: 'num.add1000.semi.basic',
  skill: 'num.add1000.semi',
  levels: ADD1000_LEVELS,
  generate(level, rng): Add1000Data {
    return (
      pickAdd1000(level, rng) ??
      ADD1000_FALLBACK[ADD1000_LEVELS.indexOf(level)] ??
      ADD1000_FALLBACK[0]!
    )
  },
  check: add1000Problems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    if (d.missing !== 'sum') return []
    const [ha, ta, ua] = digits(d.a)
    const [hb, tb, ub] = digits(d.b)
    const sum = sumOf(d)
    const below = belowHundred(d.b) ?? belowHundred(d.a)
    return distinctBugs(numberValue(sum), [
      {
        tag: 'num.add1000.semi.carry-dropped',
        answer: numberValue(fromDigits((ha + hb) % 10, (ta + tb) % 10, (ua + ub) % 10)),
      },
      {
        tag: 'num.add1000.semi.tens-added-as-ones',
        answer: numberValue(d.a + 100 * hb + tb + ub),
      },
      { tag: 'num.add1000.semi.ones-step-missing', answer: numberValue(sum - ub) },
      below === undefined
        ? undefined
        : { tag: 'num.add1000.semi.compensate-wrong-way', answer: numberValue(sum + 2 * below) },
    ])
  },
  render(d, t) {
    const sum = sumOf(d)
    if (d.missing === 'b') {
      return {
        ...t.say('num.add1000.semi.prompt.missing', {
          eq: boxed(t, [d.a, '+', null, '=', sum]),
          a: d.a,
          sum,
        }),
        input: { kind: 'number' },
      }
    }
    return { ...t.say('common.calculate', { expr: plus(d.a, d.b) }), input: { kind: 'number' } }
  },
  explain(d, t) {
    if (d.missing === 'b') return countUpSteps(d, t)
    const c = compensation(d)
    return c ? compensationSteps(d, c, t) : placeValueSteps(d, t)
  },
  hints(d, t) {
    if (d.missing === 'b') {
      const sum = sumOf(d)
      const next = countUpJumps(d.a, sum, 100)[0]![1]
      return [
        t.say('num.add1000.semi.hint.count-up', { a: d.a, sum }),
        t.say('num.add1000.semi.hint.count-up-next', { a: d.a, next, x: next - d.a, sum }),
      ]
    }
    const c = compensation(d)
    if (c) {
      const round = c.near + c.d
      return [
        t.say('num.add1000.semi.hint.almost', { near: c.near, round }),
        t.say('num.add1000.semi.hint.round', {
          expr: c.nearIsB ? plus(c.other, round) : plus(round, c.other),
        }),
      ]
    }
    return [
      t.say('num.add1000.semi.hint.split'),
      t.say('num.add1000.semi.hint.places'),
      t.say('num.add1000.semi.hint.partials', {
        expr: E.add(...partialSums(d).map((v) => E.num(v))),
      }),
    ]
  },
  feedback(tag, d, t) {
    const [, ta, ua] = digits(d.a)
    const [, tb, ub] = digits(d.b)
    switch (tag) {
      case 'num.add1000.semi.carry-dropped': {
        const [x, y] = ta + tb >= 10 ? [10 * ta, 10 * tb] : [ua, ub]
        return t.say('num.add1000.semi.feedback.carry-dropped', {
          eq: E.eq(plus(x, y), E.num(x + y)),
          estimate: round10(d.a) + round10(d.b),
        })
      }
      case 'num.add1000.semi.tens-added-as-ones':
        return t.say('num.add1000.semi.feedback.tens-as-ones', { b: d.b, t: tb, tens: 10 * tb })
      case 'num.add1000.semi.ones-step-missing':
        return t.say('num.add1000.semi.feedback.ones-missing', {
          b: d.b,
          eq: E.eq(E.add(...partsOf(d.b).map((v) => E.num(v))), E.num(d.b)),
        })
      case 'num.add1000.semi.compensate-wrong-way': {
        const nearIsB = belowHundred(d.b) !== undefined
        const near = nearIsB ? d.b : d.a
        const below = belowHundred(near)!
        return t.say('num.add1000.semi.feedback.compensate', {
          near,
          round: near + below,
          d: below,
        })
      }
      default:
        return undefined
    }
  },
})
