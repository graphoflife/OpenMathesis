/**
 * Counting to 20 (`num.count20`, theory.md sections 3–7): L1 up to 10 at a glance; L2 up to 20 with
 * the full row; L3 reading and writing numbers; L4 continuing counting rows.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { frame, line, onesOf, reversed, rowSaid, stepLabel } from './common.ts'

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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
          input: { kind: 'choice', options: d.options.map((x) => t.math(E.num(x))) },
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
            eq: E.eq(
              d.step > 0 ? E.add(E.num(last), E.num(k)) : E.sub(E.num(last), E.num(k)),
              E.num(x),
            ),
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
