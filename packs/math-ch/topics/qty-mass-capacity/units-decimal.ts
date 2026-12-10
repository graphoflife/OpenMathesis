/**
 * Decimals with units (`qty.units.decimal`): decimal into the smaller unit, into the larger unit,
 * with gaps and from mixed amounts, then comparing and adding across units.
 */
import type { Rng } from '@openmathesis/core'
import { defineGenerator } from '@openmathesis/pack-sdk'
import { BASE, factor, type Unit } from './quantity.ts'
import {
  type Amount,
  checkStage,
  names,
  pow10,
  type QtyData,
  type QtyLevel,
  shared,
  type StageRule,
  stepInt,
} from './common.ts'

const DECIMAL_PAIRS = ['kg-g', 'l-dl', 'l-cl', 'l-ml', 't-kg']
const DECIMAL_RULES: readonly StageRule[] = [
  { forms: ['convert'], pairs: DECIMAL_PAIRS, maxBig: 10 },
  { forms: ['convert'], pairs: DECIMAL_PAIRS, maxBig: 10 },
  { forms: ['convert', 'mixed'], pairs: DECIMAL_PAIRS, maxBig: 20 },
  { forms: ['compare', 'add'], pairs: DECIMAL_PAIRS, maxBig: 10 },
]

/** A pair of units for the decimal items. */
type Pair = readonly [Unit, Unit]
const pairOfKey = (key: string): Pair => key.split('-') as unknown as Pair

/** `k / 10^p` big units, as base units. */
const decimalBase = (k: number, p: number, b: Unit) => (k * BASE[b]) / pow10(p)

function compareItem(rng: Rng): QtyData {
  const [b, s] = pairOfKey(rng.pick(['l-dl', 'l-cl', 'kg-g', 't-kg']))
  const y =
    s === 'dl' ? rng.int(1, 9) : s === 'cl' ? stepInt(rng, 5, 95, 5) : stepInt(rng, 100, 900, 50)
  const smallBase = y * BASE[s]
  let bigBase = smallBase
  if (!rng.chance(0.2)) {
    const step = BASE[b] / 100
    for (let i = 0; i < 20 && (bigBase === smallBase || bigBase <= 0); i++)
      bigBase = smallBase + (rng.chance(0.5) ? 1 : -1) * rng.int(1, 9) * step
    if (bigBase <= 0) bigBase = smallBase + step
  }
  const x: Amount = { base: bigBase, unit: b }
  const z: Amount = { base: smallBase, unit: s }
  return rng.chance(0.5) ? { form: 'compare', a: x, b: z } : { form: 'compare', a: z, b: x }
}

function addItem(rng: Rng): QtyData {
  const [b, s] = pairOfKey(rng.pick(['kg-g', 'l-ml', 'l-dl', 't-kg']))
  const k = rng.int(11, 49)
  const bigBase = decimalBase(k % 10 === 0 ? k + 1 : k, 1, b)
  const y = s === 'dl' ? rng.int(1, 9) : stepInt(rng, 50, 950, 50)
  const x: Amount = { base: bigBase, unit: b }
  const z: Amount = { base: y * BASE[s], unit: s }
  return rng.chance(0.7) ? { form: 'add', a: x, b: z, to: s } : { form: 'add', a: z, b: x, to: s }
}

export const qtyUnitsDecimalGenerator = defineGenerator({
  id: 'qty.units.decimal.basic',
  skill: 'qty.units.decimal',
  levels: [
    {
      b: -1.2,
      stage: 0,
      names: names(
        'Dezimalzahl in die kleinere Einheit',
        'Nombre décimal dans l’unité plus petite',
        'Numero decimale nell’unità più piccola',
        'Decimal into the smaller unit',
        'Dumber decimal en l’unitad pli pitschna',
      ),
    },
    {
      b: -0.4,
      stage: 1,
      names: names(
        'In die grössere Einheit',
        'Dans l’unité plus grande',
        'Nell’unità più grande',
        'Into the larger unit',
        'En l’unitad pli gronda',
      ),
    },
    {
      b: 0.4,
      stage: 2,
      names: names(
        'Mit Nullen und aus zwei Einheiten',
        'Avec des zéros et à partir de deux unités',
        'Con zeri e da due unità',
        'With zeros and from two units',
        'Cun zeros e da duas unitads',
      ),
    },
    {
      b: 1.2,
      stage: 3,
      names: names(
        'Vergleichen und addieren',
        'Comparer et additionner',
        'Confrontare e addizionare',
        'Comparing and adding',
        'Cumparegliar ed addir',
      ),
    },
  ] satisfies QtyLevel[],
  generate(level, rng): QtyData {
    switch (level.stage) {
      case 0: {
        const [b, s] = pairOfKey(rng.pick(['kg-g', 'l-dl', 'l-ml', 't-kg']))
        let k = rng.int(1, 99)
        if (k % 10 === 0) k += 5
        return { form: 'convert', base: decimalBase(k, 1, b), from: b, to: s }
      }
      case 1: {
        if (rng.chance(0.5)) {
          // 750 g = □ kg: no gap after the point.
          const [b, s] = pairOfKey(rng.pick(DECIMAL_PAIRS))
          const f = factor(b, s)
          const rest = f === 10 ? rng.int(1, 9) : stepInt(rng, f / 10, f - 1, f / 100)
          return { form: 'convert', base: rng.int(0, 9) * BASE[b] + rest * BASE[s], from: s, to: b }
        }
        // 1.25 l = □ cl, 2.75 kg = □ g.
        const [b, s] = pairOfKey(rng.pick(['kg-g', 'l-cl', 'l-ml', 't-kg']))
        let k = rng.int(101, 999)
        if (k % 10 === 0) k += 5
        return { form: 'convert', base: decimalBase(k, 2, b), from: b, to: s }
      }
      case 2: {
        const r = rng.int(0, 4)
        const [b, s] = pairOfKey(rng.pick(['kg-g', 'l-cl', 'l-ml', 't-kg']))
        const f = factor(b, s)
        // A rest with a gap after the point: 50 g of 1000, 5 cl of 100.
        const gap = rng.int(1, f / 10 - 1)
        const a = rng.int(r === 1 ? 0 : 1, 9)
        if (r <= 1) return { form: 'convert', base: a * BASE[b] + gap * BASE[s], from: s, to: b }
        if (r === 2) return { form: 'convert', base: a * BASE[b] + gap * BASE[s], from: b, to: s }
        if (r === 3) {
          const [mb, ms] = pairOfKey(rng.pick(['kg-g', 'l-dl', 'l-cl', 't-kg']))
          const mf = factor(mb, ms)
          const rest = rng.int(1, mf - 1)
          return {
            form: 'mixed',
            base: rng.int(1, 19) * BASE[mb] + rest * BASE[ms],
            big: mb,
            small: ms,
            to: mb,
          }
        }
        return {
          form: 'mixed',
          base: rng.int(1, 9) * BASE.l + rng.int(1, 9) * BASE.dl,
          big: 'l',
          small: 'dl',
          to: 'l',
        }
      }
      default:
        return rng.chance(0.5) ? compareItem(rng) : addItem(rng)
    }
  },
  check: (d, level) => checkStage(d, DECIMAL_RULES[level.stage]),
  ...shared('qty.units.decimal'),
})
