/**
 * Generators of qty.speed (theory.md). calc.ts: distance, speed and time of a trip (distance after
 * whole hours; with quarter and half hours; speed from h and min; time in h, min or h and min; who is
 * faster). convert.ts: km/h ↔ m/s (whole, from multiples of 3.6, with decimals, from distance and
 * time, extended: animal against vehicle).
 */
import { calcGenerator } from './calc.ts'
import { convertGenerator } from './convert.ts'

export { calcGenerator, convertGenerator }
export const generators = [calcGenerator, convertGenerator]
