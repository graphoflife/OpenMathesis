/**
 * Volume units (`qty.volume.units`): neighbouring units; litres with dm³, cm³ and ml; a tank in m³
 * and litres; decimals; two steps, km³ and mm³.
 */
import { R, rat, type Rational, type Rng } from '@openmathesis/core'
import { defineGenerator, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  convert,
  isDown,
  lengthFactor,
  placesOf,
  qtySay,
  scale,
  T,
  type VolumeUnit,
} from './units.ts'
import {
  convertPrompt,
  decimal,
  directionHint,
  fromAnswer,
  hasPair,
  oriented,
  type Pair,
  placed,
  plainSteps,
} from './common.ts'

export interface VolumeData {
  readonly v: Rational
  readonly from: VolumeUnit
  readonly to: VolumeUnit
  /** Asked as a water tank's capacity. */
  readonly tank?: boolean
}

interface VolumeLevel extends LevelDef {
  readonly stage: 0 | 1 | 2 | 3 | 4
}

const CUBES: readonly Pair<VolumeUnit>[] = [
  ['m3', 'dm3'],
  ['dm3', 'cm3'],
]
const LITRES: readonly Pair<VolumeUnit>[] = [
  ['l', 'cm3'],
  ['l', 'ml'],
  ['dm3', 'ml'],
]
const SAME: readonly Pair<VolumeUnit>[] = [
  ['l', 'dm3'],
  ['ml', 'cm3'],
]
const VOLUME_PAIRS: Readonly<Record<VolumeLevel['stage'], readonly Pair<VolumeUnit>[]>> = {
  0: CUBES,
  1: [...LITRES, ...SAME],
  2: [['m3', 'l']],
  3: [...CUBES, ['l', 'ml'], ['m3', 'l']],
  4: [
    ['m3', 'cm3'],
    ['cm3', 'mm3'],
    ['dm3', 'mm3'],
    ['km3', 'm3'],
  ],
}

const VOLUME_LEVELS: readonly VolumeLevel[] = [
  {
    b: -1.2,
    stage: 0,
    names: localized(
      'm³, dm³ und cm³, ganze Zahlen',
      'm³, dm³ et cm³, nombres entiers',
      'm³, dm³ e cm³, numeri interi',
      'm³, dm³ and cm³, whole numbers',
      'm³, dm³ e cm³, dumbers entirs',
    ),
  },
  {
    b: -0.5,
    stage: 1,
    names: localized(
      'Liter, dm³, cm³ und ml',
      'Litres, dm³, cm³ et ml',
      'Litri, dm³, cm³ e ml',
      'Litres, dm³, cm³ and ml',
      'Liters, dm³, cm³ e ml',
    ),
  },
  {
    b: 0.1,
    stage: 2,
    names: localized(
      'Kubikmeter und Liter',
      'Mètres cubes et litres',
      'Metri cubi e litri',
      'Cubic metres and litres',
      'Meters cubics e liters',
    ),
  },
  {
    b: 0.7,
    stage: 3,
    names: localized(
      'Dezimalzahlen',
      'Nombres décimaux',
      'Numeri decimali',
      'Decimals',
      'Dumbers decimals',
    ),
  },
  {
    b: 1.3,
    stage: 4,
    names: localized(
      'Zwei Schritte, km³ und mm³',
      'Deux pas, km³ et mm³',
      'Due passi, km³ e mm³',
      'Two steps, km³ and mm³',
      'Dus pass, km³ e mm³',
    ),
  },
]

/** A litre amount: whole, or with .25, .5 or .75. */
function friendly(rng: Rng, max: number): Rational {
  const whole = rng.int(0, max)
  const quarter = rng.chance(0.5) ? 0 : rng.int(1, 3)
  return whole === 0 && quarter === 0 ? rat(1) : rat(4 * whole + quarter, 4)
}

export const qtyVolumeUnitsGenerator = defineGenerator<VolumeData, VolumeLevel>({
  id: 'qty.volume.units.basic',
  skill: 'qty.volume.units',
  levels: VOLUME_LEVELS,
  generate(level, rng): VolumeData {
    switch (level.stage) {
      case 0: {
        const { from, to } = oriented(rng, CUBES)
        return { from, to, v: placed(rat(rng.int(1, 50)), from, to) }
      }
      case 1: {
        if (rng.chance(0.15)) {
          const { from, to } = oriented(rng, SAME)
          return { from, to, v: rat(rng.int(2, 999)) }
        }
        const { from, to } = oriented(rng, LITRES)
        return { from, to, v: placed(friendly(rng, 12), from, to) }
      }
      case 2: {
        const down = rng.chance(0.6)
        const n = rng.chance(0.7) ? rat(rng.int(1, 30)) : friendly(rng, 9)
        return down
          ? { from: 'm3', to: 'l', v: n, tank: true }
          : { from: 'l', to: 'm3', v: fromAnswer(n, 'l', 'm3') }
      }
      case 3: {
        const { from, to } = oriented(rng, VOLUME_PAIRS[3])
        const n = decimal(rng, rng.chance(0.3) ? 0 : 9, rng.int(1, 3))
        return { from, to, v: placed(n, from, to) }
      }
      case 4: {
        const { from, to } = oriented(rng, VOLUME_PAIRS[4])
        const n = rng.chance(0.6) ? rat(rng.int(1, 9)) : decimal(rng, 9, 1)
        return { from, to, v: placed(n, from, to) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const answer = convert(d.v, d.from, d.to)
    if (!hasPair(VOLUME_PAIRS[level.stage], d.from, d.to))
      problems.push('unit pair not in the level')
    if (level.stage === 0 && !(R.isInteger(d.v) && R.isInteger(answer)))
      problems.push('whole numbers only')
    if (level.stage === 3 && placesOf(d.v) === 0 && placesOf(answer) === 0)
      problems.push('a decimal is expected')
    if (placesOf(d.v) > 3 || placesOf(answer) > 3) problems.push('at most three places')
    if (d.tank && !(d.from === 'm3' && d.to === 'l')) problems.push('the tank goes from m³ to l')
    if (R.sign(answer) <= 0) problems.push('the answer must be positive')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: convert(d.v, d.from, d.to) }),
  bugs(d) {
    const P = 'qty.volume.units'
    const down = isDown(d.from, d.to)
    const f = lengthFactor(d.from, d.to)
    const litre = (d.from === 'l' && d.to === 'cm3') || (d.from === 'ml' && d.to === 'dm3')
    return distinctBugs(numberValue(convert(d.v, d.from, d.to)), [
      f > 1 ? { tag: `${P}.area-factor`, answer: numberValue(scale(d.v, f * f, down)) } : undefined,
      f > 1 ? { tag: `${P}.length-factor`, answer: numberValue(scale(d.v, f, down)) } : undefined,
      litre ? { tag: `${P}.litre-as-cm3`, answer: numberValue(d.v) } : undefined,
    ])
  },
  render(d, t) {
    const key = d.tank ? 'qty.volume.units.prompt.tank' : `${T}.prompt`
    return convertPrompt(t, key, qtySay(t, d.v, d.from), d.to)
  },
  explain: (d, t) => plainSteps(t, d.v, d.from, d.to),
  hints: (d, t) => [t.say('qty.volume.units.hint.factor'), directionHint(t, d.from, d.to)],
  feedback(tag, _d, t) {
    const P = 'qty.volume.units'
    if (tag === `${P}.area-factor` || tag === `${P}.length-factor` || tag === `${P}.litre-as-cm3`)
      return t.say(`${P}.feedback.${tag.slice(P.length + 1)}`)
    return undefined
  },
})
