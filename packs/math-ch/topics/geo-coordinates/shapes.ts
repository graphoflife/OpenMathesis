/**
 * Shapes in the coordinate plane (`geo.coord.shapes`): fourth corner of a rectangle (first
 * quadrant); length of a side parallel to an axis, also across zero; fourth corner of a
 * parallelogram or square in four quadrants; area of an axis-parallel rectangle from its corners.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type PlaneScene,
  type Step,
} from '@openmathesis/pack-sdk'
import { LABELS, nonZero, type PlaneSegment, pointValue, type Pt, pt, swap } from './common.ts'

export interface ShapesData {
  readonly form: 'corner' | 'length' | 'area'
  readonly shape?: 'rectangle' | 'square' | 'parallelogram'
  /** corner: A, B, C (D is asked); length: A, B; area: A, B, C, D. */
  readonly corners: readonly Pt[]
  /** Both axes run from min to max. */
  readonly min: number
  readonly max: number
}

interface ShapesLevel extends LevelDef {
  readonly stage: 'rectangle' | 'length' | 'parallelogram' | 'area'
}

const SHAPES_LEVELS: readonly ShapesLevel[] = [
  {
    b: -1,
    stage: 'rectangle',
    names: localized(
      'Viertes Eck eines Rechtecks',
      'Quatrième sommet d’un rectangle',
      'Quarto vertice di un rettangolo',
      'Fourth corner of a rectangle',
      'Quart cantun d’in rectangul',
    ),
  },
  {
    b: -0.3,
    stage: 'length',
    names: localized(
      'Länge einer Seite, auch über null',
      'Longueur d’un côté, aussi à travers zéro',
      'Lunghezza di un lato, anche attraverso lo zero',
      'Length of a side, also across zero',
      'Lunghezza d’ina vart, era sur nulla',
    ),
  },
  {
    b: 0.5,
    stage: 'parallelogram',
    names: localized(
      'Parallelogramm und Quadrat, vier Quadranten',
      'Parallélogramme et carré, quatre quadrants',
      'Parallelogramma e quadrato, quattro quadranti',
      'Parallelogram and square, four quadrants',
      'Parallelogram e quadrat, quatter quadrants',
    ),
  },
  {
    b: 1.3,
    stage: 'area',
    names: localized(
      'Fläche eines Rechtecks aus den Ecken',
      'Aire d’un rectangle à partir des sommets',
      'Area di un rettangolo dai vertici',
      'Area of a rectangle from its corners',
      'Surfatscha d’in rectangul dals cantuns',
    ),
  },
]

const SHAPE_MAX = 6
const LENGTH_MAX = 8

/** The four corners in order, starting at a random corner, in either direction. */
function orderCorners(rng: Rng, ring: readonly Pt[]): Pt[] {
  const k = rng.int(0, ring.length - 1)
  const rotated = [...ring.slice(k), ...ring.slice(0, k)]
  return rng.chance(0.5) ? rotated : [rotated[0]!, ...rotated.slice(1).reverse()]
}

const addPt = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]]
const subPt = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]]
/** The fourth corner of the parallelogram ABCD: D = A + C − B. */
const fourth = (c: readonly Pt[]): Pt => addPt(c[0]!, subPt(c[2]!, c[1]!))

function rectangle(rng: Rng, lo: number, hi: number, minSide: number): Pt[] {
  const [x1, x2] = sortedPair(rng, lo, hi, minSide)
  const [y1, y2] = sortedPair(rng, lo, hi, minSide)
  return [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ]
}

/** a < b from [lo, hi] with b − a ≥ minGap. */
function sortedPair(rng: Rng, lo: number, hi: number, minGap: number): [number, number] {
  const a = rng.int(lo, hi - minGap)
  return [a, rng.int(a + minGap, hi)]
}

function parallelogram(rng: Rng): { shape: 'square' | 'parallelogram'; ring: Pt[] } {
  for (;;) {
    const shape = rng.chance(0.4) ? 'square' : 'parallelogram'
    let u: Pt
    let v: Pt
    if (shape === 'square') {
      const p = rng.int(1, 4)
      const q = rng.int(0, 3)
      u = [p, q]
      v = [-q, p]
    } else {
      u = [rng.int(2, 6), 0]
      v = [nonZero(rng, 3), rng.int(2, 5)]
      if (rng.chance(0.4)) {
        u = swap(u)
        v = swap(v)
      }
    }
    const a: Pt = [rng.int(-SHAPE_MAX, SHAPE_MAX), rng.int(-SHAPE_MAX, SHAPE_MAX)]
    const ring = [a, addPt(a, u), addPt(addPt(a, u), v), addPt(a, v)]
    const inside = ring.every((p) => Math.abs(p[0]) <= SHAPE_MAX && Math.abs(p[1]) <= SHAPE_MAX)
    const negative = ring.some((p) => p[0] < 0 || p[1] < 0)
    if (inside && negative) return { shape, ring }
  }
}

/** A number for a difference: negative numbers in brackets, 5 − (−3). */
const signed = (v: number) => (v < 0 ? E.group(E.num(v)) : E.num(v))

const sideLength = (a: Pt, b: Pt) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
/** The across-zero mistake for one side: | |x₂| − |x₁| |, when the side crosses 0. */
function acrossZero(a: number, b: number): number | undefined {
  return a * b < 0 ? Math.abs(Math.abs(b) - Math.abs(a)) : undefined
}

function shapeScene(d: ShapesData, corners: readonly Pt[], closed: boolean): PlaneScene {
  const points = corners.map((p, i) => ({ x: p[0], y: p[1], label: LABELS[i]! }))
  const lines: PlaneSegment[] = []
  for (let i = 0; i + 1 < corners.length; i++)
    lines.push({ kind: 'segment', from: corners[i]!, to: corners[i + 1]!, tone: 'a' })
  return {
    type: 'plane',
    x: [d.min, d.max],
    y: [d.min, d.max],
    points,
    ...(closed ? { polygons: [{ points: corners, tone: 'a', fill: true }] } : { lines }),
  }
}

function areaOf(c: readonly Pt[]): { w: number; h: number } {
  const xs = c.map((p) => p[0])
  const ys = c.map((p) => p[1])
  return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }
}

export const geoCoordShapesGenerator = defineGenerator({
  id: 'geo.coord.shapes.basic',
  skill: 'geo.coord.shapes',
  levels: SHAPES_LEVELS,
  generate(level, rng): ShapesData {
    switch (level.stage) {
      case 'rectangle': {
        const ring = orderCorners(rng, rectangle(rng, 0, 10, 2))
        return { form: 'corner', shape: 'rectangle', corners: ring.slice(0, 3), min: 0, max: 10 }
      }
      case 'parallelogram': {
        const { shape, ring } = parallelogram(rng)
        const corners = orderCorners(rng, ring).slice(0, 3)
        return { form: 'corner', shape, corners, min: -SHAPE_MAX, max: SHAPE_MAX }
      }
      case 'length': {
        const across = rng.chance(0.7)
        const [a, b] = across
          ? [-rng.int(1, LENGTH_MAX - 1), rng.int(1, LENGTH_MAX)]
          : sortedPair(rng, -LENGTH_MAX, LENGTH_MAX, 2)
        const [lo, hi] = rng.chance(0.5) ? [a, b] : [b, a]
        const other = rng.int(-LENGTH_MAX, LENGTH_MAX)
        const corners: Pt[] = rng.chance(0.5)
          ? [
              [lo, other],
              [hi, other],
            ]
          : [
              [other, lo],
              [other, hi],
            ]
        return { form: 'length', corners, min: -LENGTH_MAX, max: LENGTH_MAX }
      }
      case 'area': {
        for (;;) {
          const ring = rectangle(rng, -LENGTH_MAX, LENGTH_MAX, 2)
          const { w, h } = areaOf(ring)
          const crosses = ring[0]![0] * ring[1]![0] < 0 || ring[0]![1] * ring[2]![1] < 0
          if (w <= 9 && h <= 9 && crosses)
            return {
              form: 'area',
              corners: orderCorners(rng, ring),
              min: -LENGTH_MAX,
              max: LENGTH_MAX,
            }
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const inside = (p: Pt) => p.every((v) => v >= d.min && v <= d.max)
    if (!d.corners.every(inside)) problems.push('corners outside the plane')
    const c = d.corners
    switch (level.stage) {
      case 'rectangle':
      case 'parallelogram': {
        if (d.form !== 'corner' || c.length !== 3) problems.push('three corners given')
        const D = fourth(c)
        if (!inside(D)) problems.push('fourth corner outside the plane')
        const ab = subPt(c[1]!, c[0]!)
        const bc = subPt(c[2]!, c[1]!)
        if (ab[0] * bc[1] - ab[1] * bc[0] === 0) problems.push('corners must not lie on a line')
        const rightAngle = ab[0] * bc[0] + ab[1] * bc[1] === 0
        if (d.shape === 'rectangle' || d.shape === 'square') {
          if (!rightAngle) problems.push('right angle at B')
        }
        if (d.shape === 'square' && ab[0] ** 2 + ab[1] ** 2 !== bc[0] ** 2 + bc[1] ** 2)
          problems.push('square sides equal')
        if (level.stage === 'rectangle') {
          if (d.min !== 0 || d.shape !== 'rectangle')
            problems.push('rectangle in the first quadrant')
          if (ab[0] !== 0 && ab[1] !== 0) problems.push('sides parallel to the axes')
        } else if (![...c, D].some((p) => p[0] < 0 || p[1] < 0)) {
          problems.push('a negative coordinate')
        }
        break
      }
      case 'length': {
        const [a, b] = c as [Pt, Pt]
        if (d.form !== 'length' || c.length !== 2) problems.push('two points')
        if (a[0] !== b[0] && a[1] !== b[1]) problems.push('side parallel to an axis')
        if (sideLength(a, b) < 2) problems.push('length at least 2')
        break
      }
      case 'area': {
        const { w, h } = areaOf(c)
        if (d.form !== 'area' || c.length !== 4) problems.push('four corners')
        if (w < 2 || h < 2 || w > 9 || h > 9) problems.push('sides from 2 to 9')
        if (new Set(c.map((p) => p[0])).size !== 2 || new Set(c.map((p) => p[1])).size !== 2)
          problems.push('axis-parallel rectangle')
        break
      }
    }
    return problems
  },
  answer(d) {
    if (d.form === 'corner') {
      const D = fourth(d.corners)
      return { kind: 'point', x: D[0], y: D[1] }
    }
    if (d.form === 'length')
      return { kind: 'number', value: rat(sideLength(d.corners[0]!, d.corners[1]!)) }
    const { w, h } = areaOf(d.corners)
    return { kind: 'number', value: rat(w * h) }
  },
  bugs(d) {
    const c = d.corners
    if (d.form === 'corner') {
      const D = fourth(c)
      const wrongOrder = addPt(c[1]!, subPt(c[2]!, c[0]!))
      return distinctBugs(pointValue(D), [
        { tag: 'geo.coord.shapes.vertex-order', answer: pointValue(wrongOrder) },
        { tag: 'geo.coord.read1.swapped', answer: pointValue(swap(D)) },
      ])
    }
    if (d.form === 'length') {
      const [a, b] = c as [Pt, Pt]
      const len = sideLength(a, b)
      const across = a[1] === b[1] ? acrossZero(a[0], b[0]) : acrossZero(a[1], b[1])
      return distinctBugs(numberValue(len), [
        across !== undefined
          ? { tag: 'geo.coord.shapes.across-zero', answer: numberValue(across) }
          : undefined,
        { tag: 'geo.coord.shapes.count-points', answer: numberValue(len + 1) },
      ])
    }
    const { w, h } = areaOf(c)
    const xs = [...new Set(c.map((p) => p[0]))] as [number, number]
    const ys = [...new Set(c.map((p) => p[1]))] as [number, number]
    const w2 = acrossZero(xs[0], xs[1]) ?? w
    const h2 = acrossZero(ys[0], ys[1]) ?? h
    return distinctBugs(numberValue(w * h), [
      w2 * h2 > 0
        ? { tag: 'geo.coord.shapes.across-zero', answer: numberValue(w2 * h2) }
        : undefined,
      { tag: 'geo.coord.shapes.count-points', answer: numberValue((w + 1) * (h + 1)) },
    ])
  },
  render(d, t) {
    const c = d.corners
    if (d.form === 'corner') {
      return {
        ...t.say(`geo.coord.shapes.prompt.${d.shape!}`, {
          a: pt(t, c[0]!, 'A'),
          b: pt(t, c[1]!, 'B'),
          c: pt(t, c[2]!, 'C'),
        }),
        scenes: [shapeScene(d, c, false)],
        input: { kind: 'point' },
      }
    }
    if (d.form === 'length') {
      return {
        ...t.say('geo.coord.shapes.prompt.length', { a: pt(t, c[0]!, 'A'), b: pt(t, c[1]!, 'B') }),
        input: { kind: 'number', unit: { text: t.msg('geo.coord.unit.length') } },
      }
    }
    return {
      ...t.say('geo.coord.shapes.prompt.area', {
        a: pt(t, c[0]!, 'A'),
        b: pt(t, c[1]!, 'B'),
        c: pt(t, c[2]!, 'C'),
        d: pt(t, c[3]!, 'D'),
      }),
      input: { kind: 'number', unit: { text: t.msg('geo.coord.unit.area') } },
    }
  },
  explain(d, t) {
    const c = d.corners
    if (d.form === 'corner') {
      const D = fourth(c)
      const scene = shapeScene(d, [...c, D], true)
      if (d.shape === 'rectangle') {
        const [A, B, C] = c as [Pt, Pt, Pt]
        const horizontal = A[1] === B[1]
        return [
          t.say('geo.coord.step.rect-sides'),
          horizontal
            ? t.say('geo.coord.step.copy-x', { from: 'A', x: A[0] })
            : t.say('geo.coord.step.copy-x', { from: 'C', x: C[0] }),
          {
            ...(horizontal
              ? t.say('geo.coord.step.copy-y', { from: 'C', y: C[1] })
              : t.say('geo.coord.step.copy-y', { from: 'A', y: A[1] })),
            scene,
          },
          t.say('common.result', { result: pt(t, D, 'D') }),
        ]
      }
      const [A, B, C] = c as [Pt, Pt, Pt]
      const [dx, dy] = subPt(A, B)
      return [
        t.say('geo.coord.step.parallel', { shape: d.shape! }),
        t.say('geo.coord.step.move', { dx, dy }),
        {
          ...t.say('geo.coord.step.same-move', {
            ex: E.eq(E.add(E.num(C[0]), E.num(dx)), E.num(D[0])),
            ey: E.eq(E.add(E.num(C[1]), E.num(dy)), E.num(D[1])),
          }),
          scene,
        },
        t.say('common.result', { result: pt(t, D, 'D') }),
      ]
    }
    if (d.form === 'length') {
      const [a, b] = c as [Pt, Pt]
      const horizontal = a[1] === b[1]
      const i = horizontal ? 0 : 1
      const lo = Math.min(a[i], b[i])
      const hi = Math.max(a[i], b[i])
      const len = hi - lo
      const steps: Step[] = [
        horizontal
          ? t.say('geo.coord.step.same-y', { y: a[1] })
          : t.say('geo.coord.step.same-x', { x: a[0] }),
        {
          ...t.say(horizontal ? 'geo.coord.step.diff-x' : 'geo.coord.step.diff-y', {
            eq: E.eq(E.sub(E.num(hi), signed(lo)), E.num(len)),
          }),
          scene: shapeScene(d, c, false),
        },
      ]
      if (lo < 0 && hi > 0) steps.push(t.say('geo.coord.step.across', { lo, hi, a: -lo, len }))
      steps.push(t.say('geo.coord.step.length-result', { len }))
      return steps
    }
    const { w, h } = areaOf(c)
    const xs = c.map((p) => p[0])
    const ys = c.map((p) => p[1])
    const sub = (vs: number[]) =>
      E.eq(
        E.sub(E.num(Math.max(...vs)), signed(Math.min(...vs))),
        E.num(Math.max(...vs) - Math.min(...vs)),
      )
    return [
      t.say('geo.coord.step.width', { eq: sub(xs) }),
      t.say('geo.coord.step.height', { eq: sub(ys) }),
      {
        ...t.say('geo.coord.step.area', { eq: E.eq(E.mul(E.num(w), E.num(h)), E.num(w * h)) }),
        scene: shapeScene(d, c, true),
      },
    ]
  },
  hints(d, t) {
    if (d.form === 'corner')
      return d.shape === 'rectangle'
        ? [t.say('geo.coord.hint.draw-shape'), t.say('geo.coord.hint.rect-copy')]
        : [t.say('geo.coord.hint.draw-shape'), t.say('geo.coord.hint.move')]
    if (d.form === 'length')
      return [t.say('geo.coord.hint.same-coord'), t.say('geo.coord.hint.count-squares')]
    return [t.say('geo.coord.hint.area-sides'), t.say('geo.coord.hint.count-squares')]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.coord.read1.swapped':
        return t.say('geo.coord.feedback.swapped')
      case 'geo.coord.shapes.vertex-order':
        return t.say('geo.coord.feedback.vertex-order')
      case 'geo.coord.shapes.across-zero':
        return t.say(`geo.coord.feedback.across-zero${d.form === 'area' ? '-area' : ''}`)
      case 'geo.coord.shapes.count-points':
        return t.say(`geo.coord.feedback.count-points${d.form === 'area' ? '-area' : ''}`)
    }
    return undefined
  },
})
