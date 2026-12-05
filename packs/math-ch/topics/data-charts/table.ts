/**
 * Tables (`data.table.read`, theory.md sections 3–6): L1 one cell of a 3 × 3 table; L2 the sum or
 * difference of two cells in one column; L3 a missing cell from the row total; L4 a bus timetable:
 * how many minutes from one stop to another.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  localized,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { diffEq, n, sum, sumEq } from './common.ts'

/** Library: books lent per class and weekday. Paper: kg of waste paper per class and month. */
export type TableContext = 'library' | 'paper'

const CLASSES = { library: ['3a', '3b', '3c'], paper: ['4a', '4b', '4c'] } as const
const COLUMNS = { library: ['mo', 'tu', 'we'], paper: ['mar', 'apr', 'may'] } as const
const STOPS = ['station', 'post', 'school', 'church', 'square', 'mill'] as const

export interface GridData {
  readonly form: 'cell' | 'sum' | 'diff' | 'missing'
  readonly context: TableContext
  /** 3 × 3 values: rows are classes, columns days or months. */
  readonly cells: readonly (readonly number[])[]
  readonly r: number
  readonly c: number
  /** Second row (sum, diff: same column). */
  readonly r2?: number
}

export interface TimetableData {
  readonly form: 'timetable'
  /** Stop ids (messages `data.table.read.stop.<id>`). */
  readonly stops: readonly string[]
  /** Departure at each stop in minutes after midnight. */
  readonly times: readonly number[]
  readonly from: number
  readonly to: number
}

export type TableData = GridData | TimetableData

interface TableLevel extends LevelDef {
  readonly stage: 'cell' | 'two' | 'missing' | 'timetable'
}

const LEVELS: readonly TableLevel[] = [
  {
    b: -1.2,
    stage: 'cell',
    names: localized(
      'Eine Zahl ablesen',
      'Lire une valeur',
      'Leggere un valore',
      'Reading one cell',
      'Leger ina valur',
    ),
  },
  {
    b: -0.3,
    stage: 'two',
    names: localized(
      'Zwei Zahlen: zusammen, Unterschied',
      'Deux valeurs : somme, écart',
      'Due valori: somma, differenza',
      'Two cells: sum, difference',
      'Duas valurs: summa, differenza',
    ),
  },
  {
    b: 0.5,
    stage: 'missing',
    names: localized(
      'Fehlende Zahl aus dem Total',
      'Valeur manquante à partir du total',
      'Valore mancante dal totale',
      'Missing cell from the total',
      'Valur mancanta dal total',
    ),
  },
  {
    b: 1.3,
    stage: 'timetable',
    names: localized(
      'Fahrplan: Fahrzeit in Minuten',
      'Horaire : durée en minutes',
      'Orario: durata in minuti',
      'Timetable: travel time in minutes',
      'Urari: durada en minutas',
    ),
  },
]

const isGrid = (d: TableData): d is GridData => d.form !== 'timetable'

/** Value range per context: books 2–30 (L1) or 10–60, waste paper 5–60 or 20–95 kg. */
function cellsOf(rng: Rng, context: TableContext, small: boolean): number[][] {
  const [lo, hi] = context === 'library' ? (small ? [2, 30] : [10, 60]) : small ? [5, 60] : [20, 95]
  return [0, 1, 2].map(() => [0, 1, 2].map(() => rng.int(lo, hi)))
}

function timetable(rng: Rng): TimetableData {
  const k = rng.int(4, 5)
  const stops = rng.sample(STOPS, k)
  const start = 60 * rng.int(6, 8) + rng.int(0, 50)
  const times = [start]
  for (let s = 1; s < k; s++) times.push(times[s - 1]! + rng.int(3, 12))
  const from = rng.int(0, k - 2)
  const to = rng.int(from + 1, k - 1)
  return { form: 'timetable', stops, times, from, to }
}

function generate(level: TableLevel, rng: Rng): TableData {
  if (level.stage === 'timetable') return timetable(rng)
  const context = rng.pick(['library', 'paper'] as const)
  const r = rng.int(0, 2)
  const c = rng.int(0, 2)
  switch (level.stage) {
    case 'cell':
      return { form: 'cell', context, cells: cellsOf(rng, context, true), r, c }
    case 'two': {
      const cells = cellsOf(rng, context, false)
      const r2 = rng.pick([0, 1, 2].filter((x) => x !== r))
      if (rng.chance(0.5)) return { form: 'sum', context, cells, r, c, r2 }
      // The asked difference is positive: the first row has the larger value.
      const [big, small] = cells[r]![c]! >= cells[r2]![c]! ? [r, r2] : [r2, r]
      const fixed = cells.map((row, x) =>
        x === big && row[c] === cells[small]![c] ? row.map((v, y) => (y === c ? v + 3 : v)) : row,
      )
      return { form: 'diff', context, cells: fixed, r: big, c, r2: small }
    }
    case 'missing':
      return { form: 'missing', context, cells: cellsOf(rng, context, false), r, c }
  }
}

function check(d: TableData, level: TableLevel): string[] {
  const problems: string[] = []
  if (!isGrid(d)) {
    if (level.stage !== 'timetable') problems.push('timetable only at L4')
    const k = d.stops.length
    if (k < 4 || k > 5 || d.times.length !== k) problems.push('4–5 stops with a time each')
    if (
      !d.times.every((m, s) => s === 0 || (m - d.times[s - 1]! >= 3 && m - d.times[s - 1]! <= 12))
    )
      problems.push('3–12 min between stops')
    if (!(d.from >= 0 && d.from < d.to && d.to < k)) problems.push('from before to')
    return problems
  }
  if (level.stage === 'timetable') return ['a timetable at L4']
  if (d.cells.length !== 3 || d.cells.some((row) => row.length !== 3)) problems.push('3 × 3 cells')
  if (!d.cells.flat().every((v) => Number.isInteger(v) && v >= 1 && v <= 100))
    problems.push('values 1–100')
  if (![d.r, d.c].every((x) => x >= 0 && x <= 2)) problems.push('r, c in 0–2')
  const stage = { cell: 'cell', sum: 'two', diff: 'two', missing: 'missing' }[d.form]
  if (stage !== level.stage) problems.push(`form ${d.form} belongs to ${stage}`)
  if (d.form === 'sum' || d.form === 'diff') {
    if (d.r2 === undefined || d.r2 === d.r) problems.push('two different rows')
    else if (d.form === 'diff' && d.cells[d.r]![d.c]! <= d.cells[d.r2]![d.c]!)
      problems.push('the first row has the larger value')
  }
  return problems
}

const minutes = (d: TimetableData) => d.times[d.to]! - d.times[d.from]!

function answerOf(d: TableData): number {
  if (!isGrid(d)) return minutes(d)
  const v = d.cells[d.r]![d.c]!
  const w = d.r2 === undefined ? 0 : d.cells[d.r2]![d.c]!
  return d.form === 'sum' ? v + w : d.form === 'diff' ? v - w : v
}

function bugsOf(d: TableData): BugDef[] {
  if (!isGrid(d)) return []
  const x = answerOf(d)
  switch (d.form) {
    case 'cell':
      return distinctBugs(numberValue(x), [
        d.r === d.c
          ? undefined
          : { tag: 'data.table.read.row-column-swapped', answer: numberValue(d.cells[d.c]![d.r]!) },
      ])
    case 'diff':
      return distinctBugs(numberValue(x), [
        {
          tag: 'data.bar.read.added-for-difference',
          answer: numberValue(d.cells[d.r]![d.c]! + d.cells[d.r2 ?? 0]![d.c]!),
        },
      ])
    case 'missing': {
      const row = d.cells[d.r]!
      return distinctBugs(numberValue(x), [
        { tag: 'data.table.read.missing-added', answer: numberValue(2 * sum(row) - x) },
      ])
    }
    case 'sum':
      return []
  }
}

/** "07:12" (the same in every language). */
const clock = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

const stop = (t: Toolkit, id: string) => t.say(`data.table.read.stop.${id}`)
const rowName = (d: GridData, r: number) => CLASSES[d.context][r]!
const colShort = (t: Toolkit, d: GridData, c: number) =>
  t.msg(`data.table.read.col.${COLUMNS[d.context][c]!}`)
const colLong = (t: Toolkit, d: GridData, c: number) =>
  t.say(`data.table.read.col.${COLUMNS[d.context][c]!}.long`)

function scene(t: Toolkit, d: TableData): TableScene {
  if (!isGrid(d)) {
    return {
      type: 'table',
      header: [t.msg('data.table.read.head.stop'), t.msg('data.table.read.head.time')],
      rows: d.stops.map((s, k) => [t.msg(`data.table.read.stop.${s}`), clock(d.times[k]!)]),
      conceal: true,
    }
  }
  const header = [
    t.msg('data.table.read.head.class'),
    ...[0, 1, 2].map((c) => colShort(t, d, c)),
    ...(d.form === 'missing' ? [t.msg('data.table.read.head.total')] : []),
  ]
  const rows = d.cells.map((row, r) => [
    rowName(d, r),
    ...row.map((v, c): number | string =>
      d.form === 'missing' && r === d.r && c === d.c ? '?' : v,
    ),
    ...(d.form === 'missing' ? [sum(row)] : []),
  ])
  return { type: 'table', header, rows, firstColumnHeader: true, conceal: true }
}

function unitOf(t: Toolkit, d: TableData) {
  if (!isGrid(d)) return { text: t.msg('data.charts.unit.min') }
  return d.context === 'paper' ? { text: t.msg('data.charts.unit.kg') } : undefined
}

function promptOf(t: Toolkit, d: TableData): Said {
  if (!isGrid(d))
    return t.say('data.table.read.prompt.timetable', {
      a: stop(t, d.stops[d.from]!),
      b: stop(t, d.stops[d.to]!),
    })
  const args = {
    row: rowName(d, d.r),
    row2: rowName(d, d.r2 ?? 0),
    col: colLong(t, d, d.c),
    lead: t.say(`data.table.read.lead.${d.context}`),
  }
  if (d.form === 'missing')
    return t.say(`data.table.read.prompt.missing.${d.context}`, {
      ...args,
      total: sum(d.cells[d.r]!),
    })
  return t.say(`data.table.read.prompt.${d.form}.${d.context}`, args)
}

/** Minutes from one clock time to another, through the full hour when the hour changes. */
function durationSteps(t: Toolkit, d: TimetableData): Step[] {
  const m1 = d.times[d.from]!
  const m2 = d.times[d.to]!
  const read = t.say('data.table.read.step.times', {
    a: stop(t, d.stops[d.from]!),
    t1: clock(m1),
    b: stop(t, d.stops[d.to]!),
    t2: clock(m2),
  })
  const h1 = Math.floor(m1 / 60)
  if (h1 === Math.floor(m2 / 60))
    return [read, t.say('data.table.read.step.same-hour', { eq: diffEq(m2 % 60, m1 % 60) })]
  const full = 60 * (h1 + 1)
  const x = full - m1
  const y = m2 - full
  return [
    read,
    t.say('data.table.read.step.to-hour', { t1: clock(m1), hour: clock(full), x }),
    t.say('data.table.read.step.from-hour', { hour: clock(full), t2: clock(m2), y }),
    t.say('data.table.read.step.together', { eq: E.eq(E.add(n(x), n(y)), n(x + y)) }),
  ]
}

export const tableGenerator = defineGenerator({
  id: 'data.table.read.basic',
  skill: 'data.table.read',
  levels: LEVELS,
  generate,
  check,
  answer: (d: TableData) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs: bugsOf,
  render(d, t) {
    const unit = unitOf(t, d)
    return {
      ...promptOf(t, d),
      scenes: [scene(t, d)],
      input: { kind: 'number', ...(unit ? { unit } : {}) },
    }
  },
  explain(d, t) {
    if (!isGrid(d)) return durationSteps(t, d)
    const v = d.cells[d.r]![d.c]!
    const find = (r: number) =>
      t.say('data.table.read.step.find', {
        row: rowName(d, r),
        col: colShort(t, d, d.c),
        v: d.cells[r]![d.c]!,
      })
    switch (d.form) {
      case 'cell':
        return [find(d.r)]
      case 'sum':
        return [
          find(d.r),
          find(d.r2 ?? 0),
          t.say('data.table.read.step.add', { eq: sumEq([v, d.cells[d.r2 ?? 0]![d.c]!]) }),
        ]
      case 'diff':
        return [
          find(d.r),
          find(d.r2 ?? 0),
          t.say('data.table.read.step.subtract', { eq: diffEq(v, d.cells[d.r2 ?? 0]![d.c]!) }),
        ]
      case 'missing': {
        const row = d.cells[d.r]!
        const others = row.filter((_, c) => c !== d.c)
        return [
          t.say('data.table.read.step.total', { row: rowName(d, d.r), total: sum(row) }),
          t.say('data.table.read.step.others', { eq: sumEq(others) }),
          t.say('data.table.read.step.missing', { eq: diffEq(sum(row), sum(others)) }),
        ]
      }
    }
  },
  hints(d, t): Said[] {
    if (!isGrid(d))
      return [
        t.say('data.table.read.hint.times'),
        Math.floor(d.times[d.from]! / 60) === Math.floor(d.times[d.to]! / 60)
          ? t.say('data.table.read.hint.minutes')
          : t.say('data.table.read.hint.full-hour'),
      ]
    const cell = t.say('data.table.read.hint.fingers', {
      row: rowName(d, d.r),
      col: colShort(t, d, d.c),
    })
    switch (d.form) {
      case 'cell':
        return [t.say('data.table.read.hint.heads'), cell]
      case 'sum':
        return [cell, t.say('data.table.read.hint.add')]
      case 'diff':
        return [cell, t.say('data.table.read.hint.subtract')]
      case 'missing':
        return [
          t.say('data.table.read.hint.total-column'),
          t.say('data.table.read.hint.missing', { total: sum(d.cells[d.r]!) }),
        ]
    }
  },
  feedback(tag, d, t) {
    if (!isGrid(d)) return undefined
    switch (tag) {
      case 'data.table.read.row-column-swapped':
        return t.say('data.table.read.feedback.row-column-swapped', {
          row: rowName(d, d.r),
          col: colShort(t, d, d.c),
        })
      case 'data.table.read.missing-added':
        return t.say('data.table.read.feedback.missing-added', { total: sum(d.cells[d.r]!) })
      case 'data.bar.read.added-for-difference':
        return t.say('data.table.read.feedback.added-for-difference')
      default:
        return undefined
    }
  },
})
