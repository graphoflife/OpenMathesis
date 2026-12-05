/**
 * Generators of qty.time (theory.md), in teaching order:
 * - `qty.clock.hours.basic`: full hours (number), half hours (words, choice), words → time, one hour later.
 * - `qty.clock.minutes.basic`: quarter-hour words → time, five-minute steps, to the minute, 24-hour clock.
 * - `qty.time.duration.basic`: within an hour, across an hour, several hours, h and min, end or start, timetable.
 * - `qty.time.units.basic`: h ↔ min ↔ s, quarter hours, mixed amounts, two units, days and weeks.
 */
import { clockHoursGenerator } from './clock-hours.ts'
import { clockMinutesGenerator } from './clock-minutes.ts'
import { durationGenerator } from './duration.ts'
import { unitsGenerator } from './units.ts'

export { clockHoursGenerator, clockMinutesGenerator, durationGenerator, unitsGenerator }

export const generators = [
  clockHoursGenerator,
  clockMinutesGenerator,
  durationGenerator,
  unitsGenerator,
]
