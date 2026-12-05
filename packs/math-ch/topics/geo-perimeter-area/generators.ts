/**
 * Generators of geo.perimeter-area (theory.md).
 *
 * - geo.perimeter.grid: perimeter on squared paper; rectangles, step shapes, "which figure has the
 *   largest perimeter?" (choice), shapes with a notch.
 * - geo.area.grid: area on squared paper; counting squares, rows times squares per row, half squares,
 *   "which figure has the largest area?" (choice).
 * - geo.rect.perimeter: rectangle with labelled sides; squares and metres; missing side from the
 *   perimeter; word problems (fence, gate, frame, running round a hall).
 * - geo.rect.area: rectangle up to 10 × 10; tens; missing side or the side of a square; word problems.
 * - geo.area.composite: L-shape all labelled; L-shape with two sides to work out; rectangle minus a
 *   rectangle; perimeter of an L- or U-shape with missing sides.
 * - geo.triangle.area: right triangle on the grid; triangle with base and height; slanted side labelled
 *   or parallelogram; obtuse triangle with the height outside; missing height or base (extended).
 *
 * Every figure is a `figure` scene. Lengths are whole numbers; the answer box carries the unit.
 */
import { E, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureItem,
  type FigureScene,
  type InputSpec,
  type LevelDef,
  type Point,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'

// Shared --------------------------------------------------------------------------------

export type Unit = 'cm' | 'm'
type AnyUnit = Unit | 'cm2' | 'm2'
const squared = (u: Unit): AnyUnit => (u === 'cm' ? 'cm2' : 'm2')
const K = 'geo.perimeter-area'
const n = (v: number | Rational) => E.num(v)
const half = (v: number) => rat(v, 2)

/** "7 cm" as text and spoken ("7 Zentimeter"). */
export const qty = (t: Toolkit, v: number | Rational, unit: AnyUnit): Said =>
  t.say(`${K}.qty`, { v, unit })

/** A side label in a figure. */
export const lab = (t: Toolkit, v: number | Rational, unit: AnyUnit): string =>
  t.msg(`${K}.qty`, { v, unit })

/** A number box with the unit after it. */
const box = (t: Toolkit, unit: AnyUnit, decimal = false): InputSpec => ({
  kind: 'number',
  ...(decimal ? { keypad: 'decimal' as const } : {}),
  unit: { text: t.msg(`${K}.unit`, { unit }) },
})

/** Side lengths of a polygon whose sides are horizontal or vertical. */
function sidesOf(points: readonly Point[]): number[] {
  return points.map((p, i) => {
    const q = points[(i + 1) % points.length]!
    return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])
  })
}

const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0)

/** A rectangle drawn with its longer side 12 units, so large measures still fit (not to scale). */
function drawn(a: number, b: number): [number, number] {
  const k = 12 / Math.max(a, b)
  const r = (x: number) => Math.max(3, Math.round(x * k * 2) / 2)
  return [r(a), r(b)]
}

export function rectScene(
  w: number,
  h: number,
  bottom: string | null,
  right: string | null,
): FigureScene {
  const [W, H] = drawn(w, h)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        fill: true,
        sideLabels: [bottom, right, null, null],
        rightAngles: [0, 1, 2, 3],
      },
    ],
  }
}

// Shapes on squared paper: columns of squares standing on one line -----------------------

/** Heights of the columns, left to right. */
export type Columns = readonly number[]

/** Corners of the outline, starting bottom left, counter-clockwise. */
export function columnPoints(cols: Columns, ox: number, oy: number): Point[] {
  const w = cols.length
  const pts: Point[] = [
    [ox, oy],
    [ox + w, oy],
    [ox + w, oy + cols[w - 1]!],
  ]
  for (let i = w - 1; i >= 1; i--) {
    if (cols[i] !== cols[i - 1]) {
      pts.push([ox + i, oy + cols[i]!])
      pts.push([ox + i, oy + cols[i - 1]!])
    }
  }
  pts.push([ox, oy + cols[0]!])
  return pts
}

const changes = (cols: Columns) => cols.filter((c, i) => i > 0 && c !== cols[i - 1]).length
export const colArea = (cols: Columns) => sum(cols)
export const colPerimeter = (cols: Columns) => sum(sidesOf(columnPoints(cols, 0, 0)))
const isRect = (cols: Columns) => changes(cols) === 0

/** Squares with at least one side on the outline (what border-squares counts). */
export function borderSquares(cols: Columns): number {
  let count = 0
  cols.forEach((h, i) => {
    const left = i > 0 ? cols[i - 1]! : 0
    const right = i < cols.length - 1 ? cols[i + 1]! : 0
    for (let j = 0; j < h; j++) {
      if (j === 0 || j === h - 1 || j >= left || j >= right) count++
    }
  })
  return count
}

/** A middle column group lower than its neighbours on both sides. */
function hasNotch(cols: Columns): boolean {
  for (let i = 1; i < cols.length - 1; i++) {
    const h = cols[i]!
    if (cols.slice(0, i).some((c) => c > h) && cols.slice(i + 1).some((c) => c > h)) return true
  }
  return false
}

/** Segments of columns: `segs` widths 1–`maxSeg`, neighbouring heights different. */
function randomColumns(
  rng: Rng,
  segs: number,
  maxWidth: number,
  maxH: number,
  maxSeg = 3,
): number[] {
  for (let tries = 0; tries < 100; tries++) {
    const cols: number[] = []
    let prev = 0
    for (let s = 0; s < segs; s++) {
      let h = rng.int(1, maxH)
      while (h === prev) h = rng.int(1, maxH)
      prev = h
      const w = rng.int(1, maxSeg)
      for (let i = 0; i < w; i++) cols.push(h)
    }
    if (cols.length >= 2 && cols.length <= maxWidth) return cols
  }
  return [2, 2, 1]
}

function gridOf(shapes: readonly Columns[]): { scene: FigureScene; points: Point[][] } {
  let x = 1
  const points: Point[][] = []
  for (const cols of shapes) {
    points.push(columnPoints(cols, x, 1))
    x += cols.length + 2
  }
  const height = Math.max(...shapes.flatMap((c) => c)) + 2
  return {
    scene: {
      type: 'figure',
      grid: { width: x - 1, height },
      items: points.map((pts) => ({ kind: 'polygon', points: pts, fill: true })),
    },
    points,
  }
}

const LETTERS = ['A', 'B', 'C'] as const
const TONES = ['a', 'b', 'c'] as const

/** Three shapes side by side, named A, B, C at their first corner. */
function choiceScene(shapes: readonly Columns[]): FigureScene {
  const { scene, points } = gridOf(shapes)
  return {
    ...scene,
    items: points.map((pts, i): FigureItem => ({
      kind: 'polygon',
      points: pts,
      fill: true,
      tone: TONES[i],
      vertexLabels: [LETTERS[i]!],
    })),
  }
}

/** Index of the largest value, or undefined when it is not unique. */
function uniqueMax(values: readonly number[]): number | undefined {
  const max = Math.max(...values)
  const at = values.flatMap((v, i) => (v === max ? [i] : []))
  return at.length === 1 ? at[0] : undefined
}

/** The same shape with every side labelled with its length (for the worked solution). */
function labelledGrid(t: Toolkit, cols: Columns, unit: AnyUnit): FigureScene {
  const { scene, points } = gridOf([cols])
  const pts = points[0]!
  return {
    ...scene,
    items: [
      {
        kind: 'polygon',
        points: pts,
        fill: true,
        sideLabels: sidesOf(pts).map((s) => lab(t, s, unit)),
      },
    ],
  }
}

// geo.perimeter.grid ----------------------------------------------------------------------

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
      input: box(t, 'cm'),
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
            eq: E.eq(E.add(...sidesOf(columnPoints(cols, 0, 0)).map(n)), n(per[i]!)),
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
        ...t.say('geo.perimeter.grid.step.sides', { eq: E.eq(E.add(...sides.map(n)), n(u)) }),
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

// geo.area.grid ---------------------------------------------------------------------------

/**
 * count: squares of a shape; rows: a rectangle, rows times squares per row; halves: a rectangle
 * with right triangles cut along the diagonal on one or both ends; compare: which of three shapes
 * has the largest area.
 */
export type AreaGridData =
  | { readonly form: 'count' | 'rows'; readonly cols: Columns }
  | { readonly form: 'halves'; readonly w: number; readonly h: number; readonly ends: 1 | 2 }
  | { readonly form: 'compare'; readonly shapes: readonly Columns[] }

interface AreaGridLevel extends LevelDef {
  readonly form: AreaGridData['form']
}

const AREA_GRID_LEVELS: readonly AreaGridLevel[] = [
  {
    b: -1.2,
    form: 'count',
    names: localized(
      'Häuschen zählen, bis 20',
      'Compter les carrés, jusqu’à 20',
      'Contare i quadretti, fino a 20',
      'Counting squares, up to 20',
      'Dumbrar quadrats, fin 20',
    ),
  },
  {
    b: -0.5,
    form: 'rows',
    names: localized(
      'Rechtecke: Reihen zählen',
      'Rectangles : compter par rangées',
      'Rettangoli: contare per righe',
      'Rectangles: counting by rows',
      'Rectangels: dumbrar tenor lingias',
    ),
  },
  {
    b: 0.3,
    form: 'halves',
    names: localized(
      'Mit halben Häuschen',
      'Avec des demi-carrés',
      'Con mezzi quadretti',
      'With half squares',
      'Cun mezs quadrats',
    ),
  },
  {
    b: 1,
    form: 'compare',
    names: localized(
      'Welche Figur hat die grösste Fläche?',
      'Quelle figure a la plus grande aire ?',
      'Quale figura ha l’area maggiore?',
      'Which figure has the largest area?',
      'Tge figura ha la pli gronda surfatscha?',
    ),
  },
]

/** Outline of a halves shape, bottom left at (1, 1). */
function halvesPoints(w: number, h: number, ends: 1 | 2): Point[] {
  return ends === 1
    ? [
        [1, 1],
        [1 + w + h, 1],
        [1 + w, 1 + h],
        [1, 1 + h],
      ]
    : [
        [1, 1],
        [1 + w + 2 * h, 1],
        [1 + w + h, 1 + h],
        [1 + h, 1 + h],
      ]
}

const halvesCounts = (w: number, h: number, ends: number) => ({
  full: w * h + (ends * h * (h - 1)) / 2,
  halves: ends * h,
})

function areaGridValue(d: AreaGridData): number {
  switch (d.form) {
    case 'count':
    case 'rows':
      return colArea(d.cols)
    case 'halves': {
      const c = halvesCounts(d.w, d.h, d.ends)
      return c.full + c.halves / 2
    }
    case 'compare':
      return uniqueMax(d.shapes.map(colArea))!
  }
}

export const areaGridGenerator = defineGenerator({
  id: 'geo.area.grid.basic',
  skill: 'geo.area.grid',
  levels: AREA_GRID_LEVELS,
  generate(level, rng): AreaGridData {
    switch (level.form) {
      case 'count':
        for (let tries = 0; tries < 100; tries++) {
          const cols = randomColumns(rng, rng.int(2, 3), 6, 4)
          if (colArea(cols) <= 20) return { form: 'count', cols }
        }
        return { form: 'count', cols: [3, 3, 2, 1] }
      case 'rows': {
        const w = rng.int(3, 8)
        let h = rng.int(2, 6)
        while (h === w) h = rng.int(2, 6)
        return { form: 'rows', cols: Array.from({ length: w }, () => h) }
      }
      case 'halves': {
        const ends = rng.chance(0.5) ? 1 : 2
        // One end: an even number of halves, so the area is whole.
        const h = ends === 1 ? rng.pick([2, 4]) : rng.int(1, 3)
        return { form: 'halves', w: rng.int(ends === 1 ? 1 : 2, ends === 1 ? 6 : 4), h, ends }
      }
      case 'compare':
        if (rng.chance(0.5)) {
          // Three rectangles with the same perimeter 2 · s: the area still differs.
          const s = rng.int(6, 8)
          const widths = [1, 2, 3, 4].filter((a) => 2 * a <= s && s - a <= 6)
          return {
            form: 'compare',
            shapes: rng
              .shuffle(rng.sample(widths, 3))
              .map((a) =>
                rng.chance(0.5)
                  ? Array.from({ length: a }, () => s - a)
                  : Array.from({ length: s - a }, () => a),
              ),
          }
        }
        for (let tries = 0; tries < 200; tries++) {
          const shapes = [0, 1, 2].map(() => randomColumns(rng, rng.int(1, 3), 6, 5))
          const areas = shapes.map(colArea)
          if (new Set(areas).size < 3) continue
          if (uniqueMax(shapes.map(colPerimeter)) !== uniqueMax(areas) || tries > 150)
            return { form: 'compare', shapes }
        }
        return {
          form: 'compare',
          shapes: [
            [1, 1, 1, 1, 1, 1, 1],
            [3, 3, 3],
            [2, 2, 2],
          ],
        }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push('wrong item form for the level')
    switch (d.form) {
      case 'count':
        if (colArea(d.cols) > 20) problems.push('area up to 20')
        break
      case 'rows':
        if (!isRect(d.cols) || d.cols.length > 8 || d.cols[0]! > 6)
          problems.push('rectangle up to 8 × 6')
        break
      case 'halves':
        if (halvesCounts(d.w, d.h, d.ends).halves % 2 !== 0) problems.push('whole area')
        if (d.w + d.ends * d.h > 10) problems.push('fits 12 squares')
        break
      case 'compare':
        if (d.shapes.length !== 3 || new Set(d.shapes.map(colArea)).size !== 3)
          problems.push('three shapes with different areas')
        break
    }
    return problems
  },
  answer(d) {
    if (d.form === 'compare') return { kind: 'choice', count: 3, correct: areaGridValue(d) }
    return { kind: 'number', value: rat(areaGridValue(d)) }
  },
  bugs(d) {
    switch (d.form) {
      case 'count':
      case 'rows':
        return distinctBugs(numberValue(colArea(d.cols)), [
          { tag: 'geo.area.grid.perimeter-instead', answer: numberValue(colPerimeter(d.cols)) },
        ])
      case 'halves': {
        const c = halvesCounts(d.w, d.h, d.ends)
        return distinctBugs(numberValue(areaGridValue(d)), [
          { tag: 'geo.area.grid.half-as-whole', answer: numberValue(c.full + c.halves) },
        ])
      }
      case 'compare': {
        const wrong = uniqueMax(d.shapes.map(colPerimeter))
        return distinctBugs({ kind: 'choice', index: areaGridValue(d) }, [
          wrong === undefined
            ? undefined
            : { tag: 'geo.area.grid.perimeter-instead', answer: { kind: 'choice', index: wrong } },
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'count':
      case 'rows':
        return {
          ...t.say('geo.area.grid.prompt'),
          scenes: [{ ...gridOf([d.cols]).scene, conceal: true }],
          input: box(t, 'cm2'),
        }
      case 'halves': {
        const pts = halvesPoints(d.w, d.h, d.ends)
        return {
          ...t.say('geo.area.grid.prompt'),
          scenes: [
            {
              type: 'figure',
              grid: { width: d.w + d.ends * d.h + 2, height: d.h + 2 },
              items: [{ kind: 'polygon', points: pts, fill: true }],
              conceal: true,
            },
          ],
          input: box(t, 'cm2'),
        }
      }
      case 'compare':
        return {
          ...t.say('geo.area.grid.prompt.largest'),
          scenes: [{ ...choiceScene(d.shapes), conceal: true }],
          input: {
            kind: 'choice',
            options: LETTERS.map((name) => t.msg(`${K}.figure`, { name })),
          },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'count':
        return [
          {
            ...t.say('geo.area.grid.step.columns', {
              eq: E.eq(E.add(...d.cols.map(n)), n(colArea(d.cols))),
            }),
            scene: gridOf([d.cols]).scene,
          },
          t.say('geo.area.grid.step.result', { a: qty(t, colArea(d.cols), 'cm2') }),
        ]
      case 'rows': {
        const w = d.cols.length
        const h = d.cols[0]!
        return [
          {
            ...t.say('geo.area.grid.step.rows', { rows: h, per: w }),
            scene: gridOf([d.cols]).scene,
          },
          t.say('geo.area.grid.step.multiply', { eq: E.eq(E.mul(n(h), n(w)), n(w * h)) }),
          t.say('geo.area.grid.step.result', { a: qty(t, w * h, 'cm2') }),
        ]
      }
      case 'halves': {
        const c = halvesCounts(d.w, d.h, d.ends)
        const area = c.full + c.halves / 2
        return [
          {
            ...t.say('geo.area.grid.step.full', { full: c.full }),
            scene: {
              type: 'figure',
              grid: { width: d.w + d.ends * d.h + 2, height: d.h + 2 },
              items: [{ kind: 'polygon', points: halvesPoints(d.w, d.h, d.ends), fill: true }],
            },
          },
          t.say('geo.area.grid.step.halves', { halves: c.halves, whole: c.halves / 2 }),
          t.say('geo.area.grid.step.add', {
            eq: E.eq(E.add(n(c.full), n(c.halves / 2)), n(area)),
            a: qty(t, area, 'cm2'),
          }),
        ]
      }
      case 'compare': {
        const areas = d.shapes.map(colArea)
        const per = d.shapes.map(colPerimeter)
        const steps: Step[] = d.shapes.map((cols, i) => ({
          ...t.say('geo.area.grid.step.figure', { name: LETTERS[i]!, a: qty(t, areas[i]!, 'cm2') }),
          scene: gridOf([cols]).scene,
        }))
        if (new Set(per).size === 1)
          steps.push(t.say('geo.area.grid.step.same-perimeter', { u: qty(t, per[0]!, 'cm') }))
        steps.push(t.say('geo.area.grid.step.largest', { name: LETTERS[areaGridValue(d)]! }))
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'count':
        return [t.say('geo.area.grid.hint.inside'), t.say('geo.area.grid.hint.columns')]
      case 'rows':
        return [
          t.say('geo.area.grid.hint.inside'),
          t.say('geo.area.grid.hint.rows', { rows: d.cols[0]!, per: d.cols.length }),
        ]
      case 'halves':
        return [t.say('geo.area.grid.hint.halves'), t.say('geo.area.grid.hint.two-halves')]
      case 'compare':
        return [t.say('geo.area.grid.hint.inside'), t.say('geo.area.grid.hint.each')]
    }
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.area.grid.perimeter-instead')
      return t.say('geo.area.grid.feedback.perimeter-instead')
    if (tag === 'geo.area.grid.half-as-whole') return t.say('geo.area.grid.feedback.half-as-whole')
    return undefined
  },
})

// geo.rect.perimeter ----------------------------------------------------------------------

export type PerimeterContext = 'fence' | 'gate' | 'frame' | 'hall'

/** A rectangle a × b (a square when form is 'square'); missing: u is given, b is asked. */
export interface RectPerimeterData {
  readonly form: 'rect' | 'square' | 'missing' | 'word'
  readonly a: number
  readonly b: number
  readonly unit: Unit
  readonly context?: PerimeterContext
}

interface RectPerimeterLevel extends LevelDef {
  readonly stage: 'cm' | 'square-m' | 'missing' | 'word'
}

const RECT_PERIMETER_LEVELS: readonly RectPerimeterLevel[] = [
  {
    b: -1.2,
    stage: 'cm',
    names: localized(
      'Rechtecke bis 12 cm',
      'Rectangles jusqu’à 12 cm',
      'Rettangoli fino a 12 cm',
      'Rectangles up to 12 cm',
      'Rectangels fin 12 cm',
    ),
  },
  {
    b: -0.4,
    stage: 'square-m',
    names: localized(
      'Quadrate und Meter bis 100',
      'Carrés et mètres jusqu’à 100',
      'Quadrati e metri fino a 100',
      'Squares and metres up to 100',
      'Quadrats e meters fin 100',
    ),
  },
  {
    b: 0.4,
    stage: 'missing',
    names: localized(
      'Fehlende Seite aus dem Umfang',
      'Côté manquant à partir du périmètre',
      'Lato mancante dal perimetro',
      'Missing side from the perimeter',
      'Vart mancanta da la circumferenza',
    ),
  },
  {
    b: 1.1,
    stage: 'word',
    names: localized(
      'Textaufgaben: Zaun, Rahmen',
      'Problèmes : clôture, cadre',
      'Problemi: recinto, cornice',
      'Word problems: fence, frame',
      'Problems: saiv, rom',
    ),
  },
]

const rectPerimeter = (d: RectPerimeterData) => 2 * (d.a + d.b) - (d.context === 'gate' ? 1 : 0)

function distinctPair(rng: Rng, lo: number, hi: number, step = 1): [number, number] {
  const a = rng.int(lo / step, hi / step) * step
  let b = rng.int(lo / step, hi / step) * step
  while (b === a) b = rng.int(lo / step, hi / step) * step
  return a > b ? [a, b] : [b, a]
}

export const rectPerimeterGenerator = defineGenerator({
  id: 'geo.rect.perimeter.basic',
  skill: 'geo.rect.perimeter',
  levels: RECT_PERIMETER_LEVELS,
  generate(level, rng): RectPerimeterData {
    switch (level.stage) {
      case 'cm': {
        const [a, b] = distinctPair(rng, 2, 12)
        return { form: 'rect', a, b, unit: 'cm' }
      }
      case 'square-m': {
        const kind = rng.pick(['square-cm', 'square-m', 'rect-m'] as const)
        if (kind === 'square-cm') {
          const a = rng.int(2, 12)
          return { form: 'square', a, b: a, unit: 'cm' }
        }
        if (kind === 'square-m') {
          const a = rng.int(5, 25)
          return { form: 'square', a, b: a, unit: 'm' }
        }
        if (rng.chance(0.2)) return { form: 'rect', a: 100, b: 64, unit: 'm' }
        const [a, b] = distinctPair(rng, 10, 100, 10)
        return { form: 'rect', a, b, unit: 'm' }
      }
      case 'missing': {
        const [x, y] = distinctPair(rng, 2, 15)
        return rng.chance(0.5)
          ? { form: 'missing', a: x, b: y, unit: 'cm' }
          : { form: 'missing', a: y, b: x, unit: 'cm' }
      }
      case 'word': {
        const context = rng.pick(['fence', 'gate', 'frame', 'hall'] as const)
        if (context === 'frame') {
          const [a, b] = distinctPair(rng, 15, 60, 5)
          return { form: 'word', a, b, unit: 'cm', context }
        }
        if (context === 'hall') {
          const [a, b] = distinctPair(rng, 12, 40)
          return { form: 'word', a, b, unit: 'm', context }
        }
        const [a, b] = distinctPair(rng, 3, 15)
        return { form: 'word', a, b, unit: 'm', context }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.a < 2 || d.b < 2) problems.push('sides at least 2')
    if (d.form === 'square' ? d.a !== d.b : d.a === d.b) problems.push('square only when asked')
    switch (level.stage) {
      case 'cm':
        if (d.a > 12 || d.b > 12 || d.unit !== 'cm') problems.push('whole cm up to 12')
        break
      case 'square-m':
        if (d.a > 100 || d.b > 100) problems.push('up to 100')
        break
      case 'missing':
        if (d.form !== 'missing') problems.push('missing side')
        break
      case 'word':
        if (!d.context) problems.push('word problem needs a context')
        break
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.form === 'missing' ? d.b : rectPerimeter(d)) }),
  bugs(d) {
    if (d.form === 'missing') {
      const u = 2 * (d.a + d.b)
      return distinctBugs(numberValue(d.b), [
        { tag: 'geo.rect.perimeter.missing-not-halved', answer: numberValue(u - 2 * d.a) },
      ])
    }
    return distinctBugs(numberValue(rectPerimeter(d)), [
      { tag: 'geo.rect.perimeter.two-sides', answer: numberValue(d.a + d.b) },
      { tag: 'geo.rect.perimeter.product', answer: numberValue(d.a * d.b) },
    ])
  },
  render(d, t) {
    const a = lab(t, d.a, d.unit)
    const b = lab(t, d.b, d.unit)
    switch (d.form) {
      case 'rect':
        return {
          ...t.say('geo.rect.perimeter.prompt.rect'),
          scenes: [rectScene(d.a, d.b, a, b)],
          input: box(t, d.unit),
        }
      case 'square':
        return {
          ...t.say('geo.rect.perimeter.prompt.square', { a: qty(t, d.a, d.unit) }),
          scenes: [rectScene(d.a, d.a, a, null)],
          input: box(t, d.unit),
        }
      case 'missing':
        return {
          ...t.say('geo.rect.perimeter.prompt.missing', { u: qty(t, 2 * (d.a + d.b), d.unit) }),
          scenes: [rectScene(d.a, d.b, a, '?')],
          input: box(t, d.unit),
        }
      case 'word':
        return {
          ...t.say(`geo.rect.perimeter.prompt.${d.context!}`, {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
          scenes: [rectScene(d.a, d.b, a, b)],
          input: box(t, d.unit),
        }
    }
  },
  explain(d, t) {
    if (d.form === 'missing') {
      const u = 2 * (d.a + d.b)
      return [
        t.say('geo.rect.perimeter.step.halve', {
          eq: E.eq(E.divide(n(u), n(2)), n(d.a + d.b)),
        }),
        t.say('geo.rect.perimeter.step.subtract', {
          eq: E.eq(E.sub(n(d.a + d.b), n(d.a)), n(d.b)),
        }),
        t.say('geo.rect.perimeter.step.side', { b: qty(t, d.b, d.unit) }),
      ]
    }
    const u = 2 * (d.a + d.b)
    const steps: Step[] = [
      d.form === 'square'
        ? t.say('geo.rect.perimeter.step.square')
        : t.say('geo.rect.perimeter.step.four'),
      t.say('geo.rect.perimeter.step.add', {
        eq: E.eq(E.add(n(d.a), n(d.b), n(d.a), n(d.b)), n(u)),
        eq2:
          d.form === 'square'
            ? E.eq(E.mul(n(4), n(d.a)), n(u))
            : E.eq(E.mul(n(2), E.group(E.add(n(d.a), n(d.b)))), n(u)),
      }),
    ]
    if (d.context === 'gate')
      steps.push(
        t.say('geo.rect.perimeter.step.gate', {
          eq: E.eq(E.sub(n(u), n(1)), n(u - 1)),
        }),
      )
    steps.push(
      t.say(
        d.context === 'gate' || d.context === 'fence'
          ? 'geo.rect.perimeter.step.result-fence'
          : 'geo.rect.perimeter.step.result',
        { u: qty(t, rectPerimeter(d), d.unit) },
      ),
    )
    return steps
  },
  hints(d, t) {
    if (d.form === 'missing')
      return [
        t.say('geo.rect.perimeter.hint.two-each'),
        t.say('geo.rect.perimeter.hint.halve', { u: qty(t, 2 * (d.a + d.b), d.unit) }),
      ]
    return [
      t.say('geo.rect.perimeter.hint.walk'),
      d.form === 'square'
        ? t.say('geo.rect.perimeter.hint.square', { a: qty(t, d.a, d.unit) })
        : t.say('geo.rect.perimeter.hint.sides', {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
    ]
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.rect.perimeter.two-sides')
      return t.say('geo.rect.perimeter.feedback.two-sides')
    if (tag === 'geo.rect.perimeter.product') return t.say('geo.rect.perimeter.feedback.product')
    if (tag === 'geo.rect.perimeter.missing-not-halved')
      return t.say('geo.rect.perimeter.feedback.missing-not-halved')
    return undefined
  },
})

// geo.rect.area ---------------------------------------------------------------------------

export type AreaContext = 'room' | 'lawn' | 'poster'

/** A rectangle a × b; missing: A and a are given, b is asked; square-side: A = a · a, a is asked. */
export interface RectAreaData {
  readonly form: 'rect' | 'missing' | 'square-side' | 'word'
  readonly a: number
  readonly b: number
  readonly unit: Unit
  readonly context?: AreaContext
}

interface RectAreaLevel extends LevelDef {
  readonly stage: 'small' | 'tens' | 'missing' | 'word'
}

const RECT_AREA_LEVELS: readonly RectAreaLevel[] = [
  {
    b: -1.2,
    stage: 'small',
    names: localized(
      'Rechtecke bis 10 × 10',
      'Rectangles jusqu’à 10 × 10',
      'Rettangoli fino a 10 × 10',
      'Rectangles up to 10 × 10',
      'Rectangels fin 10 × 10',
    ),
  },
  {
    b: -0.4,
    stage: 'tens',
    names: localized(
      'Mit Zehnern: 30 m × 20 m',
      'Avec des dizaines : 30 m × 20 m',
      'Con le decine: 30 m × 20 m',
      'With tens: 30 m × 20 m',
      'Cun diesch: 30 m × 20 m',
    ),
  },
  {
    b: 0.4,
    stage: 'missing',
    names: localized(
      'Fehlende Seite aus der Fläche',
      'Côté manquant à partir de l’aire',
      'Lato mancante dall’area',
      'Missing side from the area',
      'Vart mancanta da la surfatscha',
    ),
  },
  {
    b: 1.1,
    stage: 'word',
    names: localized(
      'Textaufgaben: Zimmer, Rasen, Plakat',
      'Problèmes : chambre, pelouse, affiche',
      'Problemi: camera, prato, manifesto',
      'Word problems: room, lawn, poster',
      'Problems: stanza, prà, placat',
    ),
  },
]

const rectAreaAnswer = (d: RectAreaData) =>
  d.form === 'missing' ? d.b : d.form === 'square-side' ? d.a : d.a * d.b

export const rectAreaGenerator = defineGenerator({
  id: 'geo.rect.area.basic',
  skill: 'geo.rect.area',
  levels: RECT_AREA_LEVELS,
  generate(level, rng): RectAreaData {
    switch (level.stage) {
      case 'small': {
        const [a, b] = distinctPair(rng, 2, 10)
        return { form: 'rect', a, b, unit: 'cm' }
      }
      case 'tens': {
        const a = rng.int(2, 9) * 10
        const b = rng.chance(0.5) ? rng.int(2, 9) : rng.int(1, 4) * 10
        return b === a
          ? { form: 'rect', a, b: b / 10, unit: 'm' }
          : { form: 'rect', a, b, unit: 'm' }
      }
      case 'missing': {
        if (rng.chance(0.3)) {
          const a = rng.int(2, 12)
          return { form: 'square-side', a, b: a, unit: 'cm' }
        }
        const [x, y] = distinctPair(rng, 2, 10)
        return rng.chance(0.5)
          ? { form: 'missing', a: x, b: y, unit: 'cm' }
          : { form: 'missing', a: y, b: x, unit: 'cm' }
      }
      case 'word': {
        const context = rng.pick(['room', 'lawn', 'poster'] as const)
        if (context === 'room') {
          const [a, b] = distinctPair(rng, 3, 8)
          return { form: 'word', a, b, unit: 'm', context }
        }
        if (context === 'lawn') {
          const [a, b] = distinctPair(rng, 6, 25)
          return { form: 'word', a, b, unit: 'm', context }
        }
        const [a, b] = distinctPair(rng, 20, 90, 10)
        return { form: 'word', a, b, unit: 'cm', context }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.a < 2 || d.b < 2) problems.push('sides at least 2')
    if (d.form === 'square-side' ? d.a !== d.b : d.a === d.b)
      problems.push('a square only for square-side')
    switch (level.stage) {
      case 'small':
        if (d.a > 10 || d.b > 10) problems.push('up to 10 × 10')
        break
      case 'tens':
        if (d.a % 10 !== 0) problems.push('one side in tens')
        break
      case 'missing':
        if (d.form !== 'missing' && d.form !== 'square-side') problems.push('missing side')
        break
      case 'word':
        if (!d.context) problems.push('word problem needs a context')
        break
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(rectAreaAnswer(d)) }),
  bugs(d) {
    if (d.form === 'square-side') return []
    if (d.form === 'missing')
      return distinctBugs(numberValue(d.b), [
        { tag: 'geo.rect.area.missing-subtract', answer: numberValue(d.a * d.b - d.a) },
      ])
    return distinctBugs(numberValue(d.a * d.b), [
      { tag: 'geo.rect.area.sum', answer: numberValue(d.a + d.b) },
      { tag: 'geo.rect.area.perimeter-instead', answer: numberValue(2 * (d.a + d.b)) },
    ])
  },
  render(d, t) {
    const A = qty(t, d.a * d.b, squared(d.unit))
    switch (d.form) {
      case 'rect':
        return {
          ...t.say('geo.rect.area.prompt.rect'),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), lab(t, d.b, d.unit))],
          input: box(t, squared(d.unit)),
        }
      case 'missing':
        return {
          ...t.say('geo.rect.area.prompt.missing', { A }),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), '?')],
          input: box(t, d.unit),
        }
      case 'square-side':
        return {
          ...t.say('geo.rect.area.prompt.square-side', { A }),
          scenes: [rectScene(d.a, d.a, '?', null)],
          input: box(t, d.unit),
        }
      case 'word':
        return {
          ...t.say(`geo.rect.area.prompt.${d.context!}`, {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), lab(t, d.b, d.unit))],
          input: box(t, squared(d.unit)),
        }
    }
  },
  explain(d, t) {
    const A = d.a * d.b
    if (d.form === 'missing')
      return [
        t.say('geo.rect.area.step.missing', { a: d.a, A }),
        t.say('geo.rect.area.step.divide', { eq: E.eq(E.divide(n(A), n(d.a)), n(d.b)) }),
        t.say('geo.rect.area.step.side', { b: qty(t, d.b, d.unit) }),
      ]
    if (d.form === 'square-side')
      return [
        t.say('geo.rect.area.step.square', { A }),
        t.say('geo.rect.area.step.square-check', { eq: E.eq(E.mul(n(d.a), n(d.a)), n(A)) }),
        t.say('geo.rect.area.step.side', { b: qty(t, d.a, d.unit) }),
      ]
    return [
      t.say('geo.rect.area.step.rows', { rows: d.b, per: d.a, unit: squared(d.unit) }),
      t.say('geo.rect.area.step.multiply', { eq: E.eq(E.mul(n(d.a), n(d.b)), n(A)) }),
      t.say('geo.rect.area.step.result', { A: qty(t, A, squared(d.unit)) }),
    ]
  },
  hints(d, t) {
    if (d.form === 'missing')
      return [
        t.say('geo.rect.area.hint.inverse'),
        t.say('geo.rect.area.hint.times', { a: d.a, A: d.a * d.b }),
      ]
    if (d.form === 'square-side')
      return [
        t.say('geo.rect.area.hint.square'),
        t.say('geo.rect.area.hint.square-times', { A: d.a * d.a }),
      ]
    return [
      t.say('geo.rect.area.hint.lawn'),
      t.say('geo.rect.area.hint.rows', { rows: d.b, per: d.a }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'geo.rect.area.sum') return t.say('geo.rect.area.feedback.sum')
    if (tag === 'geo.rect.area.perimeter-instead')
      return t.say('geo.rect.area.feedback.perimeter-instead')
    if (tag === 'geo.rect.area.missing-subtract')
      return t.say('geo.rect.area.feedback.missing-subtract', { a: d.a, A: d.a * d.b })
    return undefined
  },
})

// geo.area.composite ----------------------------------------------------------------------

/**
 * L-shape: enclosing W × H with a notch w × h at the top right. U-shape: a notch w × h in the top
 * side, x from the left. Minus: a hole w × h at (x, y) inside W × H (window in a wall, pool in a
 * lawn).
 */
export interface CompositeData {
  readonly form: 'l-area' | 'l-hidden' | 'minus' | 'l-perimeter' | 'u-perimeter'
  readonly W: number
  readonly H: number
  readonly w: number
  readonly h: number
  readonly x: number
  readonly y: number
  readonly unit: Unit
  readonly context?: 'wall' | 'lawn'
}

interface CompositeLevel extends LevelDef {
  readonly stage: 'l-area' | 'l-hidden' | 'minus' | 'perimeter'
}

const COMPOSITE_LEVELS: readonly CompositeLevel[] = [
  {
    b: -1,
    stage: 'l-area',
    names: localized(
      'L-Form, alle Seiten beschriftet',
      'Forme en L, tous les côtés indiqués',
      'Forma a L, tutti i lati indicati',
      'L-shape, all sides labelled',
      'Furma en L, tut las varts inditgadas',
    ),
  },
  {
    b: -0.3,
    stage: 'l-hidden',
    names: localized(
      'L-Form, zwei Seiten ausrechnen',
      'Forme en L, calculer deux côtés',
      'Forma a L, calcolare due lati',
      'L-shape, two sides to work out',
      'Furma en L, calcular duas varts',
    ),
  },
  {
    b: 0.4,
    stage: 'minus',
    names: localized(
      'Rechteck minus Rechteck',
      'Rectangle moins rectangle',
      'Rettangolo meno rettangolo',
      'Rectangle minus rectangle',
      'Rectangel main rectangel',
    ),
  },
  {
    b: 1.1,
    stage: 'perimeter',
    names: localized(
      'Umfang von L- und U-Formen',
      'Périmètre de formes en L et en U',
      'Perimetro di forme a L e a U',
      'Perimeter of L- and U-shapes',
      'Circumferenza da furmas en L ed en U',
    ),
  },
]

function lPoints(d: CompositeData): Point[] {
  const { W, H, w, h } = d
  return [
    [0, 0],
    [W, 0],
    [W, H - h],
    [W - w, H - h],
    [W - w, H],
    [0, H],
  ]
}

function uPoints(d: CompositeData): Point[] {
  const { W, H, w, h, x } = d
  return [
    [0, 0],
    [W, 0],
    [W, H],
    [x + w, H],
    [x + w, H - h],
    [x, H - h],
    [x, H],
    [0, H],
  ]
}

const compositeArea = (d: CompositeData) => d.W * d.H - d.w * d.h
const compositePerimeter = (d: CompositeData) =>
  d.form === 'u-perimeter' ? 2 * (d.W + d.H + d.h) : 2 * (d.W + d.H)

/** Which sides of the outline carry a label. */
function labelledSides(d: CompositeData): boolean[] {
  switch (d.form) {
    case 'l-area':
      return [true, true, true, true, true, true]
    case 'l-hidden':
    case 'l-perimeter':
      return [true, true, false, false, true, true]
    case 'u-perimeter':
      return [true, true, true, true, false, false, true, false]
    case 'minus':
      return []
  }
}

function compositeAnswer(d: CompositeData): number {
  return d.form === 'l-perimeter' || d.form === 'u-perimeter'
    ? compositePerimeter(d)
    : compositeArea(d)
}

function compositeScene(t: Toolkit, d: CompositeData, all = false): FigureScene {
  if (d.form === 'minus') {
    return {
      type: 'figure',
      items: [
        {
          kind: 'polygon',
          points: [
            [0, 0],
            [d.W, 0],
            [d.W, d.H],
            [0, d.H],
          ],
          fill: true,
          sideLabels: [lab(t, d.W, d.unit), lab(t, d.H, d.unit), null, null],
          rightAngles: [0, 1, 2, 3],
        },
        {
          kind: 'polygon',
          points: [
            [d.x, d.y],
            [d.x + d.w, d.y],
            [d.x + d.w, d.y + d.h],
            [d.x, d.y + d.h],
          ],
          tone: 'b',
          fill: true,
          sideLabels: [lab(t, d.w, d.unit), lab(t, d.h, d.unit), null, null],
        },
      ],
    }
  }
  const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
  const show = labelledSides(d)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: pts,
        fill: true,
        sideLabels: sidesOf(pts).map((s, i) => (all || show[i] ? lab(t, s, d.unit) : null)),
        rightAngles: pts
          .map((_, i) => i)
          .filter((i) => !(d.form === 'u-perimeter' ? [4, 5] : [3]).includes(i)),
      },
    ],
  }
}

export const compositeGenerator = defineGenerator({
  id: 'geo.area.composite.basic',
  skill: 'geo.area.composite',
  levels: COMPOSITE_LEVELS,
  generate(level, rng): CompositeData {
    const unit = rng.pick(['cm', 'm'] as const)
    if (level.stage === 'minus') {
      const context = rng.pick(['wall', 'lawn'] as const)
      const W = context === 'wall' ? rng.int(4, 10) : rng.int(8, 20)
      const H = context === 'wall' ? rng.int(3, 6) : rng.int(6, 15)
      const w = rng.int(1, Math.min(W - 2, context === 'wall' ? 3 : 8))
      const h = rng.int(1, Math.min(H - 2, context === 'wall' ? 2 : 6))
      return {
        form: 'minus',
        W,
        H,
        w,
        h,
        x: rng.int(1, W - w - 1),
        y: rng.int(1, H - h - 1),
        unit: 'm',
        context,
      }
    }
    if (level.stage === 'perimeter' && rng.chance(0.5)) {
      const w = rng.int(2, 5)
      const x = rng.int(2, 6)
      const W = x + w + rng.int(2, 6)
      const H = rng.int(5, 12)
      return { form: 'u-perimeter', W, H, w, h: rng.int(2, H - 2), x, y: 0, unit }
    }
    const W = rng.int(6, 16)
    const H = rng.int(5, 14)
    const form =
      level.stage === 'l-area' ? 'l-area' : level.stage === 'l-hidden' ? 'l-hidden' : 'l-perimeter'
    return { form, W, H, w: rng.int(2, W - 2), h: rng.int(2, H - 2), x: 0, y: 0, unit }
  },
  check(d, level) {
    const problems: string[] = []
    const want =
      level.stage === 'perimeter' ? ['l-perimeter', 'u-perimeter'] : [level.stage as string]
    if (!want.includes(d.form)) problems.push('wrong item form for the level')
    if (d.W > 20 || d.H > 20) problems.push('sides up to 20')
    if (d.form === 'minus') {
      if (d.x < 1 || d.y < 1 || d.x + d.w > d.W - 1 || d.y + d.h > d.H - 1)
        problems.push('the hole lies inside')
    } else if (d.form === 'u-perimeter') {
      if (d.x < 2 || d.W - d.x - d.w < 2 || d.h > d.H - 2 || d.w < 2) problems.push('U-shape')
    } else if (d.w < 2 || d.h < 2 || d.W - d.w < 2 || d.H - d.h < 2) problems.push('L-shape')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(compositeAnswer(d)) }),
  bugs(d) {
    const correct = numberValue(compositeAnswer(d))
    if (d.form === 'l-perimeter' || d.form === 'u-perimeter') {
      const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
      const show = labelledSides(d)
      const labelled = sum(sidesOf(pts).filter((_, i) => show[i]))
      return distinctBugs(correct, [
        { tag: 'geo.area.composite.labelled-only', answer: numberValue(labelled) },
      ])
    }
    return distinctBugs(correct, [
      { tag: 'geo.area.composite.enclosing', answer: numberValue(d.W * d.H) },
      d.form === 'minus'
        ? undefined
        : {
            tag: 'geo.area.composite.overlap-twice',
            answer: numberValue(compositeArea(d) + (d.W - d.w) * (d.H - d.h)),
          },
    ])
  },
  render(d, t) {
    const scene = compositeScene(t, d)
    const perimeter = d.form === 'l-perimeter' || d.form === 'u-perimeter'
    if (d.form === 'minus')
      return {
        ...t.say(`geo.area.composite.prompt.${d.context!}`),
        scenes: [scene],
        input: box(t, squared(d.unit)),
      }
    return {
      ...t.say(
        perimeter ? 'geo.area.composite.prompt.perimeter' : 'geo.area.composite.prompt.area',
      ),
      scenes: [scene],
      input: box(t, perimeter ? d.unit : squared(d.unit)),
    }
  },
  explain(d, t) {
    const sq = squared(d.unit)
    const steps: Step[] = []
    const rectSub = (a: number, b: number) => ({
      uses: 'geo.rect.area',
      sub: {
        skill: 'geo.rect.area',
        generator: 'geo.rect.area.basic',
        data: { form: 'rect', a, b, unit: d.unit } satisfies RectAreaData,
      },
    })
    if (d.form === 'minus') {
      const whole = d.W * d.H
      const hole = d.w * d.h
      steps.push({
        ...t.say('geo.area.composite.step.whole', { eq: E.eq(E.mul(n(d.W), n(d.H)), n(whole)) }),
        ...rectSub(d.W, d.H),
      })
      steps.push({
        ...t.say(`geo.area.composite.step.hole-${d.context!}`, {
          eq: E.eq(E.mul(n(d.w), n(d.h)), n(hole)),
        }),
        ...rectSub(d.w, d.h),
      })
      steps.push(
        t.say('geo.area.composite.step.subtract', {
          eq: E.eq(E.sub(n(whole), n(hole)), n(whole - hole)),
          A: qty(t, whole - hole, sq),
        }),
      )
      return steps
    }
    if (d.form !== 'l-area') {
      if (d.form === 'u-perimeter') {
        const r = d.W - d.x - d.w
        steps.push(
          t.say('geo.area.composite.step.missing', {
            eq: E.eq(E.sub(n(d.W), E.add(n(d.x), n(r))), n(d.w)),
          }),
          t.say('geo.area.composite.step.missing-notch', { s: qty(t, d.h, d.unit) }),
          t.say('geo.area.composite.step.missing-left', { s: qty(t, d.H, d.unit) }),
        )
      } else {
        steps.push(
          t.say('geo.area.composite.step.missing', {
            eq: E.eq(E.sub(n(d.W), n(d.W - d.w)), n(d.w)),
          }),
          t.say('geo.area.composite.step.missing-2', {
            eq: E.eq(E.sub(n(d.H), n(d.H - d.h)), n(d.h)),
          }),
        )
      }
    }
    if (d.form === 'l-perimeter' || d.form === 'u-perimeter') {
      const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
      const sides = sidesOf(pts)
      const u = compositePerimeter(d)
      steps.push({
        ...t.say('geo.area.composite.step.all-sides', {
          k: sides.length,
          eq: E.eq(E.add(...sides.map(n)), n(u)),
        }),
        scene: compositeScene(t, d, true),
      })
      steps.push(t.say('geo.area.composite.step.perimeter', { u: qty(t, u, d.unit) }))
      return steps
    }
    const bottom = d.W * (d.H - d.h)
    const top = (d.W - d.w) * d.h
    const cut: FigureScene = {
      ...compositeScene(t, d, true),
      items: [
        ...compositeScene(t, d, true).items,
        { kind: 'segment', from: [0, d.H - d.h], to: [d.W - d.w, d.H - d.h], dashed: true },
      ],
    }
    steps.push({ ...t.say('geo.area.composite.step.split'), scene: cut })
    steps.push({
      ...t.say('geo.area.composite.step.part-bottom', {
        eq: E.eq(E.mul(n(d.W), n(d.H - d.h)), n(bottom)),
      }),
      ...rectSub(d.W, d.H - d.h),
    })
    steps.push({
      ...t.say('geo.area.composite.step.part-top', {
        eq: E.eq(E.mul(n(d.W - d.w), n(d.h)), n(top)),
      }),
      ...rectSub(d.W - d.w, d.h),
    })
    steps.push(
      t.say('geo.area.composite.step.add', {
        eq: E.eq(E.add(n(bottom), n(top)), n(bottom + top)),
        A: qty(t, bottom + top, sq),
      }),
    )
    return steps
  },
  hints(d, t) {
    switch (d.form) {
      case 'l-area':
        return [t.say('geo.area.composite.hint.split'), t.say('geo.area.composite.hint.cut')]
      case 'l-hidden':
        return [t.say('geo.area.composite.hint.opposite'), t.say('geo.area.composite.hint.split')]
      case 'minus':
        return [
          t.say('geo.area.composite.hint.complete'),
          t.say('geo.area.composite.hint.subtract'),
        ]
      default:
        return [
          t.say('geo.area.composite.hint.count-sides', { k: d.form === 'u-perimeter' ? 8 : 6 }),
          t.say('geo.area.composite.hint.opposite'),
        ]
    }
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.area.composite.enclosing')
      return t.say('geo.area.composite.feedback.enclosing')
    if (tag === 'geo.area.composite.overlap-twice')
      return t.say('geo.area.composite.feedback.overlap-twice')
    if (tag === 'geo.area.composite.labelled-only')
      return t.say('geo.area.composite.feedback.labelled-only')
    return undefined
  },
})

// geo.triangle.area -----------------------------------------------------------------------

/**
 * Base g on the x-axis, height h. right: legs g and h on squared paper; acute: apex (d, h) above
 * the base; slant: as acute, the left side s labelled; parallelogram: corners (0, 0), (g, 0),
 * (g + d, h), (d, h), left side s labelled; obtuse: apex (g + d, h), height outside, side s
 * labelled; missing: the area is given and h (or g) is asked, of a triangle or a parallelogram.
 */
export interface TriangleData {
  readonly form: 'right' | 'acute' | 'slant' | 'parallelogram' | 'obtuse' | 'missing'
  readonly g: number
  readonly h: number
  readonly d: number
  /** The labelled slanted side (slant, parallelogram, obtuse), from a triple (d, h, s). */
  readonly s: number
  readonly unit: Unit
  /** missing: which length is asked, and whether the figure is a parallelogram. */
  readonly ask?: 'g' | 'h'
  readonly shape?: 'triangle' | 'parallelogram'
}

interface TriangleLevel extends LevelDef {
  readonly stage: 'right' | 'acute' | 'slant' | 'obtuse' | 'missing'
}

const TRIANGLE_LEVELS: readonly TriangleLevel[] = [
  {
    b: -1,
    stage: 'right',
    names: localized(
      'Rechtwinklige Dreiecke auf Karopapier',
      'Triangles rectangles sur quadrillage',
      'Triangoli rettangoli sulla quadrettatura',
      'Right triangles on squared paper',
      'Triangels cun angel dretg sin la griglia',
    ),
  },
  {
    b: -0.3,
    stage: 'acute',
    names: localized(
      'Grundseite und Höhe',
      'Base et hauteur',
      'Base e altezza',
      'Base and height',
      'Basa ed autezza',
    ),
  },
  {
    b: 0.4,
    stage: 'slant',
    names: localized(
      'Schräge Seite beschriftet, Parallelogramme',
      'Côté oblique indiqué, parallélogrammes',
      'Lato obliquo indicato, parallelogrammi',
      'Slanted side labelled, parallelograms',
      'Vart sbieca inditgada, parallelograms',
    ),
  },
  {
    b: 1,
    stage: 'obtuse',
    names: localized(
      'Höhe ausserhalb des Dreiecks',
      'Hauteur à l’extérieur du triangle',
      'Altezza fuori dal triangolo',
      'Height outside the triangle',
      'Autezza ordaifer il triangel',
    ),
  },
  {
    b: 1.5,
    stage: 'missing',
    extended: true,
    names: localized(
      'Höhe oder Grundseite aus der Fläche',
      'Hauteur ou base à partir de l’aire',
      'Altezza o base dall’area',
      'Height or base from the area',
      'Autezza u basa da la surfatscha',
    ),
  },
]

/** Right triangles with whole sides: horizontal part d, height h, slanted side s. */
const TRIPLES: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [4, 3, 5],
  [6, 8, 10],
  [8, 6, 10],
  [5, 12, 13],
  [12, 5, 13],
  [9, 12, 15],
  [12, 9, 15],
  [8, 15, 17],
  [15, 8, 17],
]

const isParallelogram = (d: TriangleData) =>
  d.form === 'parallelogram' || (d.form === 'missing' && d.shape === 'parallelogram')

/** Twice the area, so halves stay whole numbers. */
const twiceArea = (d: TriangleData) => (isParallelogram(d) ? 2 : 1) * d.g * d.h

function triangleAnswer(d: TriangleData): Rational {
  if (d.form === 'missing') return rat(d.ask === 'g' ? d.g : d.h)
  return half(twiceArea(d))
}

function triangleScene(t: Toolkit, d: TriangleData, ask?: 'g' | 'h'): FigureScene {
  const { g, h } = d
  const gLabel = ask === 'g' ? '?' : lab(t, g, d.unit)
  const hLabel = ask === 'h' ? '?' : lab(t, h, d.unit)
  if (d.form === 'right') {
    return {
      type: 'figure',
      grid: { width: g + 2, height: h + 2 },
      items: [
        {
          kind: 'polygon',
          points: [
            [1, 1],
            [1 + g, 1],
            [1, 1 + h],
          ],
          fill: true,
          rightAngles: [0],
        },
      ],
    }
  }
  if (isParallelogram(d)) {
    return {
      type: 'figure',
      items: [
        {
          kind: 'polygon',
          points: [
            [0, 0],
            [g, 0],
            [g + d.d, h],
            [d.d, h],
          ],
          fill: true,
          sideLabels: [gLabel, null, null, d.form === 'missing' ? null : lab(t, d.s, d.unit)],
        },
        { kind: 'segment', from: [d.d, h], to: [d.d, 0], dashed: true, label: hLabel },
        { kind: 'angle', vertex: [d.d, 0], from: [g, 0], to: [d.d, h], right: true },
      ],
    }
  }
  if (d.form === 'obtuse') {
    const x = g + d.d
    return {
      type: 'figure',
      items: [
        {
          kind: 'polygon',
          points: [
            [0, 0],
            [g, 0],
            [x, h],
          ],
          fill: true,
          sideLabels: [gLabel, lab(t, d.s, d.unit), null],
        },
        { kind: 'segment', from: [g, 0], to: [x, 0], dashed: true },
        { kind: 'segment', from: [x, h], to: [x, 0], dashed: true, label: hLabel },
        { kind: 'angle', vertex: [x, 0], from: [0, 0], to: [x, h], right: true },
      ],
    }
  }
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [g, 0],
          [d.d, h],
        ],
        fill: true,
        sideLabels: [gLabel, null, d.form === 'slant' ? lab(t, d.s, d.unit) : null],
      },
      { kind: 'segment', from: [d.d, h], to: [d.d, 0], dashed: true, label: hLabel },
      { kind: 'angle', vertex: [d.d, 0], from: [g, 0], to: [d.d, h], right: true },
    ],
  }
}

export const triangleGenerator = defineGenerator({
  id: 'geo.triangle.area.basic',
  skill: 'geo.triangle.area',
  levels: TRIANGLE_LEVELS,
  generate(level, rng): TriangleData {
    const unit = rng.pick(['cm', 'm'] as const)
    switch (level.stage) {
      case 'right':
        return { form: 'right', g: rng.int(2, 10), h: rng.int(2, 8), d: 0, s: 0, unit: 'cm' }
      case 'acute': {
        const g = rng.int(4, 20)
        return { form: 'acute', g, h: rng.int(2, 15), d: rng.int(1, g - 1), s: 0, unit }
      }
      case 'slant': {
        const [d, h, s] = rng.pick(TRIPLES.filter((x) => x[0] <= 12))
        const g = rng.int(d + 1, Math.min(20, 28 - d))
        return { form: rng.chance(0.5) ? 'parallelogram' : 'slant', g, h, d, s, unit }
      }
      case 'obtuse': {
        const [d, h, s] = rng.pick(TRIPLES)
        return { form: 'obtuse', g: rng.int(4, Math.min(16, 28 - d)), h, d, s, unit }
      }
      case 'missing': {
        const g = rng.int(4, 20)
        const h = rng.int(2, 15)
        return {
          form: 'missing',
          g,
          h,
          d: rng.int(1, Math.min(g - 1, 10)),
          s: 0,
          unit,
          ask: rng.chance(0.7) ? 'h' : 'g',
          shape: rng.chance(0.5) ? 'parallelogram' : 'triangle',
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const want = level.stage === 'slant' ? ['slant', 'parallelogram'] : [level.stage as string]
    if (!want.includes(d.form)) problems.push('wrong item form for the level')
    if (d.g < 2 || d.g > 20 || d.h < 2 || d.h > 15) problems.push('base 2–20, height 2–15')
    if (d.s > 0 && (d.s * d.s !== d.d * d.d + d.h * d.h || d.s <= d.h))
      problems.push('slanted side from a triple, longer than the height')
    if ((d.form === 'acute' || d.form === 'slant' || isParallelogram(d)) && (d.d < 1 || d.d >= d.g))
      problems.push('foot of the height on the base')
    if (d.form === 'obtuse' && d.g + d.d > 28) problems.push('fits the drawing')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: triangleAnswer(d) }),
  bugs(d) {
    const correct = numberValue(triangleAnswer(d))
    const T = 'geo.triangle.area'
    switch (d.form) {
      case 'right':
      case 'acute':
        return distinctBugs(correct, [{ tag: `${T}.no-half`, answer: numberValue(d.g * d.h) }])
      case 'slant':
      case 'obtuse':
        return distinctBugs(correct, [
          { tag: `${T}.no-half`, answer: numberValue(d.g * d.h) },
          { tag: `${T}.slant-side`, answer: numberValue(half(d.g * d.s)) },
        ])
      case 'parallelogram':
        return distinctBugs(correct, [
          { tag: `${T}.parallelogram-halved`, answer: numberValue(half(d.g * d.h)) },
          { tag: `${T}.parallelogram-sides`, answer: numberValue(d.g * d.s) },
        ])
      case 'missing': {
        // The area is given; the other length times what gives it?
        const other = d.ask === 'g' ? d.h : d.g
        const A = half(twiceArea(d))
        return d.shape === 'parallelogram'
          ? distinctBugs(correct, [
              { tag: `${T}.parallelogram-halved`, answer: numberValue(rat(2 * A.n, A.d * other)) },
            ])
          : distinctBugs(correct, [
              { tag: `${T}.no-half`, answer: numberValue(rat(A.n, A.d * other)) },
            ])
      }
    }
  },
  render(d, t) {
    const sq = squared(d.unit)
    if (d.form === 'missing') {
      const A = qty(t, half(twiceArea(d)), sq)
      const key = `geo.triangle.area.prompt.missing-${d.ask!}-${d.shape!}`
      return {
        ...t.say(key, { A }),
        scenes: [triangleScene(t, d, d.ask)],
        input: box(t, d.unit),
      }
    }
    const key =
      d.form === 'right'
        ? 'geo.triangle.area.prompt.right'
        : d.form === 'parallelogram'
          ? 'geo.triangle.area.prompt.parallelogram'
          : 'geo.triangle.area.prompt.triangle'
    return {
      ...t.say(key),
      scenes: [triangleScene(t, d)],
      input: box(t, sq, true),
    }
  },
  explain(d, t) {
    const sq = squared(d.unit)
    const g = qty(t, d.g, d.unit)
    const h = qty(t, d.h, d.unit)
    const A = half(twiceArea(d))
    if (d.form === 'missing') {
      const other = d.ask === 'g' ? d.h : d.g
      const asked = d.ask === 'g' ? d.g : d.h
      const steps: Step[] = []
      if (d.shape === 'triangle') {
        steps.push(
          t.say('geo.triangle.area.step.double', {
            eq: E.eq(E.mul(n(2), n(A)), n(2 * (A.n / A.d))),
          }),
        )
      } else steps.push(t.say('geo.triangle.area.step.parallelogram-formula'))
      const product = d.g * d.h
      steps.push(
        t.say(`geo.triangle.area.step.divide-${d.ask!}`, {
          eq: E.eq(E.divide(n(product), n(other)), n(asked)),
        }),
      )
      steps.push(t.say(`geo.triangle.area.step.result-${d.ask!}`, { x: qty(t, asked, d.unit) }))
      return steps
    }
    const steps: Step[] = []
    if (d.form === 'right') {
      steps.push({
        ...t.say('geo.triangle.area.step.legs', { g, h }),
        scene: {
          type: 'figure',
          grid: { width: d.g + 2, height: d.h + 2 },
          items: [
            {
              kind: 'polygon',
              points: [
                [1, 1],
                [1 + d.g, 1],
                [1 + d.g, 1 + d.h],
                [1, 1 + d.h],
              ],
              tone: 'b',
              rightAngles: [0, 1, 2, 3],
            },
            {
              kind: 'polygon',
              points: [
                [1, 1],
                [1 + d.g, 1],
                [1, 1 + d.h],
              ],
              fill: true,
              sideLabels: [lab(t, d.g, d.unit), null, lab(t, d.h, d.unit)],
            },
          ],
        },
      })
    } else if (d.form === 'parallelogram') {
      steps.push(t.say('geo.triangle.area.step.base-height', { g, h }))
      steps.push({
        ...t.say('geo.triangle.area.step.move', { s: qty(t, d.s, d.unit) }),
        scene: {
          type: 'figure',
          items: [
            {
              kind: 'polygon',
              points: [
                [0, 0],
                [d.g, 0],
                [d.g + d.d, d.h],
                [d.d, d.h],
              ],
            },
            {
              kind: 'polygon',
              points: [
                [d.d, 0],
                [d.g + d.d, 0],
                [d.g + d.d, d.h],
                [d.d, d.h],
              ],
              tone: 'b',
              fill: true,
              rightAngles: [0, 1, 2, 3],
            },
          ],
        },
      })
      steps.push(
        t.say('geo.triangle.area.step.parallelogram-area', {
          eq: E.eq(E.mul(n(d.g), n(d.h)), n(A)),
          A: qty(t, A, sq),
        }),
      )
      return steps
    } else {
      steps.push(t.say('geo.triangle.area.step.base-height', { g, h }))
      if (d.form === 'slant' || d.form === 'obtuse')
        steps.push(t.say('geo.triangle.area.step.not-slant', { s: qty(t, d.s, d.unit) }))
      if (d.form === 'obtuse') steps.push(t.say('geo.triangle.area.step.outside'))
    }
    steps.push(
      t.say('geo.triangle.area.step.half', {
        eq: E.eq(E.mul(n(d.g), n(d.h)), n(d.g * d.h)),
      }),
    )
    steps.push(
      t.say('geo.triangle.area.step.result', {
        eq: E.eq(E.divide(n(d.g * d.h), n(2)), n(A)),
        A: qty(t, A, sq),
      }),
    )
    return steps
  },
  hints(d, t) {
    if (d.form === 'missing')
      return d.shape === 'triangle'
        ? [t.say('geo.triangle.area.hint.formula'), t.say('geo.triangle.area.hint.double')]
        : [t.say('geo.triangle.area.hint.parallelogram'), t.say('geo.triangle.area.hint.inverse')]
    if (d.form === 'parallelogram')
      return [t.say('geo.triangle.area.hint.parallelogram'), t.say('geo.triangle.area.hint.height')]
    return [
      t.say('geo.triangle.area.hint.half'),
      d.form === 'right'
        ? t.say('geo.triangle.area.hint.legs')
        : t.say('geo.triangle.area.hint.height'),
    ]
  },
  feedback(tag, d, t) {
    const T = 'geo.triangle.area'
    const more = d.form === 'missing' ? '-missing' : ''
    for (const name of ['no-half', 'slant-side', 'parallelogram-halved', 'parallelogram-sides'])
      if (tag === `${T}.${name}`) return t.say(`${T}.feedback.${name}${more}`)
    return undefined
  },
})

export const generators = [
  perimeterGridGenerator,
  areaGridGenerator,
  rectPerimeterGenerator,
  rectAreaGenerator,
  compositeGenerator,
  triangleGenerator,
]
