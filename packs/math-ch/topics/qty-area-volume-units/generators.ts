/**
 * Generators of qty.area-volume-units (theory.md section 3, planned item families).
 *
 * - qty.area.units: neighbouring units and the 10 × 10 grid; two steps; mixed amounts
 *   (3 m² 5 dm²) into one unit; decimals and "which is larger?"; km² and mm².
 * - qty.volume.units: neighbouring units; litres with dm³, cm³ and ml; a tank in m³
 *   and litres; decimals; two steps, km³ and mm³.
 * - qty.area.ha: a and ha with m² (and the grid of 10 m squares), the fitting unit;
 *   ha with m²; km² with ha; a field from its sides in ha.
 *
 * Every answer is one number with its unit after the box: there is no answer with two
 * units in one box, so mixed amounts appear only in the question (theory.md section 3).
 */
import { qtyAreaUnitsGenerator } from './area.ts'
import { qtyVolumeUnitsGenerator } from './volume.ts'
import { qtyAreaHaGenerator } from './ha.ts'

export { qtyAreaHaGenerator, qtyAreaUnitsGenerator, qtyVolumeUnitsGenerator }

export const generators = [qtyAreaUnitsGenerator, qtyVolumeUnitsGenerator, qtyAreaHaGenerator]
