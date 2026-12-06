/**
 * Generators of calc.curves (theory.md section 7), one per skill:
 * - calc.curve.monotony.basic (monotony.ts): rising or falling at a point (f′ given), stationary
 *   points, where f falls or rises (intervals in words), length or end of the interval, parameter.
 * - calc.curve.extrema.basic (extrema.ts): classify with f″ (f′, f″ given), x of the extremum, the
 *   Hochpunkt or Tiefpunkt as a point, f″ = 0 cases, the largest value on an interval, parameter.
 * - calc.curve.inflection.basic (inflection.ts): how many inflection points (f″ given), x of the
 *   inflection, the point W, the slope of the inflecting tangent or saddle point.
 * - calc.optimize.basic (optimize.ts): given function (and derivative), rectangle and enclosure,
 *   box from a sheet, can of a given volume, profit from a price function.
 */
import { calcCurveExtremaGenerator } from './extrema.ts'
import { calcCurveInflectionGenerator } from './inflection.ts'
import { calcCurveMonotonyGenerator } from './monotony.ts'
import { calcOptimizeGenerator } from './optimize.ts'

export {
  calcCurveExtremaGenerator,
  calcCurveInflectionGenerator,
  calcCurveMonotonyGenerator,
  calcOptimizeGenerator,
}

export const generators = [
  calcCurveMonotonyGenerator,
  calcCurveExtremaGenerator,
  calcCurveInflectionGenerator,
  calcOptimizeGenerator,
]
