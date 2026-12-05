/**
 * Generators of qty.proportion (theory.md section 3):
 * - qty.prop.table.basic: complete a proportional table (doubling, factor 3–10, factor not whole),
 *   then decide whether a table is proportional.
 * - qty.prop.rule3.basic: Dreisatz through the unit, whole francs → 5 Rappen → two decimals → recipes.
 * - qty.scale.basic: map → reality in m and km, reality → map, finding the scale, plans and
 *   enlargements (extended).
 * - qty.prop.inverse.basic: direct, inverse or neither; product rule for y, then for x; mixed.
 */
import { inverseGenerator } from './inverse.ts'
import { rule3Generator } from './rule3.ts'
import { scaleGenerator } from './scale.ts'
import { tableGenerator } from './table.ts'

export { inverseGenerator, rule3Generator, scaleGenerator, tableGenerator }

export const generators = [tableGenerator, rule3Generator, scaleGenerator, inverseGenerator]
