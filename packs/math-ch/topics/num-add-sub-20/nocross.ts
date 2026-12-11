/**
 * Adding and subtracting within the second ten (`num.add20.nocross`,
 * `num.sub20.nocross`; theory.md sections 1 and 3, stage 4): the fact of the
 * first ten is reused and the ten stays (3 + 4 = 7, so 13 + 4 = 17). The
 * explanation opens into that fact (`sub` → `num.addsub10.basic`).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { AddSub10Data } from './addsub10.ts'
import { frame, reversedTeen } from './common.ts'

/** `frame`: with the twenty-frame; `analogy`: the fact of the first ten is given first; `calc`: bare. */
type Form = 'frame' | 'analogy' | 'calc'

const MIXED_NAMES = localized(
  'Gemischt, ohne Bild',
  'Mélangé, sans image',
  'Misti, senza immagine',
  'Mixed, without a picture',
  'Maschadà, senza maletg',
)
const TEEN_NAMES = localized(
  'Im zweiten Zehner',
  'Dans la deuxième dizaine',
  'Nella seconda decina',
  'In the second ten',
  'En la segunda diesch',
)

interface NoCrossLevel extends LevelDef {
  readonly stage: 'ten' | 'teen' | 'mixed'
}

const pickForm = (rng: Rng, stage: NoCrossLevel['stage']): Form =>
  stage === 'mixed' ? 'calc' : stage === 'teen' && rng.chance(0.4) ? 'analogy' : 'frame'

const formFits = (form: Form, stage: NoCrossLevel['stage']) =>
  stage === 'mixed' ? form === 'calc' : form === 'frame' || (stage === 'teen' && form === 'analogy')

// Adding -------------------------------------------------------------------------------

/** a + b, one addend from 10 to 18 and the other from 1 to 9, the ones not crossing ten. */
export interface Add20NoCrossData {
  readonly a: number
  readonly b: number
  readonly form: Form
}

const ADD_LEVELS: readonly NoCrossLevel[] = [
  {
    b: -1,
    stage: 'ten',
    names: localized(
      'Zehn plus Einer',
      'Dix plus des unités',
      'Dieci più unità',
      'Ten plus ones',
      'Diesch plus unitads',
    ),
  },
  { b: -0.2, stage: 'teen', names: TEEN_NAMES },
  { b: 0.6, stage: 'mixed', names: MIXED_NAMES },
]

function addParts(d: { a: number; b: number }) {
  const big = Math.max(d.a, d.b)
  const small = Math.min(d.a, d.b)
  return { big, small, u: big - 10, sum: d.a + d.b }
}

export const add20NoCrossGenerator = defineGenerator({
  id: 'num.add20.nocross.basic',
  skill: 'num.add20.nocross',
  levels: ADD_LEVELS,
  generate(level, rng): Add20NoCrossData {
    const form = pickForm(rng, level.stage)
    if (level.stage === 'ten' || (level.stage === 'mixed' && rng.chance(0.2))) {
      const u = rng.int(1, 9)
      return rng.chance(0.3) ? { a: u, b: 10, form } : { a: 10, b: u, form }
    }
    const sum = rng.int(12, 19)
    const u = rng.int(1, sum - 11)
    const teen = 10 + u
    const small = sum - teen
    // The small addend first only in the mixed level (Tauschaufgabe).
    return level.stage === 'mixed' && rng.chance(0.3)
      ? { a: small, b: teen, form }
      : { a: teen, b: small, form }
  },
  check(d, level) {
    const problems: string[] = []
    const { big, small, u, sum } = addParts(d)
    if (big < 10 || big > 18 || small < 1 || small > 9 || u + small > 9 || sum > 19)
      problems.push('one teen addend, the other 1–9, no crossing')
    if (level.stage === 'ten' && big !== 10) problems.push('10 + u')
    if (level.stage === 'teen' && (big === 10 || d.a < d.b)) problems.push('teen number first')
    if (!formFits(d.form, level.stage)) problems.push('form')
    if (d.form === 'analogy' && big === 10) problems.push('analogy needs a teen number')
    return problems
  },
  fact: (d) => `${Math.min(d.a, d.b)}+${Math.max(d.a, d.b)}`,
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs(d) {
    const sum = d.a + d.b
    const reversed = reversedTeen(sum)
    return distinctBugs(numberValue(sum), [
      { tag: 'num.addsub10.count-includes-start', answer: numberValue(sum - 1) },
      reversed === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(reversed) },
    ])
  },
  render(d, t) {
    const expr = E.add(E.num(d.a), E.num(d.b))
    const { big, small, u } = addParts(d)
    if (d.form === 'analogy') {
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(E.add(E.num(u), E.num(small)), E.num(u + small)),
          expr,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr }),
      ...(d.form === 'frame'
        ? {
            scenes: [
              frame([
                [big, 'a'],
                [small, 'b'],
              ]),
            ],
          }
        : {}),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const { big, small, u, sum } = addParts(d)
    const steps: Step[] = []
    if (d.a < d.b) {
      steps.push(
        t.say('num.addsub10.step.swap', {
          eq: E.eq(E.add(E.num(d.a), E.num(d.b)), E.add(E.num(big), E.num(small))),
        }),
      )
    }
    const picture = frame([
      [big, 'a'],
      [small, 'b'],
    ])
    if (big === 10) {
      steps.push({
        ...t.say('num.add20.nocross.step.ten', {
          u: small,
          eq: E.eq(E.add(E.num(10), E.num(small)), E.num(sum)),
        }),
        scene: picture,
      })
      return steps
    }
    const ones: AddSub10Data = { a: u, b: small, op: 'add' }
    steps.push(
      {
        ...t.say('num.add20.nocross.step.ones', {
          eq: E.eq(E.add(E.num(u), E.num(small)), E.num(u + small)),
        }),
        uses: 'num.addsub10',
        sub: { skill: 'num.addsub10', generator: 'num.addsub10.basic', data: ones },
      },
      {
        ...t.say('num.add20.nocross.step.ten-stays', {
          eq: E.eq(E.add(E.num(big), E.num(small)), E.num(sum)),
        }),
        scene: picture,
      },
    )
    return steps
  },
  hints(d, t) {
    const { big, small, u } = addParts(d)
    if (big === 10) {
      return [
        t.say('num.add20.nocross.hint.full'),
        t.say('num.add20.nocross.hint.teen', { u: small }),
      ]
    }
    return [
      t.say('num.add20.nocross.hint.ten'),
      t.say('num.add20.nocross.hint.ones', { expr: E.add(E.num(u), E.num(small)) }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-on')
      case 'num.count20.teen-digits-reversed':
        return t.say('num.add20.cross.feedback.digits-reversed', { ones: d.a + d.b - 10 })
      default:
        return undefined
    }
  },
})

// Subtracting --------------------------------------------------------------------------

/** a − b with a from 11 to 19 and no crossing: 17 − 3, 17 − 7, 17 − 10, 17 − 12. */
export interface Sub20NoCrossData {
  readonly a: number
  readonly b: number
  readonly form: Form
}

const SUB_LEVELS: readonly NoCrossLevel[] = [
  {
    b: -1,
    stage: 'ten',
    names: localized(
      'Bis zum Zehner, Zehner weg',
      'Jusqu’à la dizaine, enlever la dizaine',
      'Fino alla decina, togliere la decina',
      'Down to ten, take the ten away',
      'Fin la diesch, prender davent la diesch',
    ),
  },
  { b: -0.2, stage: 'teen', names: TEEN_NAMES },
  { b: 0.6, stage: 'mixed', names: MIXED_NAMES },
]

/** Which kind of no-crossing subtraction: 17 − 3, 17 − 7 (all ones), 17 − 10, 17 − 12. */
function subKind(d: { a: number; b: number }) {
  const u = d.a - 10
  if (d.b === 10) return 'ten' as const
  if (d.b > 10) return 'teens' as const
  return d.b === u ? ('all-ones' as const) : ('ones' as const)
}

export const sub20NoCrossGenerator = defineGenerator({
  id: 'num.sub20.nocross.basic',
  skill: 'num.sub20.nocross',
  levels: SUB_LEVELS,
  generate(level, rng): Sub20NoCrossData {
    const form = pickForm(rng, level.stage)
    switch (level.stage) {
      case 'ten': {
        const u = rng.int(1, 9)
        return { a: 10 + u, b: rng.chance(0.5) ? u : 10, form }
      }
      case 'teen': {
        const u = rng.int(2, 9)
        return { a: 10 + u, b: rng.int(1, u - 1), form }
      }
      case 'mixed': {
        const u = rng.int(2, 9)
        const v = rng.int(1, u - 1)
        const kind = rng.weighted([
          ['ones', 5],
          ['all-ones', 1],
          ['ten', 1],
          ['teens', 2],
        ] as const)
        const b = kind === 'ones' ? v : kind === 'all-ones' ? u : kind === 'ten' ? 10 : 10 + v
        return { a: 10 + u, b, form }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const u = d.a - 10
    const kind = subKind(d)
    if (u < 1 || u > 9 || d.b < 1 || (d.b < 10 && d.b > u) || (d.b > 10 && d.b - 10 >= u))
      problems.push('a from 11 to 19, no crossing')
    if (level.stage === 'ten' && kind !== 'ten' && kind !== 'all-ones') problems.push('stage ten')
    if (level.stage === 'teen' && kind !== 'ones') problems.push('stage teen')
    if (!formFits(d.form, level.stage)) problems.push('form')
    return problems
  },
  fact: (d) => `${d.a}-${d.b}`,
  answer: (d) => ({ kind: 'number', value: rat(d.a - d.b) }),
  bugs(d) {
    const x = d.a - d.b
    const reversed = reversedTeen(x)
    return distinctBugs(numberValue(x), [
      { tag: 'num.addsub10.count-includes-start', answer: numberValue(x + 1) },
      { tag: 'num.addsub10.adds-in-subtraction', answer: numberValue(d.a + d.b) },
      reversed === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(reversed) },
    ])
  },
  render(d, t) {
    const expr = E.sub(E.num(d.a), E.num(d.b))
    const u = d.a - 10
    if (d.form === 'analogy') {
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(E.sub(E.num(u), E.num(d.b)), E.num(u - d.b)),
          expr,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr }),
      ...(d.form === 'frame' ? { scenes: [subPicture(d)] } : {}),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const u = d.a - 10
    const x = d.a - d.b
    const eq = E.eq(E.sub(E.num(d.a), E.num(d.b)), E.num(x))
    switch (subKind(d)) {
      case 'ten':
        return [{ ...t.say('num.sub20.nocross.step.minus-ten', { eq }), scene: subPicture(d) }]
      case 'all-ones':
        return [{ ...t.say('num.sub20.nocross.step.all-ones', { u, eq }), scene: subPicture(d) }]
      case 'ones': {
        const ones: AddSub10Data = { a: u, b: d.b, op: 'sub' }
        return [
          {
            ...t.say('num.add20.nocross.step.ones', {
              eq: E.eq(E.sub(E.num(u), E.num(d.b)), E.num(u - d.b)),
            }),
            uses: 'num.addsub10',
            sub: { skill: 'num.addsub10', generator: 'num.addsub10.basic', data: ones },
          },
          { ...t.say('num.add20.nocross.step.ten-stays', { eq }), scene: subPicture(d) },
        ]
      }
      case 'teens': {
        const v = d.b - 10
        const ones: AddSub10Data = { a: u, b: v, op: 'sub' }
        return [
          t.say('num.sub20.nocross.step.ten-first', {
            eq: E.eq(E.sub(E.num(d.a), E.num(10)), E.num(u)),
          }),
          {
            ...t.say('num.sub20.nocross.step.then', {
              v,
              eq: E.eq(E.sub(E.num(u), E.num(v)), E.num(x)),
              result: eq,
            }),
            uses: 'num.addsub10',
            sub: { skill: 'num.addsub10', generator: 'num.addsub10.basic', data: ones },
          },
        ]
      }
    }
  },
  hints(d, t) {
    const u = d.a - 10
    switch (subKind(d)) {
      case 'ten':
        return [
          t.say('num.sub20.nocross.hint.minus-ten'),
          t.say('num.sub20.nocross.hint.ones-left', { a: d.a }),
        ]
      case 'teens':
        return [
          t.say('num.sub20.nocross.hint.minus-ten'),
          t.say('num.sub20.nocross.hint.then', { expr: E.sub(E.num(u), E.num(d.b - 10)) }),
        ]
      default:
        return [
          t.say('num.add20.nocross.hint.ten'),
          t.say('num.add20.nocross.hint.ones', { expr: E.sub(E.num(u), E.num(d.b)) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-back')
      case 'num.addsub10.adds-in-subtraction':
        return t.say('num.addsub10.feedback.adds', { b: d.b })
      case 'num.count20.teen-digits-reversed':
        return t.say('num.add20.cross.feedback.digits-reversed', { ones: d.a - d.b - 10 })
      default:
        return undefined
    }
  },
})

/** 17 − 3: 17 counters, the last 3 crossed out; 17 − 10 and 17 − 12: the ten and the ones in two tones. */
function subPicture(d: { a: number; b: number }) {
  return d.b >= 10
    ? frame([
        [10, 'a'],
        [d.a - 10, 'b'],
      ])
    : frame([[d.a, 'a']], d.b)
}
