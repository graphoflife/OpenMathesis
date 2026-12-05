/**
 * geo.angle.polygon (theory.md sections 1, 5–7): the missing angle of a
 * quadrilateral; the angle sum of an n-gon ((n − 2) · 180°); the missing
 * angle of a pentagon or hexagon; one angle of a regular polygon; the number
 * of corners from the angle sum.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureScene,
  type LevelDef,
  localized,
  numberValue,
  type Point,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  clearOf90,
  deg,
  degInput,
  degLabel,
  minusChain,
  polygonPoints,
  regularPoints,
} from './helpers.ts'

export const POLYGON_GENERATOR = 'geo.angle.polygon.basic'

export type PolygonData =
  /** A convex n-gon (drawn to scale) with all angles but the one at `ask` given. */
  | {
      readonly form: 'missing'
      readonly angles: readonly number[]
      readonly ask: number
      readonly points: readonly Point[]
    }
  /** The angle sum of an n-gon. */
  | { readonly form: 'sum'; readonly n: number }
  /** One angle of a regular n-gon. */
  | { readonly form: 'regular'; readonly n: number }
  /** The number of corners from the angle sum. */
  | { readonly form: 'corners'; readonly n: number }

type Stage = 'quad' | 'sum' | 'missing' | 'regular' | 'corners'

interface PolygonLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PolygonLevel[] = [
  {
    b: -1.2,
    stage: 'quad',
    names: localized(
      'Winkel im Viereck',
      'Angles du quadrilatère',
      'Angoli del quadrilatero',
      'Angles in a quadrilateral',
      'Angels en il quadrangel',
    ),
  },
  {
    b: -0.5,
    stage: 'sum',
    names: localized(
      'Winkelsumme im Vieleck',
      'Somme des angles d’un polygone',
      'Somma degli angoli di un poligono',
      'Angle sum of a polygon',
      'Summa dals angels d’in poligon',
    ),
  },
  {
    b: 0.2,
    stage: 'missing',
    names: localized(
      'Fehlender Winkel im Fünf- und Sechseck',
      'Angle manquant du pentagone et de l’hexagone',
      'Angolo mancante nel pentagono e nell’esagono',
      'Missing angle in pentagons and hexagons',
      'Angel che manca en il tschintgangel e sisangel',
    ),
  },
  {
    b: 0.8,
    stage: 'regular',
    names: localized(
      'Regelmässige Vielecke',
      'Polygones réguliers',
      'Poligoni regolari',
      'Regular polygons',
      'Poligons regulars',
    ),
  },
  {
    b: 1.3,
    stage: 'corners',
    names: localized(
      'Wie viele Ecken?',
      'Combien de sommets ?',
      'Quanti vertici?',
      'How many corners?',
      'Quants pizs?',
    ),
  },
]

const SUM_N = [4, 5, 6, 7, 8, 9, 10, 12] as const
/** Regular polygons with whole angles. */
const REGULAR_N = [5, 6, 8, 9, 10, 12] as const

export const angleSum = (n: number) => (n - 2) * 180

/** "Fünfeck" / "a pentagon". */
const shapeName = (t: Toolkit, n: number): Said => t.say('geo.angle.polygon.name', { n })

/** Range of the angles of a drawn n-gon. */
const RANGE: Readonly<Record<number, readonly [number, number]>> = {
  4: [50, 150],
  5: [75, 155],
  6: [95, 165],
}

function missing(rng: Rng, n: number): PolygonData {
  const [lo, hi] = RANGE[n]!
  for (;;) {
    const angles = Array.from({ length: n - 1 }, () => rng.int(lo / 5, hi / 5) * 5)
    const last = angleSum(n) - angles.reduce((s, v) => s + v, 0)
    angles.push(last)
    if (last < lo || last > hi || !angles.every(clearOf90)) continue
    const points = polygonPoints(rng, angles)
    if (points) return { form: 'missing', angles, ask: rng.int(0, n - 1), points }
  }
}

function generate(level: PolygonLevel, rng: Rng): PolygonData {
  switch (level.stage) {
    case 'quad':
      return missing(rng, 4)
    case 'sum':
      return { form: 'sum', n: rng.pick(SUM_N) }
    case 'missing':
      return missing(rng, rng.chance(0.5) ? 5 : 6)
    case 'regular':
      return { form: 'regular', n: rng.pick(REGULAR_N) }
    case 'corners':
      return { form: 'corners', n: rng.int(5, 20) }
  }
}

function check(d: PolygonData, level: PolygonLevel): string[] {
  const out: string[] = []
  switch (d.form) {
    case 'missing': {
      const n = d.angles.length
      if (level.stage === 'quad' && n !== 4) out.push('a quadrilateral')
      if (level.stage === 'missing' && n !== 5 && n !== 6) out.push('a pentagon or hexagon')
      if (d.angles.reduce((s, v) => s + v, 0) !== angleSum(n)) out.push('angle sum')
      if (d.angles.some((v) => v >= 180 || !clearOf90(v) || v % 5 !== 0))
        out.push('convex, multiples of 5°, none near 90°')
      if (d.points.length !== n) out.push('one point per corner')
      break
    }
    case 'sum':
      if (level.stage !== 'sum') out.push('form')
      break
    case 'regular':
      if (level.stage !== 'regular' || angleSum(d.n) % d.n !== 0) out.push('whole angles')
      break
    case 'corners':
      if (level.stage !== 'corners' || d.n < 5) out.push('form')
      break
  }
  return out
}

function answerOf(d: PolygonData): number {
  switch (d.form) {
    case 'missing':
      return d.angles[d.ask]!
    case 'sum':
      return angleSum(d.n)
    case 'regular':
      return angleSum(d.n) / d.n
    case 'corners':
      return d.n
  }
}

export function polygonScene(
  points: readonly Point[],
  labels?: readonly (string | null)[],
): FigureScene {
  return {
    type: 'figure',
    items: [{ kind: 'polygon', points, ...(labels ? { angleLabels: labels } : {}) }],
  }
}

function render(d: PolygonData, t: Toolkit) {
  switch (d.form) {
    case 'missing':
      return {
        ...t.say('geo.angle.polygon.prompt.missing'),
        scenes: [
          polygonScene(
            d.points,
            d.angles.map((v, i) => (i === d.ask ? '?' : degLabel(t, v))),
          ),
        ],
        input: degInput(t),
      }
    case 'sum':
      return {
        ...t.say('geo.angle.polygon.prompt.sum', { shape: shapeName(t, d.n) }),
        scenes: [polygonScene(regularPoints(d.n))],
        input: degInput(t),
      }
    case 'regular':
      return {
        ...t.say('geo.angle.polygon.prompt.regular', { shape: shapeName(t, d.n) }),
        scenes: [polygonScene(regularPoints(d.n), ['?'])],
        input: degInput(t),
      }
    case 'corners':
      return {
        ...t.say('geo.angle.polygon.prompt.corners', { sum: deg(t, angleSum(d.n)) }),
        input: { kind: 'number' as const, unit: { text: t.msg('geo.angle.polygon.unit.corners') } },
      }
  }
}

/** "Ein Fünfeck zerlegst du in 3 Dreiecke: (5 − 2) · 180° = 540°." */
export const sumStep = (t: Toolkit, n: number): Said =>
  t.say('geo.angle.polygon.step.triangles', {
    shape: shapeName(t, n),
    n,
    k: n - 2,
    sum: deg(t, angleSum(n)),
  })

function explain(d: PolygonData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'missing': {
      const n = d.angles.length
      const known = d.angles.filter((_, i) => i !== d.ask)
      return [
        sumStep(t, n),
        t.say('geo.angle.polygon.step.result', { eq: minusChain(t, angleSum(n), known) }),
      ]
    }
    case 'sum':
      return [t.say('geo.angle.polygon.step.diagonals'), sumStep(t, d.n)]
    case 'regular':
      return [
        sumStep(t, d.n),
        t.say('geo.angle.polygon.step.share', {
          n: d.n,
          sum: deg(t, angleSum(d.n)),
          size: deg(t, angleSum(d.n) / d.n),
        }),
      ]
    case 'corners':
      return [
        t.say('geo.angle.polygon.step.count-triangles', {
          sum: deg(t, angleSum(d.n)),
          k: d.n - 2,
        }),
        t.say('geo.angle.polygon.step.plus-two', { k: d.n - 2, n: d.n }),
      ]
  }
}

export const polygonGenerator = defineGenerator<PolygonData, PolygonLevel>({
  id: POLYGON_GENERATOR,
  skill: 'geo.angle.polygon',
  levels: LEVELS,
  generate,
  check,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const x = numberValue(answerOf(d))
    const sum180 = 'geo.angle.polygon.sum-180'
    const nTimes = 'geo.angle.polygon.n-times-180'
    switch (d.form) {
      case 'missing': {
        const n = d.angles.length
        const known = d.angles.filter((_, i) => i !== d.ask).reduce((s, v) => s + v, 0)
        return distinctBugs(x, [
          180 - known > 0 ? { tag: sum180, answer: numberValue(180 - known) } : undefined,
          { tag: nTimes, answer: numberValue(n * 180 - known) },
        ])
      }
      case 'sum':
        return distinctBugs(x, [
          { tag: sum180, answer: numberValue(180) },
          { tag: nTimes, answer: numberValue(d.n * 180) },
        ])
      case 'regular':
        return distinctBugs(x, [
          { tag: nTimes, answer: numberValue(180) },
          { tag: 'geo.angle.polygon.exterior-as-interior', answer: numberValue(360 / d.n) },
        ])
      case 'corners':
        return distinctBugs(x, [{ tag: nTimes, answer: numberValue(d.n - 2) }])
    }
  },
  render,
  explain,
  hints(d, t) {
    switch (d.form) {
      case 'missing':
        return [
          t.say('geo.angle.polygon.hint.split'),
          t.say('geo.angle.polygon.hint.sum-first', { shape: shapeName(t, d.angles.length) }),
        ]
      case 'sum':
        return [t.say('geo.angle.polygon.hint.split'), t.say('geo.angle.polygon.hint.count')]
      case 'regular':
        return [
          t.say('geo.angle.polygon.hint.sum-first', { shape: shapeName(t, d.n) }),
          t.say('geo.angle.polygon.hint.equal'),
        ]
      case 'corners':
        return [
          t.say('geo.angle.polygon.hint.per-triangle'),
          t.say('geo.angle.polygon.hint.two-more'),
        ]
    }
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'geo.angle.polygon.sum-180':
        return t.say('geo.angle.polygon.feedback.sum-180')
      case 'geo.angle.polygon.n-times-180':
        return t.say('geo.angle.polygon.feedback.n-times')
      case 'geo.angle.polygon.exterior-as-interior':
        return t.say('geo.angle.polygon.feedback.exterior')
      default:
        return undefined
    }
  },
})
