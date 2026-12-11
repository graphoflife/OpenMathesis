/**
 * Perimeter on squared paper (`geo.perimeter.grid`): rectangles, step shapes, "which figure has the
 * largest perimeter?" (choice), shapes with a notch.
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import {
  borderSquares,
  changes,
  choiceScene,
  colArea,
  colPerimeter,
  columnPoints,
  type Columns,
  gridOf,
  hasNotch,
  isRect,
  K,
  labelledGrid,
  LETTERS,
  qty,
  randomColumns,
  sidesOf,
  uniqueMax,
} from './common.ts'

/** One shape: how long is the perimeter? Three shapes: which has the largest perimeter? */
export interface PerimeterGridData {
  readonly shapes: readonly Columns[]
}

interface PerimeterGridLevel extends LevelDef {
  readonly stage: 'rect' | 'steps' | 'choice' | 'notch'
}

const PERIMETER_GRID_LEVELS: readonly PerimeterGridLevel[] = [
  {
    b: -1.2,
    stage: 'rect',
    names: localized(
      'Rechtecke bis 6 × 4',
      'Rectangles jusqu’à 6 × 4',
      'Rettangoli fino a 6 × 4',
      'Rectangles up to 6 × 4',
      'Rectangels fin 6 × 4',
    ),
  },
  {
    b: -0.4,
    stage: 'steps',
    names: localized(
      'L- und Treppenformen',
      'Formes en L et en escalier',
      'Forme a L e a scala',
      'L-shapes and steps',
      'Furmas en L ed en stgala',
    ),
  },
  {
    b: 0.4,
    stage: 'choice',
    names: localized(
      'Welche Figur hat den grössten Umfang?',
      'Quelle figure a le plus grand périmètre ?',
      'Quale figura ha il perimetro maggiore?',
      'Which figure has the largest perimeter?',
      'Tge figura ha la pli gronda circumferenza?',
    ),
  },
  {
    b: 1.1,
    stage: 'notch',
    names: localized(
      'Figuren mit Einbuchtung, bis 40 cm',
      'Figures avec une encoche, jusqu’à 40 cm',
      'Figure con una rientranza, fino a 40 cm',
      'Shapes with a notch, up to 40 cm',
      'Figuras cun ina entaglia, fin 40 cm',
    ),
  },
]

export const perimeterGridGenerator = defineGenerator({
  id: 'geo.perimeter.grid.basic',
  skill: 'geo.perimeter.grid',
  levels: PERIMETER_GRID_LEVELS,
  generate(level, rng): PerimeterGridData {
    switch (level.stage) {
      case 'rect': {
        const w = rng.int(2, 6)
        const h = rng.int(2, 4)
        return { shapes: [Array.from({ length: w }, () => h)] }
      }
      case 'steps':
        return { shapes: [randomColumns(rng, rng.int(2, 4), 8, 5)] }
      case 'choice':
        for (let tries = 0; tries < 200; tries++) {
          const shapes = [0, 1, 2].map(() => randomColumns(rng, rng.int(1, 3), 6, 4))
          const per = shapes.map(colPerimeter)
          if (new Set(per).size < 3) continue
          const best = uniqueMax(per)
          if (best !== uniqueMax(shapes.map(colArea)) || tries > 150) return { shapes }
        }
        return {
          shapes: [
            [1, 1, 1, 1, 1, 1],
            [3, 3, 3],
            [2, 2, 1],
          ],
        }
      case 'notch':
        for (let tries = 0; tries < 200; tries++) {
          const cols = randomColumns(rng, rng.int(3, 5), 10, 7, 2)
          if (hasNotch(cols) && colPerimeter(cols) <= 40) return { shapes: [cols] }
        }
        return { shapes: [[4, 4, 2, 2, 4, 3]] }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const cols = d.shapes[0]!
    switch (level.stage) {
      case 'rect':
        if (d.shapes.length !== 1 || !isRect(cols)) problems.push('one rectangle')
        if (cols.length < 2 || cols.length > 6 || cols[0]! < 2 || cols[0]! > 4)
          problems.push('rectangle up to 6 × 4')
        break
      case 'steps': {
        const k = changes(cols)
        if (k < 1 || k > 3) problems.push('6–10 corners')
        if (cols.length > 8) problems.push('at most 8 wide')
        break
      }
      case 'choice':
        if (d.shapes.length !== 3) problems.push('three shapes')
        if (new Set(d.shapes.map(colPerimeter)).size !== 3) problems.push('perimeters must differ')
        break
      case 'notch':
        if (!hasNotch(cols)) problems.push('needs a notch')
        if (colPerimeter(cols) > 40) problems.push('perimeter up to 40 cm')
        if (changes(cols) > 4) problems.push('at most 12 corners')
        break
    }
    return problems
  },
  answer(d) {
    if (d.shapes.length === 3)
      return { kind: 'choice', count: 3, correct: uniqueMax(d.shapes.map(colPerimeter))! }
    return { kind: 'number', value: rat(colPerimeter(d.shapes[0]!)) }
  },
  bugs(d) {
    if (d.shapes.length === 3) {
      const correct = uniqueMax(d.shapes.map(colPerimeter))!
      const pick = (tag: string, i: number | undefined) =>
        i === undefined ? undefined : { tag, answer: { kind: 'choice' as const, index: i } }
      return distinctBugs({ kind: 'choice', index: correct }, [
        pick('geo.perimeter.grid.area-instead', uniqueMax(d.shapes.map(colArea))),
        pick('geo.perimeter.grid.border-squares', uniqueMax(d.shapes.map(borderSquares))),
      ])
    }
    const cols = d.shapes[0]!
    return distinctBugs(numberValue(colPerimeter(cols)), [
      { tag: 'geo.perimeter.grid.border-squares', answer: numberValue(borderSquares(cols)) },
      { tag: 'geo.perimeter.grid.area-instead', answer: numberValue(colArea(cols)) },
    ])
  },
  render(d, t) {
    if (d.shapes.length === 3) {
      return {
        ...t.say('geo.perimeter.grid.prompt.largest'),
        scenes: [{ ...choiceScene(d.shapes), conceal: true }],
        input: {
          kind: 'choice',
          options: LETTERS.map((name) => t.msg(`${K}.figure`, { name })),
        },
      }
    }
    return {
      ...t.say('geo.perimeter.grid.prompt'),
      scenes: [{ ...gridOf(d.shapes).scene, conceal: true }],
      input: unitInput(t, 'cm'),
    }
  },
  explain(d, t) {
    if (d.shapes.length === 3) {
      const per = d.shapes.map(colPerimeter)
      const best = uniqueMax(per)!
      return [
        t.say('geo.perimeter.grid.step.each'),
        ...d.shapes.map((cols, i) => ({
          ...t.say('geo.perimeter.grid.step.figure', {
            name: LETTERS[i]!,
            eq: E.eq(
              E.add(...sidesOf(columnPoints(cols, 0, 0)).map((v) => E.num(v))),
              E.num(per[i]!),
            ),
            u: qty(t, per[i]!, 'cm'),
          }),
          scene: labelledGrid(t, cols, 'cm'),
        })),
        t.say('geo.perimeter.grid.step.largest', { name: LETTERS[best]! }),
      ]
    }
    const cols = d.shapes[0]!
    const sides = sidesOf(columnPoints(cols, 0, 0))
    const u = colPerimeter(cols)
    return [
      { ...t.say('geo.perimeter.grid.step.walk', { k: sides.length }) },
      {
        ...t.say('geo.perimeter.grid.step.sides', {
          eq: E.eq(E.add(...sides.map((v) => E.num(v))), E.num(u)),
        }),
        scene: labelledGrid(t, cols, 'cm'),
      },
      t.say('geo.perimeter.grid.step.result', { u: qty(t, u, 'cm') }),
    ]
  },
  hints(d, t) {
    if (d.shapes.length === 3)
      return [t.say('geo.perimeter.grid.hint.lines'), t.say('geo.perimeter.grid.hint.each')]
    const k = sidesOf(columnPoints(d.shapes[0]!, 0, 0)).length
    return [t.say('geo.perimeter.grid.hint.lines'), t.say('geo.perimeter.grid.hint.sides', { k })]
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.perimeter.grid.border-squares')
      return t.say('geo.perimeter.grid.feedback.border-squares')
    if (tag === 'geo.perimeter.grid.area-instead')
      return t.say('geo.perimeter.grid.feedback.area-instead')
    return undefined
  },
})
