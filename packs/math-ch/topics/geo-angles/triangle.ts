/**
 * geo.angle.triangle (theory.md sections 1, 5–7): the third angle from two;
 * the right triangle; the isosceles triangle (apex or base angle given) and the
 * equilateral one; an exterior angle at one corner; "is there a triangle with
 * these angles?" (yes / no).
 */
import { rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureScene,
  type LevelDef,
  localized,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  along,
  clearOf90,
  deg,
  degInput,
  degLabel,
  minusChain,
  plusChain,
  trianglePoints,
  value,
} from './helpers.ts'

export const TRIANGLE_GENERATOR = 'geo.angle.triangle.basic'

type Three = readonly [number, number, number]

export type TriangleData =
  /** Angles at A, B, C; the one at `ask` is asked; `right`: one angle is 90° (marked). */
  | { readonly form: 'two'; readonly angles: Three; readonly ask: number }
  /** Isosceles with AC = BC: apex γ at C; the apex or a base angle is given. */
  | { readonly form: 'isosceles'; readonly apex: number; readonly given: 'apex' | 'base' }
  /** Equilateral: each angle. */
  | { readonly form: 'equilateral' }
  /** α at A given, AB extended beyond B with the exterior angle `ext`; γ asked. */
  | { readonly form: 'exterior'; readonly a: number; readonly ext: number }
  /** Is there a triangle with the angles a and b? */
  | { readonly form: 'exists'; readonly a: number; readonly b: number }

type Stage = 'two' | 'right' | 'isosceles' | 'exterior' | 'exists'

interface TriangleLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TriangleLevel[] = [
  {
    b: -1.2,
    stage: 'two',
    names: localized(
      'Zwei Winkel gegeben',
      'Deux angles donnés',
      'Due angoli dati',
      'Two angles given',
      'Dus angels dads',
    ),
  },
  {
    b: -0.6,
    stage: 'right',
    names: localized(
      'Rechtwinklige Dreiecke',
      'Triangles rectangles',
      'Triangoli rettangoli',
      'Right-angled triangles',
      'Triangels rectangulars',
    ),
  },
  {
    b: 0,
    stage: 'isosceles',
    names: localized(
      'Gleichschenklige Dreiecke',
      'Triangles isocèles',
      'Triangoli isosceli',
      'Isosceles triangles',
      'Triangels isoscels',
    ),
  },
  {
    b: 0.6,
    stage: 'exterior',
    names: localized(
      'Mit einem Nebenwinkel',
      'Avec un angle adjacent',
      'Con un angolo adiacente',
      'With an angle on a straight line',
      'Cun in angel vischin',
    ),
  },
  {
    b: 1.2,
    stage: 'exists',
    names: localized(
      'Gibt es das Dreieck?',
      'Ce triangle existe-t-il ?',
      'Esiste questo triangolo?',
      'Is there such a triangle?',
      'Exista quest triangel?',
    ),
  },
]

function generate(level: TriangleLevel, rng: Rng): TriangleData {
  switch (level.stage) {
    case 'two':
      for (;;) {
        const a = rng.int(4, 28) * 5
        const b = rng.int(4, 28) * 5
        const c = 180 - a - b
        if (c >= 20 && [a, b, c].every(clearOf90))
          return { form: 'two', angles: [a, b, c], ask: rng.int(0, 2) }
      }
    case 'right': {
      const a = rng.int(3, 15) * 5
      const right = rng.int(0, 2)
      const angles: Three =
        right === 0 ? [90, a, 90 - a] : right === 1 ? [a, 90, 90 - a] : [a, 90 - a, 90]
      const ask = rng.pick([0, 1, 2].filter((i) => i !== right))
      return { form: 'two', angles, ask }
    }
    case 'isosceles':
      if (rng.chance(0.1)) return { form: 'equilateral' }
      return rng.chance(0.5)
        ? { form: 'isosceles', apex: rng.int(2, 14) * 10, given: 'apex' }
        : { form: 'isosceles', apex: 180 - 2 * rng.int(5, 16) * 5, given: 'base' }
    case 'exterior':
      for (;;) {
        const ext = rng.int(16, 32) * 5
        const a = rng.int(4, 24) * 5
        const c = ext - a
        const b = 180 - ext
        if (c >= 20 && b >= 20 && [a, b, c].every(clearOf90)) return { form: 'exterior', a, ext }
      }
    case 'exists':
      for (;;) {
        const a = rng.int(10, 170)
        const b = rng.int(10, 170)
        const sum = a + b
        if (sum >= 155 && sum <= 205 && sum !== 180) return { form: 'exists', a, b }
      }
  }
}

/** The angles at A, B and C. */
function anglesOf(d: TriangleData): Three {
  switch (d.form) {
    case 'two':
      return d.angles
    case 'isosceles': {
      const base = (180 - d.apex) / 2
      return [base, base, d.apex]
    }
    case 'equilateral':
      return [60, 60, 60]
    case 'exterior':
      return [d.a, 180 - d.ext, d.ext - d.a]
    case 'exists':
      return [d.a, d.b, 180 - d.a - d.b]
  }
}

function check(d: TriangleData, level: TriangleLevel): string[] {
  const out: string[] = []
  const angles = anglesOf(d)
  if (d.form !== 'exists') {
    if (angles.some((v) => v < 10)) out.push('every angle at least 10°')
    if (angles.reduce((s, v) => s + v, 0) !== 180) out.push('angle sum 180°')
    if (angles.some((v) => v !== 90 && !clearOf90(v))) out.push('no angle near 90°')
  }
  switch (level.stage) {
    case 'two':
      if (d.form !== 'two' || angles.includes(90)) out.push('two angles, none right')
      break
    case 'right':
      if (d.form !== 'two' || !angles.includes(90) || angles[d.ask] === 90)
        out.push('a right triangle, an acute angle asked')
      break
    case 'isosceles':
      if (d.form === 'isosceles' && (180 - d.apex) % 2 !== 0) out.push('whole base angles')
      if (d.form !== 'isosceles' && d.form !== 'equilateral') out.push('form')
      break
    case 'exterior':
      if (d.form !== 'exterior') out.push('form')
      break
    case 'exists':
      if (d.form !== 'exists' || d.a + d.b === 180) out.push('sum not 180°')
      break
  }
  return out
}

const answerOf = (d: TriangleData): number => {
  switch (d.form) {
    case 'two':
      return d.angles[d.ask]!
    case 'isosceles':
      return d.given === 'apex' ? (180 - d.apex) / 2 : d.apex
    case 'equilateral':
      return 60
    case 'exterior':
      return d.ext - d.a
    case 'exists':
      return d.a + d.b < 180 ? 0 : 1
  }
}

const VERTICES = ['A', 'B', 'C']

export function triangleScene(
  angles: Three,
  labels: readonly (string | null)[],
  options: { right?: number; vertices?: boolean } = {},
): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: trianglePoints(angles),
        angleLabels: labels,
        ...(options.right === undefined ? {} : { rightAngles: [options.right] }),
        ...(options.vertices ? { vertexLabels: VERTICES } : {}),
      },
    ],
  }
}

function scene(d: TriangleData, t: Toolkit): FigureScene | undefined {
  const angles = anglesOf(d)
  const lab = (v: number) => degLabel(t, v)
  switch (d.form) {
    case 'two': {
      const right = angles.indexOf(90)
      const labels = angles.map((v, i) => (i === d.ask ? '?' : i === right ? null : lab(v)))
      return triangleScene(angles, labels, right >= 0 ? { right } : {})
    }
    case 'isosceles':
      return triangleScene(
        angles,
        d.given === 'apex' ? ['?', null, lab(d.apex)] : [lab(angles[0]), null, '?'],
        { vertices: true },
      )
    case 'equilateral':
      return triangleScene(angles, ['?', null, null], { vertices: true })
    case 'exterior': {
      const base = triangleScene(angles, [lab(d.a), null, '?'], { vertices: true })
      const poly = base.items[0]!
      if (poly.kind !== 'polygon') return base
      const [, b, c] = poly.points
      const end = along(0, 4, b)
      return {
        type: 'figure',
        items: [
          poly,
          { kind: 'segment', from: b!, to: end, dashed: true },
          {
            kind: 'angle',
            vertex: b!,
            from: along(0, 2, b),
            to: along((Math.atan2(c![1] - b![1], c![0] - b![0]) * 180) / Math.PI, 2, b),
            label: lab(d.ext),
          },
        ],
      }
    }
    case 'exists':
      return undefined
  }
}

function render(d: TriangleData, t: Toolkit) {
  if (d.form === 'exists') {
    return {
      ...t.say('geo.angle.triangle.prompt.exists', { a: deg(t, d.a), b: deg(t, d.b) }),
      input: {
        kind: 'choice' as const,
        options: [t.msg('geo.angle.triangle.yes'), t.msg('geo.angle.triangle.no')],
      },
    }
  }
  const key =
    d.form === 'isosceles'
      ? 'geo.angle.triangle.prompt.isosceles'
      : d.form === 'equilateral'
        ? 'geo.angle.triangle.prompt.equilateral'
        : d.form === 'exterior'
          ? 'geo.angle.triangle.prompt.exterior'
          : 'geo.angle.triangle.prompt.asked'
  return { ...t.say(key), scenes: [scene(d, t)!], input: degInput(t) }
}

function explain(d: TriangleData, t: Toolkit): Said[] {
  const sum = t.say('geo.angle.triangle.step.sum')
  switch (d.form) {
    case 'two': {
      const known = d.angles.filter((_, i) => i !== d.ask)
      return [sum, t.say('geo.angle.triangle.step.result', { eq: minusChain(t, 180, known) })]
    }
    case 'isosceles': {
      const base = (180 - d.apex) / 2
      if (d.given === 'apex') {
        return [
          sum,
          t.say('geo.angle.triangle.step.base-equal'),
          t.say('geo.angle.triangle.step.both-base', { eq: minusChain(t, 180, [d.apex]) }),
          t.say('geo.angle.triangle.step.half', {
            total: deg(t, 180 - d.apex),
            size: deg(t, base),
          }),
        ]
      }
      return [
        sum,
        t.say('geo.angle.triangle.step.base-equal'),
        t.say('geo.angle.triangle.step.result', { eq: minusChain(t, 180, [base, base]) }),
      ]
    }
    case 'equilateral':
      return [sum, t.say('geo.angle.triangle.step.equilateral')]
    case 'exterior': {
      const b = 180 - d.ext
      return [
        t.say('geo.angle.triangle.step.neighbour', { eq: minusChain(t, 180, [d.ext]) }),
        sum,
        t.say('geo.angle.triangle.step.result', { eq: minusChain(t, 180, [d.a, b]) }),
      ]
    }
    case 'exists': {
      const s = d.a + d.b
      return [
        sum,
        t.say('geo.angle.triangle.step.two', { eq: plusChain(t, [d.a, d.b]) }),
        s < 180
          ? t.say('geo.angle.triangle.step.exists-yes', { eq: minusChain(t, 180, [s]) })
          : t.say('geo.angle.triangle.step.exists-no', { sum: deg(t, s) }),
      ]
    }
  }
}

export const triangleGenerator = defineGenerator<TriangleData, TriangleLevel>({
  id: TRIANGLE_GENERATOR,
  skill: 'geo.angle.triangle',
  levels: LEVELS,
  generate,
  check,
  answer: (d) =>
    d.form === 'exists'
      ? { kind: 'choice', count: 2, correct: answerOf(d) }
      : { kind: 'number', value: rat(answerOf(d)) },
  bugs(d) {
    const x = value(answerOf(d))
    const tag360 = 'geo.angle.triangle.sum-360'
    const apexBase = 'geo.angle.triangle.isosceles-apex-base'
    switch (d.form) {
      case 'two': {
        const known = d.angles.filter((_, i) => i !== d.ask)
        return distinctBugs(x, [{ tag: tag360, answer: value(360 - known[0]! - known[1]!) }])
      }
      case 'isosceles':
        if (d.given === 'apex') {
          return distinctBugs(x, [
            180 - 2 * d.apex > 0 ? { tag: apexBase, answer: value(180 - 2 * d.apex) } : undefined,
            { tag: tag360, answer: value((360 - d.apex) / 2) },
          ])
        } else {
          const base = (180 - d.apex) / 2
          return distinctBugs(x, [
            { tag: apexBase, answer: value((180 - base) / 2) },
            { tag: tag360, answer: value(360 - 2 * base) },
          ])
        }
      case 'equilateral':
        return distinctBugs(x, [{ tag: tag360, answer: value(120) }])
      case 'exterior':
        return distinctBugs(x, [{ tag: tag360, answer: value(360 - d.a - (180 - d.ext)) }])
      case 'exists': {
        // With 360° in mind, every pair below 360° seems to fit.
        const yes: AnswerValue = { kind: 'choice', index: 0 }
        return d.a + d.b > 180 ? [{ tag: tag360, answer: yes }] : []
      }
    }
  },
  render,
  explain,
  hints(d, t) {
    const first = t.say('geo.angle.triangle.step.sum')
    switch (d.form) {
      case 'two':
      case 'exterior':
        return [
          first,
          d.form === 'exterior'
            ? t.say('geo.angle.triangle.hint.neighbour')
            : t.say('geo.angle.triangle.hint.subtract'),
        ]
      case 'isosceles':
      case 'equilateral':
        return [first, t.say('geo.angle.triangle.hint.equal-sides')]
      case 'exists':
        return [first, t.say('geo.angle.triangle.hint.room')]
    }
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'geo.angle.triangle.sum-360':
        return t.say('geo.angle.triangle.feedback.sum-360')
      case 'geo.angle.triangle.isosceles-apex-base':
        return t.say('geo.angle.triangle.feedback.apex-base')
      default:
        return undefined
    }
  },
})
