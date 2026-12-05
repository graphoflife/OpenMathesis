/**
 * geo.shapes.name (theory.md section 3, item families of geo.shapes.name):
 * level 0 taps the asked shape among four prototypes A–D; level 1 the asked
 * shape is turned, thin or small and the distractors are close; level 2 names
 * one shape by choice; level 3 counts one kind of shape in a Legebild.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type FigureScene,
  type LevelDef,
  type Step,
} from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'
import { fourShapes, highlight, item, LETTERS, type Drawn, type Pt } from './shapes.ts'

export type NameAsk = 'triangle' | 'square' | 'rectangle' | 'circle'
export type NameWord = NameAsk | 'quad'
export type PictureAsk = 'triangle' | 'square' | 'circle'

export type GeoShapesNameData =
  | {
      readonly form: 'tap'
      readonly asked: NameAsk
      readonly turned: boolean
      /** Four shapes in slots A–D (each in a 4 × 4 box). */
      readonly shapes: readonly Drawn[]
    }
  | {
      readonly form: 'name'
      readonly name: NameWord
      readonly turned: boolean
      readonly shape: Drawn
      readonly options: readonly NameWord[]
    }
  | { readonly form: 'picture'; readonly asked: PictureAsk; readonly pieces: readonly Drawn[] }

interface NameLevel extends LevelDef {
  readonly form: 'tap' | 'name' | 'picture'
  /** Turned, thin and small shapes with close distractors. */
  readonly variants: boolean
}

const LEVELS: readonly NameLevel[] = [
  {
    b: -1.2,
    form: 'tap',
    variants: false,
    names: localized(
      'Formen finden',
      'Trouver les formes',
      'Trovare le forme',
      'Finding shapes',
      'Chattar furmas',
    ),
  },
  {
    b: -0.4,
    form: 'tap',
    variants: true,
    names: localized(
      'Gedrehte Formen',
      'Formes tournées',
      'Forme girate',
      'Turned shapes',
      'Furmas volvidas',
    ),
  },
  {
    b: 0.4,
    form: 'name',
    variants: true,
    names: localized(
      'Formen benennen',
      'Nommer les formes',
      'Dare un nome alle forme',
      'Naming shapes',
      'Numnar furmas',
    ),
  },
  {
    b: 1.2,
    form: 'picture',
    variants: false,
    names: localized(
      'Formen im Legebild',
      'Formes dans une image',
      'Forme in un’immagine',
      'Shapes in a picture',
      'Furmas en in maletg',
    ),
  },
]

// Shapes in a 4 × 4 box ----------------------------------------------------------------

const poly = (kind: Exclude<Drawn['kind'], 'circle'>, points: readonly Pt[]): Drawn => ({
  kind,
  points,
})
const circle = (r: number): Drawn => ({ kind: 'circle', center: [2, 2], r })

export const PROTOTYPE: Record<NameAsk, Drawn> = {
  triangle: poly('triangle', [
    [0, 0.5],
    [4, 0.5],
    [2, 3.5],
  ]),
  square: poly('square', [
    [0.5, 0.5],
    [3.5, 0.5],
    [3.5, 3.5],
    [0.5, 3.5],
  ]),
  rectangle: poly('rectangle', [
    [0, 1],
    [4, 1],
    [4, 3],
    [0, 3],
  ]),
  circle: circle(1.8),
}

/** Turned (true) or thin and small (false) versions of each shape. */
export const VARIANTS: Record<NameAsk, readonly (readonly [Drawn, boolean])[]> = {
  triangle: [
    [
      poly('triangle', [
        [0, 3.5],
        [4, 3.5],
        [2, 0.5],
      ]),
      true,
    ],
    [
      poly('triangle', [
        [0.5, 0],
        [0.5, 4],
        [3.5, 2],
      ]),
      true,
    ],
    [
      poly('triangle', [
        [0.5, 0.5],
        [3.5, 3.5],
        [0.5, 3.5],
      ]),
      true,
    ],
    [
      poly('triangle', [
        [1.2, 0],
        [2.8, 0],
        [2, 4],
      ]),
      false,
    ],
    [
      poly('triangle', [
        [1, 1],
        [3, 1],
        [2, 2.7],
      ]),
      false,
    ],
  ],
  square: [
    [
      poly('square', [
        [2, 0],
        [4, 2],
        [2, 4],
        [0, 2],
      ]),
      true,
    ],
    [
      poly('square', [
        [1, 0],
        [4, 1],
        [3, 4],
        [0, 3],
      ]),
      true,
    ],
    [
      poly('square', [
        [1.2, 1.2],
        [2.8, 1.2],
        [2.8, 2.8],
        [1.2, 2.8],
      ]),
      false,
    ],
    [
      poly('square', [
        [0, 0],
        [4, 0],
        [4, 4],
        [0, 4],
      ]),
      false,
    ],
  ],
  rectangle: [
    [
      poly('rectangle', [
        [1, 0],
        [3, 0],
        [3, 4],
        [1, 4],
      ]),
      true,
    ],
    [
      poly('rectangle', [
        [0, 1],
        [1, 0],
        [4, 3],
        [3, 4],
      ]),
      true,
    ],
    [
      poly('rectangle', [
        [0, 1.5],
        [4, 1.5],
        [4, 2.5],
        [0, 2.5],
      ]),
      false,
    ],
    [
      poly('rectangle', [
        [1, 1.5],
        [3.8, 1.5],
        [3.8, 2.7],
        [1, 2.7],
      ]),
      false,
    ],
  ],
  circle: [
    [circle(1), false],
    [circle(1.4), false],
    [circle(2), false],
  ],
}

const OTHER = {
  trapezoid: poly('trapezoid', [
    [0, 0.5],
    [4, 0.5],
    [3, 3],
    [1, 3],
  ]),
  rhombus: poly('rhombus', [
    [2, 0],
    [3.4, 2],
    [2, 4],
    [0.6, 2],
  ]),
  parallelogram: poly('parallelogram', [
    [0, 1],
    [3, 1],
    [4, 3],
    [1, 3],
  ]),
  kite: poly('kite', [
    [2, 0],
    [3.5, 2.5],
    [2, 4],
    [0.5, 2.5],
  ]),
  pentagon: poly('pentagon', [
    [0.5, 0],
    [3.5, 0],
    [4, 2.5],
    [2, 4],
    [0, 2.5],
  ]),
  hexagon: poly('hexagon', [
    [1, 0],
    [3, 0],
    [4, 2],
    [3, 4],
    [1, 4],
    [0, 2],
  ]),
}

/**
 * The upright distractor closest to the prototype of the asked name, for a
 * turned shape (geo.shapes.name.prototype-only).
 */
const UPRIGHT_LOOKALIKE: Partial<Record<NameAsk, Drawn['kind']>> = {
  triangle: 'trapezoid',
  square: 'rectangle',
  rectangle: 'parallelogram',
}

function distractors(asked: NameAsk, variants: boolean, turned: boolean): Drawn[] {
  if (!variants) {
    return asked === 'rectangle'
      ? [PROTOTYPE.triangle, PROTOTYPE.circle, OTHER.trapezoid]
      : (['triangle', 'square', 'rectangle', 'circle'] as const)
          .filter((k) => k !== asked)
          .map((k) => PROTOTYPE[k])
  }
  switch (asked) {
    case 'triangle':
      return [OTHER.trapezoid, OTHER.rhombus, PROTOTYPE.circle]
    case 'square':
      return [PROTOTYPE.rectangle, OTHER.rhombus, turned ? PROTOTYPE.triangle : PROTOTYPE.circle]
    case 'rectangle':
      return [OTHER.parallelogram, OTHER.trapezoid, PROTOTYPE.circle]
    case 'circle':
      return [OTHER.hexagon, OTHER.pentagon, PROTOTYPE.square]
  }
}

/** The name a year-1 child gives a drawn shape. */
const wordOf = (shape: Drawn): NameWord =>
  shape.kind === 'triangle' ||
  shape.kind === 'square' ||
  shape.kind === 'rectangle' ||
  shape.kind === 'circle'
    ? shape.kind
    : 'quad'

/** Options for naming one shape: no other name that would also be right. */
const NAME_OPTIONS: Record<NameWord, readonly NameWord[]> = {
  triangle: ['triangle', 'quad', 'circle', 'square'],
  square: ['square', 'triangle', 'circle'],
  rectangle: ['rectangle', 'square', 'triangle', 'circle'],
  circle: ['circle', 'triangle', 'quad', 'square'],
  quad: ['quad', 'rectangle', 'triangle', 'circle'],
}

const ASKS: readonly NameAsk[] = ['triangle', 'square', 'rectangle', 'circle']

// Legebild ------------------------------------------------------------------------------

const rect = (x0: number, y0: number, x1: number, y1: number, kind: 'square' | 'rectangle') =>
  poly(kind, [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ])
const tri = (a: Pt, b: Pt, c: Pt) => poly('triangle', [a, b, c])

const BASES: readonly (readonly Drawn[])[] = [
  [rect(0, 0, 3, 3, 'square'), rect(3, 0, 5, 3, 'rectangle'), rect(5, 0, 8, 3, 'square')],
  [rect(0, 0, 5, 3, 'rectangle'), rect(5, 0, 8, 3, 'square')],
  [rect(0, 0, 3, 3, 'square'), rect(3, 0, 6, 3, 'square'), rect(6, 0, 8, 3, 'rectangle')],
]
const ROOFS: readonly (readonly Drawn[])[] = [
  [tri([0, 3], [8, 3], [4, 7])],
  [tri([0, 3], [4, 3], [2, 6]), tri([4, 3], [8, 3], [6, 6])],
  [tri([0, 3], [4, 3], [2, 6]), tri([4, 3], [8, 3], [6, 6]), tri([2, 6], [6, 6], [4, 3])],
]
const TRUNK = rect(11, 0, 12, 2.5, 'rectangle')
const CROWNS: readonly Drawn[] = [
  tri([9.5, 2.5], [13.5, 2.5], [11.5, 6]),
  { kind: 'circle', center: [11.5, 4.3], r: 1.8 },
]
const SUN: Drawn = { kind: 'circle', center: [16, 7.5], r: 1.2 }
const BALLS: readonly Drawn[] = [
  { kind: 'circle', center: [15.5, 0.8], r: 0.8 },
  { kind: 'circle', center: [17.5, 0.8], r: 0.8 },
]
const PICTURE_WIDTH = 19

const mirrored = (shape: Drawn): Drawn =>
  shape.kind === 'circle'
    ? { ...shape, center: [PICTURE_WIDTH - shape.center[0], shape.center[1]] }
    : { kind: shape.kind, points: shape.points.map(([x, y]) => [PICTURE_WIDTH - x, y] as const) }

function legebild(rng: Rng): Drawn[] {
  const pieces = [
    ...rng.pick(BASES),
    ...rng.pick(ROOFS),
    TRUNK,
    rng.pick(CROWNS),
    ...(rng.chance(0.5) ? [SUN] : []),
  ]
  const balls = Math.min(rng.int(0, 2), 9 - pieces.length)
  pieces.push(...BALLS.slice(0, balls))
  return rng.chance(0.5) ? pieces.map(mirrored) : pieces
}

const countOf = (pieces: readonly Drawn[], kind: PictureAsk) =>
  pieces.filter((p) => p.kind === kind).length

// Scenes --------------------------------------------------------------------------------

function oneShape(shape: Drawn, conceal: boolean, fill = false): FigureScene {
  return { type: 'figure', items: [item(shape, { fill })], ...(conceal ? { conceal } : {}) }
}

function pictureScene(pieces: readonly Drawn[], asked?: PictureAsk): FigureScene {
  let k = 0
  return {
    type: 'figure',
    items: pieces.map((p) =>
      asked && p.kind === asked ? item(p, { fill: true, label: String(++k) }) : item(p),
    ),
    ...(asked ? {} : { conceal: true }),
  }
}

/** The answer of a tap item: the slot of the asked shape. */
const tapIndex = (d: Extract<GeoShapesNameData, { form: 'tap' }>) =>
  d.shapes.findIndex((s) => s.kind === d.asked)

function generateTap(level: NameLevel, rng: Rng): GeoShapesNameData {
  const asked = rng.pick(ASKS)
  const [shape, turned] = level.variants ? rng.pick(VARIANTS[asked]) : [PROTOTYPE[asked], false]
  return {
    form: 'tap',
    asked,
    turned,
    shapes: rng.shuffle([shape, ...distractors(asked, level.variants, turned)]),
  }
}

function generateName(rng: Rng): GeoShapesNameData {
  const pool: (readonly [Drawn, boolean])[] = [
    ...ASKS.flatMap((k) => [[PROTOTYPE[k], false] as const, ...VARIANTS[k]]),
    [OTHER.trapezoid, false],
    [OTHER.rhombus, false],
    [OTHER.parallelogram, false],
    [OTHER.kite, false],
  ]
  const [shape, turned] = rng.pick(pool)
  const name = wordOf(shape)
  return { form: 'name', name, turned, shape, options: rng.shuffle(NAME_OPTIONS[name]) }
}

function generatePicture(rng: Rng): GeoShapesNameData {
  const pieces = legebild(rng)
  const kinds = (['triangle', 'square', 'circle'] as const).filter((k) => countOf(pieces, k) > 0)
  return { form: 'picture', asked: rng.pick(kinds), pieces }
}

export const geoShapesNameGenerator = defineGenerator<GeoShapesNameData, NameLevel>({
  id: 'geo.shapes.name.basic',
  skill: 'geo.shapes.name',
  levels: LEVELS,
  generate(level, rng) {
    if (level.form === 'tap') return generateTap(level, rng)
    if (level.form === 'name') return generateName(rng)
    return generatePicture(rng)
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push('item form does not belong to the level')
    if (d.form === 'tap') {
      if (d.shapes.length !== 4) problems.push('four shapes to choose from')
      if (d.shapes.filter((s) => s.kind === d.asked).length !== 1)
        problems.push('exactly one shape of the asked kind')
      if (d.asked === 'rectangle' && d.shapes.some((s) => s.kind === 'square'))
        problems.push('a square next to the asked rectangle would also be right')
      if (!level.variants && d.turned) problems.push('only prototypes at this level')
    }
    if (d.form === 'name') {
      if (d.options[0] === undefined || !d.options.includes(d.name))
        problems.push('the name is among the options')
      if (d.name === 'square' && d.options.some((o) => o === 'rectangle' || o === 'quad'))
        problems.push('no second right name for a square')
      if (d.name === 'rectangle' && d.options.includes('quad'))
        problems.push('no second right name for a rectangle')
    }
    if (d.form === 'picture') {
      if (d.pieces.length < 5 || d.pieces.length > 9) problems.push('5–9 pieces')
      const n = countOf(d.pieces, d.asked)
      if (n < 1 || n > 6) problems.push('the asked count is 1–6')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'tap') return { kind: 'choice', count: 4, correct: tapIndex(d) }
    if (d.form === 'name')
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.name) }
    return { kind: 'number', value: rat(countOf(d.pieces, d.asked)) }
  },
  bugs(d) {
    if (d.form === 'picture') return []
    const choose = (i: number) => ({ kind: 'choice' as const, index: i })
    if (d.form === 'tap') {
      const lookalike = UPRIGHT_LOOKALIKE[d.asked]
      const upright = d.turned && lookalike ? d.shapes.findIndex((s) => s.kind === lookalike) : -1
      const rectangle =
        d.asked === 'square' ? d.shapes.findIndex((s) => s.kind === 'rectangle') : -1
      return distinctBugs(choose(tapIndex(d)), [
        upright >= 0
          ? { tag: 'geo.shapes.name.prototype-only', answer: choose(upright) }
          : undefined,
        rectangle >= 0
          ? { tag: 'geo.shapes.name.square-rectangle', answer: choose(rectangle) }
          : undefined,
      ])
    }
    const swap = d.name === 'rectangle' ? d.options.indexOf('square') : -1
    return distinctBugs(choose(d.options.indexOf(d.name)), [
      swap >= 0 ? { tag: 'geo.shapes.name.square-rectangle', answer: choose(swap) } : undefined,
    ])
  },
  render(d, t) {
    switch (d.form) {
      case 'tap':
        return {
          ...t.say('geo.shapes.name.prompt.tap', { shape: d.asked }),
          scenes: [fourShapes(d.shapes, 4, 2)],
          input: { kind: 'choice', options: [...LETTERS] },
        }
      case 'name':
        return {
          ...t.say('geo.shapes.name.prompt.name'),
          scenes: [oneShape(d.shape, true)],
          input: {
            kind: 'choice',
            options: d.options.map((o) => t.msg(`geo.plane-shapes.word.${o}`)),
          },
        }
      case 'picture':
        return {
          ...t.say('geo.shapes.name.prompt.picture', { shape: d.asked }),
          scenes: [pictureScene(d.pieces)],
          input: { kind: 'number', keypad: 'digits' },
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    switch (d.form) {
      case 'tap': {
        if (d.turned) steps.push(t.say('geo.shapes.name.step.turned'))
        steps.push(t.say('geo.shapes.name.step.rule', { shape: d.asked }))
        const scene = fourShapes(d.shapes, 4, 2)
        steps.push({
          ...t.say('geo.shapes.name.step.tap-answer', {
            shape: d.asked,
            letter: LETTERS[tapIndex(d)]!,
          }),
          scene: highlight(scene, LETTERS[tapIndex(d)]!),
        })
        return steps
      }
      case 'name':
        if (d.turned) steps.push(t.say('geo.shapes.name.step.turned'))
        steps.push({
          ...t.say('geo.shapes.name.step.rule', { shape: d.name }),
          scene: oneShape(d.shape, false, true),
        })
        steps.push(
          t.say('geo.shapes.name.step.name-answer', {
            name: t.msg(`geo.plane-shapes.word.${d.name}`),
          }),
        )
        return steps
      case 'picture': {
        const n = countOf(d.pieces, d.asked)
        steps.push({
          ...t.say('geo.shapes.name.step.picture-find', { shape: d.asked }),
          scene: pictureScene(d.pieces, d.asked),
        })
        steps.push(
          t.say('geo.shapes.name.step.picture-count', {
            group: t.msg(`geo.plane-shapes.many.${d.asked}`, { count: n }),
          }),
        )
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'tap':
        return [
          t.say(d.turned ? 'geo.shapes.name.hint.turn' : 'geo.shapes.name.hint.look'),
          t.say('geo.shapes.name.hint.rule', { shape: d.asked }),
        ]
      case 'name':
        return [
          t.say('geo.shapes.name.hint.corners'),
          t.say('geo.shapes.name.hint.rule', { shape: d.name }),
        ]
      case 'picture':
        return [
          t.say('geo.shapes.name.hint.picture-find', { shape: d.asked }),
          t.say('geo.shapes.name.hint.picture-count'),
        ]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'geo.shapes.name.prototype-only') return t.say('geo.shapes.name.feedback.turned')
    if (tag === 'geo.shapes.name.square-rectangle')
      return t.say('geo.shapes.name.feedback.square-rectangle', {
        chosen: d.form === 'tap' ? 'rectangle' : 'square',
      })
    return undefined
  },
})
