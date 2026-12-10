/**
 * Generators of qty.length (theory.md section 3, planned item families).
 *
 * - measure: a strip on a ruler from 0 in whole cm; not from 0 (end − start); cm and mm (answer in
 *   mm or as cm and mm); the same not from 0; estimating a real length (choice) or comparing two
 *   strips on two rulers.
 * - units: m → cm, cm → mm, m → dm, dm → cm; back to the larger unit; mixed into the smaller unit
 *   (3 m 5 cm = 305 cm); into mixed units (compound answer) or comparing a mixed length with a
 *   single one (choice); m ↔ mm and dm ↔ mm across several steps.
 * - km: km → m; m → km; 2 km 50 m = 2050 m; 2350 m = 2 km 350 m (compound); stages of a trip.
 * - decimal: decimal → smaller unit (3.45 m = 345 cm); smaller unit → decimal; with zeros in the
 *   gaps (2.05 km, 0.7 m, 45 mm = 0.045 m); mixed → decimal (2 m 5 cm = 2.05 m); adding two
 *   lengths in different units.
 */
import { measureGenerator } from './measure.ts'
import { unitsGenerator } from './units.ts'
import { kmGenerator } from './km.ts'
import { decimalGenerator } from './decimal.ts'

export { decimalGenerator, kmGenerator, measureGenerator, unitsGenerator }

export const generators = [measureGenerator, unitsGenerator, kmGenerator, decimalGenerator]
