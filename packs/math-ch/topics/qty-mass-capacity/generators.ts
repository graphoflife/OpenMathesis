/**
 * Generators of qty.mass-capacity (theory.md section 3, planned item families). All four
 * share one data shape (`QtyData`) and one renderer; they differ in levels and mistakes.
 *
 * - qty.mass.units: kg ↔ g, then mixed amounts into g, then g into kg and g (compound
 *   answer), then larger numbers; "what weighs about …?" as a choice on the first levels.
 * - qty.capacity.units: l ↔ dl, then ml and cl, then mixed amounts, then glasses from a
 *   bottle and amounts split into l and dl or cl; "what holds about …?" early.
 * - qty.mass.tonnes: t ↔ kg, g ↔ mg, mixed amounts, a truck with crates; kg → mg and t → g
 *   (two steps) as an extended level.
 * - qty.units.decimal: decimal into the smaller unit, into the larger unit, with gaps and
 *   from mixed amounts, then comparing and adding across units.
 */
import { qtyMassUnitsGenerator } from './mass-units.ts'
import { qtyCapacityUnitsGenerator } from './capacity-units.ts'
import { qtyMassTonnesGenerator } from './mass-tonnes.ts'
import { qtyUnitsDecimalGenerator } from './units-decimal.ts'

export {
  qtyCapacityUnitsGenerator,
  qtyMassTonnesGenerator,
  qtyMassUnitsGenerator,
  qtyUnitsDecimalGenerator,
}

export const generators = [
  qtyMassUnitsGenerator,
  qtyCapacityUnitsGenerator,
  qtyMassTonnesGenerator,
  qtyUnitsDecimalGenerator,
]
