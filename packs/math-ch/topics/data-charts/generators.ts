/**
 * Generators of data.charts (theory.md), in teaching order:
 * - data.tally.basic: count a tally row to 10, to 20 with bundles, fill in a row from pictures, most/least.
 * - data.bar.read.basic: one column (step 1), how many more / most / least, scales 2, 5, 10 and
 *   pictograms, the missing column from the total, the total of all columns.
 * - data.table.read.basic: one cell, sum or difference of two cells, a missing cell from the total,
 *   travel time from a bus timetable.
 * - data.line.read.basic: value at a time, time of a value and highest/lowest point, change between
 *   two times, values between grid lines.
 */
import { barGenerator } from './bar.ts'
import { lineGenerator } from './line.ts'
import { tableGenerator } from './table.ts'
import { tallyGenerator } from './tally.ts'

export { barGenerator, lineGenerator, tableGenerator, tallyGenerator }

export const generators = [tallyGenerator, barGenerator, tableGenerator, lineGenerator]
