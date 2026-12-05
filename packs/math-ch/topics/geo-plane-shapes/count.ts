/**
 * geo.shapes.count (theory.md section 3, item families of geo.shapes.count):
 * level 0 counts the corners of a triangle or quadrilateral on the dot grid;
 * level 1 corners or sides of pentagons and hexagons, turned; level 2 corners
 * or sides of non-convex polygons with up to 10 corners; level 3 "Ich habe 5
 * Ecken. Welche Form bin ich?" among four shapes; level 4 the corners of
 * several shapes together (up to 20).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type FigureScene,
  type LevelDef,
  type Step,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  fourShapes,
  item,
  LETTERS,
  moved,
  place,
  reflexCorners,
  type Drawn,
  type Pt,
} from './shapes.ts'

export type GeoShapesCountData =
  | {
      readonly form: 'corners' | 'sides'
      /** On a 10 × 8 dot grid. */
      readonly points: readonly Pt[]
    }
  | {
      readonly form: 'which'
      readonly corners: number
      /** Four shapes in slots A–D, each in a 4 × 4 box. */
      readonly shapes: readonly (readonly Pt[])[]
    }
  | {
      readonly form: 'sum'
      /** Two kinds of shapes: [corners, how many, which drawing of SMALL]. */
      readonly groups: readonly (readonly [number, number, number])[]
    }

interface CountLevel extends LevelDef {
  readonly form: 'outline' | 'which' | 'sum'
  /** Outline levels: 0 triangles and quadrilaterals, 1 pentagons and hexagons, 2 non-convex. */
  readonly stage: number
  readonly pool: readonly (readonly Pt[])[]
  /** Share of items that ask for sides instead of corners. */
  readonly sides: number
}

const GRID_W = 10
const GRID_H = 8
const TRIANGLES: readonly (readonly Pt[])[] = [
  [
    [0, 0],
    [7, 0],
    [3, 5],
  ],
  [
    [0, 0],
    [6, 2],
    [1, 6],
  ],
  [
    [0, 0],
    [0, 6],
    [5, 3],
  ],
  [
    [0, 0],
    [8, 0],
    [8, 5],
  ],
  [
    [0, 0],
    [4, 0],
    [2, 6],
  ],
]
const QUADS: readonly (readonly Pt[])[] = [
  [
    [0, 0],
    [7, 0],
    [7, 5],
    [0, 5],
  ],
  [
    [0, 0],
    [5, 0],
    [5, 5],
    [0, 5],
  ],
  [
    [0, 0],
    [8, 0],
    [6, 4],
    [2, 4],
  ],
  [
    [3, 0],
    [6, 3],
    [3, 6],
    [0, 3],
  ],
  [
    [3, 0],
    [5, 4],
    [3, 6],
    [1, 4],
  ],
  [
    [0, 1],
    [6, 0],
    [7, 5],
    [2, 6],
  ],
  [
    [0, 0],
    [6, 0],
    [8, 4],
    [2, 4],
  ],
]
export const PENTAGONS: readonly (readonly Pt[])[] = [
  [
    [0, 0],
    [6, 0],
    [6, 4],
    [3, 7],
    [0, 4],
  ],
  [
    [0, 2],
    [4, 0],
    [8, 2],
    [7, 6],
    [1, 6],
  ],
  [
    [2, 0],
    [6, 0],
    [8, 4],
    [4, 7],
    [0, 4],
  ],
  [
    [0, 0],
    [7, 0],
    [7, 3],
    [4, 6],
    [0, 6],
  ],
]
const HEXAGONS: readonly (readonly Pt[])[] = [
  [
    [2, 0],
    [6, 0],
    [8, 3],
    [6, 6],
    [2, 6],
    [0, 3],
  ],
  [
    [0, 0],
    [5, 0],
    [8, 3],
    [7, 7],
    [2, 7],
    [0, 4],
  ],
  [
    [2, 0],
    [7, 1],
    [8, 5],
    [5, 7],
    [0, 6],
    [0, 2],
  ],
]
/** Arrow, L, T, U, stairs, star, chevron (theory.md section 7: up to 10 corners). */
export const NON_CONVEX: readonly (readonly Pt[])[] = [
  [
    [0, 3],
    [4, 3],
    [4, 1],
    [8, 4],
    [4, 7],
    [4, 5],
    [0, 5],
  ],
  [
    [0, 0],
    [6, 0],
    [6, 2],
    [2, 2],
    [2, 7],
    [0, 7],
  ],
  [
    [3, 0],
    [5, 0],
    [5, 4],
    [8, 4],
    [8, 6],
    [0, 6],
    [0, 4],
    [3, 4],
  ],
  [
    [0, 0],
    [8, 0],
    [8, 6],
    [6, 6],
    [6, 2],
    [2, 2],
    [2, 6],
    [0, 6],
  ],
  [
    [0, 0],
    [8, 0],
    [8, 6],
    [6, 6],
    [6, 4],
    [4, 4],
    [4, 2],
    [0, 2],
  ],
  [
    [0, 0],
    [8, 0],
    [8, 8],
    [6, 8],
    [6, 6],
    [4, 6],
    [4, 4],
    [2, 4],
    [2, 2],
    [0, 2],
  ],
  [
    [4, 0],
    [5, 3],
    [8, 4],
    [5, 5],
    [4, 8],
    [3, 5],
    [0, 4],
    [3, 3],
  ],
  [
    [0, 0],
    [4, 3],
    [8, 0],
    [8, 4],
    [4, 7],
    [0, 4],
  ],
]

/** Small shapes with 3–6 corners in a 4 × 4 box, for choosing and adding up. */
const SMALL: Record<number, readonly (readonly Pt[])[]> = {
  3: [
    [
      [0, 0],
      [4, 0],
      [2, 4],
    ],
    [
      [0, 0],
      [4, 2],
      [0, 4],
    ],
    [
      [0, 4],
      [4, 4],
      [2, 0],
    ],
  ],
  4: [
    [
      [0, 0],
      [4, 0],
      [4, 4],
      [0, 4],
    ],
    [
      [0, 0],
      [4, 0],
      [3, 3],
      [1, 3],
    ],
    [
      [2, 0],
      [4, 2],
      [2, 4],
      [0, 2],
    ],
  ],
  5: [
    [
      [0, 0],
      [4, 0],
      [4, 2],
      [2, 4],
      [0, 2],
    ],
    [
      [1, 0],
      [3, 0],
      [4, 2],
      [2, 4],
      [0, 2],
    ],
  ],
  6: [
    [
      [1, 0],
      [3, 0],
      [4, 2],
      [3, 4],
      [1, 4],
      [0, 2],
    ],
    [
      [0, 0],
      [2, 0],
      [4, 2],
      [4, 4],
      [2, 4],
      [0, 2],
    ],
  ],
}

const LEVELS: readonly CountLevel[] = [
  {
    b: -1.2,
    stage: 0,
    form: 'outline',
    pool: [...TRIANGLES, ...QUADS],
    sides: 0,
    names: localized(
      'Dreiecke und Vierecke',
      'Triangles et quadrilatères',
      'Triangoli e quadrilateri',
      'Triangles and quadrilaterals',
      'Triangels e quadrangels',
    ),
  },
  {
    b: -0.6,
    stage: 1,
    form: 'outline',
    pool: [...PENTAGONS, ...HEXAGONS],
    sides: 0.3,
    names: localized(
      'Fünfecke und Sechsecke',
      'Pentagones et hexagones',
      'Pentagoni ed esagoni',
      'Pentagons and hexagons',
      'Tschintgauns e sisauns',
    ),
  },
  {
    b: 0.1,
    stage: 2,
    form: 'outline',
    pool: NON_CONVEX,
    sides: 0.3,
    names: localized(
      'Ecken nach innen',
      'Sommets vers l’intérieur',
      'Vertici verso l’interno',
      'Corners pointing inwards',
      'Cantuns vers l’intern',
    ),
  },
  {
    b: 0.7,
    stage: 0,
    form: 'which',
    pool: [],
    sides: 0,
    names: localized(
      'Welche Form bin ich?',
      'Quelle forme suis-je ?',
      'Quale forma sono?',
      'Which shape am I?',
      'Tge furma sun jau?',
    ),
  },
  {
    b: 1.3,
    stage: 0,
    form: 'sum',
    pool: [],
    sides: 0,
    names: localized(
      'Ecken zusammenzählen',
      'Additionner les sommets',
      'Sommare i vertici',
      'Adding up corners',
      'Sumar cantuns',
    ),
  },
]

const poly = (points: readonly Pt[]): Drawn => ({ kind: 'other', points })

/** The answer as a number (the which form answers with a letter). */
function total(d: GeoShapesCountData): number {
  if (d.form === 'which') return d.corners
  if (d.form === 'sum') return d.groups.reduce((s, [n, k]) => s + n * k, 0)
  return d.points.length
}

const shapeCount = (d: Extract<GeoShapesCountData, { form: 'sum' }>) =>
  d.groups.reduce((s, [, k]) => s + k, 0)

export function outlineScene(points: readonly Pt[], numbered: boolean): FigureScene {
  return {
    type: 'figure',
    grid: { width: GRID_W, height: GRID_H, kind: 'dots' },
    items: [
      item(poly(points), numbered ? { cornerLabels: points.map((_, i) => String(i + 1)) } : {}),
    ],
    ...(numbered ? {} : { conceal: true }),
  }
}

const whichScene = (d: Extract<GeoShapesCountData, { form: 'which' }>, conceal: boolean) => {
  const scene = fourShapes(d.shapes.map(poly), 4, 2, 'dots')
  return conceal ? scene : { ...scene, conceal: false }
}

/** The shapes of a sum item, one row per kind, 4 × 4 each with a gap of 1. */
function sumScene(d: Extract<GeoShapesCountData, { form: 'sum' }>): FigureScene {
  const items = d.groups.flatMap(([n, k, v], row) =>
    Array.from({ length: k }, (_, i) =>
      item(moved(poly(SMALL[n]![v] ?? SMALL[n]![0]!), 5 * i, 5 * (d.groups.length - 1 - row))),
    ),
  )
  return { type: 'figure', items, conceal: true }
}

export const geoShapesCountGenerator = defineGenerator<GeoShapesCountData, CountLevel>({
  id: 'geo.shapes.count.basic',
  skill: 'geo.shapes.count',
  levels: LEVELS,
  generate(level, rng: Rng) {
    if (level.form === 'outline') {
      const points = place(rng.pick(level.pool), GRID_W, GRID_H, rng)
      return { form: rng.chance(level.sides) ? 'sides' : 'corners', points }
    }
    if (level.form === 'which') {
      const order = rng.shuffle([3, 4, 5, 6])
      return {
        form: 'which',
        corners: rng.pick(order),
        shapes: order.map((n) => rng.pick(SMALL[n]!)),
      }
    }
    const [a, b] = rng.sample([3, 4, 5, 6], 2) as [number, number]
    const ka = rng.int(1, Math.min(3, Math.floor((20 - b) / a)))
    const kb = rng.int(1, Math.max(1, Math.min(3, Math.floor((20 - a * ka) / b))))
    return {
      form: 'sum',
      groups: [
        [a, ka, rng.int(0, SMALL[a]!.length - 1)],
        [b, kb, rng.int(0, SMALL[b]!.length - 1)],
      ],
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form === 'which') {
      if (level.form !== 'which') problems.push('item form does not belong to the level')
      if (d.shapes.filter((s) => s.length === d.corners).length !== 1)
        problems.push('exactly one shape with the asked number of corners')
      return problems
    }
    if (d.form === 'sum') {
      if (level.form !== 'sum') problems.push('item form does not belong to the level')
      if (total(d) > 20) problems.push('at most 20 corners together')
      if (d.groups.some(([n, k, v]) => !SMALL[n]?.[v] || k < 1 || k > 3))
        problems.push('shapes with 3–6 corners, 1–3 of each')
      return problems
    }
    if (level.form !== 'outline') problems.push('item form does not belong to the level')
    const n = d.points.length
    const reflex = reflexCorners(d.points).length
    if (level.stage === 0 && (n > 4 || reflex > 0))
      problems.push('triangles and quadrilaterals only')
    if (level.stage === 1 && (n < 5 || n > 6 || reflex > 0))
      problems.push('convex pentagons and hexagons only')
    if (level.stage === 2 && (reflex === 0 || n > 10))
      problems.push('non-convex, at most 10 corners')
    if (d.points.some(([x, y]) => x < 0 || y < 0 || x > GRID_W || y > GRID_H))
      problems.push('outside the grid')
    return problems
  },
  answer(d) {
    if (d.form === 'which') {
      return {
        kind: 'choice',
        count: 4,
        correct: d.shapes.findIndex((s) => s.length === d.corners),
      }
    }
    return { kind: 'number', value: rat(total(d)) }
  },
  bugs(d) {
    if (d.form === 'which') {
      const choose = (i: number) => ({ kind: 'choice' as const, index: i })
      const fewer = d.shapes.findIndex((s) => s.length + 1 === d.corners)
      const half = d.shapes.findIndex((s) => 2 * s.length === d.corners)
      return distinctBugs(choose(d.shapes.findIndex((s) => s.length === d.corners)), [
        fewer >= 0 ? { tag: 'geo.shapes.count.start-twice', answer: choose(fewer) } : undefined,
        half >= 0 ? { tag: 'geo.shapes.count.corners-and-sides', answer: choose(half) } : undefined,
      ])
    }
    const n = total(d)
    if (d.form === 'sum') {
      return distinctBugs(numberValue(n), [
        { tag: 'geo.shapes.count.start-twice', answer: numberValue(n + shapeCount(d)) },
        { tag: 'geo.shapes.count.corners-and-sides', answer: numberValue(2 * n) },
      ])
    }
    const reflex = reflexCorners(d.points).length
    return distinctBugs(numberValue(n), [
      { tag: 'geo.shapes.count.start-twice', answer: numberValue(n + 1) },
      { tag: 'geo.shapes.count.corners-and-sides', answer: numberValue(2 * n) },
      reflex > 0
        ? { tag: 'geo.shapes.count.inner-corner-missed', answer: numberValue(n - reflex) }
        : undefined,
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'corners':
      case 'sides':
        return {
          ...t.say('geo.shapes.count.prompt.outline', { what: d.form }),
          scenes: [outlineScene(d.points, false)],
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'which':
        return {
          ...t.say('geo.shapes.count.prompt.which', { n: d.corners }),
          scenes: [whichScene(d, true)],
          input: { kind: 'choice', options: [...LETTERS] },
        }
      case 'sum': {
        const [a, ka] = d.groups[0]!
        const [b, kb] = d.groups[1]!
        return {
          ...t.say('geo.shapes.count.prompt.sum', {
            first: t.msg(`geo.plane-shapes.ngon.${a}`, { count: ka }),
            second: t.msg(`geo.plane-shapes.ngon.${b}`, { count: kb }),
          }),
          scenes: [sumScene(d)],
          input: { kind: 'number', keypad: 'digits' },
        }
      }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    switch (d.form) {
      case 'corners':
      case 'sides': {
        const n = d.points.length
        const reflex = reflexCorners(d.points).length
        steps.push({
          ...t.say('geo.shapes.count.step.walk'),
          scene: outlineScene(d.points, true),
        })
        if (reflex > 0) steps.push(t.say('geo.shapes.count.step.inner', { r: reflex }))
        if (d.form === 'sides') steps.push(t.say('geo.shapes.count.step.sides', { n }))
        steps.push(t.say('geo.shapes.count.step.result', { what: d.form, n }))
        return steps
      }
      case 'which': {
        const list = d.shapes
          .map((s, i) =>
            t.msg('geo.shapes.count.step.which-item', { letter: LETTERS[i]!, n: s.length }),
          )
          .join(', ')
        steps.push({
          ...t.say('geo.shapes.count.step.which-list', { list }),
          scene: whichScene(d, false),
        })
        const i = d.shapes.findIndex((s) => s.length === d.corners)
        steps.push(
          t.say('geo.shapes.count.step.which-answer', { n: d.corners, letter: LETTERS[i]! }),
        )
        return steps
      }
      case 'sum': {
        const subtotals: number[] = []
        for (const [n, k] of d.groups) {
          subtotals.push(n * k)
          const group = t.msg(`geo.plane-shapes.ngon.${n}`, { count: k })
          steps.push(
            k === 1
              ? t.say('geo.shapes.count.step.group-one', { group, n })
              : t.say('geo.shapes.count.step.group', {
                  group,
                  eq: E.eq(E.add(...Array.from({ length: k }, () => E.num(n))), E.num(n * k)),
                }),
          )
        }
        steps.push(
          t.say('geo.shapes.count.step.together', {
            eq: E.eq(E.add(...subtotals.map((s) => E.num(s))), E.num(total(d))),
          }),
        )
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'corners':
        return [
          t.say('geo.shapes.count.hint.finger'),
          t.say(
            reflexCorners(d.points).length > 0
              ? 'geo.shapes.count.hint.inner'
              : 'geo.shapes.count.hint.stop',
          ),
        ]
      case 'sides':
        return [t.say('geo.shapes.count.hint.sides'), t.say('geo.shapes.count.hint.same')]
      case 'which':
        return [
          t.say('geo.shapes.count.hint.each'),
          t.say('geo.shapes.count.hint.find', { n: d.corners }),
        ]
      case 'sum':
        return [
          t.say('geo.shapes.count.hint.each-sum'),
          t.say('geo.shapes.count.hint.add', {
            expr: E.add(...d.groups.flatMap(([n, k]) => Array.from({ length: k }, () => E.num(n)))),
          }),
        ]
    }
  },
  feedback(tag, d, t) {
    const what = d.form === 'sides' ? 'sides' : 'corners'
    if (d.form === 'which') {
      const k = tag === 'geo.shapes.count.start-twice' ? d.corners - 1 : d.corners / 2
      const i = d.shapes.findIndex((s) => s.length === k)
      if (tag === 'geo.shapes.count.start-twice')
        return t.say('geo.shapes.count.feedback.which-start-twice', { letter: LETTERS[i]!, n: k })
      if (tag === 'geo.shapes.count.corners-and-sides')
        return t.say('geo.shapes.count.feedback.which-corners-and-sides', {
          letter: LETTERS[i]!,
          n: k,
        })
      return undefined
    }
    switch (tag) {
      case 'geo.shapes.count.start-twice':
        return t.say(
          d.form === 'sum'
            ? 'geo.shapes.count.feedback.sum-start-twice'
            : 'geo.shapes.count.feedback.start-twice',
          { what },
        )
      case 'geo.shapes.count.corners-and-sides':
        return t.say('geo.shapes.count.feedback.corners-and-sides', { what })
      case 'geo.shapes.count.inner-corner-missed':
        return t.say('geo.shapes.count.feedback.inner')
    }
    return undefined
  },
})
