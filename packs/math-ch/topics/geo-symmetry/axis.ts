/**
 * geo.symmetry.axis (theory.md sections 3, 4 and 6): is the drawn line a mirror axis (yes / no),
 * which of the lines a–d is one, how many axes a shape has, and which of the figures A–D has
 * exactly two. Upright lines first, then slanted ones and shapes drawn turned.
 */
import { rat, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  localized,
  numberValue,
  type Point,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import {
  axesScene,
  fitScene,
  isUpright,
  shape,
  SHAPES,
  type ShapeId,
  uprightAxes,
} from './shapes.ts'

export const AXIS_GENERATOR = 'geo.symmetry.axis.basic'

/** Quarter turns of the drawing (0–3), counter-clockwise. */
type Turn = 0 | 1 | 2 | 3

export type AxisData =
  /** Is line `line` of the shape a mirror axis? */
  | { readonly form: 'yesno'; readonly shape: ShapeId; readonly turn: Turn; readonly line: number }
  /** Four lines of the shape, labelled a–d in this order; exactly one is an axis. */
  | {
      readonly form: 'which'
      readonly shape: ShapeId
      readonly turn: Turn
      readonly lines: readonly number[]
    }
  /** How many mirror axes the shape has. */
  | { readonly form: 'count'; readonly shape: ShapeId; readonly turn: Turn }
  /** Four figures A–D; exactly one has two axes. */
  | { readonly form: 'two'; readonly shapes: readonly ShapeId[] }

type Stage = 'upright' | 'lines' | 'count' | 'turned'

interface AxisLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly AxisLevel[] = [
  {
    b: -1.2,
    stage: 'upright',
    names: localized(
      'Ist das eine Spiegelachse?',
      'Est-ce un axe de symétrie ?',
      'È un asse di simmetria?',
      'Is it a line of symmetry?',
      'È quai ina axa da simetria?',
    ),
  },
  {
    b: -0.4,
    stage: 'lines',
    names: localized(
      'Die richtige Linie finden',
      'Trouver la bonne ligne',
      'Trovare la linea giusta',
      'Finding the right line',
      'Chattar la dretga lingia',
    ),
  },
  {
    b: 0.4,
    stage: 'count',
    names: localized(
      'Spiegelachsen zählen',
      'Compter les axes de symétrie',
      'Contare gli assi di simmetria',
      'Counting lines of symmetry',
      'Dumbrar axas da simetria',
    ),
  },
  {
    b: 1.2,
    stage: 'turned',
    names: localized(
      'Auch schräge Achsen',
      'Aussi des axes en biais',
      'Anche assi obliqui',
      'Slanted lines too',
      'Er axas sbiegas',
    ),
  },
]

const LETTERS = ['a', 'b', 'c', 'd'] as const
const NAMES = ['A', 'B', 'C', 'D'] as const

/** Shapes with lines to ask about. */
const LINE_SHAPES = (Object.keys(SHAPES) as ShapeId[]).filter((id) => shape(id).lines)
/** Shapes for "which line": at least one axis and three other lines. */
const WHICH_SHAPES = LINE_SHAPES.filter((id) => {
  const lines = shape(id).lines ?? []
  return lines.some((l) => l.axis) && lines.filter((l) => !l.axis).length >= 3
})
/** Count items before the turned shapes: most axes upright. */
const COUNT_BASIC: readonly ShapeId[] = [
  'rectangle',
  'square',
  'isosceles',
  'kite',
  'house',
  'arrow',
  'parallelogram',
  'ell',
  'letterH',
  'letterE',
  'letterT',
  'letterN',
]
/** Count items with slanted axes. */
const COUNT_TURNED: readonly ShapeId[] = [
  'square',
  'diamond',
  'rhombus',
  'cross',
  'equilateral',
  'hexagon',
  'parallelogram',
  'rectangle',
]
/** "Exactly two axes": the right one, one that has two upright axes of four, others. */
const TWO_RIGHT: readonly ShapeId[] = ['rectangle', 'rhombus', 'letterH']
const TWO_UPRIGHT: readonly ShapeId[] = ['square', 'cross', 'diamond']
const TWO_OTHER: readonly ShapeId[] = [
  'parallelogram',
  'kite',
  'house',
  'arrow',
  'ell',
  'letterE',
  'letterT',
  'letterN',
]

const axisCount = (id: ShapeId) => shape(id).axes.length

/** Turned a quarter turn `turn` times about the origin. */
function turnPoint(p: Point, turn: Turn): Point {
  let [x, y] = p
  for (let i = 0; i < turn; i++) [x, y] = [-y, x]
  return [x === 0 ? 0 : x, y === 0 ? 0 : y]
}

function shapeItem(id: ShapeId, turn: Turn, label?: string): FigureItem {
  const points = shape(id).points.map((p) => turnPoint(p, turn))
  return {
    kind: 'polygon',
    points,
    fill: true,
    ...(label ? { vertexLabels: [label] } : {}),
  }
}

function lineItem(id: ShapeId, turn: Turn, index: number, label?: string): FigureItem {
  const l = shape(id).lines![index]!
  return {
    kind: 'axis',
    from: turnPoint(l.from, turn),
    to: turnPoint(l.to, turn),
    ...(label ? { label } : {}),
  }
}

/** The shape and its real axes, turned like the item. */
function solvedScene(id: ShapeId, turn: Turn): FigureScene {
  const s = shape(id)
  return fitScene(
    [
      shapeItem(id, turn),
      ...s.axes.map(([from, to]): FigureItem => ({
        kind: 'axis',
        from: turnPoint(from, turn),
        to: turnPoint(to, turn),
      })),
    ],
    s.onGrid,
  )
}

/** Four shapes in a 2 × 2 arrangement on squared paper, each named at its first corner. */
function fourScene(ids: readonly ShapeId[]): FigureScene {
  const items = ids.map((id, i): FigureItem => {
    const dx = (i % 2) * 8 + 1
    const dy = (i < 2 ? 8 : 0) + 1
    return {
      kind: 'polygon',
      points: shape(id).points.map(([x, y]): Point => [x + dx, y + dy]),
      fill: true,
      vertexLabels: [NAMES[i]!],
    }
  })
  return { type: 'figure', grid: { width: 16, height: 16 }, items, conceal: true }
}

const turnOf = (n: number): Turn => (n % 4) as Turn

const answerIndex = (d: AxisData): number => {
  switch (d.form) {
    case 'yesno':
      return shape(d.shape).lines![d.line]!.axis ? 0 : 1
    case 'which':
      return d.lines.findIndex((i) => shape(d.shape).lines![i]!.axis)
    case 'two':
      return d.shapes.findIndex((id) => axisCount(id) === 2)
    case 'count':
      return axisCount(d.shape)
  }
}

const choice = (index: number): AnswerValue => ({ kind: 'choice', index })

function problems(d: AxisData, level: AxisLevel): string[] {
  const out: string[] = []
  const forms: Record<Stage, readonly AxisData['form'][]> = {
    upright: ['yesno'],
    lines: ['yesno', 'which'],
    count: ['count'],
    turned: ['count', 'two'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'yesno': {
      const l = shape(d.shape).lines?.[d.line]
      if (!l) out.push('no such line')
      else if (level.stage === 'upright' && !isUpright(l)) out.push('upright lines only')
      break
    }
    case 'which': {
      const lines = shape(d.shape).lines ?? []
      if (d.lines.length !== 4 || new Set(d.lines).size !== 4) out.push('four different lines')
      if (d.lines.filter((i) => lines[i]?.axis).length !== 1) out.push('exactly one axis')
      break
    }
    case 'count':
      if (!(level.stage === 'count' ? COUNT_BASIC : COUNT_TURNED).includes(d.shape))
        out.push('shape not in the level')
      break
    case 'two':
      if (d.shapes.length !== 4 || new Set(d.shapes).size !== 4) out.push('four different shapes')
      if (d.shapes.filter((id) => axisCount(id) === 2).length !== 1) out.push('exactly one with 2')
      break
  }
  return out
}

export const axisGenerator = defineGenerator({
  id: AXIS_GENERATOR,
  skill: 'geo.symmetry.axis',
  levels: LEVELS,
  generate(level, rng): AxisData {
    const turn = turnOf(rng.int(0, 3))
    switch (level.stage) {
      case 'upright': {
        const id = rng.pick(LINE_SHAPES)
        const upright = (shape(id).lines ?? [])
          .map((l, i) => ({ l, i }))
          .filter(({ l }) => isUpright(l))
        return { form: 'yesno', shape: id, turn, line: rng.pick(upright).i }
      }
      case 'lines': {
        if (rng.chance(0.4)) {
          const id = rng.pick(LINE_SHAPES)
          return { form: 'yesno', shape: id, turn, line: rng.int(0, shape(id).lines!.length - 1) }
        }
        const id = rng.pick(WHICH_SHAPES)
        const lines = shape(id).lines!.map((l, i) => ({ l, i }))
        const axis = rng.pick(lines.filter(({ l }) => l.axis)).i
        const halves = lines.filter(({ l }) => l.halves).map(({ i }) => i)
        const others = rng.shuffle(lines.filter(({ l }) => !l.axis && !l.halves).map(({ i }) => i))
        const first = halves.length > 0 ? [rng.pick(halves)] : []
        const rest = rng.shuffle([...halves.filter((i) => i !== first[0]), ...others])
        const picked = [axis, ...first, ...rest].slice(0, 4)
        return { form: 'which', shape: id, turn, lines: rng.shuffle(picked) }
      }
      case 'count':
        return { form: 'count', shape: rng.pick(COUNT_BASIC), turn }
      case 'turned': {
        if (rng.chance(0.6)) return { form: 'count', shape: rng.pick(COUNT_TURNED), turn }
        const right = rng.pick(TWO_RIGHT)
        const upright = rng.pick(TWO_UPRIGHT)
        const others = rng.shuffle([...TWO_OTHER]).slice(0, 2)
        return { form: 'two', shapes: rng.shuffle([right, upright, ...others]) }
      }
    }
  },
  check: problems,
  answer: (d) =>
    d.form === 'count'
      ? { kind: 'number', value: rat(answerIndex(d)) }
      : { kind: 'choice', count: d.form === 'yesno' ? 2 : 4, correct: answerIndex(d) },
  bugs(d) {
    switch (d.form) {
      case 'yesno': {
        const l = shape(d.shape).lines![d.line]!
        return distinctBugs(choice(answerIndex(d)), [
          l.halves ? { tag: 'geo.symmetry.axis.equal-halves', answer: choice(0) } : undefined,
          l.axis && !isUpright(l)
            ? { tag: 'geo.symmetry.axis.only-upright', answer: choice(1) }
            : undefined,
        ])
      }
      case 'which': {
        const halves = d.lines.findIndex((i) => shape(d.shape).lines![i]!.halves)
        return distinctBugs(choice(answerIndex(d)), [
          halves >= 0
            ? { tag: 'geo.symmetry.axis.equal-halves', answer: choice(halves) }
            : undefined,
        ])
      }
      case 'count': {
        const diagonal = d.shape === 'rectangle' ? 4 : d.shape === 'parallelogram' ? 2 : undefined
        return distinctBugs(numberValue(answerIndex(d)), [
          diagonal !== undefined
            ? { tag: 'geo.symmetry.axis.diagonal-of-rectangle', answer: numberValue(diagonal) }
            : undefined,
          { tag: 'geo.symmetry.axis.only-upright', answer: numberValue(uprightAxes(d.shape)) },
        ])
      }
      case 'two': {
        const upright = d.shapes.findIndex((id) => axisCount(id) !== 2 && uprightAxes(id) === 2)
        const para = d.shapes.indexOf('parallelogram')
        return distinctBugs(choice(answerIndex(d)), [
          upright >= 0
            ? { tag: 'geo.symmetry.axis.only-upright', answer: choice(upright) }
            : undefined,
          para >= 0
            ? { tag: 'geo.symmetry.axis.diagonal-of-rectangle', answer: choice(para) }
            : undefined,
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'yesno':
        return {
          ...t.say('geo.symmetry.axis.prompt.yesno'),
          scenes: [fitScene([shapeItem(d.shape, d.turn), lineItem(d.shape, d.turn, d.line)], true)],
          input: { kind: 'choice', options: [t.msg('geo.symmetry.yes'), t.msg('geo.symmetry.no')] },
        }
      case 'which':
        return {
          ...t.say('geo.symmetry.axis.prompt.which'),
          scenes: [
            fitScene(
              [
                shapeItem(d.shape, d.turn),
                ...d.lines.map((i, k) => lineItem(d.shape, d.turn, i, LETTERS[k])),
              ],
              true,
            ),
          ],
          input: { kind: 'choice', options: [...LETTERS] },
        }
      case 'count':
        return {
          ...t.say('geo.symmetry.axis.prompt.count'),
          scenes: [fitScene([shapeItem(d.shape, d.turn)], shape(d.shape).onGrid, true)],
          input: { kind: 'number' },
        }
      case 'two':
        return {
          ...t.say('geo.symmetry.axis.prompt.two'),
          scenes: [fourScene(d.shapes)],
          input: { kind: 'choice', options: [...NAMES] },
        }
    }
  },
  explain(d, t): Step[] {
    const fold = t.say('geo.symmetry.axis.step.fold')
    switch (d.form) {
      case 'yesno': {
        const l = shape(d.shape).lines![d.line]!
        const key = l.axis ? 'fits' : l.halves ? 'halves' : 'misses'
        return [
          fold,
          t.say(`geo.symmetry.axis.step.${key}`),
          {
            ...t.say('geo.symmetry.axis.step.all', { n: axisCount(d.shape) }),
            scene: solvedScene(d.shape, d.turn),
          },
        ]
      }
      case 'which': {
        const right = answerIndex(d)
        const halves = d.lines.findIndex((i) => shape(d.shape).lines![i]!.halves)
        return [
          fold,
          ...(halves >= 0
            ? [t.say('geo.symmetry.axis.step.halves-line', { l: LETTERS[halves]! })]
            : []),
          {
            ...t.say('geo.symmetry.axis.step.which', { l: LETTERS[right]! }),
            scene: fitScene(
              [
                shapeItem(d.shape, d.turn),
                lineItem(d.shape, d.turn, d.lines[right]!, LETTERS[right]),
              ],
              true,
            ),
          },
        ]
      }
      case 'count': {
        const steps: Step[] = [t.say('geo.symmetry.axis.step.try')]
        if (d.shape === 'rectangle' || d.shape === 'parallelogram')
          steps.push(t.say('geo.symmetry.axis.step.diagonals'))
        steps.push({
          ...t.say('geo.symmetry.axis.step.all', { n: axisCount(d.shape) }),
          scene: solvedScene(d.shape, d.turn),
        })
        return steps
      }
      case 'two': {
        const right = answerIndex(d)
        const list: Said = t.say('geo.symmetry.axis.step.counts', {
          a: axisCount(d.shapes[0]!),
          b: axisCount(d.shapes[1]!),
          c: axisCount(d.shapes[2]!),
          d: axisCount(d.shapes[3]!),
        })
        return [
          list,
          {
            ...t.say('geo.symmetry.axis.step.two', { l: NAMES[right]! }),
            scene: axesScene(d.shapes[right]!),
          },
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'yesno':
      case 'which':
        return [t.say('geo.symmetry.axis.hint.fold'), t.say('geo.symmetry.axis.hint.corners')]
      case 'count':
        return [t.say('geo.symmetry.axis.hint.try'), t.say('geo.symmetry.axis.hint.diagonals')]
      case 'two':
        return [t.say('geo.symmetry.axis.hint.each'), t.say('geo.symmetry.axis.hint.diagonals')]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'geo.symmetry.axis.equal-halves') return t.say('geo.symmetry.axis.feedback.halves')
    if (tag === 'geo.symmetry.axis.only-upright') return t.say('geo.symmetry.axis.feedback.upright')
    if (tag === 'geo.symmetry.axis.diagonal-of-rectangle') {
      return t.say('geo.symmetry.axis.feedback.diagonal', {
        n: d.form === 'count' ? axisCount(d.shape) : 0,
      })
    }
    return undefined
  },
})
