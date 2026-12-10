/**
 * Mass units (`qty.mass.units`): kg ↔ g, then mixed amounts into g, then g into kg and g (compound
 * answer), then larger numbers; "what weighs about …?" as a choice on the first levels.
 */
import { defineGenerator } from '@openmathesis/pack-sdk'
import { BASE } from './quantity.ts'
import {
  benchmark,
  checkStage,
  convertFrom,
  names,
  type QtyData,
  type QtyLevel,
  shared,
  type StageRule,
  stepInt,
} from './common.ts'

const MASS_RULES: readonly StageRule[] = [
  { forms: ['convert', 'benchmark'], pairs: ['kg-g'], maxBig: 20 },
  { forms: ['mixed', 'benchmark'], pairs: ['kg-g'], maxBig: 10 },
  { forms: ['split', 'mixed'], pairs: ['kg-g'], maxBig: 10 },
  { forms: ['convert', 'mixed', 'split'], pairs: ['kg-g'], maxBig: 100 },
]

export const qtyMassUnitsGenerator = defineGenerator({
  id: 'qty.mass.units.basic',
  skill: 'qty.mass.units',
  levels: [
    {
      b: -1.2,
      stage: 0,
      names: names(
        'Ganze kg in g und zurück',
        'kg entiers en g et retour',
        'kg interi in g e ritorno',
        'Whole kg to g and back',
        'kg entirs en g e enavos',
      ),
    },
    {
      b: -0.4,
      stage: 1,
      names: names(
        'kg und g zusammen in g',
        'kg et g ensemble en g',
        'kg e g insieme in g',
        'kg and g together in g',
        'kg e g ensemen en g',
      ),
    },
    {
      b: 0.4,
      stage: 2,
      names: names(
        'g in kg und g, mit Lücken',
        'g en kg et g, avec des zéros',
        'g in kg e g, con zeri',
        'g into kg and g, with gaps',
        'g en kg e g, cun zeros',
      ),
    },
    {
      b: 1.1,
      stage: 3,
      names: names(
        'Grössere Zahlen',
        'Nombres plus grands',
        'Numeri più grandi',
        'Larger numbers',
        'Dumbers pli gronds',
      ),
    },
  ] satisfies QtyLevel[],
  generate(level, rng): QtyData {
    const kg = BASE.kg
    const g = BASE.g
    switch (level.stage) {
      case 0:
        return rng.chance(0.2)
          ? benchmark(rng, 'mass')
          : convertFrom(rng, rng.int(1, 20), 'kg', 'g')
      case 1: {
        if (rng.chance(0.25)) return benchmark(rng, 'mass')
        const b = rng.chance(0.7) ? stepInt(rng, 100, 990, 10) : stepInt(rng, 5, 95, 5)
        return { form: 'mixed', base: rng.int(1, 9) * kg + b * g, big: 'kg', small: 'g', to: 'g' }
      }
      case 2: {
        const b = rng.chance(0.6) ? stepInt(rng, 100, 990, 10) : rng.int(1, 99)
        const base = rng.int(1, 9) * kg + b * g
        return rng.chance(0.55)
          ? { form: 'split', base, big: 'kg', small: 'g' }
          : { form: 'mixed', base, big: 'kg', small: 'g', to: 'g' }
      }
      default: {
        const r = rng.int(0, 2)
        if (r === 0) return convertFrom(rng, rng.int(21, 99), 'kg', 'g')
        const base = rng.int(10, 50) * kg + rng.int(1, 999) * g
        return r === 1
          ? { form: 'mixed', base, big: 'kg', small: 'g', to: 'g' }
          : { form: 'split', base, big: 'kg', small: 'g' }
      }
    }
  },
  check: (d, level) => checkStage(d, MASS_RULES[level.stage]),
  ...shared('qty.mass.units'),
})
