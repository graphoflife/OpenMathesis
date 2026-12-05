/**
 * qty.speed.convert (theory.md sections 3–7): km/h ↔ m/s with the factor 3.6. Level 0 m/s → km/h with
 * whole results, level 1 km/h → m/s from multiples of 3.6, level 2 both ways with one decimal,
 * level 3 a time over a distance (100 m in 12.5 s) to m/s and then km/h, level 4 (extended) an
 * animal in km/h against a vehicle in m/s (a choice).
 */
import { E, R, rat, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { dec, K, qty, unitText, upTo } from './common.ts'

const S = `${K}.convert`
const FACTOR = rat(18, 5)

export type ConvertForm = 'ms-kmh' | 'kmh-ms' | 'run' | 'compare'
export type Mover = 'run' | 'swim' | 'bike'
export type Animal = 'cheetah' | 'horse' | 'hare' | 'ostrich'
export type Vehicle = 'car' | 'train'

export interface ConvertData {
  readonly form: ConvertForm
  /** The given speed: m/s for ms-kmh, km/h for kmh-ms and for the animal of a comparison. */
  readonly x: number
  /** run: distance in m and time in s. */
  readonly d?: number
  readonly sec?: number
  readonly mover?: Mover
  /** compare: the animal (x km/h) and the vehicle (ms m/s). */
  readonly animal?: Animal
  readonly vehicle?: Vehicle
  readonly ms?: number
}

interface ConvertLevel extends LevelDef {
  readonly forms: readonly ConvertForm[]
}

const range = (a: number, b: number, step = 1) =>
  Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step)

/** m/s with whole km/h: multiples of 2.5 (2.5 m/s = 9 km/h). */
const MS_WHOLE = range(1, 20).map((k) => k * 2.5)
/** km/h that are multiples of 3.6 with whole m/s: multiples of 18. */
const KMH_WHOLE = range(18, 288, 18)
/** m/s with one decimal in km/h (7 m/s = 25.2 km/h) or halves (2.5 m/s = 9 km/h). */
const MS_DECIMAL = [
  ...range(1, 40).filter((x) => x % 5 !== 0),
  ...range(1, 39, 2).map((x) => x + 0.5),
].filter((x) => upTo(R.mul(dec(x), FACTOR), 1))
/** km/h with m/s in halves (27 km/h = 7.5 m/s) or with a decimal km/h (43.2 km/h = 12 m/s). */
const KMH_DECIMAL = [
  ...range(9, 171, 18),
  ...range(1, 40)
    .map((k) => R.toNumber(R.mul(rat(k), FACTOR)))
    .filter((x) => !Number.isInteger(x)),
]

/** Movers of the run items: distances in m and speeds in m/s. */
const MOVERS: Readonly<Record<Mover, { d: readonly number[]; v: readonly number[] }>> = {
  run: { d: [60, 80, 100, 200, 400, 800], v: [4, 5, 6, 8] },
  swim: { d: [50, 100, 200], v: [1.25, 2, 2.5] },
  bike: { d: [100, 200, 500, 1000], v: [5, 8, 10, 12.5] },
}

/** Top speeds in km/h, rounded (as examples). */
const ANIMALS: Readonly<Record<Animal, readonly number[]>> = {
  cheetah: [90, 108],
  horse: [54, 72],
  hare: [54, 72],
  ostrich: [54, 72],
}

const LEVELS: readonly ConvertLevel[] = [
  {
    b: -1.2,
    forms: ['ms-kmh'],
    names: localized(
      'm/s in km/h, ganze Zahlen',
      'm/s en km/h, nombres entiers',
      'm/s in km/h, numeri interi',
      'm/s to km/h, whole numbers',
      'm/s en km/h, dumbers entirs',
    ),
  },
  {
    b: -0.4,
    forms: ['kmh-ms'],
    names: localized(
      'km/h in m/s, Vielfache von 3.6',
      'km/h en m/s, multiples de 3,6',
      'km/h in m/s, multipli di 3,6',
      'km/h to m/s, multiples of 3.6',
      'km/h en m/s, multipels da 3.6',
    ),
  },
  {
    b: 0.4,
    forms: ['ms-kmh', 'kmh-ms'],
    names: localized(
      'In beide Richtungen, mit Dezimalzahlen',
      'Dans les deux sens, avec des nombres décimaux',
      'Nei due sensi, con numeri decimali',
      'Both ways, with decimals',
      'En omaduas direcziuns, cun dumbers decimals',
    ),
  },
  {
    b: 1.1,
    forms: ['run'],
    names: localized(
      'Aus Strecke und Zeit in km/h',
      'De la distance et du temps en km/h',
      'Da distanza e tempo in km/h',
      'From distance and time to km/h',
      'Ord distanza e temp en km/h',
    ),
  },
  {
    b: 1.5,
    forms: ['compare'],
    extended: true,
    names: localized(
      'Tier und Fahrzeug vergleichen',
      'Comparer un animal et un véhicule',
      'Confrontare un animale e un veicolo',
      'Comparing an animal and a vehicle',
      'Cumparegliar in animal ed in vehichel',
    ),
  },
]

/** All run items: distance, time and speed with a time of at most one decimal. */
const RUNS = (Object.keys(MOVERS) as Mover[]).flatMap((mover) =>
  MOVERS[mover].d.flatMap((d) =>
    MOVERS[mover].v
      .filter((v) => upTo(R.div(rat(d), dec(v)), 1))
      .map((v) => ({ mover, d, sec: R.toNumber(R.div(rat(d), dec(v))) })),
  ),
)

/** The speed in m/s of a run item. */
const runSpeed = (d: ConvertData): Rational => R.div(rat(d.d!), dec(d.sec!))

/** Choice index: 0 the animal is faster, 1 the vehicle, 2 the same. */
function faster(kmh: Rational, ms: Rational): number {
  const c = R.compare(kmh, R.mul(ms, FACTOR))
  return c > 0 ? 0 : c < 0 ? 1 : 2
}

/** The answer of a number item. */
function value(d: ConvertData): Rational {
  if (d.form === 'ms-kmh') return R.mul(dec(d.x), FACTOR)
  if (d.form === 'kmh-ms') return R.div(dec(d.x), FACTOR)
  return R.mul(runSpeed(d), FACTOR)
}

export const convertGenerator = defineGenerator({
  id: 'qty.speed.convert.basic',
  skill: 'qty.speed.convert',
  levels: LEVELS,
  generate(level, rng): ConvertData {
    const form = rng.pick(level.forms)
    const decimals = level.forms.length > 1
    switch (form) {
      case 'ms-kmh':
        return { form, x: rng.pick(decimals ? MS_DECIMAL : MS_WHOLE) }
      case 'kmh-ms':
        return { form, x: rng.pick(decimals ? KMH_DECIMAL : KMH_WHOLE) }
      case 'run': {
        const { mover, d, sec } = rng.pick(RUNS)
        return { form, x: 0, mover, d, sec }
      }
      case 'compare': {
        const animal = rng.pick(Object.keys(ANIMALS) as Animal[])
        const x = rng.pick(ANIMALS[animal])
        const vehicle: Vehicle = x >= 90 && rng.chance(0.5) ? 'train' : 'car'
        const ms = x / 3.6 + rng.pick([-3, -2, -1, 0, 1, 2, 3])
        return { form, x, animal, vehicle, ms: Math.round(ms) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('item form not in the level')
    const decimals = level.forms.length > 1
    if (d.form === 'ms-kmh' && !(decimals ? MS_DECIMAL : MS_WHOLE).includes(d.x))
      problems.push('m/s value not in the level')
    if (d.form === 'kmh-ms' && !(decimals ? KMH_DECIMAL : KMH_WHOLE).includes(d.x))
      problems.push('km/h value not in the level')
    if (d.form === 'run' && !RUNS.some((r) => r.d === d.d && r.sec === d.sec))
      problems.push('distance and time not in the list')
    if (d.form === 'compare' && (!d.animal || !d.vehicle || !d.ms || d.ms < 10 || d.ms > 33))
      problems.push('comparison needs an animal and a vehicle at 10–33 m/s')
    if (d.form !== 'compare' && !upTo(value(d), 1))
      problems.push('result needs one decimal at most')
    return problems
  },
  answer(d) {
    if (d.form === 'compare')
      return { kind: 'choice', count: 3, correct: faster(rat(d.x), rat(d.ms!)) }
    return { kind: 'number', value: value(d) }
  },
  bugs(d) {
    const bug = (name: string, r: Rational): BugDef | undefined =>
      upTo(r, 3) ? { tag: `${S}.${name}`, answer: numberValue(r) } : undefined
    if (d.form === 'compare') {
      // Dividing the m/s by 3.6 makes the vehicle look slower.
      const correct = faster(rat(d.x), rat(d.ms!))
      const wrong = faster(rat(d.x), R.div(rat(d.ms!), R.mul(FACTOR, FACTOR)))
      return wrong !== correct
        ? [{ tag: `${S}.wrong-direction`, answer: { kind: 'choice', index: wrong } }]
        : []
    }
    if (d.form === 'kmh-ms') {
      const x = dec(d.x)
      return distinctBugs(numberValue(value(d)), [
        bug('wrong-direction', R.mul(x, FACTOR)),
        bug('by-60', R.div(x, rat(60))),
        bug('length-only', R.mul(x, rat(1000))),
      ])
    }
    // m/s to km/h (a run item: from its speed in m/s).
    const x = d.form === 'run' ? runSpeed(d) : dec(d.x)
    return distinctBugs(numberValue(value(d)), [
      bug('wrong-direction', R.div(x, FACTOR)),
      bug('by-60', R.mul(x, rat(60))),
      bug('length-only', R.div(x, rat(1000))),
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'ms-kmh':
        return {
          ...t.say(`${S}.prompt.ms-kmh`, { x: qty(t, 'ms', d.x) }),
          input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, 'kmh') } },
        }
      case 'kmh-ms':
        return {
          ...t.say(`${S}.prompt.kmh-ms`, { x: qty(t, 'kmh', d.x) }),
          input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, 'ms') } },
        }
      case 'run':
        return {
          ...t.say(`${S}.prompt.run`, {
            mover: d.mover!,
            d: qty(t, 'm', d.d!),
            sec: qty(t, 's', d.sec!),
          }),
          input: { kind: 'number', keypad: 'decimal', unit: { text: unitText(t, 'kmh') } },
        }
      case 'compare':
        return {
          ...t.say(`${S}.prompt.compare`, {
            animal: d.animal!,
            vehicle: d.vehicle!,
            x: qty(t, 'kmh', d.x),
            ms: qty(t, 'ms', d.ms!),
          }),
          input: {
            kind: 'choice',
            options: [
              t.msg(`${S}.option.animal`, { animal: d.animal! }),
              t.msg(`${S}.option.vehicle`, { vehicle: d.vehicle! }),
              t.msg(`${S}.option.same`),
            ],
          },
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    if (d.form === 'run') {
      const v = runSpeed(d)
      steps.push({
        ...t.say(`${S}.step.run`, {
          eq: E.eq(E.divide(E.num(d.d!), E.num(dec(d.sec!))), E.num(v)),
          v: qty(t, 'ms', v),
        }),
        uses: 'dec.div',
      })
      steps.push(...toKmh(t, v))
      return steps
    }
    if (d.form === 'ms-kmh') return toKmh(t, dec(d.x))
    if (d.form === 'kmh-ms') {
      const r = value(d)
      return [
        t.say(`${S}.step.factor`),
        t.say(`${S}.step.check-smaller`),
        t.say(`${S}.step.divide`, {
          eq: E.eq(E.divide(E.num(dec(d.x)), E.num(FACTOR)), E.num(r)),
          v: qty(t, 'ms', r),
        }),
      ]
    }
    // Compare: the vehicle in km/h.
    const kmh = R.mul(rat(d.ms!), FACTOR)
    const result = faster(rat(d.x), rat(d.ms!))
    return [
      t.say(`${S}.step.same-unit`),
      t.say(`${S}.step.multiply`, {
        eq: E.eq(E.mul(E.num(d.ms!), E.num(FACTOR)), E.num(kmh)),
        v: qty(t, 'kmh', kmh),
      }),
      t.say(`${S}.step.compare-${result === 0 ? 'animal' : result === 1 ? 'vehicle' : 'same'}`, {
        animal: d.animal!,
        vehicle: d.vehicle!,
        x: qty(t, 'kmh', d.x),
        v: qty(t, 'kmh', kmh),
      }),
    ]
  },
  hints(d, t) {
    const toMs = d.form === 'kmh-ms'
    return [
      t.say(`${S}.hint.factor`),
      d.form === 'run'
        ? t.say(`${S}.hint.run`)
        : t.say(toMs ? `${S}.hint.smaller` : `${S}.hint.larger`),
    ]
  },
  feedback(tag, d, t) {
    const toMs = d.form === 'kmh-ms'
    if (tag === `${S}.wrong-direction`)
      return t.say(toMs ? `${S}.feedback.wrong-direction-ms` : `${S}.feedback.wrong-direction-kmh`)
    if (tag === `${S}.by-60`) return t.say(`${S}.feedback.by-60`)
    if (tag === `${S}.length-only`) return t.say(`${S}.feedback.length-only`)
    return undefined
  },
})

/** m/s → km/h: the factor 3.6 and the multiplication. */
function toKmh(t: Toolkit, ms: Rational): Step[] {
  const r = R.mul(ms, FACTOR)
  return [
    t.say(`${S}.step.factor`),
    t.say(`${S}.step.multiply`, {
      eq: E.eq(E.mul(E.num(ms), E.num(FACTOR)), E.num(r)),
      v: qty(t, 'kmh', r),
    }),
  ]
}
