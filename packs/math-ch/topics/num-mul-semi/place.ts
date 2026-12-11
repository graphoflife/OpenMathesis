/**
 * Multiplying with tens, hundreds and thousands (theory.md sections 1, 5 and
 * 8 C): 7 · 300 is 7 times 3 hundreds = 21 hundreds; 30 · 400 = (3 · 4) ·
 * (10 · 100) = 12 · 1000. The small fact expands into num.mul.core or
 * num.mul.facts. Every factor is one digit 2–9 followed by 0–3 zeros.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BaseTenBlocksScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  NBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'
import { boxedSentence } from '../num-times-tables/helpers.ts'

/** (a0 · 10^za) · (b0 · 10^zb); `missing` says which number the student finds. */
export interface PlaceData {
  /** First factor's digit, 2–9. */
  readonly a0: number
  /** Zeros of the first factor, 0–3. */
  readonly za: number
  readonly b0: number
  readonly zb: number
  readonly missing: 'none' | 'a' | 'b'
}

export const PLACE_GENERATOR = 'num.mul.place.basic'

type PlaceStage = 'one-digit' | 'tens' | 'hundreds' | 'hidden' | 'mixed'

interface PlaceLevel extends LevelDef {
  readonly stage: PlaceStage
}

const PLACE_LEVELS: readonly PlaceLevel[] = [
  {
    b: -1,
    stage: 'one-digit',
    names: localized(
      'Einstellig mal Hunderter und Tausender: 7 · 300',
      `Un chiffre fois des centaines et des milliers${NBSP}: 7 · 300`,
      'Una cifra per centinaia e migliaia: 7 · 300',
      'One digit times hundreds and thousands: 7 × 300',
      'Ina cifra giadas tschientaners e millers: 7 · 300',
    ),
  },
  {
    b: -0.5,
    stage: 'tens',
    names: localized(
      'Zehner mal Zehner: 30 · 40',
      `Dizaines fois dizaines${NBSP}: 30 · 40`,
      'Decine per decine: 30 · 40',
      'Tens times tens: 30 × 40',
      'Dieschers giadas dieschers: 30 · 40',
    ),
  },
  {
    b: 0,
    stage: 'hundreds',
    names: localized(
      'Mal Hunderter: 30 · 400, 200 · 300',
      `Fois des centaines${NBSP}: 30 · 400, 200 · 300`,
      'Per centinaia: 30 · 400, 200 · 300',
      'Times hundreds: 30 × 400, 200 × 300',
      'Giadas tschientaners: 30 · 400, 200 · 300',
    ),
  },
  {
    b: 0.5,
    stage: 'hidden',
    names: localized(
      'Auch mit versteckter Null: 50 · 40',
      `Aussi avec un zéro caché${NBSP}: 50 · 40`,
      'Anche con uno zero nascosto: 50 · 40',
      'Also with a hidden zero: 50 × 40',
      'Era cun ina nulla zuppada: 50 · 40',
    ),
  },
  {
    b: 1,
    stage: 'mixed',
    names: localized(
      'Fehlender Faktor, gemischt: □ · 40 = 2800',
      `Facteur manquant, mélangé${NBSP}: □ · 40 = 2800`,
      'Fattore mancante, misto: □ · 40 = 2800',
      'Missing factor, mixed: □ × 40 = 2800',
      'Factur che manca, maschadà: □ · 40 = 2800',
    ),
  },
]

/** Zeros of both factors (first, second) allowed per stage. */
const EARLY_PAIRS: Readonly<Record<'one-digit' | 'tens' | 'hundreds', readonly string[]>> = {
  'one-digit': ['02', '03', '20', '30'],
  tens: ['11'],
  hundreds: ['12', '21', '22'],
}
const ALL_PAIRS = [...EARLY_PAIRS['one-digit'], ...EARLY_PAIRS.tens, ...EARLY_PAIRS.hundreds]

const pairsOf = (stage: PlaceStage) =>
  stage === 'hidden' || stage === 'mixed' ? ALL_PAIRS : EARLY_PAIRS[stage]

export const firstFactor = (x: PlaceData) => x.a0 * 10 ** x.za
export const secondFactor = (x: PlaceData) => x.b0 * 10 ** x.zb
/** s: the product of the digits, 12 for 30 · 400. */
const small = (x: PlaceData) => x.a0 * x.b0
const zeros = (x: PlaceData) => x.za + x.zb
export const placeProduct = (x: PlaceData) => small(x) * 10 ** zeros(x)
/** 50 · 40: 5 · 4 = 20 brings a zero of its own. */
const hiddenZero = (x: PlaceData) => small(x) % 10 === 0

const digitOk = (v: number) => Number.isInteger(v) && v >= 2 && v <= 9

function placeProblems(x: PlaceData, level: PlaceLevel): string[] {
  const problems: string[] = []
  if (!digitOk(x.a0) || !digitOk(x.b0)) problems.push('factors need a digit 2–9')
  if (!pairsOf(level.stage).includes(`${x.za}${x.zb}`)) problems.push('zeros not in the level')
  const early = level.stage === 'one-digit' || level.stage === 'tens' || level.stage === 'hundreds'
  if (early && hiddenZero(x)) problems.push('hidden zeros come at level 4')
  if (x.missing !== 'none' && level.stage !== 'mixed')
    problems.push('missing factor not in the level')
  return problems
}

/** Digits with a product that ends in 0 (2 · 5, 4 · 5, 5 · 6, 5 · 8) when `hidden`, else without. */
function pickDigits(rng: Rng, hidden: boolean): [number, number] {
  if (hidden) {
    const [p, q] = rng.pick<readonly [number, number]>([
      [2, 5],
      [4, 5],
      [5, 6],
      [5, 8],
    ])
    return rng.chance(0.5) ? [p, q] : [q, p]
  }
  for (let i = 0; i < 100; i++) {
    const a = rng.int(2, 9)
    const b = rng.int(2, 9)
    if ((a * b) % 10 !== 0) return [a, b]
  }
  return [3, 4]
}

const UNITS = ['ones', 'tens', 'hundreds', 'thousands'] as const
const unitOf = (zeros: number) => UNITS[zeros] ?? 'thousands'

/** The task in the order of the data, with the missing factor shown as a box. */
function task(x: PlaceData, t: Toolkit): Said {
  const a = firstFactor(x)
  const b = secondFactor(x)
  return boxedSentence(
    t,
    'mul',
    x.missing === 'a' ? null : a,
    x.missing === 'b' ? null : b,
    placeProduct(x),
  )
}

/** 7 · 300 as 7 groups of 3 hundred flats; 30 · 40 as 12 flats (theory.md section 4). */
function blocksScene(x: PlaceData): BaseTenBlocksScene | undefined {
  if (x.za === 1 && x.zb === 1 && small(x) <= 20)
    return { type: 'base-ten-blocks', groups: [{ hundreds: small(x), tens: 0, ones: 0 }] }
  const [k, m, z] = x.za === 0 ? [x.a0, x.b0, x.zb] : [x.b0, x.a0, x.za]
  if ((x.za === 0 || x.zb === 0) && z === 2 && k <= 6 && k * m <= 20)
    return {
      type: 'base-ten-blocks',
      groups: Array.from({ length: k }, () => ({ hundreds: m, tens: 0, ones: 0 })),
    }
  return undefined
}

const withScene = (scene: BaseTenBlocksScene | undefined) => (scene ? { scene } : {})

/** The order of the task: the first factor's part first. */
const inOrder = (x: PlaceData, first: number, second: number) => E.mul(E.num(first), E.num(second))

function missingSteps(x: PlaceData, t: Toolkit): Step[] {
  const missingA = x.missing === 'a'
  const [x0, zx, k0] = missingA ? [x.a0, x.za, x.b0] : [x.b0, x.zb, x.a0]
  const k = missingA ? secondFactor(x) : firstFactor(x)
  const value = x0 * 10 ** zx
  const p = placeProduct(x)
  const pair = (u: number, v: number) => (missingA ? inOrder(x, u, v) : inOrder(x, v, u))
  const steps: Step[] = [
    factStep(
      t.say('num.mul.place.step.missing-fact', {
        k0,
        p,
        fact: E.eq(pair(x0, k0), E.num(small(x))),
      }),
      { a: missingA ? x0 : k0, b: missingA ? k0 : x0, missing: missingA ? 'a' : 'b' },
    ),
  ]
  if (zx > 0) {
    steps.push(
      t.say('num.mul.place.step.missing-scale', {
        try: E.eq(pair(x0, k), E.num(x0 * k)),
        p,
        f: 10 ** zx,
        x: value,
      }),
    )
  }
  steps.push(t.say('num.mul.place.step.found', { eq: E.eq(pair(value, k), E.num(p)), x: value }))
  return steps
}

export const placeGenerator = defineGenerator({
  id: PLACE_GENERATOR,
  skill: 'num.mul.place',
  levels: PLACE_LEVELS,
  generate(level, rng): PlaceData {
    const pairs = pairsOf(level.stage)
    // Level 1 puts the one-digit factor first twice as often (7 · 300, 4 · 2000).
    const pair =
      level.stage === 'one-digit' && rng.chance(2 / 3) ? rng.pick(['02', '03']) : rng.pick(pairs)
    const hidden = (level.stage === 'hidden' || level.stage === 'mixed') && rng.chance(1 / 3)
    const [a0, b0] = pickDigits(rng, hidden)
    const missing =
      level.stage === 'mixed' ? rng.pick<PlaceData['missing']>(['none', 'a', 'b']) : 'none'
    return { a0, za: Number(pair[0]), b0, zb: Number(pair[1]), missing }
  },
  check: placeProblems,
  answer(x) {
    const value =
      x.missing === 'a' ? firstFactor(x) : x.missing === 'b' ? secondFactor(x) : placeProduct(x)
    return { kind: 'number', value: rat(value) }
  },
  bugs(x) {
    if (x.missing !== 'none') {
      const [value, z] = x.missing === 'a' ? [firstFactor(x), x.za] : [secondFactor(x), x.zb]
      return distinctBugs(numberValue(value), [
        z > 0 ? { tag: 'num.mul.place.zero-missing', answer: numberValue(value / 10) } : undefined,
        { tag: 'num.mul.place.zero-extra', answer: numberValue(value * 10) },
      ])
    }
    const s = small(x)
    const z = zeros(x)
    return distinctBugs(numberValue(placeProduct(x)), [
      { tag: 'num.mul.place.zero-missing', answer: numberValue(s * 10 ** (z - 1)) },
      { tag: 'num.mul.place.zero-extra', answer: numberValue(s * 10 ** (z + 1)) },
    ])
  },
  render(x, t) {
    if (x.missing === 'none') {
      return {
        ...t.say('common.calculate', {
          expr: E.mul(E.num(firstFactor(x)), E.num(secondFactor(x))),
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('num.mul.place.prompt.missing', {
        eq: task(x, t),
        missing: x.missing,
        a: firstFactor(x),
        b: secondFactor(x),
        p: placeProduct(x),
      }),
      input: { kind: 'number' },
    }
  },
  explain(x, t): Step[] {
    if (x.missing !== 'none') return missingSteps(x, t)
    const a = firstFactor(x)
    const b = secondFactor(x)
    const s = small(x)
    const p = placeProduct(x)
    const hidden = hiddenZero(x) ? 'yes' : 'no'
    const result = t.say('common.result', { result: E.eq(E.mul(E.num(a), E.num(b)), E.num(p)) })
    const fact = E.eq(E.mul(E.num(x.a0), E.num(x.b0)), E.num(s))
    if (x.za === 0 || x.zb === 0) {
      // 7 · 300: 7 times 3 hundreds are 21 hundreds.
      const [k, m0, zm] = x.za === 0 ? [x.a0, x.b0, x.zb] : [x.b0, x.a0, x.za]
      const place = unitOf(zm)
      return [
        {
          ...t.say('num.mul.place.step.unit', { m: m0 * 10 ** zm, m0, place }),
          ...withScene(blocksScene(x)),
        },
        factStep(t.say('num.mul.place.step.times', { k, m0, s, fact, place }), {
          a: x.a0,
          b: x.b0,
          missing: 'none',
        }),
        t.say('num.mul.place.step.value', { s, p, place, hidden }),
        result,
      ]
    }
    // 30 · 400: (3 · 4) · (10 · 100) = 12 · 1000.
    return [
      {
        ...t.say('num.mul.place.step.units', {
          a,
          a0: x.a0,
          ua: unitOf(x.za),
          b,
          b0: x.b0,
          ub: unitOf(x.zb),
        }),
        ...withScene(blocksScene(x)),
      },
      factStep(t.say('num.mul.place.step.small', { fact }), {
        a: x.a0,
        b: x.b0,
        missing: 'none',
      }),
      t.say('num.mul.place.step.unit-product', {
        pow: E.eq(E.mul(E.num(10 ** x.za), E.num(10 ** x.zb)), E.num(10 ** zeros(x))),
        eq: E.eq(E.mul(E.num(s), E.num(10 ** zeros(x))), E.num(p)),
        hidden,
        s,
      }),
      result,
    ]
  },
  hints(x, t): Said[] {
    if (x.missing !== 'none') {
      const [k0, k] = x.missing === 'a' ? [x.b0, secondFactor(x)] : [x.a0, firstFactor(x)]
      return [
        t.say('num.mul.place.hint.missing', { k0, p: placeProduct(x) }),
        t.say('num.mul.place.hint.try', { k, p: placeProduct(x) }),
      ]
    }
    return [
      t.say('num.mul.place.hint.small', { fact: E.mul(E.num(x.a0), E.num(x.b0)) }),
      t.say('num.mul.place.hint.zeros', {
        a: firstFactor(x),
        b: secondFactor(x),
        z: zeros(x),
        hidden: hiddenZero(x) ? 'yes' : 'no',
        s: small(x),
      }),
    ]
  },
  feedback(tag, x, t) {
    if (tag !== 'num.mul.place.zero-missing' && tag !== 'num.mul.place.zero-extra') return undefined
    const dir = tag === 'num.mul.place.zero-missing' ? 'fewer' : 'more'
    if (x.missing !== 'none') {
      const missingA = x.missing === 'a'
      const value = missingA ? firstFactor(x) : secondFactor(x)
      const k = missingA ? secondFactor(x) : firstFactor(x)
      const wrong = dir === 'fewer' ? value / 10 : value * 10
      const mul = missingA ? E.mul(E.num(wrong), E.num(k)) : E.mul(E.num(k), E.num(wrong))
      return t.say('num.mul.place.feedback.missing', {
        check: E.eq(mul, E.num(wrong * k)),
        p: placeProduct(x),
        dir,
      })
    }
    return t.say('num.mul.place.feedback.zeros', {
      dir,
      fact: E.eq(E.mul(E.num(x.a0), E.num(x.b0)), E.num(small(x))),
      a: firstFactor(x),
      b: secondFactor(x),
      z: zeros(x),
      hidden: hiddenZero(x) ? 'yes' : 'no',
      s: small(x),
      eq: E.eq(E.mul(E.num(firstFactor(x)), E.num(secondFactor(x))), E.num(placeProduct(x))),
    })
  },
})
