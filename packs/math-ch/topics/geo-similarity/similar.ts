/**
 * geo.similar (theory.md sections 3, 4 and 6), one level per stage:
 * 0 two rectangles with their sides: similar or not (choice);
 * 1 the ratio short side : long side of a rectangle as a reduced fraction;
 * 2 two similar triangles with matching angles marked: a missing side;
 * 3 as 2, the second triangle mirrored or turned;
 * 4 (extended) a stick and a tree with their shadows, or a Strahlensatz figure
 *   with two parallels.
 */
import { E, gcd, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue, reducedExpr } from '../../src/lib.ts'
import {
  type Factor,
  factorOf,
  label,
  len,
  oneDecimal,
  rectangle,
  sideBySide,
  times,
  transform,
  triangleCorners,
  typable,
  unitText,
} from './figures.ts'

/** Sides of a triangle: [a, b, c] = [BC, CA, AB]. */
export type Sides = readonly [number, number, number]

export type SimilarData =
  /** Rectangles a × b and c × d (a < b); `kind` says how the second was made. */
  | {
      readonly form: 'decide'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly d: number
      readonly kind: 'similar' | 'one-side' | 'near'
    }
  /** A rectangle a × b (a < b, not reduced): short : long as a reduced fraction. */
  | { readonly form: 'ratio'; readonly a: number; readonly b: number }
  /**
   * Triangle ABC with the sides `sides` and its image A'B'C' enlarged by k;
   * side `given` of the image is shown, side `asked` is asked (indexes into sides).
   */
  | {
      readonly form: 'triangle'
      readonly sides: Sides
      readonly k: Factor
      readonly given: 0 | 1 | 2
      readonly asked: 0 | 1 | 2
      readonly how: 'same' | 'mirror' | 'turn'
    }
  /** A stick (m) with its shadow (m); a tree's shadow is m times as long. */
  | { readonly form: 'shadow'; readonly stick: number; readonly shadow: number; readonly m: number }
  /** Rays from Z: ZA = p, AA' = d, AB = q, AB ∥ A'B'; A'B' asked. */
  | { readonly form: 'rays'; readonly p: number; readonly d: number; readonly q: number }

type Stage = 'decide' | 'ratio' | 'triangle' | 'turned' | 'extended'

interface SimilarLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly SimilarLevel[] = [
  {
    b: -1.2,
    stage: 'decide',
    names: localized(
      'Ähnliche Rechtecke erkennen',
      'Reconnaître des rectangles semblables',
      'Riconoscere rettangoli simili',
      'Recognising similar rectangles',
      'Renconuscher rectanguls sumegliants',
    ),
  },
  {
    b: -0.5,
    stage: 'ratio',
    names: localized(
      'Seitenverhältnis als Bruch',
      'Rapport des côtés en fraction',
      'Rapporto dei lati come frazione',
      'Ratio of the sides as a fraction',
      'Proporziun da las varts sco fracziun',
    ),
  },
  {
    b: 0.2,
    stage: 'triangle',
    names: localized(
      'Fehlende Seite in ähnlichen Dreiecken',
      'Côté manquant de triangles semblables',
      'Lato mancante in triangoli simili',
      'Missing side in similar triangles',
      'Vart che manca en triangels sumegliants',
    ),
  },
  {
    b: 0.9,
    stage: 'turned',
    names: localized(
      'Gedrehte und gespiegelte Dreiecke',
      'Triangles tournés et retournés',
      'Triangoli ruotati e ribaltati',
      'Turned and mirrored triangles',
      'Triangels vieuts e spievlads',
    ),
  },
  {
    b: 1.5,
    stage: 'extended',
    extended: true,
    names: localized(
      'Schatten und Strahlensatz',
      'Ombres et théorème de Thalès',
      'Ombre e teorema di Talete',
      'Shadows and intercept theorem',
      'Sumbrivas e teorem da Thales',
    ),
  },
]

/** Scalene triangles [shorter, short, longest]; the longest is the base AB. */
const TRIANGLES: readonly Sides[] = [
  [3, 4, 5],
  [4, 5, 6],
  [2, 3, 4],
  [3, 5, 6],
  [4, 6, 7],
  [5, 6, 8],
  [4, 7, 8],
  [5, 7, 9],
  [6, 8, 9],
  [6, 7, 10],
  [4, 5, 7],
  [3, 4, 6],
]

const TRIANGLE_FACTORS: readonly Factor[] = [
  { n: 2, d: 1 },
  { n: 3, d: 1 },
  { n: 3, d: 2 },
  { n: 5, d: 2 },
  { n: 1, d: 2 },
]

/** Reduced ratios short : long side; a rectangle is one of them times 2 to 6. */
const RATIO_BASES: readonly (readonly [number, number])[] = [
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 6],
  [3, 7],
  [4, 7],
  [5, 8],
]

/** Rays factor k = (p + d) / p. */
const RAY_FACTORS: readonly Factor[] = [
  { n: 3, d: 2 },
  { n: 2, d: 1 },
  { n: 5, d: 2 },
  { n: 3, d: 1 },
]

const n = (x: number) => E.num(len(x))
const kExpr = (k: Factor) => E.num(factorOf(k))
const kValue = (k: Factor) => R.toNumber(factorOf(k))

/** Side names of ABC and A'B'C', by index into the sides. */
const SIDE_NAMES = ['BC', 'CA', 'AB'] as const
const IMAGE_NAMES = ['B′C′', 'C′A′', 'A′B′'] as const
/** Polygon side (from corner i to i + 1 of A, B, C) of each side index. */
const POLYGON_SIDE = [1, 2, 0] as const
/**
 * Which original side lies in the same place on the page as image side i,
 * when the image is mirrored or turned: the base stays, left and right swap.
 */
const SAME_PLACE = [1, 0, 2] as const

function decideItem(rng: Rng): SimilarData {
  for (;;) {
    const a = rng.int(2, 6)
    const b = rng.int(a + 1, 9)
    const k = rng.pick([2, 3])
    const c = k * a
    const kind = rng.pick(['similar', 'similar', 'one-side', 'near'] as const)
    const d =
      kind === 'similar' ? k * b : kind === 'one-side' ? b + c - a : k * b + rng.pick([-1, 1])
    if (d <= c || d > 27) continue
    if (kind !== 'similar' && a * d === b * c) continue
    return { form: 'decide', a, b, c, d, kind }
  }
}

function triangleItem(rng: Rng, turned: boolean): SimilarData {
  const [x, y, z] = rng.pick(TRIANGLES)
  const [a, b] = rng.shuffle([x, y]) as [number, number]
  const [given, asked] = rng.sample([0, 1, 2] as const, 2) as [0 | 1 | 2, 0 | 1 | 2]
  return {
    form: 'triangle',
    sides: [a, b, z],
    k: rng.pick(TRIANGLE_FACTORS),
    given,
    asked,
    how: turned ? rng.pick(['mirror', 'turn'] as const) : 'same',
  }
}

function extendedItem(rng: Rng): SimilarData {
  if (rng.chance(0.5)) {
    const stick = rng.pick([1, 1.5, 2])
    const shadow = rng.pick([0.8, 1.2, 1.5, 1.6, 2, 2.5].filter((x) => x !== stick))
    const m = rng.pick(stick === 2 ? [4, 5, 6, 8] : [4, 5, 6, 8, 10])
    return { form: 'shadow', stick, shadow, m }
  }
  const k = rng.pick(RAY_FACTORS)
  const p = k.d === 2 ? 2 * rng.int(1, 4) : rng.int(2, 8)
  return { form: 'rays', p, d: times(p, k) - p, q: rng.int(2, 9) }
}

function generate(level: SimilarLevel, rng: Rng): SimilarData {
  switch (level.stage) {
    case 'decide':
      return decideItem(rng)
    case 'ratio': {
      const [p, q] = rng.pick(RATIO_BASES)
      const g = rng.int(2, q > 6 ? 4 : 6)
      return { form: 'ratio', a: p * g, b: q * g }
    }
    case 'triangle':
      return triangleItem(rng, false)
    case 'turned':
      return triangleItem(rng, true)
    case 'extended':
      return extendedItem(rng)
  }
}

/** The asked length of the number items. */
function lengthOf(d: SimilarData): number {
  switch (d.form) {
    case 'triangle':
      return times(d.sides[d.asked], d.k)
    case 'shadow':
      return d.stick * d.m
    case 'rays':
      return times(d.q, { n: d.p + d.d, d: d.p })
    default:
      return 0
  }
}

/** Two rectangles side by side, sides labelled. */
function rectanglesScene(t: Toolkit, a: number, b: number, c: number, d: number): FigureScene {
  // Landscape: the long side at the bottom.
  return sideBySide(rectangle(0, 0, b, a), rectangle(0, 0, d, c), (p, q) => [
    {
      kind: 'polygon',
      points: p,
      fill: true,
      tone: 'a',
      sideLabels: [label(t, b, 'cm'), label(t, a, 'cm'), null, null],
      rightAngles: [0, 1, 2, 3],
    },
    {
      kind: 'polygon',
      points: q,
      tone: 'b',
      sideLabels: [label(t, d, 'cm'), label(t, c, 'cm'), null, null],
      rightAngles: [0, 1, 2, 3],
    },
  ])
}

function rectangleScene(t: Toolkit, a: number, b: number): FigureScene {
  const scale = Math.min(1, 24 / b)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: rectangle(0, 0, b * scale, a * scale),
        fill: true,
        tone: 'a',
        sideLabels: [label(t, b, 'cm'), label(t, a, 'cm'), null, null],
        rightAngles: [0, 1, 2, 3],
      },
    ],
  }
}

function triangleScene(
  t: Toolkit,
  d: Extract<SimilarData, { form: 'triangle' }>,
  showAll: boolean,
): FigureScene {
  const [a, b, c] = d.sides
  const corners = triangleCorners(a, b, c)
  const kv = kValue(d.k)
  const scaled = corners.map(([x, y]) => [x * kv, y * kv] as [number, number])
  const image = d.how === 'same' ? scaled : transform(scaled, d.how)
  const original: (string | null)[] = [null, null, null]
  const imageLabels: (string | null)[] = [null, null, null]
  for (const i of [0, 1, 2] as const) {
    original[POLYGON_SIDE[i]] = label(t, d.sides[i], 'cm')
    if (showAll) imageLabels[POLYGON_SIDE[i]] = label(t, times(d.sides[i], d.k), 'cm')
  }
  if (!showAll) {
    imageLabels[POLYGON_SIDE[d.given]] = label(t, times(d.sides[d.given], d.k), 'cm')
    imageLabels[POLYGON_SIDE[d.asked]] = '?'
  }
  return sideBySide(corners, image, (p, q): FigureItem[] => [
    {
      kind: 'polygon',
      points: p,
      fill: true,
      tone: 'a',
      sideLabels: original,
      vertexLabels: ['A', 'B', 'C'],
      angleLabels: ['α', 'β', null],
    },
    {
      kind: 'polygon',
      points: q,
      tone: 'b',
      sideLabels: imageLabels,
      vertexLabels: ['A′', 'B′', 'C′'],
      angleLabels: ['α', 'β', null],
    },
  ])
}

function shadowScene(
  t: Toolkit,
  d: Extract<SimilarData, { form: 'shadow' }>,
  answer: string,
): FigureScene {
  const tri = (h: number, s: number): [number, number][] => [
    [0, 0],
    [s, 0],
    [0, h],
  ]
  return sideBySide(tri(d.stick, d.shadow), tri(d.stick * d.m, d.shadow * d.m), (p, q) => [
    {
      kind: 'polygon',
      points: p,
      fill: true,
      tone: 'a',
      sideLabels: [label(t, d.shadow, 'm'), null, label(t, d.stick, 'm')],
      rightAngles: [0],
    },
    {
      kind: 'polygon',
      points: q,
      tone: 'b',
      sideLabels: [label(t, times(d.shadow, { n: d.m, d: 1 }), 'm'), null, answer],
      rightAngles: [0],
    },
  ])
}

function raysScene(
  t: Toolkit,
  d: Extract<SimilarData, { form: 'rays' }>,
  answer: string,
): FigureScene {
  const total = d.p + d.d
  const u = Math.min(2, 24 / total)
  const angle = (35 * Math.PI) / 180
  const r = (x: number) => Math.round(x * 100) / 100
  const onRay2 = (s: number): [number, number] => [
    r(s * u * Math.cos(angle)),
    r(s * u * Math.sin(angle)),
  ]
  const Z: [number, number] = [0, 0]
  const A: [number, number] = [r(d.p * u), 0]
  const A2: [number, number] = [r(total * u), 0]
  const B = onRay2(0.8 * d.p)
  const B2 = onRay2((0.8 * d.p * total) / d.p)
  return {
    type: 'figure',
    items: [
      { kind: 'segment', from: Z, to: A, label: label(t, d.p, 'cm') },
      { kind: 'segment', from: A, to: A2, label: label(t, d.d, 'cm') },
      { kind: 'segment', from: Z, to: B },
      { kind: 'segment', from: B, to: B2 },
      { kind: 'segment', from: A, to: B, label: label(t, d.q, 'cm'), tone: 'a' },
      { kind: 'segment', from: A2, to: B2, label: answer, tone: 'b' },
      { kind: 'point', at: Z, label: 'Z' },
      { kind: 'point', at: A, label: 'A' },
      { kind: 'point', at: A2, label: 'A′' },
      { kind: 'point', at: B, label: 'B' },
      { kind: 'point', at: B2, label: 'B′' },
    ],
  }
}

/** The number a student finds by matching sides by their place on the page. */
function wrongPair(d: Extract<SimilarData, { form: 'triangle' }>): Rational | undefined {
  if (d.how === 'same') return undefined
  const image = R.mul(len(d.sides[d.given]), factorOf(d.k))
  const wrong = R.div(
    R.mul(len(d.sides[SAME_PLACE[d.asked]]), image),
    len(d.sides[SAME_PLACE[d.given]]),
  )
  return typable(wrong) ? wrong : undefined
}

export const similarGenerator = defineGenerator({
  id: 'geo.similar.basic',
  skill: 'geo.similar',
  levels: LEVELS,
  generate: (level, rng): SimilarData => generate(level, rng),
  check(d, level) {
    const problems: string[] = []
    const forms: Record<Stage, readonly SimilarData['form'][]> = {
      decide: ['decide'],
      ratio: ['ratio'],
      triangle: ['triangle'],
      turned: ['triangle'],
      extended: ['shadow', 'rays'],
    }
    if (!forms[level.stage].includes(d.form)) problems.push('item form not of this level')
    switch (d.form) {
      case 'decide':
        if (d.a >= d.b || d.c >= d.d) problems.push('no squares, short side first')
        if ((d.a * d.d === d.b * d.c) !== (d.kind === 'similar')) problems.push('kind is wrong')
        break
      case 'ratio':
        if (d.a >= d.b || gcd(d.a, d.b) < 2) problems.push('short side first, reducible')
        break
      case 'triangle': {
        const [a, b, c] = d.sides
        if (a === b || b === c || a === c) problems.push('scalene triangles only')
        if (a + b <= c || b + c <= a || a + c <= b) problems.push('not a triangle')
        if (d.given === d.asked) problems.push('given and asked differ')
        if ((d.how === 'same') !== (level.stage === 'triangle')) problems.push('turned or not')
        if (!d.sides.every((s) => oneDecimal(times(s, d.k)))) problems.push('one decimal')
        break
      }
      case 'shadow':
        if (d.stick * d.m > 20) problems.push('tree up to 20 m')
        if (d.stick === d.shadow) problems.push('stick and shadow differ')
        if (!oneDecimal(d.shadow * d.m)) problems.push('one decimal')
        break
      case 'rays':
        if (!oneDecimal(lengthOf(d)) || d.d <= 0) problems.push('one decimal')
        break
    }
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'decide':
        return { kind: 'choice', count: 2, correct: d.kind === 'similar' ? 0 : 1 }
      case 'ratio':
        return { kind: 'fraction', value: rat(d.a, d.b), reduced: true, mixed: 'forbid' }
      default:
        return { kind: 'number', value: len(lengthOf(d)) }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'decide':
        return d.kind === 'similar'
          ? []
          : [{ tag: 'geo.similar.one-ratio', answer: { kind: 'choice', index: 0 } }]
      case 'ratio':
        return []
      case 'triangle': {
        const p = d.sides[d.given]
        const added = d.sides[d.asked] + (times(p, d.k) - p)
        const wrong = wrongPair(d)
        return distinctBugs(numberValue(len(lengthOf(d))), [
          added > 0 ? { tag: 'geo.similar.added', answer: numberValue(len(added)) } : undefined,
          wrong && R.sign(wrong) > 0
            ? { tag: 'geo.similar.wrong-pair', answer: numberValue(wrong) }
            : undefined,
        ])
      }
      case 'shadow': {
        const added = d.stick + (d.shadow * d.m - d.shadow)
        return distinctBugs(numberValue(len(lengthOf(d))), [
          { tag: 'geo.similar.added', answer: numberValue(len(Math.round(added * 10) / 10)) },
        ])
      }
      case 'rays':
        return distinctBugs(numberValue(len(lengthOf(d))), [
          { tag: 'geo.similar.added', answer: numberValue(len(d.q + d.d)) },
        ])
    }
  },
  render(d, t) {
    const number = { kind: 'number', keypad: 'decimal' } as const
    switch (d.form) {
      case 'decide':
        return {
          ...t.say('geo.similar.prompt.decide', { a: d.a, b: d.b, c: d.c, d: d.d }),
          scenes: [rectanglesScene(t, d.a, d.b, d.c, d.d)],
          input: {
            kind: 'choice',
            options: [t.msg('geo.similar.option.similar'), t.msg('geo.similar.option.not')],
          },
        }
      case 'ratio':
        return {
          ...t.say('geo.similar.prompt.ratio', { a: d.a, b: d.b }),
          scenes: [rectangleScene(t, d.a, d.b)],
          input: { kind: 'fraction' },
        }
      case 'triangle':
        return {
          ...t.say('geo.similar.prompt.triangle', { how: d.how }),
          scenes: [triangleScene(t, d, false)],
          input: { ...number, unit: { text: unitText(t, 'cm') } },
        }
      case 'shadow':
        return {
          ...t.say('geo.similar.prompt.shadow', {
            s: d.stick,
            sh: d.shadow,
            S: Math.round(d.shadow * d.m * 10) / 10,
          }),
          scenes: [shadowScene(t, d, '?')],
          input: { ...number, unit: { text: unitText(t, 'm') } },
        }
      case 'rays':
        return {
          ...t.say('geo.similar.prompt.rays'),
          scenes: [raysScene(t, d, '?')],
          input: { ...number, unit: { text: unitText(t, 'cm') } },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'decide': {
        const reduce = (p: number, q: number): Step => {
          const step = t.say('geo.similar.step.ratio', {
            a: p,
            b: q,
            eq: gcd(p, q) > 1 ? E.eq(fracExpr(p, q), reducedExpr(p, q)) : fracExpr(p, q),
          })
          return gcd(p, q) > 1
            ? {
                ...step,
                uses: 'frac.reduce',
                sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: { n: p, d: q } },
              }
            : step
        }
        const similar = d.kind === 'similar'
        return [
          t.say('geo.similar.step.ratio-rule'),
          reduce(d.a, d.b),
          reduce(d.c, d.d),
          similar
            ? t.say('geo.similar.step.similar', { k: d.c / d.a })
            : t.say('geo.similar.step.not-similar', { a: d.a, c: d.c, b: d.b, d: d.d }),
        ]
      }
      case 'ratio': {
        const g = gcd(d.a, d.b)
        const p = d.a / g
        const q = d.b / g
        // A similar format: another multiple of p × q.
        const m = g === 2 ? 3 : 2
        return [
          t.say('geo.similar.step.ratio-write', {
            eq: E.eq(E.divide(n(d.a), n(d.b)), fracExpr(d.a, d.b)),
          }),
          {
            ...t.say('geo.similar.step.ratio-reduce', {
              g,
              eq: E.eq(fracExpr(d.a, d.b), fracExpr(p, q)),
            }),
            uses: 'frac.reduce',
            sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: { n: d.a, d: d.b } },
          },
          t.say('geo.similar.step.ratio-similar', { f: fracExpr(p, q), c: p * m, d: q * m }),
        ]
      }
      case 'triangle': {
        const p = d.sides[d.given]
        const q = d.sides[d.asked]
        return [
          {
            ...t.say('geo.similar.step.match', {
              how: d.how,
              s1: SIDE_NAMES[d.given],
              t1: IMAGE_NAMES[d.given],
              s2: SIDE_NAMES[d.asked],
              t2: IMAGE_NAMES[d.asked],
            }),
          },
          t.say('geo.similar.step.factor', {
            eq: E.eq(E.divide(n(times(p, d.k)), n(p)), kExpr(d.k)),
          }),
          {
            ...t.say('geo.similar.step.side', {
              side: IMAGE_NAMES[d.asked],
              eq: E.eq(E.mul(n(q), kExpr(d.k)), n(lengthOf(d))),
            }),
            scene: triangleScene(t, d, true),
          },
        ]
      }
      case 'shadow': {
        const S = Math.round(d.shadow * d.m * 10) / 10
        return [
          t.say('geo.similar.step.shadow'),
          t.say('geo.similar.step.factor', { eq: E.eq(E.divide(n(S), n(d.shadow)), n(d.m)) }),
          {
            ...t.say('geo.similar.step.tree', {
              eq: E.eq(E.mul(n(d.stick), n(d.m)), n(lengthOf(d))),
            }),
            scene: shadowScene(t, d, label(t, lengthOf(d), 'm')),
          },
        ]
      }
      case 'rays': {
        const total = d.p + d.d
        const k = rat(total, d.p)
        return [
          t.say('geo.similar.step.rays'),
          t.say('geo.similar.step.rays-total', { eq: E.eq(E.add(n(d.p), n(d.d)), n(total)) }),
          t.say('geo.similar.step.factor', { eq: E.eq(E.divide(n(total), n(d.p)), E.num(k)) }),
          {
            ...t.say('geo.similar.step.side', {
              side: 'A′B′',
              eq: E.eq(E.mul(n(d.q), E.num(k)), n(lengthOf(d))),
            }),
            scene: raysScene(t, d, label(t, lengthOf(d), 'cm')),
          },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'decide':
        return [t.say('geo.similar.hint.both'), t.say('geo.similar.hint.ratio')]
      case 'ratio':
        return [t.say('geo.similar.hint.ratio-write'), t.say('geo.similar.hint.reduce')]
      case 'triangle':
        return [
          t.say('geo.similar.hint.match'),
          t.say('geo.similar.hint.factor', {
            s1: SIDE_NAMES[d.given],
            t1: IMAGE_NAMES[d.given],
          }),
        ]
      case 'shadow':
        return [t.say('geo.similar.hint.shadow'), t.say('geo.similar.hint.shadow-factor')]
      case 'rays':
        return [t.say('geo.similar.hint.rays'), t.say('geo.similar.hint.rays-total')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.similar.one-ratio':
        return t.say('geo.similar.feedback.one-ratio')
      case 'geo.similar.added':
        return t.say('geo.similar.feedback.added')
      case 'geo.similar.wrong-pair':
        return d.form === 'triangle'
          ? t.say('geo.similar.feedback.wrong-pair', {
              s: SIDE_NAMES[d.asked],
              t: IMAGE_NAMES[d.asked],
            })
          : undefined
    }
    return undefined
  },
})
