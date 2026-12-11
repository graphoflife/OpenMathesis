/**
 * Order to 100 (`num.order100`, theory.md sections 1, 5–7): neighbours and
 * neighbouring tens, the hundred chart (a piece of it, the other cells blank),
 * the number line with ticks of 1, 2, 5 and 10, and rows in steps of 2, 5, 10.
 * Pictures that would read out the answer are concealed.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  chainSaid,
  chart,
  chartWindow,
  line,
  onesOf,
  rechenstrich,
  rowSaid,
  stepLabel,
  tensOf,
} from './common.ts'

export type Dir = 'up' | 'down' | 'left' | 'right'

const DELTA: Readonly<Record<Dir, number>> = { up: -10, down: 10, left: -1, right: 1 }
const DIRS: readonly Dir[] = ['up', 'down', 'left', 'right']

/**
 * `after`/`before`: the neighbour of n; `ten-below`/`ten-above`: the
 * neighbouring ten of n; `chart`: the cell next to c in direction `dir` on a
 * piece of the hundred chart, the cells in `show` also visible; `read`: the
 * number at the mark (ticks of 1 or 2 on a window from `min` to `min` + 20,
 * ticks of 5 or 10 on 0–100); `mark`: which lettered mark shows n (ticks of 1);
 * `row`: three numbers in steps of `step`, the fourth asked.
 */
export type Order100Data =
  | { readonly form: 'after' | 'before' | 'ten-below' | 'ten-above'; readonly n: number }
  | {
      readonly form: 'chart'
      readonly c: number
      readonly dir: Dir
      readonly show: readonly Dir[]
    }
  | {
      readonly form: 'read'
      readonly n: number
      readonly tick: 1 | 2 | 5 | 10
      readonly min: number
    }
  | {
      readonly form: 'mark'
      readonly n: number
      readonly min: number
      /** Positions of the marks A–D, left to right. */
      readonly marks: readonly number[]
    }
  | { readonly form: 'row'; readonly start: number; readonly step: number }

type Stage = 'neighbours' | 'chart' | 'line' | 'rows'

interface Order100Level extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly Order100Level[] = [
  {
    b: -1.2,
    stage: 'neighbours',
    names: localized(
      'Nachbarzahlen und Nachbarzehner',
      'Nombres voisins et dizaines voisines',
      'Numeri vicini e decine vicine',
      'Neighbours and neighbouring tens',
      'Dumbers vischins e dieschinas vischinas',
    ),
  },
  {
    b: -0.4,
    stage: 'chart',
    names: localized(
      'Auf der Hundertertafel',
      'Sur le tableau des nombres',
      'Sulla tabella del cento',
      'On the hundred chart',
      'Sin la tavla da tschient',
    ),
  },
  {
    b: 0.4,
    stage: 'line',
    names: localized(
      'Zahlenstrahl lesen',
      'Lire la droite numérique',
      'Leggere la retta dei numeri',
      'Reading the number line',
      'Leger la lingia da dumbers',
    ),
  },
  {
    b: 1.2,
    stage: 'rows',
    names: localized(
      'In Schritten zählen',
      'Compter par bonds',
      'Contare a salti',
      'Counting in steps',
      'Dumbrar en pass',
    ),
  },
]

const FORMS: Readonly<Record<Stage, readonly Order100Data['form'][]>> = {
  neighbours: ['after', 'before', 'ten-below', 'ten-above'],
  chart: ['chart'],
  line: ['read', 'mark'],
  rows: ['row'],
}

const LETTERS = ['A', 'B', 'C', 'D'] as const

/** The four numbers of a row; the last one is asked. */
const rowOf = (d: { start: number; step: number }) => [0, 1, 2, 3].map((i) => d.start + i * d.step)

/** Whether going from a to b changes the tens digit (crossing a ten). */
const crosses = (a: number, b: number) => tensOf(a) !== tensOf(b)

/** The scale of a `read` line: window of 20 for ticks of 1 and 2, else 0–100 labelled 0, 50, 100. */
function scaleOf(d: { tick: 1 | 2 | 5 | 10; min: number }) {
  switch (d.tick) {
    case 1:
      return { min: d.min, max: d.min + 20, labelEvery: 10 }
    case 2:
      return { min: d.min, max: d.min + 20, labelEvery: 5 }
    case 5:
      return { min: 0, max: 100, labelEvery: 10 }
    case 10:
      return { min: 0, max: 100, labelEvery: 5 }
  }
}

/** The labelled number at or below x (theory.md section 6, `tick-read-as-one`). */
function labelBelow(x: number, d: { tick: 1 | 2 | 5 | 10; min: number }): number {
  const s = scaleOf(d)
  const every = s.labelEvery * d.tick
  return s.min + Math.floor((x - s.min) / every) * every
}

/** The labelled tick nearest to x on a line with labels every 10 (the left one on a tie). */
function nearestLabel(x: number, min: number): number {
  const below = min + Math.floor((x - min) / 10) * 10
  return x - below <= below + 10 - x ? below : below + 10
}

/** "Counts lines, not steps" (num.order20): one too far from the nearest label. */
function linesNotSteps(x: number, min: number): number {
  return nearestLabel(x, min) < x ? x + 1 : x - 1
}

function pickNeighbours(rng: Rng): Order100Data {
  if (rng.chance(0.3)) {
    const t = rng.int(1, 9)
    return { form: rng.chance(0.5) ? 'ten-below' : 'ten-above', n: 10 * t + rng.int(1, 9) }
  }
  // Half of the neighbours cross a ten (39 → 40, 70 → 69).
  const cross = rng.chance(0.5)
  if (rng.chance(0.5)) {
    if (cross) return { form: 'after', n: 10 * rng.int(1, 9) + 9 }
    return { form: 'after', n: 10 * rng.int(1, 9) + rng.int(1, 8) }
  }
  if (cross) return { form: 'before', n: 10 * rng.int(2, 10) }
  return { form: 'before', n: 10 * rng.int(1, 9) + rng.int(2, 9) }
}

function pickChart(rng: Rng): Order100Data {
  const c = 10 * rng.int(1, 8) + rng.int(2, 9)
  const dir = rng.pick(DIRS)
  const others = DIRS.filter((x) => x !== dir)
  const count = rng.weighted<number>([
    [0, 3],
    [1, 4],
    [2, 3],
  ])
  const show = rng.sample(others, count)
  return { form: 'chart', c, dir, show: DIRS.filter((x) => show.includes(x)) }
}

function pickLine(rng: Rng): Order100Data {
  if (rng.chance(0.25)) {
    const min = 10 * rng.int(0, 8)
    const free = Array.from({ length: 19 }, (_, i) => min + i + 1).filter((x) => x % 10 !== 0)
    const target = rng.pick(free)
    const bug = linesNotSteps(target, min)
    const others = rng.sample(
      free.filter((x) => x !== target && x !== bug),
      2,
    )
    return { form: 'mark', n: target, min, marks: [target, bug, ...others].sort((a, b) => a - b) }
  }
  const tick = rng.weighted<1 | 2 | 5 | 10>([
    [1, 3.5],
    [2, 2],
    [5, 2],
    [10, 2.5],
  ])
  switch (tick) {
    case 1: {
      const min = 10 * rng.int(0, 8)
      return { form: 'read', tick, min, n: min + 10 * rng.int(0, 1) + rng.int(1, 9) }
    }
    case 2: {
      const min = 10 * rng.int(0, 8)
      return { form: 'read', tick, min, n: min + 10 * rng.int(0, 1) + 2 * rng.int(1, 4) }
    }
    case 5:
      return {
        form: 'read',
        tick,
        min: 0,
        n: rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45]) + 50 * rng.int(0, 1),
      }
    case 10:
      return { form: 'read', tick, min: 0, n: rng.pick([10, 20, 30, 40, 60, 70, 80, 90]) }
  }
}

function pickRow(rng: Rng): Order100Data {
  const step = rng.weighted<number>([
    [2, 2],
    [-2, 2],
    [5, 2],
    [-5, 2],
    [10, 1.5],
    [-10, 1.5],
  ])
  switch (step) {
    case 2: {
      // The row crosses the ten b (theory.md section 7).
      const b = 10 * rng.int(1, 9)
      return { form: 'row', step, start: b - 2 * rng.int(1, 3) }
    }
    case -2: {
      const b = 10 * rng.int(1, 9)
      return { form: 'row', step, start: b + 2 * rng.int(0, 2) }
    }
    case 5:
      return { form: 'row', step, start: 5 * rng.int(1, 17) }
    case -5:
      return { form: 'row', step, start: 5 * rng.int(4, 20) }
    case 10:
      return {
        form: 'row',
        step,
        start: rng.chance(0.8) ? 10 * rng.int(0, 6) + rng.int(1, 9) : 10 * rng.int(1, 6),
      }
    default:
      return {
        form: 'row',
        step,
        start: rng.chance(0.8) ? 10 * rng.int(3, 9) + rng.int(1, 9) : 10 * rng.int(4, 10),
      }
  }
}

const PICK: Readonly<Record<Stage, (rng: Rng) => Order100Data>> = {
  neighbours: pickNeighbours,
  chart: pickChart,
  line: pickLine,
  rows: pickRow,
}

function answerOf(d: Order100Data): number {
  switch (d.form) {
    case 'after':
      return d.n + 1
    case 'before':
      return d.n - 1
    case 'ten-below':
      return 10 * tensOf(d.n)
    case 'ten-above':
      return 10 * tensOf(d.n) + 10
    case 'chart':
      return d.c + DELTA[d.dir]
    case 'read':
    case 'mark':
      return d.n
    case 'row':
      return d.start + 3 * d.step
  }
}

function problemsOf(d: Order100Data, level: Order100Level): string[] {
  const problems: string[] = []
  if (!FORMS[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  const x = answerOf(d)
  if (x < 1 || x > 100) problems.push('answer outside 1–100')
  switch (d.form) {
    case 'after':
    case 'before':
      if (d.n < 11 || d.n > 100) problems.push('n from 11 to 100')
      break
    case 'ten-below':
    case 'ten-above':
      if (d.n < 11 || d.n > 99 || onesOf(d.n) === 0) problems.push('n not a full ten')
      break
    case 'chart':
      if (d.c < 12 || d.c > 89 || onesOf(d.c) < 2) problems.push('all four neighbours on the chart')
      if (d.show.includes(d.dir) || d.show.length > 2)
        problems.push('at most two other cells shown')
      break
    case 'read': {
      const s = scaleOf(d)
      if (d.n <= s.min || d.n >= s.max || (d.n - s.min) % d.tick !== 0)
        problems.push('the mark sits on a tick inside the line')
      if ((d.n - s.min) % (s.labelEvery * d.tick) === 0) problems.push('the mark is not labelled')
      break
    }
    case 'mark':
      if (d.n % 10 === 0) problems.push('the number is not labelled')
      if (d.marks.length !== 4 || new Set(d.marks).size !== 4) problems.push('four distinct marks')
      if (!d.marks.includes(d.n)) problems.push('a mark shows n')
      if (d.marks.some((x) => x <= d.min || x >= d.min + 20)) problems.push('marks inside the line')
      break
    case 'row': {
      const row = rowOf(d)
      if (row.some((x) => x < 0 || x > 100)) problems.push('row leaves 0–100')
      const k = Math.abs(d.step)
      if (![2, 5, 10].includes(k)) problems.push('steps of 2, 5 or 10')
      if (k === 2 && d.start % 2 !== 0) problems.push('steps of 2 from an even number')
      if (k === 5 && d.start % 5 !== 0) problems.push('steps of 5 from a multiple of 5')
      if (k !== 10 && !row.slice(1).some((x, i) => crosses(row[i]!, x)))
        problems.push('the row crosses a ten')
      break
    }
  }
  return problems
}

/** The Rechenstrich of a neighbour: n and the asked neighbour, one jump. */
function neighbourPicture(d: { n: number }, x: number, ask: boolean): NumberLineScene {
  return rechenstrich(
    [{ at: d.n, tone: 'a' }, ask ? { at: x, label: '?' } : { at: x, tone: 'b' }],
    [{ from: d.n, to: x, label: stepLabel(x - d.n) }],
    ask,
  )
}

/** A neighbouring ten on the line 0–100 (labels 0, 50, 100). */
function tenPicture(nn: number, ten: number, ask: boolean): NumberLineScene {
  return line(
    0,
    100,
    10,
    5,
    [{ at: nn, tone: 'a' }, ask ? { at: ten, label: '?' } : { at: ten, tone: 'b' }],
    [],
    ask,
  )
}

/** The piece of the hundred chart: c marked, the asked cell, the cells of `show`; the rest blank. */
function chartPicture(d: Extract<Order100Data, { form: 'chart' }>) {
  const window = chartWindow(d.c)
  const ask = d.c + DELTA[d.dir]
  const visible = new Set([d.c, ask, ...d.show.map((s) => d.c + DELTA[s])])
  const blank = Array.from({ length: 10 * window.rows }, (_, i) => window.start + i).filter(
    (k) => !visible.has(k),
  )
  return chart(window, { marks: [{ at: d.c, tone: 'a' }], blank, ask, conceal: true })
}

/** The number line of a row: the given numbers with their jumps. */
function rowPicture(
  d: { start: number; step: number },
  withAnswer: boolean,
  conceal = false,
): NumberLineScene {
  const row = rowOf(d)
  const lo = 10 * Math.floor(Math.min(...row) / 10)
  const hi = 10 * Math.ceil(Math.max(...row) / 10)
  const shown = withAnswer ? row : row.slice(0, 3)
  return line(
    lo,
    hi === lo ? lo + 10 : hi,
    1,
    10,
    shown.map((at, i) => ({ at, tone: i < 3 ? ('a' as const) : ('b' as const) })),
    shown.slice(1).map((to, i) => ({ from: shown[i]!, to, label: stepLabel(d.step) })),
    conceal,
  )
}

function readPicture(d: Extract<Order100Data, { form: 'read' }>, extra: Partial<NumberLineScene>) {
  const s = scaleOf(d)
  return {
    ...line(s.min, s.max, d.tick, s.labelEvery, [{ at: d.n, label: '?', tone: 'a' }]),
    ...extra,
  }
}

const markPicture = (d: Extract<Order100Data, { form: 'mark' }>): NumberLineScene =>
  line(
    d.min,
    d.min + 20,
    1,
    10,
    d.marks.map((at, i) => ({ at, label: LETTERS[i]!, tone: 'a' as const })),
  )

export const order100Generator = defineGenerator({
  id: 'num.order100.basic',
  skill: 'num.order100',
  levels: LEVELS,
  generate: (level, rng): Order100Data => PICK[level.stage](rng),
  check: problemsOf,
  answer(d) {
    if (d.form === 'mark') return { kind: 'choice', count: 4, correct: d.marks.indexOf(d.n) }
    return { kind: 'number', value: rat(answerOf(d)) }
  },
  bugs(d) {
    const x = answerOf(d)
    const inRange = (v: number) => (v >= 1 && v <= 100 ? v : undefined)
    switch (d.form) {
      case 'after':
      case 'before': {
        const up = d.form === 'after'
        return distinctBugs(numberValue(x), [
          crosses(d.n, x)
            ? { tag: 'num.order100.ten-not-changed', answer: numberValue(up ? x - 10 : x + 10) }
            : undefined,
          {
            tag: 'num.order20.before-after-swapped',
            answer: numberValue(up ? d.n - 1 : d.n + 1),
          },
        ])
      }
      case 'chart': {
        const vertical = d.dir === 'up' || d.dir === 'down'
        const sign = Math.sign(DELTA[d.dir])
        const swapped = inRange(d.c + sign * (vertical ? 1 : 10))
        return distinctBugs(numberValue(x), [
          swapped === undefined
            ? undefined
            : { tag: 'num.order100.ten-and-one-confused', answer: numberValue(swapped) },
        ])
      }
      case 'read':
        if (d.tick === 1) {
          return distinctBugs(numberValue(x), [
            {
              tag: 'num.order20.counts-lines-not-steps',
              answer: numberValue(linesNotSteps(d.n, d.min)),
            },
          ])
        }
        return distinctBugs(numberValue(x), [
          {
            tag: 'num.order100.tick-read-as-one',
            answer: numberValue(labelBelow(d.n, d) + (d.n - labelBelow(d.n, d)) / d.tick),
          },
        ])
      case 'mark': {
        const index = d.marks.indexOf(linesNotSteps(d.n, d.min))
        return index < 0
          ? []
          : [{ tag: 'num.order20.counts-lines-not-steps', answer: { kind: 'choice', index } }]
      }
      case 'row': {
        const last = d.start + 2 * d.step
        const k = Math.abs(d.step)
        const sign = Math.sign(d.step)
        return distinctBugs(numberValue(x), [
          k !== 10 && crosses(last, x)
            ? { tag: 'num.order100.ten-not-changed', answer: numberValue(x - 10 * sign) }
            : undefined,
          k === 10
            ? { tag: 'num.order100.ten-and-one-confused', answer: numberValue(last + sign) }
            : undefined,
          k !== 10
            ? { tag: 'num.count20.step-of-one', answer: numberValue(last + sign) }
            : undefined,
        ])
      }
      default:
        return []
    }
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    switch (d.form) {
      case 'after':
      case 'before':
        return {
          ...t.say(`num.order20.prompt.${d.form}`, { n: d.n }),
          scenes: [neighbourPicture(d, answerOf(d), true)],
          input,
        }
      case 'ten-below':
      case 'ten-above': {
        const lo = 10 * tensOf(d.n)
        const below = d.form === 'ten-below'
        return {
          ...t.say('num.order100.prompt.ten', {
            chain: chainSaid(t, below ? [null, '<', d.n, '<', lo + 10] : [lo, '<', d.n, '<', null]),
            n: d.n,
            side: below ? 'below' : 'above',
          }),
          scenes: [tenPicture(d.n, answerOf(d), true)],
          input,
        }
      }
      case 'chart':
        return {
          ...t.say('num.order100.prompt.chart', { c: d.c, dir: d.dir }),
          scenes: [chartPicture(d)],
          input,
        }
      case 'read':
        return {
          ...t.say('num.order20.prompt.read'),
          scenes: [readPicture(d, { conceal: true })],
          input,
        }
      case 'mark':
        return {
          ...t.say('num.order20.prompt.mark', { n: d.n }),
          scenes: [markPicture(d)],
          input: { kind: 'choice', options: d.marks.map((_, i) => LETTERS[i]!) },
        }
      case 'row':
        return {
          ...t.say('num.count20.prompt.row', { row: rowSaid(t, [...rowOf(d).slice(0, 3), null]) }),
          scenes: [rowPicture(d, false, true)],
          input,
        }
    }
  },
  explain(d, t) {
    const x = answerOf(d)
    switch (d.form) {
      case 'after':
      case 'before': {
        const up = d.form === 'after'
        const eq = E.eq(up ? E.add(E.num(d.n), E.num(1)) : E.sub(E.num(d.n), E.num(1)), E.num(x))
        const last: Step = !crosses(d.n, x)
          ? t.say(`num.order20.step.${d.form}-result`, { n: d.n, x, eq })
          : up
            ? t.say('num.order100.step.full-ten', { n: d.n, eq })
            : t.say('num.order100.step.open-ten', { n: d.n, t: tensOf(d.n) - 1, eq })
        return [
          {
            ...t.say(`num.order20.step.${d.form}`, { n: d.n }),
            scene: neighbourPicture(d, x, false),
          },
          last,
        ]
      }
      case 'ten-below':
      case 'ten-above': {
        const lo = 10 * tensOf(d.n)
        return [
          {
            ...t.say('num.order100.step.ten-digits', { n: d.n, t: tensOf(d.n), u: onesOf(d.n) }),
            scene: tenPicture(d.n, x, false),
          },
          t.say('num.order100.step.ten-chain', {
            n: d.n,
            lo,
            hi: lo + 10,
            chain: chainSaid(t, [lo, '<', d.n, '<', lo + 10]),
          }),
        ]
      }
      case 'chart': {
        const window = chartWindow(d.c)
        const delta = DELTA[d.dir]
        return [
          {
            ...t.say('num.order100.step.chart-rule', { dir: d.dir }),
            scene: chart(window, {
              marks: [
                { at: d.c, tone: 'a' },
                { at: x, tone: 'b' },
              ],
            }),
          },
          t.say('num.order100.step.chart-result', {
            c: d.c,
            x,
            dir: d.dir,
            eq: E.eq(
              delta > 0 ? E.add(E.num(d.c), E.num(delta)) : E.sub(E.num(d.c), E.num(-delta)),
              E.num(x),
            ),
          }),
        ]
      }
      case 'read':
        return d.tick === 1 ? jumpSteps(d.n, d.min, t, readPicture(d, {})) : tickSteps(d, t)
      case 'mark':
        return jumpSteps(d.n, d.min, t, markPicture(d), LETTERS[d.marks.indexOf(d.n)] ?? '?')
      case 'row': {
        const last = d.start + 2 * d.step
        const k = Math.abs(d.step)
        return [
          {
            ...t.say('num.count20.step.row-rule', { k, dir: d.step > 0 ? 'up' : 'down' }),
            scene: rowPicture(d, false),
          },
          {
            ...t.say('num.count20.step.row-next', {
              last,
              x,
              eq: E.eq(
                d.step > 0 ? E.add(E.num(last), E.num(k)) : E.sub(E.num(last), E.num(k)),
                E.num(x),
              ),
            }),
            scene: rowPicture(d, true),
          },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'after':
      case 'before': {
        const x = answerOf(d)
        const second = !crosses(d.n, x)
          ? t.say(`num.order20.hint.${d.form}-line`, { n: d.n })
          : d.form === 'after'
            ? t.say('num.order100.hint.full-ten', { n: d.n })
            : t.say('num.order100.hint.open-ten', { n: d.n })
        return [t.say(`num.order20.hint.${d.form}`), second]
      }
      case 'ten-below':
      case 'ten-above':
        return [
          t.say('num.order100.hint.ten', { n: d.n }),
          t.say('num.order100.hint.ten-digit', { n: d.n, t: tensOf(d.n) }),
        ]
      case 'chart': {
        const vertical = d.dir === 'up' || d.dir === 'down'
        return [
          t.say(vertical ? 'num.order100.hint.chart-rows' : 'num.order100.hint.chart-fields'),
          t.say('num.order100.hint.chart-same', { kind: vertical ? 'column' : 'row' }),
        ]
      }
      case 'read':
        if (d.tick === 1) {
          return [
            t.say('num.order20.hint.nearest'),
            t.say('num.order20.hint.count-jumps', { label: nearestLabel(d.n, d.min) }),
          ]
        }
        return [t.say('num.order100.hint.tick'), tickCountHint(d, t)]
      case 'mark': {
        const label = nearestLabel(d.n, d.min)
        return [
          t.say('num.order20.hint.nearest-to', { x: d.n }),
          t.say('num.order20.hint.jumps-from', {
            label,
            dist: Math.abs(d.n - label),
            dir: d.n > label ? 'right' : 'left',
          }),
        ]
      }
      case 'row': {
        const row = rowOf(d)
        return [
          t.say('num.count20.hint.row-compare', { a: row[0]!, b: row[1]! }),
          t.say('num.count20.hint.row-next', {
            k: Math.abs(d.step),
            last: row[2]!,
            dir: d.step > 0 ? 'up' : 'down',
          }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.order100.ten-not-changed': {
        const up = d.form === 'after' || (d.form === 'row' && d.step > 0)
        return t.say('num.order100.feedback.ten-not-changed', { dir: up ? 'up' : 'down' })
      }
      case 'num.order100.ten-and-one-confused':
        return t.say('num.order100.feedback.ten-and-one', {
          kind:
            d.form === 'row'
              ? 'row'
              : d.form === 'chart' && (d.dir === 'left' || d.dir === 'right')
                ? 'fields'
                : 'rows',
        })
      case 'num.order100.tick-read-as-one':
        return d.form === 'read' ? t.say('num.order100.feedback.tick', { v: d.tick }) : undefined
      case 'num.order20.before-after-swapped':
        return d.form === 'after' || d.form === 'before'
          ? t.say('num.order20.feedback.swapped', { n: d.n, form: d.form })
          : undefined
      case 'num.order20.counts-lines-not-steps':
        return d.form === 'read' || d.form === 'mark'
          ? t.say('num.order20.feedback.lines', { label: nearestLabel(d.n, d.min) })
          : undefined
      case 'num.count20.step-of-one':
        return d.form === 'row'
          ? t.say('num.order100.feedback.step-of-one', {
              k: Math.abs(d.step),
              dir: d.step > 0 ? 'up' : 'down',
            })
          : undefined
      default:
        return undefined
    }
  },
})

/** Reading a line with ticks of 1: from the nearest label, count the jumps (as to 20). */
function jumpSteps(
  x: number,
  min: number,
  t: Toolkit,
  picture: NumberLineScene,
  letter?: string,
): Step[] {
  const label = nearestLabel(x, min)
  const dist = Math.abs(x - label)
  const eq = E.eq(
    x > label ? E.add(E.num(label), E.num(dist)) : E.sub(E.num(label), E.num(dist)),
    E.num(x),
  )
  return [
    { ...t.say('num.order20.step.start-at', { label }), scene: picture },
    {
      ...t.say('num.order20.step.jumps', { label, dist, dir: x > label ? 'right' : 'left' }),
      scene: { ...picture, jumps: [{ from: label, to: x, label: stepLabel(x - label) }] },
    },
    letter === undefined
      ? t.say('num.order20.step.read-result', { eq, x })
      : t.say('num.order20.step.mark-result', { eq, x, letter }),
  ]
}

/** The two labels whose distance tells the value of one tick. */
function tickSpan(d: Extract<Order100Data, { form: 'read' }>) {
  const s = scaleOf(d)
  const a = s.min
  const b = s.min + s.labelEvery * d.tick
  return { a, b, k: s.labelEvery }
}

const tickCountHint = (d: Extract<Order100Data, { form: 'read' }>, t: Toolkit) =>
  t.say('num.order100.hint.tick-count', tickSpan(d))

/** Ticks worth 2, 5 or 10: the value of one tick first, then jumps from the label before the mark. */
function tickSteps(d: Extract<Order100Data, { form: 'read' }>, t: Toolkit): Step[] {
  const label = labelBelow(d.n, d)
  const jumps = (d.n - label) / d.tick
  const stops = Array.from({ length: jumps }, (_, i) => label + (i + 1) * d.tick)
  return [
    {
      ...t.say('num.order100.step.tick-value', { ...tickSpan(d), v: d.tick }),
      scene: readPicture(d, {}),
    },
    {
      ...t.say('num.order100.step.tick-jumps', {
        label,
        jumps,
        v: d.tick,
        stops: rowSaid(t, stops),
      }),
      scene: readPicture(d, {
        jumps: [label, ...stops.slice(0, -1)].map((from) => ({
          from,
          to: from + d.tick,
          label: stepLabel(d.tick),
        })),
      }),
    },
    t.say('num.order20.step.read-result', {
      eq: E.eq(E.add(E.num(label), E.num(d.n - label)), E.num(d.n)),
      x: d.n,
    }),
  ]
}
