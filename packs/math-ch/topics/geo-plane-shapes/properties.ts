/**
 * geo.shapes.properties (theory.md section 3, item families of
 * geo.shapes.properties), all on squared paper: level 0 counts the right angles
 * of a figure; level 1 the pairs of parallel sides; level 2 chooses the square,
 * rectangle, Raute or parallelogram among four quadrilaterals; level 3 the
 * exact name of one quadrilateral; level 4 "Jedes Quadrat ist ein Rechteck:
 * stimmt das?" or the figure with exactly one pair of parallel sides.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  highlight,
  item,
  LETTERS,
  normalize,
  parallelPairs,
  place,
  quadKind,
  rightCorners,
  sideSteps,
  slots,
  uprightPairs,
  type PolyKind,
  type Pt,
} from './shapes.ts'

export type QuadName = 'square' | 'rectangle' | 'rhombus' | 'parallelogram' | 'trapezoid' | 'kite'

export const STATEMENTS = {
  'square-rectangle': true,
  'square-rhombus': true,
  'square-parallelogram': true,
  'rectangle-parallelogram': true,
  'rhombus-parallelogram': true,
  'rectangle-square': false,
  'rhombus-square': false,
  'parallelogram-rectangle': false,
  'parallelogram-rhombus': false,
  'trapezoid-parallelogram': false,
} as const
export type StatementId = keyof typeof STATEMENTS

export type GeoShapesPropertiesData =
  | {
      /** Count right angles or pairs of parallel sides; on a 10 × 8 grid. */
      readonly form: 'right' | 'parallel'
      readonly points: readonly Pt[]
    }
  | {
      /** Which of four quadrilaterals (slots A–D, 5 × 5 each) is the asked one? */
      readonly form: 'which'
      readonly asked: QuadName
      readonly shapes: readonly (readonly Pt[])[]
    }
  | {
      /** The exact name of one quadrilateral, by choice. */
      readonly form: 'exact'
      readonly points: readonly Pt[]
      readonly options: readonly QuadName[]
    }
  | { readonly form: 'statement'; readonly statement: StatementId }
  | {
      /** Which figure has exactly one pair of parallel sides? */
      readonly form: 'one-pair'
      readonly shapes: readonly (readonly Pt[])[]
    }

interface PropertiesLevel extends LevelDef {
  readonly forms: readonly GeoShapesPropertiesData['form'][]
}

const GRID_W = 10
const GRID_H = 8
const SLOT = 5
const GAP = 1

const LEVELS: readonly PropertiesLevel[] = [
  {
    b: -1,
    forms: ['right'],
    names: localized(
      'Rechte Winkel zählen',
      'Compter les angles droits',
      'Contare gli angoli retti',
      'Counting right angles',
      'Dumbrar angels dretgs',
    ),
  },
  {
    b: -0.3,
    forms: ['parallel'],
    names: localized(
      'Parallele Seiten',
      'Côtés parallèles',
      'Lati paralleli',
      'Parallel sides',
      'Varts parallelas',
    ),
  },
  {
    b: 0.4,
    forms: ['which'],
    names: localized(
      'Vierecke erkennen',
      'Reconnaître les quadrilatères',
      'Riconoscere i quadrilateri',
      'Recognising quadrilaterals',
      'Renconuscher quadrangels',
    ),
  },
  {
    b: 0.9,
    forms: ['exact'],
    names: localized(
      'Der genaue Name',
      'Le nom exact',
      'Il nome esatto',
      'The exact name',
      'Il num exact',
    ),
  },
  {
    b: 1.3,
    forms: ['statement', 'one-pair'],
    names: localized(
      'Vierecke ordnen',
      'Classer les quadrilatères',
      'Ordinare i quadrilateri',
      'Sorting quadrilaterals',
      'Ordinar quadrangels',
    ),
  },
]

// Figures, at most 5 × 5 (integer corners; quadKind checks the names) -------------------

export const SHAPES: Record<
  QuadName | 'quad' | 'triangle' | 'pentagon',
  readonly (readonly Pt[])[]
> = {
  square: [
    [
      [0, 0],
      [4, 0],
      [4, 4],
      [0, 4],
    ],
    [
      [0, 0],
      [3, 0],
      [3, 3],
      [0, 3],
    ],
    [
      [2, 0],
      [4, 2],
      [2, 4],
      [0, 2],
    ],
    [
      [1, 0],
      [4, 1],
      [3, 4],
      [0, 3],
    ],
  ],
  rectangle: [
    [
      [0, 0],
      [5, 0],
      [5, 3],
      [0, 3],
    ],
    [
      [0, 0],
      [4, 0],
      [4, 2],
      [0, 2],
    ],
    [
      [0, 2],
      [2, 0],
      [5, 3],
      [3, 5],
    ],
  ],
  rhombus: [
    [
      [0, 0],
      [3, 1],
      [4, 4],
      [1, 3],
    ],
    [
      [0, 0],
      [3, 2],
      [5, 5],
      [2, 3],
    ],
    [
      [1, 0],
      [2, 2],
      [1, 4],
      [0, 2],
    ],
  ],
  parallelogram: [
    [
      [0, 0],
      [3, 0],
      [4, 2],
      [1, 2],
    ],
    [
      [0, 0],
      [4, 0],
      [5, 3],
      [1, 3],
    ],
    [
      [0, 0],
      [3, 1],
      [4, 3],
      [1, 2],
    ],
    [
      [0, 0],
      [2, 1],
      [2, 4],
      [0, 3],
    ],
  ],
  trapezoid: [
    [
      [0, 0],
      [5, 0],
      [4, 3],
      [1, 3],
    ],
    [
      [0, 0],
      [5, 0],
      [3, 3],
      [0, 3],
    ],
    [
      [0, 0],
      [4, 0],
      [4, 4],
      [2, 4],
    ],
    [
      [0, 0],
      [3, 3],
      [2, 5],
      [0, 3],
    ],
  ],
  kite: [
    [
      [2, 0],
      [4, 3],
      [2, 4],
      [0, 3],
    ],
    [
      [2, 0],
      [4, 2],
      [2, 5],
      [0, 2],
    ],
  ],
  quad: [
    [
      [0, 0],
      [5, 1],
      [4, 4],
      [1, 3],
    ],
  ],
  triangle: [
    [
      [0, 0],
      [4, 0],
      [0, 3],
    ],
    [
      [0, 0],
      [5, 0],
      [2, 4],
    ],
    [
      [0, 0],
      [4, 2],
      [1, 4],
    ],
  ],
  pentagon: [
    [
      [0, 0],
      [4, 0],
      [4, 3],
      [2, 5],
      [0, 3],
    ],
  ],
}

const NAMES: readonly QuadName[] = [
  'square',
  'rectangle',
  'rhombus',
  'parallelogram',
  'trapezoid',
  'kite',
]

/** Distractors that do not have the asked property (inclusive names). */
const NOT: Record<'square' | 'rectangle' | 'rhombus' | 'parallelogram', readonly QuadName[]> = {
  square: ['rectangle', 'rhombus', 'parallelogram', 'trapezoid', 'kite'],
  rectangle: ['parallelogram', 'rhombus', 'trapezoid', 'kite'],
  rhombus: ['kite', 'parallelogram', 'rectangle', 'trapezoid'],
  parallelogram: ['trapezoid', 'kite'],
}

/** A square turned by 45°: all sides diagonal on the grid. */
const isTiltedSquare = (points: readonly Pt[]) =>
  quadKind(points) === 'square' &&
  points.every((_, i) => {
    const [x, y] = sideSteps(points, i)
    return Math.abs(x) === Math.abs(y)
  })

/** The four shapes of a choose-one item, placed in their slots. */
function inSlots(shapes: readonly (readonly Pt[])[]): FigureScene {
  const at = slots(SLOT, GAP)
  const total = 2 * SLOT + GAP
  return {
    type: 'figure',
    grid: { width: total, height: total, kind: 'squares' },
    items: shapes.map((s, i) =>
      item(
        { kind: 'other', points: s.map(([x, y]) => [x + at[i]![0], y + at[i]![1]] as const) },
        { label: LETTERS[i] },
      ),
    ),
    conceal: true,
  }
}

const onGrid = (points: readonly Pt[], items: readonly FigureItem[] = []): FigureScene => ({
  type: 'figure',
  grid: { width: GRID_W, height: GRID_H, kind: 'squares' },
  items: [item({ kind: 'other', points }), ...items],
})

/** The example figure of a statement's explanation: the subject, or a counterexample. */
const STATEMENT_FIGURE: Record<StatementId, readonly Pt[]> = {
  'square-rectangle': SHAPES.square[0]!,
  'square-rhombus': SHAPES.square[0]!,
  'square-parallelogram': SHAPES.square[0]!,
  'rectangle-parallelogram': SHAPES.rectangle[0]!,
  'rhombus-parallelogram': SHAPES.rhombus[1]!,
  'rectangle-square': SHAPES.rectangle[0]!,
  'rhombus-square': SHAPES.rhombus[1]!,
  'parallelogram-rectangle': SHAPES.parallelogram[1]!,
  'parallelogram-rhombus': SHAPES.parallelogram[1]!,
  'trapezoid-parallelogram': SHAPES.trapezoid[0]!,
}

const centred = (points: readonly Pt[]) =>
  normalize(points).map(([x, y]) => [x + 2, y + 1] as const)

/** A figure with its right angles marked and corners A, B, C, … */
export function marked(points: readonly Pt[], pairs = false): FigureScene {
  const tones = ['b', 'c'] as const
  const overlay: FigureItem[] = pairs
    ? parallelPairs(points).flatMap(([i, j], k) =>
        [i, j].map((s) => ({
          kind: 'segment' as const,
          from: points[s]!,
          to: points[(s + 1) % points.length]!,
          tone: tones[k % 2]!,
        })),
      )
    : []
  return {
    type: 'figure',
    grid: { width: GRID_W, height: GRID_H, kind: 'squares' },
    items: [
      {
        kind: 'polygon',
        points,
        vertexLabels: points.map((_, i) => String.fromCharCode(65 + i)),
        ...(pairs ? {} : { rightAngles: rightCorners(points) }),
      },
      ...overlay,
    ],
  }
}

const cornerName = (i: number) => String.fromCharCode(65 + i)
const sideName = (points: readonly Pt[], i: number) =>
  cornerName(i) + cornerName((i + 1) % points.length)

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** "3 nach rechts, 1 nach oben" for a side, or "waagrecht" / "senkrecht". */
function direction(t: Toolkit, points: readonly Pt[], i: number): string {
  let [x, y] = sideSteps(points, i)
  if (y === 0) return t.msg('geo.shapes.properties.dir.horizontal')
  if (x === 0) return t.msg('geo.shapes.properties.dir.vertical')
  const g = gcd(x, y)
  x /= g
  y /= g
  if (x < 0) {
    x = -x
    y = -y
  }
  return t.msg('geo.shapes.properties.dir.steps', {
    right: x,
    up: Math.abs(y),
    way: y > 0 ? 'up' : 'down',
  })
}

function facts(t: Toolkit, points: readonly Pt[]): Step {
  const lengths = points.map((_, i) => {
    const [x, y] = sideSteps(points, i)
    return x * x + y * y
  })
  return {
    ...t.say('geo.shapes.properties.step.facts', {
      right: rightCorners(points).length,
      equal: lengths.every((l) => l === lengths[0]) ? 'yes' : 'no',
      pairs: parallelPairs(points).length,
    }),
    scene: marked(points),
  }
}

function pick(rng: Rng, kind: keyof typeof SHAPES, w = SLOT, h = SLOT): Pt[] {
  return place(rng.pick(SHAPES[kind]), w, h, rng)
}

export const geoShapesPropertiesGenerator = defineGenerator<
  GeoShapesPropertiesData,
  PropertiesLevel
>({
  id: 'geo.shapes.properties.basic',
  skill: 'geo.shapes.properties',
  levels: LEVELS,
  generate(level, rng) {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'right': {
        const kind = rng.pick([
          'square',
          'rectangle',
          'trapezoid',
          'triangle',
          'parallelogram',
          'kite',
          'pentagon',
          'rhombus',
        ] as const)
        return { form, points: pick(rng, kind, GRID_W, GRID_H) }
      }
      case 'parallel': {
        const kind = rng.pick([...NAMES, 'quad'] as const)
        return { form, points: pick(rng, kind, GRID_W, GRID_H) }
      }
      case 'which': {
        const asked = rng.pick(['square', 'rectangle', 'rhombus', 'parallelogram'] as const)
        const others = NOT[asked]
        const kinds =
          others.length >= 3
            ? [others[0]!, ...rng.sample(others.slice(1), 2)]
            : [...others, 'quad' as const]
        return {
          form,
          asked,
          shapes: rng.shuffle([asked, ...kinds]).map((k) => pick(rng, k)),
        }
      }
      case 'exact': {
        const tilted = rng.chance(0.35)
        const kind = tilted ? 'square' : rng.pick(NAMES)
        const points = tilted
          ? place(SHAPES.square[2]!, GRID_W, GRID_H, rng)
          : pick(rng, kind, GRID_W, GRID_H)
        const rest = NAMES.filter((n) => n !== kind)
        const others = isTiltedSquare(points)
          ? ['rhombus' as const, ...rng.sample(rest.slice(0, 1).concat(rest.slice(2)), 2)]
          : rng.sample(rest, 3)
        return { form, points, options: rng.shuffle([kind, ...others]) }
      }
      case 'statement':
        return {
          form,
          statement: rng.pick(Object.keys(STATEMENTS) as StatementId[]),
        }
      case 'one-pair':
        return {
          form,
          shapes: rng
            .shuffle([
              'trapezoid',
              'parallelogram',
              'kite',
              rng.pick(['rectangle', 'rhombus', 'quad']),
            ])
            .map((k) =>
              k === 'parallelogram'
                ? place(rng.pick(SHAPES.parallelogram.slice(0, 2)), SLOT, SLOT, rng)
                : pick(rng, k as keyof typeof SHAPES),
            ),
        }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('item form does not belong to the level')
    const fits = (ps: readonly Pt[], w: number, h: number) =>
      ps.every(([x, y]) => x >= 0 && y >= 0 && x <= w && y <= h)
    switch (d.form) {
      case 'right':
        if (rightCorners(d.points).length > 4) problems.push('0–4 right angles')
        if (!fits(d.points, GRID_W, GRID_H)) problems.push('outside the grid')
        break
      case 'parallel':
        if (d.points.length !== 4) problems.push('a quadrilateral')
        if (!fits(d.points, GRID_W, GRID_H)) problems.push('outside the grid')
        break
      case 'which':
        if (d.shapes.filter((s) => has(s, d.asked)).length !== 1)
          problems.push('exactly one figure has the asked property')
        if (d.shapes.some((s) => !fits(s, SLOT, SLOT))) problems.push('figure larger than its slot')
        break
      case 'exact':
        if (!NAMES.includes(quadKind(d.points) as QuadName))
          problems.push('not a named quadrilateral')
        else if (!d.options.includes(quadKind(d.points) as QuadName))
          problems.push('the exact name is among the options')
        break
      case 'one-pair':
        if (d.shapes.filter((s) => parallelPairs(s).length === 1).length !== 1)
          problems.push('exactly one figure with one pair of parallel sides')
        break
      case 'statement':
        break
    }
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'right':
        return { kind: 'number', value: rat(rightCorners(d.points).length) }
      case 'parallel':
        return { kind: 'number', value: rat(parallelPairs(d.points).length) }
      case 'which':
        return { kind: 'choice', count: 4, correct: d.shapes.findIndex((s) => has(s, d.asked)) }
      case 'exact':
        return {
          kind: 'choice',
          count: d.options.length,
          correct: d.options.indexOf(quadKind(d.points) as QuadName),
        }
      case 'statement':
        return { kind: 'choice', count: 2, correct: STATEMENTS[d.statement] ? 0 : 1 }
      case 'one-pair':
        return {
          kind: 'choice',
          count: 4,
          correct: d.shapes.findIndex((s) => parallelPairs(s).length === 1),
        }
    }
  },
  bugs(d) {
    const choose = (i: number) => ({ kind: 'choice' as const, index: i })
    switch (d.form) {
      case 'parallel':
        return distinctBugs(numberValue(parallelPairs(d.points).length), [
          {
            tag: 'geo.shapes.properties.only-upright-parallel',
            answer: numberValue(uprightPairs(d.points)),
          },
        ])
      case 'exact': {
        const raute = d.options.indexOf('rhombus')
        return isTiltedSquare(d.points) && raute >= 0
          ? [{ tag: 'geo.shapes.properties.tilted-square-is-raute', answer: choose(raute) }]
          : []
      }
      case 'statement':
        return STATEMENTS[d.statement]
          ? [{ tag: 'geo.shapes.properties.square-not-rectangle', answer: choose(1) }]
          : []
      case 'one-pair': {
        const correct = d.shapes.findIndex((s) => parallelPairs(s).length === 1)
        const upright = d.shapes.findIndex(
          (s) => uprightPairs(s) === 1 && parallelPairs(s).length !== 1,
        )
        return distinctBugs(choose(correct), [
          upright >= 0
            ? { tag: 'geo.shapes.properties.only-upright-parallel', answer: choose(upright) }
            : undefined,
        ])
      }
      default:
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'right':
      case 'parallel':
        return {
          ...t.say(`geo.shapes.properties.prompt.${d.form}`),
          scenes: [{ ...onGrid(d.points), conceal: true }],
          input: { kind: 'number', keypad: 'digits' },
        }
      case 'which':
        return {
          ...t.say('geo.shapes.properties.prompt.which', { name: d.asked }),
          scenes: [inSlots(d.shapes)],
          input: { kind: 'choice', options: [...LETTERS] },
        }
      case 'exact':
        return {
          ...t.say('geo.shapes.properties.prompt.exact'),
          scenes: [{ ...onGrid(d.points), conceal: true }],
          input: {
            kind: 'choice',
            options: d.options.map((o) => t.msg(`geo.plane-shapes.word.${o}`)),
          },
        }
      case 'statement':
        return {
          ...t.say('geo.shapes.properties.prompt.statement', {
            statement: t.say(`geo.shapes.properties.statement.${d.statement}`),
          }),
          input: {
            kind: 'choice',
            options: [
              t.msg('geo.shapes.properties.option.true'),
              t.msg('geo.shapes.properties.option.false'),
            ],
          },
        }
      case 'one-pair':
        return {
          ...t.say('geo.shapes.properties.prompt.one-pair'),
          scenes: [inSlots(d.shapes)],
          input: { kind: 'choice', options: [...LETTERS] },
        }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    switch (d.form) {
      case 'right': {
        steps.push(t.say('geo.shapes.properties.step.paper'))
        steps.push({
          ...t.say('geo.shapes.properties.step.right-result', {
            n: rightCorners(d.points).length,
          }),
          scene: marked(d.points),
        })
        return steps
      }
      case 'parallel': {
        const pairs = parallelPairs(d.points)
        steps.push(t.say('geo.shapes.properties.step.steps'))
        if (pairs.length === 0) steps.push(t.say('geo.shapes.properties.step.no-pair'))
        for (const [i, j] of pairs) {
          steps.push(
            t.say('geo.shapes.properties.step.pair', {
              a: sideName(d.points, i),
              b: sideName(d.points, j),
              dir: direction(t, d.points, i),
            }),
          )
        }
        steps.push({
          ...t.say('geo.shapes.properties.step.pairs-result', { n: pairs.length }),
          scene: marked(d.points, true),
        })
        return steps
      }
      case 'which': {
        const i = d.shapes.findIndex((s) => has(s, d.asked))
        steps.push(t.say(`geo.shapes.properties.rule.${d.asked}`))
        const scene = inSlots(d.shapes)
        steps.push({
          ...t.say('geo.shapes.properties.step.which-answer', { letter: LETTERS[i]! }),
          scene: highlight(scene, LETTERS[i]!),
        })
        return steps
      }
      case 'exact': {
        const name = quadKind(d.points) as QuadName
        if (isTiltedSquare(d.points)) steps.push(t.say('geo.shapes.properties.step.turned'))
        steps.push(t.say('geo.shapes.properties.step.order'))
        steps.push(facts(t, d.points))
        if (name === 'square' || name === 'rectangle' || name === 'rhombus')
          steps.push(t.say(`geo.shapes.properties.step.also.${name}`))
        steps.push(
          t.say('geo.shapes.properties.step.exact-answer', {
            name: t.msg(`geo.plane-shapes.word.${name}`),
          }),
        )
        return steps
      }
      case 'statement': {
        steps.push({
          ...t.say(`geo.shapes.properties.reason.${d.statement}`),
          scene: marked(centred(STATEMENT_FIGURE[d.statement])),
        })
        steps.push(
          t.say('geo.shapes.properties.step.statement-answer', {
            truth: STATEMENTS[d.statement] ? 'yes' : 'no',
          }),
        )
        return steps
      }
      case 'one-pair': {
        const list = d.shapes
          .map((s, i) =>
            t.msg('geo.shapes.properties.step.pairs-item', {
              letter: LETTERS[i]!,
              n: parallelPairs(s).length,
            }),
          )
          .join(', ')
        steps.push(t.say('geo.shapes.properties.step.pairs-list', { list }))
        const i = d.shapes.findIndex((s) => parallelPairs(s).length === 1)
        steps.push({
          ...t.say('geo.shapes.properties.step.one-pair-answer', { letter: LETTERS[i]! }),
          scene: highlight(inSlots(d.shapes), LETTERS[i]!),
        })
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'right':
        return [
          t.say('geo.shapes.properties.hint.right'),
          t.say('geo.shapes.properties.hint.right-each'),
        ]
      case 'parallel':
        return [
          t.say('geo.shapes.properties.hint.parallel'),
          t.say('geo.shapes.properties.hint.steps'),
        ]
      case 'which':
        return [
          t.say(`geo.shapes.properties.rule.${d.asked}`),
          t.say('geo.shapes.properties.hint.count-squares'),
        ]
      case 'exact':
        return [t.say('geo.shapes.properties.step.order'), t.say('geo.shapes.properties.hint.turn')]
      case 'statement':
        return [
          t.say('geo.shapes.properties.hint.names'),
          t.say('geo.shapes.properties.hint.example'),
        ]
      case 'one-pair':
        return [
          t.say('geo.shapes.properties.hint.one-pair'),
          t.say('geo.shapes.properties.hint.slanted'),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.shapes.properties.only-upright-parallel':
        if (d.form === 'one-pair') {
          const i = d.shapes.findIndex(
            (s) => uprightPairs(s) === 1 && parallelPairs(s).length !== 1,
          )
          return t.say('geo.shapes.properties.feedback.upright-choice', { letter: LETTERS[i]! })
        }
        return t.say('geo.shapes.properties.feedback.upright')
      case 'geo.shapes.properties.tilted-square-is-raute':
        return t.say('geo.shapes.properties.feedback.tilted-square')
      case 'geo.shapes.properties.square-not-rectangle':
        return d.form === 'statement'
          ? t.say('geo.shapes.properties.feedback.nesting', {
              reason: t.say(`geo.shapes.properties.reason.${d.statement}`),
            })
          : undefined
    }
    return undefined
  },
})

/** True if a figure has the property of the name (inclusive: a square is a rectangle). */
function has(points: readonly Pt[], name: QuadName): boolean {
  const kind: PolyKind = quadKind(points)
  switch (name) {
    case 'square':
      return kind === 'square'
    case 'rectangle':
      return kind === 'square' || kind === 'rectangle'
    case 'rhombus':
      return kind === 'square' || kind === 'rhombus'
    case 'parallelogram':
      return parallelPairs(points).length === 2
    case 'trapezoid':
      return parallelPairs(points).length >= 1
    case 'kite':
      return kind === 'kite' || kind === 'square' || kind === 'rhombus'
  }
}
