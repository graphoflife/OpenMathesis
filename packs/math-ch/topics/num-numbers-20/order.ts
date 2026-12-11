/**
 * Order to 20 (`num.order20`, theory.md sections 3–7): L1 before and after; L2 in between and in
 * which place; L3 reading the number line; L4 finding numbers on the number line.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { line, onesOf, reversed, rowSaid, stepLabel } from './common.ts'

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
    names: localized(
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
    names: localized(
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
    stage: 'find',
    names: localized(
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
            eq: E.eq(k > 0 ? E.add(E.num(d.n), E.num(1)) : E.sub(E.num(d.n), E.num(1)), E.num(x)),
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
        const eq = E.eq(
          d.n > label ? E.add(E.num(label), E.num(dist)) : E.sub(E.num(label), E.num(dist)),
          E.num(d.n),
        )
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
