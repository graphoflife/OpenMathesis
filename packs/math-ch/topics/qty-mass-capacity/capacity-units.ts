/**
 * Capacity units (`qty.capacity.units`): l ↔ dl, then ml and cl, then mixed amounts, then glasses
 * from a bottle and amounts split into l and dl or cl; "what holds about …?" early.
 */
import { R } from '@openmathesis/core'
import { defineGenerator } from '@openmathesis/pack-sdk'
import { BASE } from './quantity.ts'
import {
  benchmark,
  checkStage,
  convertFrom,
  isWhole,
  names,
  numericAnswer,
  type QtyData,
  type QtyLevel,
  shared,
  type StageRule,
  stepInt,
} from './common.ts'

const CAPACITY_RULES: readonly StageRule[] = [
  { forms: ['convert', 'benchmark'], pairs: ['l-dl'], maxBig: 20 },
  {
    forms: ['convert', 'benchmark'],
    pairs: ['l-ml', 'l-cl', 'dl-ml', 'dl-cl', 'cl-ml'],
    maxBig: 20,
  },
  { forms: ['mixed'], pairs: ['l-dl', 'l-cl', 'l-ml', 'dl-ml', 'dl-cl'], maxBig: 10 },
  { forms: ['glasses', 'split'], pairs: ['l-dl', 'l-cl'], maxBig: 10 },
]

const CAPACITY_PAIRS_1 = [
  ['l', 'ml', 9],
  ['l', 'cl', 9],
  ['dl', 'ml', 9],
  ['dl', 'cl', 9],
  ['cl', 'ml', 20],
] as const

export const qtyCapacityUnitsGenerator = defineGenerator({
  id: 'qty.capacity.units.basic',
  skill: 'qty.capacity.units',
  levels: [
    {
      b: -1.2,
      stage: 0,
      names: names('l und dl', 'l et dl', 'l e dl', 'l and dl', 'l e dl'),
    },
    {
      b: -0.4,
      stage: 1,
      names: names(
        'Mit cl und ml',
        'Avec cl et ml',
        'Con cl e ml',
        'With cl and ml',
        'Cun cl e ml',
      ),
    },
    {
      b: 0.4,
      stage: 2,
      names: names(
        'Zwei Einheiten zusammen',
        'Deux unités ensemble',
        'Due unità insieme',
        'Two units together',
        'Duas unitads ensemen',
      ),
    },
    {
      b: 1.1,
      stage: 3,
      names: names(
        'Gläser füllen, aufteilen',
        'Remplir des verres, décomposer',
        'Riempire bicchieri, scomporre',
        'Filling glasses, splitting amounts',
        'Emplenir magiels, divider',
      ),
    },
  ] satisfies QtyLevel[],
  generate(level, rng): QtyData {
    switch (level.stage) {
      case 0:
        return rng.chance(0.2)
          ? benchmark(rng, 'capacity')
          : convertFrom(rng, rng.int(1, 20), 'l', 'dl')
      case 1: {
        if (rng.chance(0.2)) return benchmark(rng, 'capacity')
        const [b, s, max] = rng.pick(CAPACITY_PAIRS_1)
        return convertFrom(rng, rng.int(1, max), b, s)
      }
      case 2: {
        const pair = rng.pick([
          ['l', 'dl', 1, 9, 1],
          ['l', 'cl', 5, 95, 5],
          ['l', 'ml', 50, 950, 50],
          ['dl', 'ml', 10, 90, 10],
          ['dl', 'cl', 1, 9, 1],
        ] as const)
        const [b, s, lo, hi, step] = pair
        const a = rng.int(1, b === 'l' && s !== 'dl' ? 5 : 9)
        return {
          form: 'mixed',
          base: a * BASE[b] + stepInt(rng, lo, hi, step) * BASE[s],
          big: b,
          small: s,
          to: s,
        }
      }
      default: {
        if (rng.chance(0.5)) {
          const unit = rng.chance(0.5) ? 'dl' : 'ml'
          const glass = unit === 'dl' ? rng.pick([1, 2, 5]) : rng.pick([200, 250, 500])
          return { form: 'glasses', bottle: rng.int(1, 3), glass, unit }
        }
        if (rng.chance(0.5)) {
          const dl = rng.int(1, 9) * 10 + rng.int(1, 9)
          return { form: 'split', base: dl * BASE.dl, big: 'l', small: 'dl' }
        }
        const cl = rng.int(1, 4) * 100 + stepInt(rng, 5, 95, 5)
        return { form: 'split', base: cl * BASE.cl, big: 'l', small: 'cl' }
      }
    }
  },
  check(d, level) {
    const problems = checkStage(d, CAPACITY_RULES[level.stage])
    if (
      d.form === 'glasses' &&
      (d.bottle < 1 || d.bottle > 3 || !isWhole(R.toNumber(numericAnswer(d)!)))
    )
      problems.push('glasses must come out even')
    return problems
  },
  ...shared('qty.capacity.units'),
})
