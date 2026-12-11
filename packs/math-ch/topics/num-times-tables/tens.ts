/**
 * Tens facts (Zehnereinmaleins, theory.md sections 1, 5 and 8 D): 3 · 40 is
 * 3 · 4 tens = 12 tens = 120; the inverse 240 : 6 is 24 tens : 6 = 4 tens.
 * The small fact expands into num.mul.core or num.mul.facts; tens rods show
 * the groups and the bundled result.
 */
import { E, rat, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  type BaseTenBlocksScene,
  type LevelDef,
  type Said,
  type Step,
  localized,
  distinctBugs,
  NBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep, isCoreFact } from './generators.ts'

/** k · 10m (or 10m · k), or the inverse (k · 10m) : k = 10m. */
export interface TensData {
  /** The one-digit factor, 2–9. */
  readonly k: number
  /** Tens digit of the other factor, which is 10 · m (20–90). */
  readonly m: number
  /** The tens factor comes first: 60 · 7. */
  readonly tensFirst: boolean
  /** The inverse division: 240 : 6 = 40. */
  readonly inverse: boolean
}

export const TENS_GENERATOR = 'num.mul.tens.basic'

type TensStage = 'core' | 'any' | 'hidden' | 'inverse'

interface TensLevel extends LevelDef {
  readonly stage: TensStage
}

const TENS_LEVELS: readonly TensLevel[] = [
  {
    b: -1,
    stage: 'core',
    names: localized(
      'Mit Kernaufgaben: 4 · 20, 5 · 30',
      `Avec les calculs de base${NBSP}: 4 · 20, 5 · 30`,
      'Con i calcoli di base: 4 · 20, 5 · 30',
      'With core facts: 4 × 20, 5 × 30',
      'Cun quints da basa: 4 · 20, 5 · 30',
    ),
  },
  {
    b: -0.3,
    stage: 'any',
    names: localized(
      'Mit dem ganzen Einmaleins: 3 · 40, 60 · 7',
      `Avec tous les livrets${NBSP}: 3 · 40, 60 · 7`,
      'Con tutte le tabelline: 3 · 40, 60 · 7',
      'With all the times tables: 3 × 40, 60 × 7',
      'Cun l’entira tabella: 3 · 40, 60 · 7',
    ),
  },
  {
    b: 0.3,
    stage: 'hidden',
    names: localized(
      'Mit versteckter Null: 5 · 40, 4 · 50',
      `Avec un zéro caché${NBSP}: 5 · 40, 4 · 50`,
      'Con uno zero nascosto: 5 · 40, 4 · 50',
      'With a hidden zero: 5 × 40, 4 × 50',
      'Cun ina nulla zuppada: 5 · 40, 4 · 50',
    ),
  },
  {
    b: 0.9,
    stage: 'inverse',
    names: localized(
      'Umkehraufgaben: 240 : 6',
      `Calculs inverses${NBSP}: 240 : 6`,
      'Operazioni inverse: 240 : 6',
      'The inverse: 240 ÷ 6',
      'Quints inversads: 240 : 6',
    ),
  },
]

/** The small fact k · m ends in 0: 5 · 4 = 20, so 5 · 40 = 200. */
const hiddenZero = (x: TensData) => (x.k * x.m) % 10 === 0

function tensProblems(x: TensData, level: TensLevel): string[] {
  const problems: string[] = []
  if (x.k < 2 || x.k > 9 || x.m < 2 || x.m > 9) problems.push('factors must be 2–9 and 20–90')
  if (x.inverse !== (level.stage === 'inverse')) problems.push('inverse only at the top level')
  if (x.inverse && x.tensFirst) problems.push('an inverse has no factor order')
  switch (level.stage) {
    case 'core':
      if (!isCoreFact(x.k, x.m) || hiddenZero(x)) problems.push('small fact must be a core fact')
      break
    case 'any':
      if (hiddenZero(x)) problems.push('no hidden zero at this level')
      break
    case 'hidden':
      if (!hiddenZero(x)) problems.push('needs a hidden zero')
      break
  }
  return problems
}

/** The task: 3 · 40, 60 · 7 or 240 : 6. */
export function tensTask(x: TensData): Expr {
  if (x.inverse) return E.divide(E.num(10 * x.k * x.m), E.num(x.k))
  return x.tensFirst ? E.mul(E.num(10 * x.m), E.num(x.k)) : E.mul(E.num(x.k), E.num(10 * x.m))
}

const withScene = (scene: BaseTenBlocksScene | undefined) => (scene ? { scene } : {})

const tensAnswer = (x: TensData) => (x.inverse ? 10 * x.m : 10 * x.k * x.m)

/** s tens as rods, bundled: 12 tens = 1 hundred and 2 tens. */
const bundled = (s: number): BaseTenBlocksScene => ({
  type: 'base-ten-blocks',
  groups: [{ hundreds: Math.floor(s / 10), tens: s % 10, ones: 0 }],
})

/** s loose tens rods (240 is 24 tens), when the scene can hold them. */
const looseTens = (s: number): BaseTenBlocksScene | undefined =>
  s <= 50 ? { type: 'base-ten-blocks', groups: [{ hundreds: 0, tens: s, ones: 0 }] } : undefined

/** k groups of m tens rods (or m groups of k: the swap rule), when at most six groups. */
function rodGroups(k: number, m: number): BaseTenBlocksScene | undefined {
  const [groups, size] = k <= 6 ? [k, m] : m <= 6 ? [m, k] : [0, 0]
  if (groups === 0) return undefined
  return {
    type: 'base-ten-blocks',
    groups: Array.from({ length: groups }, () => ({ hundreds: 0, tens: size, ones: 0 })),
  }
}

export const tensGenerator = defineGenerator({
  id: TENS_GENERATOR,
  skill: 'num.mul.tens',
  levels: TENS_LEVELS,
  generate(level, rng): TensData {
    for (let i = 0; i < 100; i++) {
      const x: TensData = {
        k: rng.int(2, 9),
        m: rng.int(2, 9),
        tensFirst: level.stage !== 'inverse' && rng.chance(0.4),
        inverse: level.stage === 'inverse',
      }
      // The inverse level keeps about a quarter of hidden zeros (200 : 5).
      if (level.stage === 'inverse' && hiddenZero(x) && rng.chance(0.5)) continue
      if (tensProblems(x, level).length === 0) return x
    }
    return { k: 4, m: 5, tensFirst: false, inverse: level.stage === 'inverse' }
  },
  check: tensProblems,
  answer: (x) => ({ kind: 'number', value: rat(tensAnswer(x)) }),
  bugs(x) {
    // Zeros attached or dropped by rule (theory.md section 6): the small fact s, or 100 · s.
    const s = x.inverse ? x.m : x.k * x.m
    return distinctBugs(numberValue(tensAnswer(x)), [
      { tag: 'num.mul.tens.wrong-zeros', answer: numberValue(s) },
      { tag: 'num.mul.tens.wrong-zeros', answer: numberValue(100 * s) },
    ])
  },
  render: (x, t) => ({
    ...t.say('common.calculate', { expr: tensTask(x) }),
    input: { kind: 'number' },
  }),
  explain(x, t): Step[] {
    const s = x.k * x.m
    const result = t.say('common.result', { result: E.eq(tensTask(x), E.num(tensAnswer(x))) })
    if (x.inverse) {
      const a = 10 * s
      const groups = rodGroups(x.k, x.m)
      return [
        { ...t.say('num.mul.tens.step.unit', { T: a, m: s }), ...withScene(looseTens(s)) },
        factStep(
          t.say('num.mul.tens.step.inverse-fact', {
            eq: E.eq(E.divide(E.num(s), E.num(x.k)), E.num(x.m)),
            check: E.eq(E.mul(E.num(x.m), E.num(x.k)), E.num(s)),
            s,
            k: x.k,
            m: x.m,
          }),
          { a: x.m, b: x.k, missing: 'a' },
        ),
        {
          ...t.say('num.mul.tens.step.tens', { s: x.m, p: 10 * x.m }),
          ...withScene(groups),
        },
        result,
      ]
    }
    const [a, b] = x.tensFirst ? [x.m, x.k] : [x.k, x.m]
    const groups = rodGroups(x.k, x.m)
    return [
      t.say('num.mul.tens.step.unit', { T: 10 * x.m, m: x.m }),
      {
        ...factStep(
          t.say('num.mul.tens.step.fact', {
            eq: E.eq(E.mul(E.num(a), E.num(b)), E.num(s)),
            order: x.tensFirst ? 'tens' : 'ones',
            k: x.k,
            m: x.m,
            s,
          }),
          { a, b, missing: 'none' },
        ),
        ...withScene(groups),
      },
      { ...t.say('num.mul.tens.step.tens', { s, p: 10 * s }), scene: bundled(s) },
      result,
    ]
  },
  hints(x, t): Said[] {
    if (x.inverse) {
      const s = x.k * x.m
      return [
        t.say('num.mul.tens.hint.how-many', { a: 10 * s }),
        t.say('num.mul.tens.hint.fact', { fact: E.divide(E.num(s), E.num(x.k)) }),
      ]
    }
    const [a, b] = x.tensFirst ? [x.m, x.k] : [x.k, x.m]
    return [
      t.say('num.mul.tens.hint.unit', { T: 10 * x.m, m: x.m }),
      t.say('num.mul.tens.hint.fact', { fact: E.mul(E.num(a), E.num(b)) }),
    ]
  },
  feedback(tag, x, t) {
    if (tag !== 'num.mul.tens.wrong-zeros') return undefined
    const s = x.k * x.m
    return x.inverse
      ? t.say('num.mul.tens.feedback.zeros-inverse', { a: 10 * s, s, k: x.k })
      : t.say('num.mul.tens.feedback.zeros', { s })
  },
})
