/**
 * Tonnes and milligrams (`qty.mass.tonnes`): t ↔ kg, g ↔ mg, mixed amounts, a truck with crates; kg
 * → mg and t → g (two steps) as an extended level.
 */
import { defineGenerator } from '@openmathesis/pack-sdk'
import { BASE } from './quantity.ts'
import {
  checkStage,
  convertFrom,
  names,
  type QtyData,
  type QtyLevel,
  shared,
  type StageRule,
  stepInt,
} from './common.ts'

const TONNES_RULES: readonly StageRule[] = [
  { forms: ['convert'], pairs: ['t-kg'], maxBig: 40 },
  { forms: ['convert'], pairs: ['g-mg', 't-kg'], maxBig: 40 },
  { forms: ['mixed', 'truck', 'split'], pairs: ['t-kg', 'g-mg'], maxBig: 40 },
  { forms: ['convert'], pairs: ['kg-mg', 't-g'], maxBig: 20 },
]

const LOADS = [6, 8, 10, 12, 15, 16, 18, 20, 24, 25] as const
const CRATES = [100, 200, 250, 400, 500, 800, 1000] as const

export const qtyMassTonnesGenerator = defineGenerator({
  id: 'qty.mass.tonnes.basic',
  skill: 'qty.mass.tonnes',
  levels: [
    {
      b: -1.2,
      stage: 0,
      names: names('t und kg', 't et kg', 't e kg', 't and kg', 't e kg'),
    },
    {
      b: -0.4,
      stage: 1,
      names: names('g und mg', 'g et mg', 'g e mg', 'g and mg', 'g e mg'),
    },
    {
      b: 0.5,
      stage: 2,
      names: names(
        'Zwei Einheiten zusammen, Lastwagen',
        'Deux unités ensemble, camion',
        'Due unità insieme, camion',
        'Two units together, a truck',
        'Duas unitads ensemen, camiun',
      ),
    },
    {
      b: 1.3,
      stage: 3,
      extended: true,
      names: names(
        'Zwei Schritte: kg in mg',
        'Deux pas : kg en mg',
        'Due passi: kg in mg',
        'Two steps: kg to mg',
        'Dus pass: kg en mg',
      ),
    },
  ] satisfies QtyLevel[],
  generate(level, rng): QtyData {
    switch (level.stage) {
      case 0:
        return convertFrom(rng, rng.int(1, 40), 't', 'kg')
      case 1:
        return rng.chance(0.7)
          ? convertFrom(rng, rng.int(1, 20), 'g', 'mg')
          : convertFrom(rng, rng.int(1, 40), 't', 'kg')
      case 2: {
        const r = rng.int(0, 2)
        if (r === 0) {
          const crates = CRATES.filter((c) => c > 0)
          const load = rng.pick(LOADS)
          const crate = rng.pick(crates.filter((c) => (load * 1000) % c === 0))
          return { form: 'truck', load, crate }
        }
        const tonnes = rng.chance(0.6)
        const [b, s] = tonnes ? (['t', 'kg'] as const) : (['g', 'mg'] as const)
        const a = rng.int(1, tonnes ? 39 : 9)
        const rest = rng.chance(0.75) ? stepInt(rng, 50, 950, 50) : stepInt(rng, 10, 90, 10)
        const base = a * BASE[b] + rest * BASE[s]
        return r === 1
          ? { form: 'mixed', base, big: b, small: s, to: s }
          : { form: 'split', base, big: b, small: s }
      }
      default: {
        const [b, s] = rng.chance(0.5) ? (['kg', 'mg'] as const) : (['t', 'g'] as const)
        return convertFrom(rng, rng.int(1, 20), b, s)
      }
    }
  },
  check(d, level) {
    const problems = checkStage(d, TONNES_RULES[level.stage])
    if (
      d.form === 'truck' &&
      (!(LOADS as readonly number[]).includes(d.load) ||
        !(CRATES as readonly number[]).includes(d.crate) ||
        (d.load * 1000) % d.crate !== 0)
    )
      problems.push('the crates must fill the load exactly')
    return problems
  },
  ...shared('qty.mass.tonnes'),
})
