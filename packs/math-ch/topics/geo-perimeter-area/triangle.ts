/**
 * Area of a triangle (`geo.triangle.area`): right triangle on the grid; triangle with base and
 * height; slanted side labelled or parallelogram; obtuse triangle with the height outside; missing
 * height or base (extended).
 */
import { E, rat, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureScene,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import { half, lab, qty, squared, type Unit } from './common.ts'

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
        input: unitInput(t, d.unit),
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
      input: unitInput(t, sq, 'decimal'),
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
            eq: E.eq(E.mul(E.num(2), E.num(A)), E.num(2 * (A.n / A.d))),
          }),
        )
      } else steps.push(t.say('geo.triangle.area.step.parallelogram-formula'))
      const product = d.g * d.h
      steps.push(
        t.say(`geo.triangle.area.step.divide-${d.ask!}`, {
          eq: E.eq(E.divide(E.num(product), E.num(other)), E.num(asked)),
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
          eq: E.eq(E.mul(E.num(d.g), E.num(d.h)), E.num(A)),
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
        eq: E.eq(E.mul(E.num(d.g), E.num(d.h)), E.num(d.g * d.h)),
      }),
    )
    steps.push(
      t.say('geo.triangle.area.step.result', {
        eq: E.eq(E.divide(E.num(d.g * d.h), E.num(2)), E.num(A)),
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
