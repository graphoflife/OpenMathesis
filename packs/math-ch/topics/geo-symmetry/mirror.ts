/**
 * geo.symmetry.mirror (theory.md sections 3, 4 and 6) on squared paper: which point A–D is the
 * mirror image of P (vertical, then horizontal axis), how far P' is from P, which point completes a
 * symmetric figure, which picture A–C shows the mirror image of a figure, and at the top a diagonal
 * axis and figures that cross the axis.
 *
 * Coordinates in the data are (u, v): u across the axis, v along it. For a vertical axis u = x,
 * for a horizontal axis u = y. The axis is u = a.
 */
import { E, rat, type AnswerValue, type Rng } from '@openmathesis/core'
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

export const MIRROR_GENERATOR = 'geo.symmetry.mirror.basic'

type Orient = 'v' | 'h'
/** Candidate points: the image, one square too far or too near, the right column in another row. */
export type PointCand = 'right' | 'far' | 'near' | 'row'
export type ImageCand = 'mirror' | 'translated' | 'wrong-axis'
/** Diagonal axis: the image, one step too far, mirrored as if the axis were vertical or horizontal. */
export type DiagCand = 'right' | 'far' | 'vertical' | 'horizontal'

export type MirrorData =
  /** Which point A–D is the image of P? */
  | {
      readonly form: 'point'
      readonly axis: Orient
      readonly a: number
      readonly p: Point
      /** Row offset of the `row` candidate. */
      readonly row: number
      readonly options: readonly PointCand[]
    }
  /** How many squares is P' from P? */
  | { readonly form: 'distance'; readonly axis: Orient; readonly a: number; readonly p: Point }
  /**
   * A figure symmetric about the vertical axis x = a, from (a | 7) over `given` to (a | 1) and back
   * over their images; the image of given[missing] is not drawn. Which point A–D completes it?
   */
  | {
      readonly form: 'complete'
      readonly a: number
      readonly given: readonly Point[]
      readonly missing: number
      readonly row: number
      readonly options: readonly PointCand[]
    }
  /** Which picture A–C shows the mirror image of the figure? */
  | {
      readonly form: 'image'
      readonly axis: Orient
      readonly a: number
      readonly figure: readonly Point[]
      readonly options: readonly ImageCand[]
    }
  /** Axis y = x + c on a 10 × 10 grid; which point A–D is the image of P? */
  | {
      readonly form: 'diagonal'
      readonly c: number
      readonly p: Point
      readonly options: readonly DiagCand[]
    }

type Stage = 'point-v' | 'point-h' | 'figure-v' | 'figure-h' | 'diagonal'

interface MirrorLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly MirrorLevel[] = [
  {
    b: -1.2,
    stage: 'point-v',
    names: localized(
      'Einen Punkt spiegeln',
      'Symétrique d’un point',
      'Ribaltare un punto',
      'Reflecting a point',
      'Spievlar in punct',
    ),
  },
  {
    b: -0.5,
    stage: 'point-h',
    names: localized(
      'Waagrechte Achse, Abstände',
      'Axe horizontal, distances',
      'Asse orizzontale, distanze',
      'Horizontal axis, distances',
      'Axa orizontala, distanzas',
    ),
  },
  {
    b: 0.2,
    stage: 'figure-v',
    names: localized(
      'Eine Figur spiegeln',
      'Symétrique d’une figure',
      'Ribaltare una figura',
      'Reflecting a shape',
      'Spievlar ina figura',
    ),
  },
  {
    b: 0.8,
    stage: 'figure-h',
    names: localized(
      'Figuren an waagrechten Achsen',
      'Figures et axes horizontaux',
      'Figure e assi orizzontali',
      'Shapes and horizontal axes',
      'Figuras ad axas orizontalas',
    ),
  },
  {
    b: 1.3,
    stage: 'diagonal',
    names: localized(
      'Schräge Achse, Figur über der Achse',
      'Axe en biais, figure au-dessus',
      'Asse obliquo, figura sopra l’asse',
      'Slanted axis, shapes across the axis',
      'Axa sbiega, figura sur l’axa',
    ),
  },
]

/** Squares across the axis and along it (grid 12 × 8 or 8 × 12). */
const ACROSS = 12
const ALONG = 8
const DIAG_GRID = 10
const NAMES = ['A', 'B', 'C', 'D'] as const

const toXY = (axis: Orient, [u, v]: Point): Point => (axis === 'v' ? [u, v] : [v, u])

function grid(axis: Orient) {
  return axis === 'v' ? { width: ACROSS, height: ALONG } : { width: ALONG, height: ACROSS }
}

function axisItem(axis: Orient, a: number, label?: string): FigureItem {
  return {
    kind: 'axis',
    from: toXY(axis, [a, 0]),
    to: toXY(axis, [a, ALONG]),
    ...(label ? { label } : {}),
  }
}

const mirrorUV = (a: number, [u, v]: Point): Point => [2 * a - u, v]

/** The candidate's position (u, v) for the point P with axis u = a. */
function pointCand(a: number, p: Point, row: number, cand: PointCand): Point {
  const [u, v] = mirrorUV(a, p)
  const s = Math.sign(u - a)
  switch (cand) {
    case 'right':
      return [u, v]
    case 'far':
      return [u + s, v]
    case 'near':
      return [u - s, v]
    case 'row':
      return [u, v + row]
  }
}

const POINT_TAGS: Partial<Record<PointCand, string>> = {
  far: 'geo.symmetry.mirror.off-by-one',
  near: 'geo.symmetry.mirror.off-by-one',
  row: 'geo.symmetry.mirror.wrong-axis',
}

// Figures ---------------------------------------------------------------------------

/** Figures without any symmetry (theory.md section 7), at most 4 × 4 squares. */
const FIGURES: readonly (readonly Point[])[] = [
  [
    [0, 0],
    [1, 0],
    [1, 2],
    [3, 3],
    [1, 4],
    [0, 4],
  ],
  [
    [0, 0],
    [3, 0],
    [0, 2],
  ],
  [
    [0, 0],
    [3, 0],
    [3, 1],
    [1, 1],
    [1, 3],
    [0, 3],
  ],
  [
    [0, 0],
    [4, 1],
    [1, 3],
  ],
  [
    [0, 0],
    [4, 0],
    [4, 2],
    [1, 2],
  ],
  [
    [0, 0],
    [2, 0],
    [2, 1],
    [4, 1],
    [4, 2],
    [0, 2],
  ],
]

function box(points: readonly Point[]) {
  const us = points.map((p) => p[0])
  const vs = points.map((p) => p[1])
  return {
    u0: Math.min(...us),
    u1: Math.max(...us),
    v0: Math.min(...vs),
    v1: Math.max(...vs),
  }
}

/** The candidate image of the figure (u, v) for the axis u = a. */
function imageCand(a: number, figure: readonly Point[], cand: ImageCand): Point[] {
  const b = box(figure)
  const move = 2 * a - (b.u0 + b.u1)
  switch (cand) {
    case 'mirror':
      return figure.map((p) => mirrorUV(a, p))
    case 'translated':
      return figure.map(([u, v]): Point => [u + move, v])
    case 'wrong-axis':
      return figure.map(([u, v]): Point => [u + move, b.v0 + b.v1 - v])
  }
}

const key = (points: readonly Point[]) =>
  points
    .map(([u, v]) => `${u},${v}`)
    .sort()
    .join(' ')

const IMAGE_TAGS: Partial<Record<ImageCand, string>> = {
  translated: 'geo.symmetry.mirror.translated',
  'wrong-axis': 'geo.symmetry.mirror.wrong-axis',
}

// Diagonal ----------------------------------------------------------------------------

/** y − x − c: positive above the axis y = x + c. */
const offset = (c: number, [x, y]: Point) => y - x - c

function diagCand(c: number, p: Point, cand: DiagCand): Point {
  const [x, y] = p
  const right: Point = [y - c, x + c]
  const s = Math.sign(offset(c, p))
  switch (cand) {
    case 'right':
      return right
    case 'far':
      return [right[0] + s, right[1] - s]
    case 'vertical':
      return [2 * (y - c) - x, y]
    case 'horizontal':
      return [x, 2 * (x + c) - y]
  }
}

function diagAxis(c: number, label?: string): FigureItem {
  const x0 = Math.max(0, -c)
  const x1 = Math.min(DIAG_GRID, DIAG_GRID - c)
  return { kind: 'axis', from: [x0, x0 + c], to: [x1, x1 + c], ...(label ? { label } : {}) }
}

const DIAG_TAGS: Partial<Record<DiagCand, string>> = {
  far: 'geo.symmetry.mirror.off-by-one',
  vertical: 'geo.symmetry.mirror.diagonal-as-vertical',
}

// Generating --------------------------------------------------------------------------

const inside = ([u, v]: Point, across: number, along: number) =>
  u >= 1 && u <= across - 1 && v >= 1 && v <= along - 1

function pointData(rng: Rng, axis: Orient): MirrorData {
  const d = rng.int(2, 4)
  const a = rng.int(d + 2, ACROSS - 2 - d)
  const side = rng.pick([-1, 1])
  const v = rng.int(1, ALONG - 1)
  const rows = [-2, 2].filter((r) => v + r >= 1 && v + r <= ALONG - 1)
  return {
    form: 'point',
    axis,
    a,
    p: [a + side * d, v],
    row: rng.pick(rows),
    options: rng.shuffle<PointCand>(['right', 'far', 'near', 'row']),
  }
}

function distanceData(rng: Rng, axis: Orient): MirrorData {
  const d = rng.int(1, 5)
  const a = rng.int(d + 1, ACROSS - 1 - d)
  return { form: 'distance', axis, a, p: [a + rng.pick([-1, 1]) * d, rng.int(1, ALONG - 1)] }
}

/** Corners of the symmetric figure in order, the missing one included. */
function completeCorners(d: Extract<MirrorData, { form: 'complete' }>): Point[] {
  const images = d.given.map((p) => mirrorUV(d.a, p))
  return [[d.a, ALONG - 1], ...d.given, [d.a, 1], ...[...images].reverse()]
}

function completeData(rng: Rng): MirrorData | undefined {
  const a = rng.int(5, 7)
  const side = rng.pick([-1, 1])
  const v0 = rng.int(4, 6)
  const v1 = rng.int(2, v0 - 1)
  const given: Point[] = [
    [a + side * rng.int(1, 4), v0],
    [a + side * rng.int(1, 4), v1],
  ]
  const missing = rng.int(0, 1)
  if (Math.abs(given[missing]![0] - a) < 2) return undefined
  const row = rng.pick([-2, 2])
  const d = {
    form: 'complete' as const,
    a,
    given,
    missing,
    row,
    options: rng.shuffle<PointCand>(['right', 'far', 'near', 'row']),
  }
  return completeProblems(d).length === 0 ? d : undefined
}

function completeProblems(d: Extract<MirrorData, { form: 'complete' }>): string[] {
  const out: string[] = []
  const target = d.given[d.missing]
  if (!target || d.given.length !== 2) return ['two given corners']
  if (Math.abs(target[0] - d.a) < 2) out.push('the missing corner at least 2 squares from the axis')
  const cands = d.options.map((c) => pointCand(d.a, target, d.row, c))
  if (cands.some((p) => !inside(p, ACROSS, ALONG))) out.push('candidates on the grid')
  const corners = completeCorners(d)
  const shown = corners.filter((_, i) => i !== corners.length - 1 - d.missing)
  if (cands.some((p) => shown.some((q) => q[0] === p[0] && q[1] === p[1])))
    out.push('no candidate on a drawn corner')
  if (d.given.some(([u]) => u === d.a)) out.push('given corners off the axis')
  if (d.given[0]![1] <= d.given[1]![1]) out.push('corners from top to bottom')
  return out
}

function imageData(rng: Rng, axis: Orient, crossing: boolean): MirrorData | undefined {
  let fig = rng.pick(FIGURES)
  if (rng.chance(0.5)) fig = fig.map(([u, v]): Point => [-u, v])
  if (rng.chance(0.5)) fig = fig.map(([u, v]): Point => [u, -v])
  if (rng.chance(0.5)) fig = fig.map(([u, v]): Point => [v, u])
  const b = box(fig)
  const w = b.u1 - b.u0
  const h = b.v1 - b.v0
  const a = rng.int(5, 7)
  let u0: number
  if (crossing) {
    const ks = Array.from({ length: w - 1 }, (_, i) => i + 1).filter((k) => 2 * k !== w)
    if (ks.length === 0) return undefined
    u0 = a - rng.pick(ks)
  } else {
    const gap = rng.int(1, 2)
    u0 = rng.chance(0.5) ? a - gap - w : a + gap
  }
  const v0 = rng.int(1, ALONG - 1 - h)
  const figure = fig.map(([u, v]): Point => [u - b.u0 + u0, v - b.v0 + v0])
  const d = {
    form: 'image' as const,
    axis,
    a,
    figure,
    options: rng.shuffle<ImageCand>(['mirror', 'translated', 'wrong-axis']),
  }
  return imageProblems(d, crossing).length === 0 ? d : undefined
}

function imageProblems(d: Extract<MirrorData, { form: 'image' }>, crossing: boolean): string[] {
  const out: string[] = []
  const b = box(d.figure)
  const crosses = b.u0 < d.a && b.u1 > d.a
  if (crosses !== crossing)
    out.push(crossing ? 'figure must cross the axis' : 'figure off the axis')
  if (!crossing && (b.u0 === d.a || b.u1 === d.a)) out.push('figure must not touch the axis')
  const all = [d.figure, ...d.options.map((c) => imageCand(d.a, d.figure, c))]
  if (all.some((f) => f.some((p) => !inside(p, ACROSS, ALONG)))) out.push('on the grid')
  if (new Set(all.map(key)).size !== all.length) out.push('figure and candidates all different')
  if (d.figure.length > 6) out.push('at most six corners')
  return out
}

function diagonalData(rng: Rng): MirrorData | undefined {
  const c = rng.int(-2, 2)
  const k = rng.pick([-4, -2, 2, 4])
  const x = rng.int(1, DIAG_GRID - 1)
  const p: Point = [x, x + c + k]
  const d = {
    form: 'diagonal' as const,
    c,
    p,
    options: rng.shuffle<DiagCand>(['right', 'far', 'vertical', 'horizontal']),
  }
  return diagonalProblems(d).length === 0 ? d : undefined
}

function diagonalProblems(d: Extract<MirrorData, { form: 'diagonal' }>): string[] {
  const out: string[] = []
  const k = offset(d.c, d.p)
  if (Math.abs(k) < 2 || k % 2 !== 0) out.push('P an even number of steps from the axis')
  const all = [d.p, ...d.options.map((o) => diagCand(d.c, d.p, o))]
  if (all.some((p) => !inside(p, DIAG_GRID, DIAG_GRID))) out.push('on the grid')
  if (new Set(all.map((p) => `${p[0]},${p[1]}`)).size !== all.length) out.push('all different')
  return out
}

const FALLBACK = {
  complete: {
    form: 'complete',
    a: 6,
    given: [
      [3, 5],
      [4, 3],
    ],
    missing: 0,
    row: -2,
    options: ['near', 'right', 'row', 'far'],
  },
  image: {
    form: 'image',
    axis: 'v',
    a: 6,
    figure: [
      [2, 2],
      [5, 2],
      [2, 4],
    ],
    options: ['translated', 'mirror', 'wrong-axis'],
  },
  crossing: {
    form: 'image',
    axis: 'v',
    a: 6,
    figure: [
      [5, 2],
      [8, 2],
      [5, 4],
    ],
    options: ['wrong-axis', 'translated', 'mirror'],
  },
  diagonal: {
    form: 'diagonal',
    c: 0,
    p: [3, 7],
    options: ['vertical', 'right', 'horizontal', 'far'],
  },
} satisfies Record<string, MirrorData>

function retry(rng: Rng, make: () => MirrorData | undefined, fallback: MirrorData): MirrorData {
  for (let i = 0; i < 50; i++) {
    const d = make()
    if (d) return d
  }
  return fallback
}

// Answers -------------------------------------------------------------------------------

const rightIndex = (d: MirrorData): number => {
  switch (d.form) {
    case 'point':
    case 'complete':
    case 'diagonal':
      return d.options.indexOf('right')
    case 'image':
      return d.options.indexOf('mirror')
    case 'distance':
      return -1
  }
}

const distanceOf = (d: { a: number; p: Point }) => Math.abs(d.p[0] - d.a)

const choice = (index: number): AnswerValue => ({ kind: 'choice', index })

function choiceBugs(
  options: readonly string[],
  tags: Partial<Record<string, string>>,
  right: number,
) {
  return distinctBugs(
    choice(right),
    options.map((o, i) => {
      const tag = tags[o]
      return tag ? { tag, answer: choice(i) } : undefined
    }),
  )
}

// Scenes ---------------------------------------------------------------------------------

function pointItem(at: Point, label: string, tone?: 'a' | 'b' | 'c'): FigureItem {
  return { kind: 'point', at, label, ...(tone ? { tone } : {}) }
}

function completeScene(
  d: Extract<MirrorData, { form: 'complete' }>,
  withCands: boolean,
): FigureScene {
  const corners = completeCorners(d)
  const gone = corners.length - 1 - d.missing
  const target = d.given[d.missing]!
  const items: FigureItem[] = [axisItem('v', d.a)]
  if (withCands) {
    corners.forEach((from, i) => {
      const j = (i + 1) % corners.length
      if (i === gone || j === gone) return
      items.push({ kind: 'segment', from, to: corners[j]! })
    })
    d.options.forEach((c, i) => items.push(pointItem(pointCand(d.a, target, d.row, c), NAMES[i]!)))
  } else {
    items.push({ kind: 'polygon', points: corners, fill: true })
    items.push({ kind: 'segment', from: target, to: corners[gone]!, dashed: true, tone: 'b' })
  }
  return { type: 'figure', grid: grid('v'), items }
}

function imageScene(
  d: Extract<MirrorData, { form: 'image' }>,
  cand: ImageCand,
  label?: string,
): FigureScene {
  const xy = (pts: readonly Point[]) => pts.map((p) => toXY(d.axis, p))
  return {
    type: 'figure',
    grid: grid(d.axis),
    items: [
      axisItem(d.axis, d.a),
      { kind: 'polygon', points: xy(d.figure), fill: true, tone: 'a' },
      {
        kind: 'polygon',
        points: xy(imageCand(d.a, d.figure, cand)),
        fill: true,
        tone: 'b',
        ...(label ? { vertexLabels: [label] } : {}),
      },
    ],
  }
}

// The generator --------------------------------------------------------------------------

function problems(d: MirrorData, level: MirrorLevel): string[] {
  const out: string[] = []
  const forms: Record<Stage, readonly MirrorData['form'][]> = {
    'point-v': ['point'],
    'point-h': ['point', 'distance'],
    'figure-v': ['image', 'complete'],
    'figure-h': ['image', 'complete'],
    diagonal: ['diagonal', 'image'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} is not in the level`)
  switch (d.form) {
    case 'point': {
      const dist = distanceOf(d)
      if (level.stage === 'point-v' && d.axis !== 'v') out.push('vertical axis')
      if (dist < 2 || dist > 4) out.push('P 2 to 4 squares from the axis')
      const all = [d.p, ...d.options.map((c) => pointCand(d.a, d.p, d.row, c))]
      if (all.some((p) => !inside(p, ACROSS, ALONG))) out.push('on the grid')
      if (new Set(d.options).size !== 4) out.push('four candidates')
      break
    }
    case 'distance': {
      const dist = distanceOf(d)
      if (dist < 1 || dist > 5) out.push('P 1 to 5 squares from the axis')
      if (![d.p, mirrorUV(d.a, d.p)].every((p) => inside(p, ACROSS, ALONG))) out.push('on the grid')
      break
    }
    case 'complete':
      out.push(...completeProblems(d))
      break
    case 'image': {
      const crossing = level.stage === 'diagonal'
      if (!crossing && d.axis !== (level.stage === 'figure-v' ? 'v' : 'h'))
        out.push('axis of the level')
      out.push(...imageProblems(d, crossing))
      break
    }
    case 'diagonal':
      out.push(...diagonalProblems(d))
      break
  }
  return out
}

export const mirrorGenerator = defineGenerator({
  id: MIRROR_GENERATOR,
  skill: 'geo.symmetry.mirror',
  levels: LEVELS,
  generate(level, rng): MirrorData {
    switch (level.stage) {
      case 'point-v':
        return pointData(rng, 'v')
      case 'point-h':
        return rng.chance(0.5)
          ? pointData(rng, 'h')
          : distanceData(rng, rng.chance(0.5) ? 'v' : 'h')
      case 'figure-v':
        return rng.chance(0.35)
          ? retry(rng, () => completeData(rng), FALLBACK.complete)
          : retry(rng, () => imageData(rng, 'v', false), FALLBACK.image)
      case 'figure-h':
        return rng.chance(0.25)
          ? retry(rng, () => completeData(rng), FALLBACK.complete)
          : retry(rng, () => imageData(rng, 'h', false), {
              ...FALLBACK.image,
              axis: 'h',
            })
      case 'diagonal':
        return rng.chance(0.5)
          ? retry(rng, () => diagonalData(rng), FALLBACK.diagonal)
          : retry(rng, () => imageData(rng, rng.chance(0.5) ? 'v' : 'h', true), FALLBACK.crossing)
    }
  },
  check: problems,
  answer: (d) =>
    d.form === 'distance'
      ? { kind: 'number', value: rat(2 * distanceOf(d)) }
      : { kind: 'choice', count: d.options.length, correct: rightIndex(d) },
  bugs(d) {
    switch (d.form) {
      case 'point':
      case 'complete':
        return choiceBugs(d.options, POINT_TAGS, rightIndex(d))
      case 'image':
        return choiceBugs(d.options, IMAGE_TAGS, rightIndex(d))
      case 'diagonal':
        return choiceBugs(d.options, DIAG_TAGS, rightIndex(d))
      case 'distance':
        return distinctBugs(numberValue(2 * distanceOf(d)), [
          {
            tag: 'geo.symmetry.mirror.distance-not-doubled',
            answer: numberValue(distanceOf(d)),
          },
        ])
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'point':
        return {
          ...t.say('geo.symmetry.mirror.prompt.point'),
          scenes: [
            {
              type: 'figure',
              grid: grid(d.axis),
              items: [
                axisItem(d.axis, d.a),
                pointItem(toXY(d.axis, d.p), 'P', 'a'),
                ...d.options.map((c, i) =>
                  pointItem(toXY(d.axis, pointCand(d.a, d.p, d.row, c)), NAMES[i]!),
                ),
              ],
            },
          ],
          input: { kind: 'choice', options: [...NAMES] },
        }
      case 'distance':
        return {
          ...t.say('geo.symmetry.mirror.prompt.distance'),
          scenes: [
            {
              type: 'figure',
              grid: grid(d.axis),
              items: [axisItem(d.axis, d.a), pointItem(toXY(d.axis, d.p), 'P', 'a')],
            },
          ],
          input: { kind: 'number', unit: { text: t.msg('geo.symmetry.unit.squares') } },
        }
      case 'complete':
        return {
          ...t.say('geo.symmetry.mirror.prompt.complete'),
          scenes: [completeScene(d, true)],
          input: { kind: 'choice', options: [...NAMES] },
        }
      case 'image':
        return {
          ...t.say('geo.symmetry.mirror.prompt.image'),
          details: t.say('geo.symmetry.mirror.prompt.image.details'),
          scenes: d.options.map((c, i) => imageScene(d, c, NAMES[i])),
          input: { kind: 'choice', options: NAMES.slice(0, d.options.length) },
        }
      case 'diagonal':
        return {
          ...t.say('geo.symmetry.mirror.prompt.point'),
          scenes: [
            {
              type: 'figure',
              grid: { width: DIAG_GRID, height: DIAG_GRID },
              items: [
                diagAxis(d.c),
                pointItem(d.p, 'P', 'a'),
                ...d.options.map((c, i) => pointItem(diagCand(d.c, d.p, c), NAMES[i]!)),
              ],
            },
          ],
          input: { kind: 'choice', options: [...NAMES] },
        }
    }
  },
  explain(d, t): Step[] {
    const l = NAMES[rightIndex(d)] ?? 'A'
    switch (d.form) {
      case 'point': {
        const dist = distanceOf(d)
        const image = toXY(d.axis, mirrorUV(d.a, d.p))
        return [
          t.say('geo.symmetry.mirror.step.count', { d: dist }),
          t.say(`geo.symmetry.mirror.step.other-side.${d.axis}`, { d: dist }),
          {
            ...t.say('geo.symmetry.mirror.step.point', { l }),
            scene: {
              type: 'figure',
              grid: grid(d.axis),
              items: [
                axisItem(d.axis, d.a),
                pointItem(toXY(d.axis, d.p), 'P', 'a'),
                pointItem(image, "P'", 'b'),
                { kind: 'segment', from: toXY(d.axis, d.p), to: image, dashed: true, tone: 'b' },
              ],
            },
          },
        ]
      }
      case 'distance': {
        const dist = distanceOf(d)
        const image = toXY(d.axis, mirrorUV(d.a, d.p))
        return [
          t.say('geo.symmetry.mirror.step.count', { d: dist }),
          t.say('geo.symmetry.mirror.step.same', { d: dist }),
          {
            ...t.say('geo.symmetry.mirror.step.double', {
              eq: E.eq(E.add(E.num(dist), E.num(dist)), E.num(2 * dist)),
              n: 2 * dist,
            }),
            scene: {
              type: 'figure',
              grid: grid(d.axis),
              items: [
                axisItem(d.axis, d.a),
                pointItem(toXY(d.axis, d.p), 'P', 'a'),
                pointItem(image, "P'", 'b'),
                { kind: 'segment', from: toXY(d.axis, d.p), to: image, dashed: true, tone: 'b' },
              ],
            },
          },
        ]
      }
      case 'complete': {
        const dist = Math.abs(d.given[d.missing]![0] - d.a)
        return [
          t.say('geo.symmetry.mirror.step.partner'),
          t.say('geo.symmetry.mirror.step.partner-count', { d: dist }),
          { ...t.say('geo.symmetry.mirror.step.point', { l }), scene: completeScene(d, false) },
        ]
      }
      case 'image':
        return [
          t.say('geo.symmetry.mirror.step.corners'),
          t.say('geo.symmetry.mirror.step.nearest'),
          { ...t.say('geo.symmetry.mirror.step.image', { l }), scene: imageScene(d, 'mirror') },
        ]
      case 'diagonal': {
        const steps = Math.abs(offset(d.c, d.p)) / 2
        const image = diagCand(d.c, d.p, 'right')
        return [
          t.say('geo.symmetry.mirror.step.diagonal', { s: steps }),
          t.say('geo.symmetry.mirror.step.diagonal-on', { s: steps }),
          {
            ...t.say('geo.symmetry.mirror.step.point', { l }),
            scene: {
              type: 'figure',
              grid: { width: DIAG_GRID, height: DIAG_GRID },
              items: [
                diagAxis(d.c),
                pointItem(d.p, 'P', 'a'),
                pointItem(image, "P'", 'b'),
                { kind: 'segment', from: d.p, to: image, dashed: true, tone: 'b' },
              ],
            },
          },
        ]
      }
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'point':
      case 'distance':
        return [
          t.say('geo.symmetry.mirror.hint.count'),
          t.say(`geo.symmetry.mirror.hint.row.${d.axis}`),
        ]
      case 'complete':
        return [t.say('geo.symmetry.mirror.hint.partner'), t.say('geo.symmetry.mirror.hint.row.v')]
      case 'image':
        return [
          t.say('geo.symmetry.mirror.hint.corners'),
          t.say('geo.symmetry.mirror.hint.nearest'),
        ]
      case 'diagonal':
        return [t.say('geo.symmetry.mirror.hint.diagonal'), t.say('geo.symmetry.mirror.hint.steps')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.symmetry.mirror.off-by-one':
        return d.form === 'diagonal'
          ? t.say('geo.symmetry.mirror.feedback.off-by-one-diagonal')
          : t.say('geo.symmetry.mirror.feedback.off-by-one')
      case 'geo.symmetry.mirror.wrong-axis':
        if (d.form === 'image') return t.say('geo.symmetry.mirror.feedback.upside-down')
        return t.say(`geo.symmetry.mirror.feedback.row.${d.form === 'point' ? d.axis : 'v'}`)
      case 'geo.symmetry.mirror.translated':
        return t.say('geo.symmetry.mirror.feedback.translated')
      case 'geo.symmetry.mirror.diagonal-as-vertical':
        return t.say('geo.symmetry.mirror.feedback.diagonal')
      case 'geo.symmetry.mirror.distance-not-doubled':
        return t.say('geo.symmetry.mirror.feedback.not-doubled', {
          d: d.form === 'distance' ? distanceOf(d) : 0,
        })
    }
    return undefined
  },
})
