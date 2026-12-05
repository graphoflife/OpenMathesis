/** Fixed examples and pictures shared by lessons, the summary and the "Wozu?" cards. */
import type { ChartScene, TableScene, Toolkit } from '@openmathesis/pack-sdk'
import type { BarData } from './bar.ts'
import { catLabels } from './common.ts'
import type { LineData } from './line.ts'
import type { GridData, TimetableData } from './table.ts'
import type { TallyData } from './tally.ts'

/** Apples 7, pears 13, plums 4: 13 is 2 bundles and 3 strokes. */
export const FRUIT_TALLY: TallyData = {
  form: 'count',
  context: 'fruit',
  cats: ['apple', 'pear', 'plum'],
  values: [7, 13, 4],
  ask: 1,
}

/** On foot 12, bike 7, bus 5, scooter 3: 12 − 7 = 5 more on foot than by bike. */
export const SCHOOL_WAY: BarData = {
  form: 'more',
  kind: 'column',
  survey: 'transport',
  cats: ['foot', 'bike', 'bus', 'scooter'],
  values: [12, 7, 5, 3],
  step: 1,
  i: 0,
  j: 1,
}

/** Axis in steps of 5: the zoo column ends at 25. */
export const TRIP_VOTES: BarData = {
  form: 'value',
  kind: 'column',
  survey: 'trip',
  cats: ['zoo', 'lake', 'castle', 'forest'],
  values: [25, 15, 30, 10],
  step: 5,
  i: 0,
}

export const LIBRARY: GridData = {
  form: 'cell',
  context: 'library',
  cells: [
    [12, 8, 15],
    [9, 14, 6],
    [11, 7, 10],
  ],
  r: 1,
  c: 1,
}

export const BUS: TimetableData = {
  form: 'timetable',
  stops: ['station', 'post', 'school', 'church'],
  times: [7 * 60 + 12, 7 * 60 + 19, 7 * 60 + 27, 7 * 60 + 41],
  from: 0,
  to: 2,
}

/** A day in May: 8 °C at 6 h, 20 °C at 14 h. */
export const MAY_DAY: LineData = {
  form: 'change',
  context: 'temp',
  values: [8, 10, 14, 16, 20, 18, 14, 12],
  i: 1,
  j: 4,
}

export const tallyPicture = (t: Toolkit, d: TallyData): ChartScene => ({
  type: 'chart',
  kind: 'tally',
  categories: catLabels(t, d.cats),
  values: d.values,
})

export const barPicture = (t: Toolkit, d: BarData): ChartScene => ({
  type: 'chart',
  kind: d.kind === 'pictogram' ? 'column' : d.kind,
  categories: catLabels(t, d.cats),
  values: d.values,
  step: d.step,
  max: (Math.floor(Math.max(...d.values) / d.step) + 1) * d.step,
})

export const tablePicture = (t: Toolkit, d: GridData): TableScene => ({
  type: 'table',
  header: [
    t.msg('data.table.read.head.class'),
    t.msg('data.table.read.col.mo'),
    t.msg('data.table.read.col.tu'),
    t.msg('data.table.read.col.we'),
  ],
  rows: d.cells.map((row, r) => [['3a', '3b', '3c'][r]!, ...row]),
  firstColumnHeader: true,
})

export const linePicture = (t: Toolkit, d: LineData): ChartScene => ({
  type: 'chart',
  kind: 'line',
  categories: d.values.map((_, k) => t.msg('data.line.read.x.temp', { x: 6 + 2 * k })),
  values: d.values,
  step: 2,
  max: (Math.floor(Math.max(...d.values) / 2) + 1) * 2,
  unit: t.msg('data.charts.unit.celsius'),
})
