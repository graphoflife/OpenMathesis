/**
 * Numbers to 20 (theory.md sections 3–7): counting with the full row of ten,
 * order on the number line, comparing by the ten first. The youngest learners:
 * a picture on most items, `conceal` wherever the item asks "how many?" or
 * "which number?" about the picture, and a spoken form for every prompt.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type DotFieldScene,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  type TwentyFrameScene,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { boxed, MINUS } from '../num-add-sub-20/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (value: number) => E.num(value)

/** The ones of a teen number, the ten of 20 counted as 10. */
const onesOf = (x: number) => (x >= 10 && x < 20 ? x - 10 : x)

/** The Zahlendreher rule: 10·u + 1 for 12–19 (theory.md section 6). */
const reversed = (x: number) => (x >= 12 && x <= 19 ? 10 * (x - 10) + 1 : undefined)

/** A twenty-frame with groups of counters, filled row by row. */
function frame(groups: readonly [number, 'a' | 'b'][], conceal = false): TwentyFrameScene {
  const counters = groups.filter(([count]) => count > 0).map(([count, tone]) => ({ count, tone }))
  return conceal ? { type: 'twenty-frame', counters, conceal } : { type: 'twenty-frame', counters }
}

/** The number line 0–20 with a tick per number and labels every five (theory.md section 4). */
function line(
  extra: Pick<NumberLineScene, 'marks' | 'jumps' | 'conceal'>,
  min = 0,
  max = 20,
  labelEvery = 5,
): NumberLineScene {
  return { type: 'number-line', min, max, tick: 1, labelEvery, ...extra }
}

/** "+2" or "−1" as a jump label. */
const stepLabel = (k: number) => (k < 0 ? `${MINUS}${-k}` : `+${k}`)

/** A plain list of numbers with the asked place as a box: "8, 9, 10, □". */
function rowSaid(t: Toolkit, items: readonly (number | null)[]): Said {
  const text = items.map((x) => (x === null ? '□' : t.num(x))).join(', ')
  return { text, spoken: items.map((x) => (x === null ? '…' : t.num(x))).join(', ') }
}

const relOf = (a: number, b: number) => (a < b ? 'lt' : a > b ? 'gt' : 'eq')
const SIGN = { lt: '<', gt: '>', eq: '=' } as const

/** "12 > 9", read "12 ist grösser als 9". */
export function relation(t: Toolkit, a: number, b: number): Said {
  const rel = relOf(a, b)
  return {
    text: `$${t.latex(n(a))} ${SIGN[rel]} ${t.latex(n(b))}$`,
    spoken: t.say('num.compare20.read', { a, b, rel }).spoken,
  }
}

/** A sorted chain "6 < 9 < 13 < 17", read as the list of numbers. */
function chain(t: Toolkit, numbers: readonly number[]): Said {
  const sorted = [...numbers].sort((x, y) => x - y)
  return {
    text: `$${sorted.map((x) => t.latex(n(x))).join(' < ')}$`,
    spoken: sorted.map((x) => t.num(x)).join(', '),
  }
}

// Counting to 20 ----------------------------------------------------------------------

/**
 * `frame`: how many counters (picture → number); `word`: a number word → digits;
 * `pick`: the picture and three numbers to choose from; `row`: a counting row
 * to continue (three numbers given, the fourth asked).
 */
export type Count20Data =
  | { readonly form: 'frame'; readonly n: number }
  | { readonly form: 'word'; readonly n: number }
  | { readonly form: 'pick'; readonly n: number; readonly options: readonly number[] }
  | { readonly form: 'row'; readonly start: number; readonly step: number }

interface Count20Level extends LevelDef {
  readonly stage: 'glance' | 'teens' | 'write' | 'rows'
}

const COUNT_LEVELS: readonly Count20Level[] = [
  {
    b: -1.2,
    stage: 'glance',
    names: same(
      'Bis 10 auf einen Blick',
      'Jusqu’à 10 d’un coup d’œil',
      'Fino a 10 a colpo d’occhio',
      'Up to 10 at a glance',
      'Fin 10 cun in egliada',
    ),
  },
  {
    b: -0.4,
    stage: 'teens',
    names: same(
      'Bis 20 mit der vollen Reihe',
      'Jusqu’à 20 avec la rangée pleine',
      'Fino a 20 con la fila piena',
      'Up to 20 with the full row',
      'Fin 20 cun la retscha plaina',
    ),
  },
  {
    b: 0.4,
    stage: 'write',
    names: same(
      'Zahlen lesen und schreiben',
      'Lire et écrire les nombres',
      'Leggere e scrivere i numeri',
      'Reading and writing numbers',
      'Leger e scriver dumbers',
    ),
  },
  {
    b: 1.2,
    stage: 'rows',
    names: same(
      'Zählreihen fortsetzen',
      'Continuer une suite',
      'Continuare una sequenza',
      'Continuing counting rows',
      'Cuntinuar retschas da dumbrar',
    ),
  },
]

const rowAnswer = (d: { start: number; step: number }) => d.start + 3 * d.step
const rowLast = (d: { start: number; step: number }) => d.start + 2 * d.step

function pickRow(rng: Rng): { start: number; step: number } {
  const step = rng.weighted<number>([
    [1, 3],
    [-1, 3],
    [2, 3],
    [-2, 2],
  ])
  if (step === 1) return { start: rng.chance(0.5) ? rng.int(7, 9) : rng.int(6, 17), step }
  if (step === -1) return { start: rng.chance(0.5) ? rng.int(11, 13) : rng.int(10, 20), step }
  if (step === 2) return { start: rng.int(0, 14), step }
  return { start: rng.int(6, 20), step }
}

function countAnswer(d: Count20Data): number {
  return d.form === 'row' ? rowAnswer(d) : d.n
}

export const count20Generator = defineGenerator({
  id: 'num.count20.basic',
  skill: 'num.count20',
  levels: COUNT_LEVELS,
  generate(level, rng): Count20Data {
    switch (level.stage) {
      case 'glance':
        return { form: 'frame', n: rng.int(3, 10) }
      case 'teens':
        return { form: 'frame', n: rng.chance(0.15) ? rng.pick([10, 20]) : rng.int(11, 19) }
      case 'write': {
        if (rng.chance(0.55)) {
          return { form: 'word', n: rng.chance(0.15) ? rng.pick([11, 20]) : rng.int(12, 19) }
        }
        const value = rng.int(12, 19)
        const neighbour = rng.chance(0.5) ? value - 1 : value + 1
        return {
          form: 'pick',
          n: value,
          options: rng.shuffle([value, reversed(value)!, neighbour]),
        }
      }
      case 'rows':
        return { form: 'row', ...pickRow(rng) }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const expected = { glance: 'frame', teens: 'frame', write: 'word|pick', rows: 'row' }[
      level.stage
    ]
    if (!expected.split('|').includes(d.form)) problems.push(`form ${d.form} not in the level`)
    if (d.form === 'row') {
      const values = [0, 1, 2, 3].map((i) => d.start + i * d.step)
      if (values.some((x) => x < 0 || x > 20)) problems.push('row leaves 0–20')
      if (![1, -1, 2, -2].includes(d.step)) problems.push('step must be ±1 or ±2')
      return problems
    }
    const [lo, hi] = { glance: [3, 10], teens: [10, 20], write: [11, 20], rows: [0, 0] }[
      level.stage
    ] as [number, number]
    if (d.n < lo || d.n > hi) problems.push('number outside the level')
    if (d.form === 'pick') {
      if (d.n === 11 || d.n === 20) problems.push('no 11 or 20 in items about reversal')
      if (d.options.length !== 3 || !d.options.includes(d.n)) problems.push('options must hold n')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'pick') return { kind: 'choice', count: 3, correct: d.options.indexOf(d.n) }
    return { kind: 'number', value: rat(countAnswer(d)) }
  },
  bugs(d) {
    if (d.form === 'pick') {
      const at = (value: number | undefined) => ({
        kind: 'choice' as const,
        index: value === undefined ? -1 : d.options.indexOf(value),
      })
      const rev = at(reversed(d.n))
      const missed = at(d.n - 1)
      const twice = at(d.n + 1)
      return [
        rev.index >= 0 ? { tag: 'num.count20.teen-digits-reversed', answer: rev } : undefined,
        missed.index >= 0 ? { tag: 'num.count20.counter-missed', answer: missed } : undefined,
        twice.index >= 0 ? { tag: 'num.count20.counter-counted-twice', answer: twice } : undefined,
      ].filter((b) => b !== undefined)
    }
    const x = countAnswer(d)
    const rev = reversed(x)
    if (d.form === 'row') {
      const last = rowLast(d)
      return distinctBugs(numberValue(x), [
        rev === undefined
          ? undefined
          : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(rev) },
        Math.abs(d.step) >= 2
          ? { tag: 'num.count20.step-of-one', answer: numberValue(last + Math.sign(d.step)) }
          : undefined,
        d.step < 0
          ? { tag: 'num.order20.before-after-swapped', answer: numberValue(last + 1) }
          : undefined,
      ])
    }
    return distinctBugs(numberValue(x), [
      rev === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(rev) },
      d.form === 'frame' && x > 1
        ? { tag: 'num.count20.counter-missed', answer: numberValue(x - 1) }
        : undefined,
      d.form === 'frame'
        ? { tag: 'num.count20.counter-counted-twice', answer: numberValue(x + 1) }
        : undefined,
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'frame':
        return {
          ...t.say('num.count20.prompt.frame'),
          scenes: [frame([[d.n, 'a']], true)],
          input: { kind: 'number' },
        }
      case 'word':
        return {
          ...t.say('num.count20.prompt.word', { word: t.say('num.count20.word', { n: d.n }) }),
          input: { kind: 'number' },
        }
      case 'pick':
        return {
          ...t.say('num.count20.prompt.pick'),
          scenes: [frame([[d.n, 'a']], true)],
          input: { kind: 'choice', options: d.options.map((x) => t.math(n(x))) },
        }
      case 'row': {
        const given = [0, 1, 2].map((i) => d.start + i * d.step)
        return {
          ...t.say('num.count20.prompt.row', { row: rowSaid(t, [...given, null]) }),
          scenes: [
            line({
              marks: given.map((at) => ({ at, tone: 'a' as const })),
              jumps: [
                { from: given[0]!, to: given[1]! },
                { from: given[1]!, to: given[2]! },
              ],
              conceal: true,
            }),
          ],
          input: { kind: 'number' },
        }
      }
    }
  },
  explain(d, t) {
    if (d.form === 'row') {
      const last = rowLast(d)
      const x = rowAnswer(d)
      const k = Math.abs(d.step)
      const given = [0, 1, 2].map((i) => d.start + i * d.step)
      return [
        {
          ...t.say('num.count20.step.row-rule', { k, dir: d.step > 0 ? 'up' : 'down' }),
          scene: line({
            marks: given.map((at) => ({ at, tone: 'a' as const })),
            jumps: [
              { from: given[0]!, to: given[1]!, label: stepLabel(d.step) },
              { from: given[1]!, to: given[2]!, label: stepLabel(d.step) },
            ],
          }),
        },
        {
          ...t.say('num.count20.step.row-next', {
            last,
            x,
            eq: E.eq(d.step > 0 ? E.add(n(last), n(k)) : E.sub(n(last), n(k)), n(x)),
          }),
          scene: line({
            marks: [...given, x].map((at, i) => ({
              at,
              tone: i < 3 ? ('a' as const) : ('b' as const),
            })),
            jumps: [{ from: last, to: x, label: stepLabel(d.step) }],
          }),
        },
      ]
    }
    const x = d.n
    if (d.form === 'word') {
      const ones = x - 10
      const word = t.say('num.count20.word', { n: x })
      if (x === 20) {
        return [
          { ...t.say('num.count20.step.word-twenty', { word }), scene: frame([[20, 'a']]) },
          t.say('num.count20.step.write-twenty'),
        ]
      }
      return [
        {
          ...t.say('num.count20.step.word', { word, ones }),
          scene: frame([
            [10, 'a'],
            [ones, 'b'],
          ]),
        },
        t.say('num.count20.step.write', { x, ones }),
      ]
    }
    return countFrameSteps(x, t)
  },
  hints(d, t) {
    switch (d.form) {
      case 'frame':
      case 'pick':
        return d.n <= 10
          ? [
              t.say('num.count20.hint.half'),
              t.say(d.n <= 5 ? 'num.count20.hint.touch' : 'num.count20.hint.five-more'),
            ]
          : [t.say('num.count20.hint.row'), t.say('num.count20.hint.count-on')]
      case 'word':
        return d.n === 20
          ? [t.say('num.count20.hint.word-tens'), t.say('num.count20.hint.twenty')]
          : [
              t.say('num.count20.hint.word-tens'),
              t.say('num.count20.hint.ten-first', { ones: d.n - 10 }),
            ]
      case 'row': {
        const given = [0, 1].map((i) => d.start + i * d.step)
        return [
          t.say('num.count20.hint.row-compare', { a: given[0]!, b: given[1]! }),
          t.say('num.count20.hint.row-next', {
            k: Math.abs(d.step),
            last: rowLast(d),
            dir: d.step > 0 ? 'up' : 'down',
          }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.count20.teen-digits-reversed':
        return t.say('num.count20.feedback.reversed', { ones: onesOf(countAnswer(d)) })
      case 'num.count20.counter-missed':
        return t.say('num.count20.feedback.missed', { big: countAnswer(d) > 10 ? 'yes' : 'no' })
      case 'num.count20.counter-counted-twice':
        return t.say('num.count20.feedback.twice')
      case 'num.count20.step-of-one':
        return t.say('num.count20.feedback.step-of-one')
      case 'num.order20.before-after-swapped':
        return t.say('num.count20.feedback.backward')
      default:
        return undefined
    }
  },
})

/** Seeing an amount on the frame: the half row (5), the full row (10), then the rest. */
function countFrameSteps(x: number, t: Toolkit): Step[] {
  if (x <= 4) return [{ ...t.say('num.count20.step.small', { x }), scene: frame([[x, 'a']]) }]
  if (x === 5) return [{ ...t.say('num.count20.step.five'), scene: frame([[5, 'a']]) }]
  if (x < 10) {
    const rest = x - 5
    return [
      {
        ...t.say('num.count20.step.five-and', { rest }),
        scene: frame([
          [5, 'a'],
          [rest, 'b'],
        ]),
      },
      t.say('num.count20.step.five-sum', { rest, x }),
    ]
  }
  if (x === 10) return [{ ...t.say('num.count20.step.ten'), scene: frame([[10, 'a']]) }]
  if (x === 20) {
    return [
      {
        ...t.say('num.count20.step.full-row'),
        scene: frame([
          [10, 'a'],
          [10, 'b'],
        ]),
      },
      t.say('num.count20.step.twenty'),
    ]
  }
  const ones = x - 10
  return [
    {
      ...t.say('num.count20.step.full-row'),
      scene: frame([
        [10, 'a'],
        [ones, 'b'],
      ]),
    },
    t.say('num.count20.step.ten-and', { ones, x }),
    t.say('num.count20.step.write', { x, ones }),
  ]
}

// Order to 20 ------------------------------------------------------------------------

/**
 * `after`/`before`: the neighbour of n; `between`: low, □, low + 2; `position`:
 * the k-th number of a row of six; `read`: the number at the mark "?" (labels
 * every 5); `mark`: which lettered mark shows n (labels every 10).
 */
export type Order20Data =
  | { readonly form: 'after' | 'before'; readonly n: number; readonly picture: boolean }
  | { readonly form: 'between'; readonly low: number }
  | { readonly form: 'position'; readonly start: number; readonly k: number }
  | { readonly form: 'read'; readonly n: number }
  | {
      readonly form: 'mark'
      readonly n: number
      /** 0 (line 0–20, labels 0, 10, 20) or 10 (line 10–20, labels 10, 20). */
      readonly min: number
      /** Positions of the marks A–D, left to right. */
      readonly marks: readonly number[]
    }

interface Order20Level extends LevelDef {
  readonly stage: 'neighbours' | 'between' | 'read' | 'find'
}

const ORDER_LEVELS: readonly Order20Level[] = [
  {
    b: -1.2,
    stage: 'neighbours',
    names: same(
      'Vorgänger und Nachfolger',
      'Le précédent et le suivant',
      'Il precedente e il successivo',
      'Before and after',
      'Il precedent ed il suandant',
    ),
  },
  {
    b: -0.4,
    stage: 'between',
    names: same(
      'Dazwischen und an welcher Stelle',
      'Entre deux nombres et à quelle place',
      'In mezzo e a quale posto',
      'In between and in which place',
      'Tranteren ed en tge plazza',
    ),
  },
  {
    b: 0.4,
    stage: 'read',
    names: same(
      'Zahlenstrahl lesen',
      'Lire la droite numérique',
      'Leggere la retta dei numeri',
      'Reading the number line',
      'Leger la lingia da dumbers',
    ),
  },
  {
    b: 1.2,
    stage: 'find',
    names: same(
      'Zahlen auf dem Zahlenstrahl finden',
      'Trouver les nombres sur la droite numérique',
      'Trovare i numeri sulla retta',
      'Finding numbers on the number line',
      'Chattar dumbers sin la lingia da dumbers',
    ),
  },
]

const LETTERS = ['A', 'B', 'C', 'D'] as const

/** The labelled tick nearest to x (the left one on a tie). */
function nearestLabel(x: number, min: number, every: number): number {
  const below = min + Math.floor((x - min) / every) * every
  const above = below + every
  return x - below <= above - x ? below : above
}

/** The "counts lines, not steps" answer: one too far from the nearest label (theory.md section 6). */
function linesNotSteps(x: number, min: number, every: number): number | undefined {
  const label = nearestLabel(x, min, every)
  if (label === x) return undefined
  return label < x ? x + 1 : x - 1
}

const orderAnswer = (d: Order20Data) => {
  switch (d.form) {
    case 'after':
      return d.n + 1
    case 'before':
      return d.n - 1
    case 'between':
      return d.low + 1
    case 'position':
      return d.start + d.k - 1
    case 'read':
    case 'mark':
      return d.n
  }
}

function pickMark(rng: Rng): Order20Data {
  const min = rng.chance(0.6) ? 0 : 10
  const free = Array.from({ length: 21 - min }, (_, i) => min + i).filter((x) => x % 10 !== 0)
  const target = rng.pick(free)
  const bug = linesNotSteps(target, min, 10)!
  const others = rng.sample(
    free.filter((x) => x !== target && x !== bug),
    2,
  )
  return { form: 'mark', n: target, min, marks: [target, bug, ...others].sort((a, b) => a - b) }
}

export const order20Generator = defineGenerator({
  id: 'num.order20.basic',
  skill: 'num.order20',
  levels: ORDER_LEVELS,
  generate(level, rng): Order20Data {
    switch (level.stage) {
      case 'neighbours':
        return {
          form: rng.chance(0.5) ? 'after' : 'before',
          n: rng.int(1, 19),
          picture: rng.chance(0.7),
        }
      case 'between':
        return rng.chance(0.6)
          ? { form: 'between', low: rng.int(0, 18) }
          : { form: 'position', start: rng.int(3, 14), k: rng.int(2, 6) }
      case 'read':
        return {
          form: 'read',
          n: rng.pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19]),
        }
      case 'find':
        return pickMark(rng)
    }
  },
  check(d, level) {
    const forms = {
      neighbours: ['after', 'before'],
      between: ['between', 'position'],
      read: ['read'],
      find: ['mark'],
    }[level.stage]
    const problems: string[] = []
    if (!forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
    const x = orderAnswer(d)
    if (x < 0 || x > 20) problems.push('answer outside 0–20')
    if (d.form === 'position' && (d.start + 5 > 20 || d.k < 2 || d.k > 6))
      problems.push('row must stay within 20, k from 2 to 6')
    if (d.form === 'read' && d.n % 5 === 0) problems.push('the mark must not be labelled')
    if (d.form === 'mark') {
      if (d.n % 10 === 0) problems.push('the number must not be labelled')
      if (d.marks.length !== 4 || new Set(d.marks).size !== 4) problems.push('four distinct marks')
      if (!d.marks.includes(d.n)) problems.push('a mark must show n')
      if (d.marks.some((x) => x < d.min || x > 20)) problems.push('mark outside the line')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'mark') return { kind: 'choice', count: 4, correct: d.marks.indexOf(d.n) }
    return { kind: 'number', value: rat(orderAnswer(d)) }
  },
  bugs(d) {
    if (d.form === 'mark') {
      const index = d.marks.indexOf(linesNotSteps(d.n, d.min, 10)!)
      return index < 0
        ? []
        : [{ tag: 'num.order20.counts-lines-not-steps', answer: { kind: 'choice', index } }]
    }
    const x = orderAnswer(d)
    const rev = reversed(x)
    const swapped = d.form === 'after' ? d.n - 1 : d.form === 'before' ? d.n + 1 : undefined
    const lines = d.form === 'read' ? linesNotSteps(d.n, 0, 5) : undefined
    return distinctBugs(numberValue(x), [
      rev === undefined
        ? undefined
        : { tag: 'num.count20.teen-digits-reversed', answer: numberValue(rev) },
      swapped === undefined
        ? undefined
        : { tag: 'num.order20.before-after-swapped', answer: numberValue(swapped) },
      lines === undefined
        ? undefined
        : { tag: 'num.order20.counts-lines-not-steps', answer: numberValue(lines) },
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'after':
      case 'before': {
        const x = orderAnswer(d)
        return {
          ...t.say(`num.order20.prompt.${d.form}`, { n: d.n }),
          ...(d.picture
            ? {
                scenes: [
                  line({
                    marks: [
                      { at: d.n, tone: 'a' },
                      { at: x, label: '?' },
                    ],
                    conceal: true,
                  }),
                ],
              }
            : {}),
          input: { kind: 'number' },
        }
      }
      case 'between':
        return {
          ...t.say('num.order20.prompt.between', {
            row: rowSaid(t, [d.low, null, d.low + 2]),
            low: d.low,
            high: d.low + 2,
          }),
          scenes: [
            line({
              marks: [
                { at: d.low, tone: 'a' },
                { at: d.low + 1, label: '?' },
                { at: d.low + 2, tone: 'a' },
              ],
              conceal: true,
            }),
          ],
          input: { kind: 'number' },
        }
      case 'position': {
        const row = Array.from({ length: 6 }, (_, i) => d.start + i)
        return {
          ...t.say('num.order20.prompt.position', { row: rowSaid(t, row), k: d.k }),
          input: { kind: 'number' },
        }
      }
      case 'read':
        return {
          ...t.say('num.order20.prompt.read'),
          scenes: [line({ marks: [{ at: d.n, label: '?', tone: 'a' }], conceal: true })],
          input: { kind: 'number' },
        }
      case 'mark':
        return {
          ...t.say('num.order20.prompt.mark', { n: d.n }),
          scenes: [
            line(
              { marks: d.marks.map((at, i) => ({ at, label: LETTERS[i]!, tone: 'a' as const })) },
              d.min,
              20,
              10,
            ),
          ],
          input: { kind: 'choice', options: d.marks.map((_, i) => LETTERS[i]!) },
        }
    }
  },
  explain(d, t) {
    const x = orderAnswer(d)
    switch (d.form) {
      case 'after':
      case 'before': {
        const k = d.form === 'after' ? 1 : -1
        return [
          {
            ...t.say(`num.order20.step.${d.form}`, { n: d.n }),
            scene: line({
              marks: [
                { at: d.n, tone: 'a' },
                { at: x, tone: 'b' },
              ],
              jumps: [{ from: d.n, to: x, label: stepLabel(k) }],
            }),
          },
          t.say(`num.order20.step.${d.form}-result`, {
            n: d.n,
            x,
            eq: E.eq(k > 0 ? E.add(n(d.n), n(1)) : E.sub(n(d.n), n(1)), n(x)),
          }),
        ]
      }
      case 'between':
        return [
          {
            ...t.say('num.order20.step.between', { low: d.low, high: d.low + 2 }),
            scene: line({
              marks: [
                { at: d.low, tone: 'a' },
                { at: x, tone: 'b' },
                { at: d.low + 2, tone: 'a' },
              ],
              jumps: [
                { from: d.low, to: x, label: '+1' },
                { from: x, to: d.low + 2, label: '+1' },
              ],
            }),
          },
          t.say('num.order20.step.between-result', { low: d.low, high: d.low + 2, x }),
        ]
      case 'position':
        return [
          t.say('num.order20.step.position', { first: d.start, second: d.start + 1 }),
          t.say('num.order20.step.position-result', { k: d.k, x }),
        ]
      case 'read':
      case 'mark': {
        const every = d.form === 'read' ? 5 : 10
        const min = d.form === 'read' ? 0 : d.min
        const label = nearestLabel(d.n, min, every)
        const dist = Math.abs(d.n - label)
        const dir = d.n > label ? 'right' : 'left'
        const marks: NumberLineScene['marks'] =
          d.form === 'read'
            ? [
                { at: label, tone: 'b' },
                { at: d.n, label: '?', tone: 'a' },
              ]
            : d.marks.map((at, i) => ({ at, label: LETTERS[i]!, tone: 'a' as const }))
        const eq = E.eq(d.n > label ? E.add(n(label), n(dist)) : E.sub(n(label), n(dist)), n(d.n))
        return [
          {
            ...t.say('num.order20.step.start-at', { label }),
            scene: line({ marks }, min, 20, every),
          },
          {
            ...t.say('num.order20.step.jumps', { label, dist, dir }),
            scene: line(
              { marks, jumps: [{ from: label, to: d.n, label: stepLabel(d.n - label) }] },
              min,
              20,
              every,
            ),
          },
          d.form === 'read'
            ? t.say('num.order20.step.read-result', { eq, x: d.n })
            : t.say('num.order20.step.mark-result', {
                eq,
                x: d.n,
                letter: LETTERS[d.marks.indexOf(d.n)]!,
              }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'after':
      case 'before':
        return [
          t.say(`num.order20.hint.${d.form}`),
          t.say(`num.order20.hint.${d.form}-line`, { n: d.n }),
        ]
      case 'between':
        return [
          t.say('num.order20.hint.between', { low: d.low, high: d.low + 2 }),
          t.say('num.order20.hint.between-next', { low: d.low }),
        ]
      case 'position':
        return [t.say('num.order20.hint.position'), t.say('num.order20.hint.position-finger')]
      case 'read':
      case 'mark': {
        const every = d.form === 'read' ? 5 : 10
        const label = nearestLabel(d.n, d.form === 'read' ? 0 : d.min, every)
        return d.form === 'read'
          ? [t.say('num.order20.hint.nearest'), t.say('num.order20.hint.count-jumps', { label })]
          : [
              t.say('num.order20.hint.nearest-to', { x: d.n }),
              t.say('num.order20.hint.jumps-from', {
                label,
                dist: Math.abs(d.n - label),
                dir: d.n > label ? 'right' : 'left',
              }),
            ]
      }
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.count20.teen-digits-reversed':
        return t.say('num.count20.feedback.reversed', { ones: onesOf(orderAnswer(d)) })
      case 'num.order20.before-after-swapped':
        return d.form === 'after' || d.form === 'before'
          ? t.say('num.order20.feedback.swapped', { n: d.n, form: d.form })
          : undefined
      case 'num.order20.counts-lines-not-steps': {
        if (d.form !== 'read' && d.form !== 'mark') return undefined
        const every = d.form === 'read' ? 5 : 10
        return t.say('num.order20.feedback.lines', {
          label: nearestLabel(d.n, d.form === 'read' ? 0 : d.min, every),
        })
      }
      default:
        return undefined
    }
  },
})

// Comparing to 20 ----------------------------------------------------------------------

/**
 * `frames`: two frames, where are more (top, bottom, the same); `sign`: a □ b
 * with <, >, =; `larger`: which of two numbers is larger; `extreme`: the
 * largest or smallest of three or four; `more`: how many more or fewer.
 */
export type Compare20Data =
  | { readonly form: 'frames'; readonly top: number; readonly bottom: number }
  | {
      readonly form: 'sign'
      readonly a: number
      readonly b: number
      readonly picture: 'frames' | 'line'
    }
  | { readonly form: 'larger'; readonly a: number; readonly b: number }
  | {
      readonly form: 'extreme'
      readonly numbers: readonly number[]
      readonly want: 'largest' | 'smallest'
    }
  | {
      readonly form: 'more'
      readonly top: number
      readonly bottom: number
      readonly ask: 'more' | 'fewer'
    }

interface Compare20Level extends LevelDef {
  readonly stage: 'pictures' | 'to10' | 'teens' | 'several'
}

const COMPARE_LEVELS: readonly Compare20Level[] = [
  {
    b: -1.2,
    stage: 'pictures',
    names: same(
      'Mengen vergleichen',
      'Comparer des quantités',
      'Confrontare quantità',
      'Comparing amounts',
      'Cumparegliar quantitads',
    ),
  },
  {
    b: -0.4,
    stage: 'to10',
    names: same(
      'Zeichen bis 10',
      'Les signes jusqu’à 10',
      'I segni fino a 10',
      'Signs up to 10',
      'Ils segns fin 10',
    ),
  },
  {
    b: 0.4,
    stage: 'teens',
    names: same(
      'Mit Zehnerzahlen',
      'Avec les nombres de 10 à 20',
      'Con i numeri da 10 a 20',
      'With teen numbers',
      'Cun ils dumbers da 10 fin 20',
    ),
  },
  {
    b: 1.2,
    stage: 'several',
    names: same(
      'Grösste, kleinste, wie viele mehr',
      'Le plus grand, le plus petit, combien de plus',
      'Il più grande, il più piccolo, quanti di più',
      'Largest, smallest, how many more',
      'Il pli grond, il pli pitschen, quants dapli',
    ),
  },
]

/** a and b for the teen level: mostly a teen number whose ones are at most the one-digit number. */
function pickTeenPair(rng: Rng): [number, number] {
  const kind = rng.weighted<'trap' | 'teens' | 'plain'>([
    ['trap', 6],
    ['teens', 2.5],
    ['plain', 1.5],
  ])
  let teen: number
  let other: number
  if (kind === 'trap') {
    other = rng.int(2, 9)
    teen = 10 + rng.int(Math.max(1, other - 7), other)
  } else if (kind === 'teens') {
    teen = rng.int(11, 19)
    other = rng.int(11, 18)
    if (other >= teen) other++
    if (other > 19) other = teen - 1
  } else {
    other = rng.int(2, 8)
    teen = 10 + rng.int(other + 1, 9)
  }
  return rng.chance(0.5) ? [teen, other] : [other, teen]
}

const SIGN_INDEX = { lt: 0, gt: 1, eq: 2 } as const

/** The sign a student who looks at the ones only would set (theory.md section 6). */
function onesOnlyRel(a: number, b: number) {
  return a >= 10 || b >= 10 ? relOf(a % 10, b % 10) : undefined
}

/** Whether the number has a full ten (10 to 20). */
const hasTen = (x: number) => x >= 10

export const compare20Generator = defineGenerator({
  id: 'num.compare20.basic',
  skill: 'num.compare20',
  levels: COMPARE_LEVELS,
  generate(level, rng): Compare20Data {
    switch (level.stage) {
      case 'pictures': {
        const top = rng.int(3, 15)
        const diff = rng.chance(0.12) ? 0 : rng.int(1, 5)
        const other = rng.chance(0.5) && top - diff >= 3 ? top - diff : top + diff
        return { form: 'frames', top, bottom: other > 15 ? top - diff : other }
      }
      case 'to10': {
        const a = rng.int(1, 10)
        if (rng.chance(0.12)) return { form: 'sign', a, b: a, picture: 'frames' }
        const b = rng.int(1, 9)
        return { form: 'sign', a, b: b >= a ? b + 1 : b, picture: 'frames' }
      }
      case 'teens': {
        if (rng.chance(0.3)) {
          const [a, b] = pickTeenPair(rng)
          return { form: 'larger', a, b }
        }
        if (rng.chance(0.1)) {
          const a = rng.int(11, 19)
          return { form: 'sign', a, b: a, picture: 'line' }
        }
        const [a, b] = pickTeenPair(rng)
        return { form: 'sign', a, b, picture: 'line' }
      }
      case 'several': {
        if (rng.chance(0.5)) {
          const count = rng.chance(0.5) ? 3 : 4
          const small = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], count === 3 ? 1 : 2)
          const teens = rng.sample([11, 12, 13, 14, 15, 16, 17, 18, 19], count - small.length)
          return {
            form: 'extreme',
            numbers: rng.shuffle([...small, ...teens]),
            want: rng.chance(0.5) ? 'largest' : 'smallest',
          }
        }
        const larger = rng.int(6, 20)
        const smaller = larger - rng.int(1, 5)
        const largerOnTop = rng.chance(0.5)
        return {
          form: 'more',
          top: largerOnTop ? larger : smaller,
          bottom: largerOnTop ? smaller : larger,
          ask: rng.chance(0.6) ? 'more' : 'fewer',
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const forms = {
      pictures: ['frames'],
      to10: ['sign'],
      teens: ['sign', 'larger'],
      several: ['extreme', 'more'],
    }[level.stage]
    if (!forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
    switch (d.form) {
      case 'frames':
        if (d.top < 3 || d.top > 15 || d.bottom < 3 || d.bottom > 15) problems.push('amounts 3–15')
        if (Math.abs(d.top - d.bottom) > 5) problems.push('difference at most 5')
        break
      case 'sign':
        if (level.stage === 'to10' && (d.a > 10 || d.b > 10)) problems.push('numbers up to 10')
        if (level.stage === 'teens' && d.a < 11 && d.b < 11) problems.push('a teen number')
        if (Math.min(d.a, d.b) < 1 || Math.max(d.a, d.b) > 20) problems.push('numbers 1–20')
        break
      case 'larger':
        if (d.a === d.b) problems.push('two different numbers')
        if (d.a < 11 && d.b < 11) problems.push('a teen number')
        break
      case 'extreme':
        if (new Set(d.numbers).size !== d.numbers.length) problems.push('distinct numbers')
        if (d.numbers.length < 3 || d.numbers.length > 4) problems.push('three or four numbers')
        if (!d.numbers.some(hasTen) || d.numbers.every(hasTen))
          problems.push('mix with and without ten')
        break
      case 'more': {
        const diff = Math.abs(d.top - d.bottom)
        if (diff < 1 || diff > 5) problems.push('difference 1–5')
        if (Math.max(d.top, d.bottom) > 20 || Math.min(d.top, d.bottom) < 1) problems.push('1–20')
        break
      }
    }
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'frames':
        return {
          kind: 'choice',
          count: 3,
          correct: d.top > d.bottom ? 0 : d.top < d.bottom ? 1 : 2,
        }
      case 'sign':
        return { kind: 'choice', count: 3, correct: SIGN_INDEX[relOf(d.a, d.b)] }
      case 'larger':
        return { kind: 'choice', count: 2, correct: d.a > d.b ? 0 : 1 }
      case 'extreme':
        return {
          kind: 'choice',
          count: d.numbers.length,
          correct: d.numbers.indexOf(extremeOf(d.numbers, d.want)),
        }
      case 'more':
        return { kind: 'number', value: rat(Math.abs(d.top - d.bottom)) }
    }
  },
  bugs(d) {
    const choice = (index: number) => ({ kind: 'choice' as const, index })
    switch (d.form) {
      case 'frames':
        return []
      case 'sign': {
        const correct = relOf(d.a, d.b)
        const onesOnly = onesOnlyRel(d.a, d.b)
        const out = []
        if (onesOnly !== undefined && onesOnly !== correct)
          out.push({ tag: 'num.compare20.ones-only', answer: choice(SIGN_INDEX[onesOnly]) })
        if (correct !== 'eq') {
          const other = SIGN_INDEX[correct === 'lt' ? 'gt' : 'lt']
          if (!out.some((b) => b.answer.index === other))
            out.push({ tag: 'num.compare20.sign-reversed', answer: choice(other) })
        }
        return out
      }
      case 'larger': {
        const onesOnly = onesOnlyRel(d.a, d.b)
        if (onesOnly === undefined || onesOnly === 'eq' || onesOnly === relOf(d.a, d.b)) return []
        return [{ tag: 'num.compare20.ones-only', answer: choice(onesOnly === 'gt' ? 0 : 1) }]
      }
      case 'extreme': {
        const ones = d.numbers.map((x) => x % 10)
        const pick = d.want === 'largest' ? Math.max(...ones) : Math.min(...ones)
        const candidates = d.numbers.filter((x) => x % 10 === pick)
        const correct = extremeOf(d.numbers, d.want)
        if (candidates.length !== 1 || candidates[0] === correct) return []
        return [
          { tag: 'num.compare20.ones-only', answer: choice(d.numbers.indexOf(candidates[0]!)) },
        ]
      }
      case 'more':
        return distinctBugs(numberValue(Math.abs(d.top - d.bottom)), [
          {
            tag: 'num.compare20.larger-not-difference',
            answer: numberValue(Math.max(d.top, d.bottom)),
          },
        ])
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'frames':
        return {
          ...t.say('num.compare20.prompt.frames'),
          scenes: [frame([[d.top, 'a']], true), frame([[d.bottom, 'b']], true)],
          input: {
            kind: 'choice',
            options: [
              t.msg('num.compare20.option.top'),
              t.msg('num.compare20.option.bottom'),
              t.msg('num.compare20.option.same'),
            ],
          },
        }
      case 'sign':
        return {
          ...t.say('num.compare20.prompt.sign', {
            task: boxed(t, [d.a, null, d.b]),
            a: d.a,
            b: d.b,
          }),
          scenes:
            d.picture === 'frames'
              ? [frame([[d.a, 'a']]), frame([[d.b, 'b']])]
              : [
                  line({
                    marks: [
                      { at: d.a, tone: 'a' },
                      { at: d.b, tone: 'b' },
                    ],
                  }),
                ],
          input: { kind: 'choice', options: ['$<$', '$>$', '$=$'] },
        }
      case 'larger':
        return {
          ...t.say('num.compare20.prompt.larger', { a: d.a, b: d.b }),
          input: { kind: 'choice', options: [t.math(n(d.a)), t.math(n(d.b))] },
        }
      case 'extreme':
        return {
          ...t.say('num.compare20.prompt.extreme', {
            want: d.want,
            list: rowSaid(t, d.numbers),
          }),
          input: { kind: 'choice', options: d.numbers.map((x) => t.math(n(x))) },
        }
      case 'more':
        return {
          ...t.say('num.compare20.prompt.more', {
            top: d.top,
            bottom: d.bottom,
            ask: d.ask,
            side: (d.ask === 'more') === d.top > d.bottom ? 'top' : 'bottom',
          }),
          scenes: [frame([[d.top, 'a']]), frame([[d.bottom, 'b']])],
          input: { kind: 'number' },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'frames':
      case 'more':
        return pairSteps(d, t)
      case 'sign':
      case 'larger': {
        const steps = whichLargerSteps(d.a, d.b, t)
        if (d.form === 'larger') return steps
        steps.push(
          t.say(d.a === d.b ? 'num.compare20.step.sign-equal' : 'num.compare20.step.sign', {
            rel: relation(t, d.a, d.b),
          }),
        )
        return steps
      }
      case 'extreme': {
        const x = extremeOf(d.numbers, d.want)
        return [
          t.say('num.compare20.step.ten-first'),
          t.say('num.compare20.step.order', { chain: chain(t, d.numbers) }),
          t.say('num.compare20.step.extreme', { want: d.want, x }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'frames':
        return [t.say('num.compare20.hint.pairs'), t.say('num.compare20.hint.no-partner')]
      case 'more':
        return [
          t.say('num.compare20.hint.pairs'),
          t.say('num.compare20.hint.count-up', {
            small: Math.min(d.top, d.bottom),
            large: Math.max(d.top, d.bottom),
          }),
        ]
      case 'sign':
      case 'larger': {
        const hints = [t.say('num.compare20.hint.which'), largerHint(d.a, d.b, t)]
        if (d.form === 'sign') hints.push(t.say('num.compare20.hint.open-side'))
        return hints
      }
      case 'extreme':
        return [t.say('num.compare20.hint.tens-first'), t.say('num.compare20.hint.order')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.compare20.ones-only': {
        if (d.form === 'extreme') return t.say('num.compare20.feedback.ones-only-many')
        if (d.form !== 'sign' && d.form !== 'larger') return undefined
        const big = Math.max(d.a, d.b)
        const small = Math.min(d.a, d.b)
        return t.say('num.compare20.feedback.ones-only', { big, small })
      }
      case 'num.compare20.sign-reversed':
        return t.say('num.compare20.feedback.sign-reversed')
      case 'num.compare20.larger-not-difference':
        return d.form === 'more'
          ? t.say('num.compare20.feedback.larger-not-difference', {
              large: Math.max(d.top, d.bottom),
            })
          : undefined
      default:
        return undefined
    }
  },
})

function extremeOf(numbers: readonly number[], want: 'largest' | 'smallest'): number {
  return want === 'largest' ? Math.max(...numbers) : Math.min(...numbers)
}

/** Pairing on a two-row dot field: the larger amount above, the empty places below have no partner. */
function pairSteps(d: Extract<Compare20Data, { form: 'frames' | 'more' }>, t: Toolkit): Step[] {
  const large = Math.max(d.top, d.bottom)
  const small = Math.min(d.top, d.bottom)
  const diff = large - small
  const field: DotFieldScene = {
    type: 'dot-field',
    rows: 2,
    cols: large,
    fill: [
      { count: large, tone: d.top >= d.bottom ? 'a' : 'b' },
      { count: small, tone: d.top >= d.bottom ? 'b' : 'a' },
    ],
  }
  const first = { ...t.say('num.compare20.step.pairs'), scene: field }
  if (diff === 0) return [first, t.say('num.compare20.step.same')]
  const side = d.top > d.bottom ? 'top' : 'bottom'
  if (d.form === 'frames') {
    return [first, t.say('num.compare20.step.no-partner', { diff, small, side })]
  }
  return [
    first,
    t.say('num.compare20.step.no-partner', { diff, small, side }),
    t.say('num.compare20.step.more-result', {
      eq: E.eq(E.add(n(small), n(diff)), n(large)),
      diff,
      ask: d.ask,
      side: d.ask === 'more' ? side : side === 'top' ? 'bottom' : 'top',
    }),
  ]
}

/** Which of two numbers is larger: by the full ten first, then by the ones (theory.md section 5). */
function whichLargerSteps(a: number, b: number, t: Toolkit): Step[] {
  if (a === b) return [t.say('num.compare20.step.equal', { a })]
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  const result = t.say('num.compare20.step.larger', { big, small })
  if (hasTen(big) && !hasTen(small)) {
    return [
      {
        ...t.say('num.compare20.step.one-ten', { big, ones: big - 10, small }),
        scene: frame([
          [10, 'a'],
          [big - 10, 'a'],
        ]),
      },
      result,
    ]
  }
  if (hasTen(small)) {
    return [t.say('num.compare20.step.both-tens', { ua: a - 10, ub: b - 10, a, b }), result]
  }
  return [
    {
      ...t.say('num.compare20.step.right', { big, small }),
      scene: line(
        {
          marks: [
            { at: small, tone: 'b' },
            { at: big, tone: 'a' },
          ],
        },
        0,
        10,
        5,
      ),
    },
    result,
  ]
}

function largerHint(a: number, b: number, t: Toolkit): Said {
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  if (a === b) return t.say('num.compare20.hint.same-number')
  if (hasTen(big) && !hasTen(small))
    return t.say('num.compare20.hint.full-row', { big, ones: big - 10, small })
  if (hasTen(small)) return t.say('num.compare20.hint.both-tens')
  return t.say('num.compare20.hint.right')
}
