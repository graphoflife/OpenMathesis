/**
 * Kilometres (`qty.length.km`): km → m; m → km; 2 km 50 m = 2050 m; 2350 m = 2 km 350 m (compound);
 * stages of a trip.
 */
import { rat, type Rng } from '@openmathesis/core'
import { defineGenerator, type LevelDef, type Step, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  factorEq,
  isWhole,
  joined,
  type Len,
  len,
  type Mixed,
  sayEq,
  sayLen,
  sayMixed,
  total,
  unitText,
} from './length.ts'
import {
  compoundValue,
  convertAnswer,
  type ConvertData,
  convertExplain,
  convertHints,
  convertPrompt,
  correctValue,
  joinedOf,
  withFactor,
} from './common.ts'

export type KmData =
  | ConvertData
  | {
      readonly form: 'story'
      readonly context: 'bike' | 'school' | 'hike'
      /** First stage (km, or km and m) and second stage (m). */
      readonly first: Mixed
      readonly second: Len
    }

type KmStage = 'down' | 'up' | 'mixed' | 'split' | 'story'

interface KmLevel extends LevelDef {
  readonly stage: KmStage
}

const KM_LEVELS: readonly KmLevel[] = [
  {
    b: -1.2,
    stage: 'down',
    names: localized(
      'Kilometer in Meter',
      'Kilomètres en mètres',
      'Chilometri in metri',
      'Kilometres into metres',
      'Kilometers en meters',
    ),
  },
  {
    b: -0.6,
    stage: 'up',
    names: localized(
      'Meter in Kilometer',
      'Mètres en kilomètres',
      'Metri in chilometri',
      'Metres into kilometres',
      'Meters en kilometers',
    ),
  },
  {
    b: 0,
    stage: 'mixed',
    names: localized(
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
      '2 km 50 m = 2050 m',
    ),
  },
  {
    b: 0.6,
    stage: 'split',
    names: localized(
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
      '2350 m = 2 km 350 m',
    ),
  },
  {
    b: 1.2,
    stage: 'story',
    names: localized(
      'Strecken zusammenzählen',
      'Additionner des trajets',
      'Sommare tragitti',
      'Adding stages of a trip',
      'Sumar etappas',
    ),
  },
]

/** Metres below 1000: one, two or three digits. */
const metres = (rng: Rng) =>
  rng.weighted<number>([
    [rng.int(1, 9), 1],
    [10 * rng.int(1, 9), 2],
    [rng.int(101, 999), 2],
    [100 * rng.int(1, 9), 1],
  ])

/** Whole kilometres: 1–20 or tens up to 90. */
const wholeKm = (rng: Rng) => (rng.chance(0.7) ? rng.int(1, 20) : 10 * rng.int(3, 9))

function kmItem(stage: KmStage, rng: Rng): KmData {
  switch (stage) {
    case 'down':
      return { form: 'convert', from: [len(wholeKm(rng), 'km')], to: 'm' }
    case 'up':
      return { form: 'convert', from: [len(1000 * wholeKm(rng), 'm')], to: 'km' }
    case 'mixed':
      return { form: 'convert', from: [len(rng.int(1, 9), 'km'), len(metres(rng), 'm')], to: 'm' }
    case 'split':
      return {
        form: 'split',
        from: len(1000 * rng.int(1, 9) + metres(rng), 'm'),
        into: ['km', 'm'],
      }
    case 'story': {
      const km = rng.int(1, 6)
      const m = rng.chance(0.3) ? 0 : 50 * rng.int(1, 19)
      const first: Mixed = m === 0 ? [len(km, 'km')] : [len(km, 'km'), len(m, 'm')]
      return {
        form: 'story',
        context: rng.pick(['bike', 'school', 'hike'] as const),
        first,
        second: len(50 * rng.int(2, 19), 'm'),
      }
    }
  }
}

const storyTotal = (d: { first: Mixed; second: Len }) => total(d.first) + d.second.mm

export const kmGenerator = defineGenerator({
  id: 'qty.length.km.basic',
  skill: 'qty.length.km',
  levels: KM_LEVELS,
  generate: (level, rng): KmData => kmItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const expected: Record<KmStage, KmData['form']> = {
      down: 'convert',
      up: 'convert',
      mixed: 'convert',
      split: 'split',
      story: 'story',
    }
    if (expected[level.stage] !== d.form) problems.push('form does not fit the level')
    const lens =
      d.form === 'story'
        ? [...d.first, d.second]
        : d.form === 'split'
          ? [d.from]
          : d.form === 'convert'
            ? d.from
            : [...d.from, d.other]
    if (lens.some((l) => l.mm <= 0 || !isWhole(l.mm, l.u) || (l.u !== 'km' && l.u !== 'm')))
      problems.push('whole km and m only')
    const mixed = d.form === 'story' ? d.first : d.form === 'convert' ? d.from : []
    if (mixed.length > 1 && mixed[1]!.mm >= 1_000_000) problems.push('metres below 1000 next to km')
    if (d.form === 'convert' && !isWhole(total(d.from), d.to)) problems.push('result must be whole')
    if (d.form === 'convert' && level.stage === 'mixed' && d.from.length !== 2)
      problems.push('mixed length expected')
    if (d.form === 'story' && storyTotal(d) > 10_000_000) problems.push('trip above 10 km')
    return problems
  },
  answer(d) {
    if (d.form === 'story') return { kind: 'number', value: rat(storyTotal(d), 1000) }
    return convertAnswer(d)
  },
  bugs(d) {
    const hundred = 'qty.length.km.factor-hundred'
    if (d.form === 'story') {
      const correct = numberValue(rat(storyTotal(d), 1000))
      const km = d.first[0]!.mm / 1_000_000
      const m = d.first.length > 1 ? d.first[1]!.mm / 1000 : 0
      const s = d.second.mm / 1000
      return distinctBugs(correct, [
        { tag: hundred, answer: numberValue(km * 100 + m + s) },
        m > 0
          ? { tag: 'qty.length.km.mixed-joined', answer: numberValue(joined(km, m) + s) }
          : undefined,
      ])
    }
    const correct = correctValue(d)
    if (d.form === 'split') {
      const v = d.from.mm / 1000
      return distinctBugs(correct, [
        { tag: hundred, answer: compoundValue([Math.floor(v / 100), v % 100]) },
      ])
    }
    if (d.form === 'convert' && d.from.length === 1) {
      const wrong = withFactor(d.from[0]!, d.to, 100)
      return distinctBugs(correct, [wrong ? { tag: hundred, answer: wrong } : undefined])
    }
    if (d.form === 'convert') {
      const [a, b] = d.from as [Len, Len]
      return distinctBugs(correct, [
        { tag: 'qty.length.km.mixed-joined', answer: numberValue(joinedOf(d.from)) },
        { tag: hundred, answer: numberValue((a.mm / 1_000_000) * 100 + b.mm / 1000) },
      ])
    }
    return []
  },
  render(d, t) {
    if (d.form === 'story')
      return {
        ...t.say(`qty.length.km.story.${d.context}`, {
          a: sayMixed(t, d.first),
          b: sayLen(t, d.second),
        }),
        input: { kind: 'number', keypad: 'digits', unit: { text: unitText(t, 'm') } },
      }
    return convertPrompt(d, t, 'digits')
  },
  explain(d, t) {
    if (d.form !== 'story') return convertExplain(d, t)
    const firstM: Len = { mm: total(d.first), u: 'm' }
    const result: Len = { mm: storyTotal(d), u: 'm' }
    const steps: Step[] = [t.say('qty.length.step.factor', { eq: factorEq(t, 'km', 'm') })]
    steps.push(
      t.say('qty.length.step.part', { eq: sayEq(t, sayMixed(t, d.first), sayLen(t, firstM)) }),
    )
    steps.push(
      t.say('qty.length.step.add', {
        sum: t.say('qty.length.sum', {
          a: sayLen(t, firstM),
          b: sayLen(t, d.second),
          c: sayLen(t, result),
        }),
      }),
    )
    steps.push(t.say('qty.length.km.step.trip', { r: sayLen(t, result) }))
    return steps
  },
  hints(d, t) {
    if (d.form === 'story')
      return [
        t.say('qty.length.km.hint.same-unit'),
        t.say('qty.length.hint.factor', { eq: factorEq(t, 'km', 'm') }),
      ]
    return [t.say('qty.length.km.hint.kilo'), ...convertHints(d, t).slice(1)]
  },
  feedback(tag, d, t) {
    const first = d.form === 'story' ? d.first : d.form === 'split' ? [d.from] : d.from
    if (tag === 'qty.length.km.factor-hundred') return t.say('qty.length.feedback.factor-hundred')
    if (tag === 'qty.length.km.mixed-joined')
      return t.say('qty.length.feedback.km-mixed-joined', {
        a: sayMixed(t, first),
        km: sayLen(t, first[0]!),
        m: sayLen(t, { mm: first[0]!.mm, u: 'm' }),
      })
    return undefined
  },
})
