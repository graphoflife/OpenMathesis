/**
 * Dividing whole tens, hundreds and thousands (theory.md sections 1, 5 and
 * 8 E): 3500 : 7 is 35 hundreds : 7 = 5 hundreds = 500. The times-table fact
 * gives the digit, the unit gives the size. The fact step expands into
 * num.mul.core or num.mul.facts with a missing factor.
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

/** (q0 · d · 10^place) : d = q0 · 10^place; `missing` says which number the student finds. */
export interface PlaceData {
  /** The quotient's digit, 2–9. */
  readonly q0: number
  /** Divisor, 2–9. */
  readonly d: number
  /** 1 tens, 2 hundreds, 3 thousands. */
  readonly place: number
  readonly missing: 'none' | 'dividend' | 'divisor'
}

export const PLACE_GENERATOR = 'num.div.place.basic'

type PlaceStage = 'tens' | 'hundreds' | 'hidden' | 'mixed'

interface PlaceLevel extends LevelDef {
  readonly stage: PlaceStage
}

const PLACE_LEVELS: readonly PlaceLevel[] = [
  {
    b: -1,
    stage: 'tens',
    names: localized(
      'Zehnerzahlen teilen: 240 : 6',
      `Diviser des dizaines${NBSP}: 240 : 6`,
      'Dividere decine: 240 : 6',
      'Dividing tens: 240 ÷ 6',
      'Divider dieschers: 240 : 6',
    ),
  },
  {
    b: -0.4,
    stage: 'hundreds',
    names: localized(
      'Hunderterzahlen teilen: 3500 : 7',
      `Diviser des centaines${NBSP}: 3500 : 7`,
      'Dividere centinaia: 3500 : 7',
      'Dividing hundreds: 3500 ÷ 7',
      'Divider tschientaners: 3500 : 7',
    ),
  },
  {
    b: 0.3,
    stage: 'hidden',
    names: localized(
      'Mit versteckter Null: 300 : 6, 4000 : 8',
      `Avec un zéro caché${NBSP}: 300 : 6, 4000 : 8`,
      'Con uno zero nascosto: 300 : 6, 4000 : 8',
      'With a hidden zero: 300 ÷ 6, 4000 ÷ 8',
      'Cun ina nulla zuppada: 300 : 6, 4000 : 8',
    ),
  },
  {
    b: 0.9,
    stage: 'mixed',
    names: localized(
      'Tausender und fehlende Zahlen, gemischt',
      'Milliers et nombres manquants, mélangés',
      'Migliaia e numeri mancanti, misti',
      'Thousands and missing numbers, mixed',
      'Millers e dumbers che mancan, maschadà',
    ),
  },
]

/** The fact's dividend s = q0 · d: 35 for 3500 : 7. */
const small = (x: PlaceData) => x.q0 * x.d
const unit = (x: PlaceData) => 10 ** x.place
const dividend = (x: PlaceData) => small(x) * unit(x)
const quotient = (x: PlaceData) => x.q0 * unit(x)
/** 40 : 8 = 5: the fact's dividend ends in 0, so 4000 : 8 has a zero that is not in 500. */
const hiddenZero = (x: PlaceData) => small(x) % 10 === 0

function placeProblems(x: PlaceData, level: PlaceLevel): string[] {
  const problems: string[] = []
  if (x.q0 < 2 || x.q0 > 9 || x.d < 2 || x.d > 9) problems.push('fact must be from the times table')
  if (x.place < 1 || x.place > 3) problems.push('unit must be tens, hundreds or thousands')
  if (x.place === 3 && small(x) > 9) problems.push('thousands only from one-digit facts')
  if (x.missing !== 'none' && level.stage !== 'mixed')
    problems.push('missing number not in the level')
  switch (level.stage) {
    case 'tens':
      if (x.place !== 1 || hiddenZero(x)) problems.push('tens without a hidden zero')
      break
    case 'hundreds':
      if (x.place !== 2 || hiddenZero(x)) problems.push('hundreds without a hidden zero')
      break
    case 'hidden':
      if (x.place === 3) problems.push('thousands come at the last level')
      break
    case 'mixed':
      break
  }
  return problems
}

/** Both factors of the fact with q0 · d = s, a hidden zero when `hidden` (one of them 5, the other even). */
function pickFact(rng: Rng, hidden: boolean): { q0: number; d: number } {
  if (hidden) {
    const even = rng.pick([2, 4, 6, 8])
    return rng.chance(0.5) ? { q0: 5, d: even } : { q0: even, d: 5 }
  }
  for (let i = 0; i < 100; i++) {
    const q0 = rng.int(2, 9)
    const d = rng.int(2, 9)
    if ((q0 * d) % 10 !== 0) return { q0, d }
  }
  return { q0: 4, d: 6 }
}

const UNITS = ['', 'tens', 'hundreds', 'thousands'] as const

/** The unit word for the place (a select argument): Zehner, Hunderter, Tausender. */
const unitArgs = (x: PlaceData) => ({ place: UNITS[x.place] ?? 'tens' })

/** d groups of q0 tens or hundreds: the units dealt out (only for tens and hundreds, d ≤ 6). */
function dealtScene(x: PlaceData): BaseTenBlocksScene | undefined {
  if (x.d > 6 || x.place > 2) return undefined
  const group =
    x.place === 1 ? { hundreds: 0, tens: x.q0, ones: 0 } : { hundreds: x.q0, tens: 0, ones: 0 }
  return { type: 'base-ten-blocks', groups: Array.from({ length: x.d }, () => group) }
}

const withScene = (scene: BaseTenBlocksScene | undefined) => (scene ? { scene } : {})

function placeTask(x: PlaceData, t: Toolkit): Said {
  return x.missing === 'dividend'
    ? boxedSentence(t, 'div', null, x.d, quotient(x))
    : boxedSentence(t, 'div', dividend(x), null, quotient(x))
}

export const placeGenerator = defineGenerator({
  id: PLACE_GENERATOR,
  skill: 'num.div.place',
  levels: PLACE_LEVELS,
  generate(level, rng): PlaceData {
    switch (level.stage) {
      case 'tens':
        return { ...pickFact(rng, false), place: 1, missing: 'none' }
      case 'hundreds':
        return { ...pickFact(rng, false), place: 2, missing: 'none' }
      case 'hidden':
        return { ...pickFact(rng, rng.chance(0.5)), place: rng.int(1, 2), missing: 'none' }
      case 'mixed': {
        const missing = rng.pick<PlaceData['missing']>(['none', 'none', 'dividend', 'divisor'])
        if (rng.chance(0.25)) {
          // Thousands from one-digit facts: 8000 : 4, 6000 : 3.
          const [q0, d] = rng.pick<readonly [number, number]>([
            [2, 2],
            [2, 3],
            [3, 2],
            [2, 4],
            [4, 2],
            [3, 3],
          ])
          return { q0, d, place: 3, missing }
        }
        return { ...pickFact(rng, rng.chance(1 / 3)), place: rng.int(1, 2), missing }
      }
    }
  },
  check: placeProblems,
  answer(x) {
    const value =
      x.missing === 'dividend' ? dividend(x) : x.missing === 'divisor' ? x.d : quotient(x)
    return { kind: 'number', value: rat(value) }
  },
  bugs(x) {
    if (x.missing === 'dividend') {
      return distinctBugs(numberValue(dividend(x)), [
        { tag: 'num.div.place.zero-dropped', answer: numberValue(dividend(x) / 10) },
      ])
    }
    if (x.missing === 'divisor') return []
    const q = quotient(x)
    return distinctBugs(numberValue(q), [
      { tag: 'num.div.place.zero-dropped', answer: numberValue(q / 10) },
      hiddenZero(x)
        ? { tag: 'num.div.place.hidden-zero-copied', answer: numberValue(q * 10) }
        : undefined,
    ])
  },
  render(x, t) {
    if (x.missing === 'none') {
      return {
        ...t.say('common.calculate', { expr: E.divide(E.num(dividend(x)), E.num(x.d)) }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('num.div.facts.prompt.missing', {
        eq: placeTask(x, t),
        missing: x.missing,
        a: dividend(x),
        d: x.d,
        q: quotient(x),
      }),
      input: { kind: 'number' },
    }
  },
  explain(x, t): Step[] {
    const s = small(x)
    const a = dividend(x)
    const q = quotient(x)
    const divEq = E.eq(E.divide(E.num(a), E.num(x.d)), E.num(q))
    if (x.missing === 'dividend') {
      return [
        t.say('num.div.facts.step.inverse', {
          eq: placeTask(x, t),
          mul: boxedSentence(t, 'mul', q, x.d, null),
        }),
        t.say('num.div.place.step.unit', { a: q, s: x.q0, ...unitArgs(x) }),
        factStep(
          t.say('num.div.place.step.times', {
            q0: x.q0,
            d: x.d,
            s,
            fact: E.eq(E.mul(E.num(x.q0), E.num(x.d)), E.num(s)),
            ...unitArgs(x),
          }),
          { a: x.q0, b: x.d, missing: 'none' },
        ),
        t.say('num.div.place.step.value', { k: s, value: a, ...unitArgs(x) }),
        t.say('num.div.facts.step.found', { eq: divEq, x: a }),
      ]
    }
    if (x.missing === 'divisor') {
      return [
        t.say('num.div.facts.step.inverse', {
          eq: placeTask(x, t),
          mul: boxedSentence(t, 'mul', q, null, a),
        }),
        t.say('num.div.place.step.both', { a, s, q, q0: x.q0, ...unitArgs(x) }),
        factStep(
          t.say('num.div.place.step.divisor', {
            eq: boxedSentence(t, 'mul', x.q0, null, s),
            ...unitArgs(x),
          }),
          { a: x.q0, b: x.d, missing: 'b' },
        ),
        t.say('num.div.facts.step.found', { eq: divEq, x: x.d }),
      ]
    }
    return [
      t.say('num.div.place.step.unit', { a, s, ...unitArgs(x) }),
      {
        ...factStep(
          t.say('num.div.place.step.fact', {
            s,
            d: x.d,
            q0: x.q0,
            check: E.eq(E.mul(E.num(x.q0), E.num(x.d)), E.num(s)),
            ...unitArgs(x),
          }),
          { a: x.q0, b: x.d, missing: 'a' },
        ),
        ...withScene(dealtScene(x)),
      },
      t.say('num.div.place.step.value', { k: x.q0, value: q, ...unitArgs(x) }),
      t.say('num.div1.semi.step.result', {
        result: divEq,
        check: E.eq(E.mul(E.num(q), E.num(x.d)), E.num(a)),
      }),
    ]
  },
  hints(x, t): Said[] {
    const q = quotient(x)
    if (x.missing === 'dividend') {
      return [
        t.say('num.div.facts.hint.inverse', { d: x.d, q }),
        t.say('num.div.facts.hint.multiply', { mul: E.mul(E.num(q), E.num(x.d)) }),
      ]
    }
    if (x.missing === 'divisor') {
      return [
        t.say('num.div.place.hint.divisor', { q, a: dividend(x) }),
        t.say('num.div.place.step.both', {
          a: dividend(x),
          s: small(x),
          q,
          q0: x.q0,
          ...unitArgs(x),
        }),
      ]
    }
    return [
      t.say('num.div.place.hint.unit', { a: dividend(x), ...unitArgs(x) }),
      t.say('num.div.place.hint.fact', {
        fact: E.divide(E.num(small(x)), E.num(x.d)),
        ...unitArgs(x),
      }),
    ]
  },
  feedback(tag, x, t) {
    const s = small(x)
    switch (tag) {
      case 'num.div.place.zero-dropped':
        return x.missing === 'dividend'
          ? t.say('num.div.place.feedback.zero-dropped-inverse', {
              q: quotient(x),
              q0: x.q0,
              d: x.d,
              s,
              a: dividend(x),
              ...unitArgs(x),
            })
          : t.say('num.div.place.feedback.zero-dropped', {
              s,
              d: x.d,
              q0: x.q0,
              q: quotient(x),
              ...unitArgs(x),
            })
      case 'num.div.place.hidden-zero-copied':
        return t.say('num.div.place.feedback.hidden-zero', {
          a: dividend(x),
          s,
          d: x.d,
          q0: x.q0,
          check: E.eq(E.mul(E.num(quotient(x)), E.num(x.d)), E.num(dividend(x))),
          ...unitArgs(x),
        })
      default:
        return undefined
    }
  },
})
