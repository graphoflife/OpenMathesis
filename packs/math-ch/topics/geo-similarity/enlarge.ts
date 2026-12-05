/**
 * geo.enlarge (theory.md sections 3, 4 and 6), one level per stage:
 * 0 a rectangle or right triangle on squared paper enlarged by 2 or 3, one
 *   side of the image given, the other asked;
 * 1 a rectangle reduced by 1/2, 1/3 or 1/4, a side of the image asked;
 * 2 the factor k from an original length and its image (also 1.5, 0.5, 0.25);
 * 3 which of four figures A–D is an enlargement (the others: the same amount
 *   added to both sides, stretched in one direction only);
 * 4 an angle of the image, or the area of the image (k²).
 */
import { E, R, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Step,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, numberValue } from '../../src/lib.ts'
import {
  type Factor,
  factorOf,
  label,
  len,
  oneDecimal,
  rectangle,
  sideBySide,
  times,
  typable,
  unitText,
} from './figures.ts'

/** The four candidates of the "which is an enlargement?" item. */
export type Candidate = 'right' | 'added' | 'wide' | 'tall'

export type EnlargeData =
  /** a horizontal, b vertical side (cm); the image's side `given` is shown, the other asked. */
  | {
      readonly form: 'grid'
      readonly shape: 'rect' | 'tri'
      readonly a: number
      readonly b: number
      readonly k: number
      readonly given: 'a' | 'b'
    }
  /** Rectangle a × b reduced with the factor 1/n; the image's side `asked` is asked. */
  | {
      readonly form: 'reduce'
      readonly a: number
      readonly b: number
      readonly n: number
      readonly asked: 'a' | 'b'
    }
  /** Original length `from` (cm) and its image from · k: k asked. */
  | { readonly form: 'factor'; readonly from: number; readonly k: Factor }
  /** An angle alpha (degrees) of a triangle enlarged by k. */
  | { readonly form: 'angle'; readonly alpha: number; readonly k: Factor }
  /** A figure of area `area` (cm²) enlarged or reduced by k. */
  | { readonly form: 'area'; readonly area: number; readonly k: Factor }
  /** Rectangle a × b squares; candidates A–D in `order`, enlarged by 2. */
  | {
      readonly form: 'choose'
      readonly a: number
      readonly b: number
      readonly order: readonly Candidate[]
    }

type Stage = 'grid' | 'reduce' | 'factor' | 'choose' | 'angle-area'

interface EnlargeLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly EnlargeLevel[] = [
  {
    b: -1.2,
    stage: 'grid',
    names: localized(
      'Auf Karopapier vergrössern',
      'Agrandir sur papier quadrillé',
      'Ingrandire su carta quadrettata',
      'Enlarging on squared paper',
      'Engrondir sin palpiri quadrettà',
    ),
  },
  {
    b: -0.6,
    stage: 'reduce',
    names: localized('Verkleinern', 'Réduire', 'Ridurre', 'Reducing', 'Empitschnir'),
  },
  {
    b: 0,
    stage: 'factor',
    names: localized(
      'Streckfaktor bestimmen',
      'Trouver le rapport d’agrandissement',
      'Trovare il rapporto di similitudine',
      'Finding the scale factor',
      'Chattar il factur d’engrondiment',
    ),
  },
  {
    b: 0.5,
    stage: 'choose',
    names: localized(
      'Vergrösserung erkennen',
      'Reconnaître un agrandissement',
      'Riconoscere un ingrandimento',
      'Recognising an enlargement',
      'Renconuscher in engrondiment',
    ),
  },
  {
    b: 1.2,
    stage: 'angle-area',
    names: localized(
      'Winkel und Flächen im Bild',
      'Angles et aires de l’image',
      'Angoli e aree dell’immagine',
      'Angles and areas of the image',
      'Anguls e surfatschas dal maletg',
    ),
  },
]

const FACTORS: readonly Factor[] = [
  { n: 2, d: 1 },
  { n: 3, d: 1 },
  { n: 4, d: 1 },
  { n: 3, d: 2 },
  { n: 5, d: 2 },
  { n: 1, d: 2 },
  { n: 1, d: 4 },
]

const AREA_FACTORS: readonly Factor[] = [
  { n: 2, d: 1 },
  { n: 3, d: 1 },
  { n: 4, d: 1 },
  { n: 3, d: 2 },
  { n: 1, d: 2 },
]

const ANGLE_FACTORS: readonly Factor[] = [
  { n: 2, d: 1 },
  { n: 3, d: 1 },
  { n: 3, d: 2 },
  { n: 5, d: 2 },
]

const CANDIDATES: readonly Candidate[] = ['right', 'added', 'wide', 'tall']
const LETTERS = ['A', 'B', 'C', 'D'] as const

const n = (x: number) => E.num(len(x))
const kExpr = (k: Factor) => E.num(factorOf(k))
const kValue = (k: Factor) => R.toNumber(factorOf(k))

function twoDifferent(rng: Rng, min: number, max: number): [number, number] {
  const [a, b] = rng.sample(
    Array.from({ length: max - min + 1 }, (_, i) => min + i),
    2,
  ) as [number, number]
  return [a, b]
}

function generate(level: EnlargeLevel, rng: Rng): EnlargeData {
  switch (level.stage) {
    case 'grid': {
      const [a, b] = twoDifferent(rng, 1, 5)
      return {
        form: 'grid',
        shape: rng.chance(0.5) ? 'rect' : 'tri',
        a,
        b,
        k: rng.pick([2, 3]),
        given: rng.chance(0.5) ? 'a' : 'b',
      }
    }
    case 'reduce': {
      const div = rng.pick([2, 3, 4])
      const [p, q] = twoDifferent(rng, 1, div === 4 ? 4 : 5)
      return { form: 'reduce', a: p * div, b: q * div, n: div, asked: rng.chance(0.5) ? 'a' : 'b' }
    }
    case 'factor': {
      const k = rng.pick(FACTORS)
      // from · k with one decimal at most: even lengths for k = 1/4.
      // The image at most 40 cm.
      const step = k.d === 4 ? 2 : 1
      const max = Math.min(12, Math.floor(40 / kValue(k)))
      const from = step * rng.int(Math.ceil(2 / step), Math.floor(max / step))
      return { form: 'factor', from, k }
    }
    case 'choose': {
      const [a, b] = twoDifferent(rng, 1, 3)
      return { form: 'choose', a, b, order: rng.shuffle(CANDIDATES) }
    }
    case 'angle-area': {
      if (rng.chance(0.5)) {
        const k = rng.pick(ANGLE_FACTORS)
        // k · alpha below 180°, so the scaled angle is still an angle of a triangle.
        const top = Math.min(85, Math.floor(175 / kValue(k) / 5) * 5)
        return { form: 'angle', alpha: 5 * rng.int(4, top / 5), k }
      }
      const k = rng.pick(AREA_FACTORS)
      const area = k.d === 1 ? rng.int(2, 20) : 4 * rng.int(1, 10)
      return { form: 'area', area, k }
    }
  }
}

function answerOf(d: EnlargeData): number {
  switch (d.form) {
    case 'grid':
      return d.k * (d.given === 'a' ? d.b : d.a)
    case 'reduce':
      return (d.asked === 'a' ? d.a : d.b) / d.n
    case 'factor':
      return kValue(d.k)
    case 'angle':
      return d.alpha
    case 'area':
      return times(times(d.area, d.k), d.k)
    case 'choose':
      return d.order.indexOf('right')
  }
}

/** The four rectangles of the choice item, as width and height in squares. */
function candidateSize(c: Candidate, a: number, b: number): [number, number] {
  switch (c) {
    case 'right':
      return [2 * a, 2 * b]
    case 'added':
      return [2 * a, b + a]
    case 'wide':
      return [2 * a, b]
    case 'tall':
      return [a, 2 * b]
  }
}

/** Polygon of the grid item: rectangle or right triangle with legs a (bottom) and b. */
function gridShape(
  shape: 'rect' | 'tri',
  x: number,
  y: number,
  a: number,
  b: number,
  labels: { a: string | null; b: string | null },
  tone: 'a' | 'b',
): FigureItem {
  if (shape === 'rect') {
    return {
      kind: 'polygon',
      points: rectangle(x, y, a, b),
      fill: tone === 'a',
      tone,
      sideLabels: [labels.a, labels.b, null, null],
      rightAngles: [0, 1, 2, 3],
    }
  }
  return {
    kind: 'polygon',
    points: [
      [x, y],
      [x + a, y],
      [x, y + b],
    ],
    fill: tone === 'a',
    tone,
    sideLabels: [labels.a, null, labels.b],
    rightAngles: [0],
  }
}

function gridScene(
  t: Toolkit,
  shape: 'rect' | 'tri',
  a: number,
  b: number,
  a2: number,
  b2: number,
  imageLabels: { a: string | null; b: string | null },
): FigureScene {
  const gap = 3
  return {
    type: 'figure',
    grid: { width: a + a2 + gap + 2, height: Math.max(b, b2) + 2 },
    items: [
      gridShape(shape, 1, 1, a, b, { a: label(t, a, 'cm'), b: label(t, b, 'cm') }, 'a'),
      gridShape(shape, a + 1 + gap, 1, a2, b2, imageLabels, 'b'),
    ],
  }
}

/** Original and image as a table (theory.md section 4). */
function lengthTable(t: Toolkit, original: number[], image: (number | string)[]): TableScene {
  return {
    type: 'table',
    rows: [
      [t.msg('geo.similarity.original'), ...original],
      [t.msg('geo.similarity.image'), ...image],
    ],
    firstColumnHeader: true,
  }
}

function chooseScene(t: Toolkit, d: { a: number; b: number; order: readonly Candidate[] }) {
  const items: FigureItem[] = [
    {
      kind: 'polygon',
      points: rectangle(1, 9, d.a, d.b),
      fill: true,
      tone: 'a',
      sideLabels: [null, null, t.msg('geo.similarity.original'), null],
    },
  ]
  d.order.forEach((c, i) => {
    const [w, h] = candidateSize(c, d.a, d.b)
    items.push({
      kind: 'polygon',
      points: rectangle(7 + (i % 2) * 8, i < 2 ? 9 : 1, w, h),
      tone: 'b',
      sideLabels: [null, null, LETTERS[i]!, null],
    })
  })
  return { type: 'figure', grid: { width: 22, height: 16 }, items } satisfies FigureScene
}

/** A triangle with the angle alpha at A, and its image enlarged by k. */
function angleScene(alpha: number, k: Factor, first: string, second: string): FigureScene {
  const rad = (alpha * Math.PI) / 180
  const corners: [number, number][] = [
    [0, 0],
    [4, 0],
    [3 * Math.cos(rad), 3 * Math.sin(rad)],
  ]
  const kv = kValue(k)
  return sideBySide(
    corners,
    corners.map(([x, y]) => [x * kv, y * kv]),
    (p, q) => [
      { kind: 'polygon', points: p, fill: true, tone: 'a', angleLabels: [first, null, null] },
      { kind: 'polygon', points: q, tone: 'b', angleLabels: [second, null, null] },
    ],
  )
}

/** A square of 2 × 2 squares and its enlargement as k × k copies (whole k only). */
export function copiesScene(k: number): FigureScene {
  const items: FigureItem[] = [
    { kind: 'polygon', points: rectangle(1, 1, 2, 2), fill: true, tone: 'a' },
  ]
  for (let i = 0; i < k; i++)
    for (let j = 0; j < k; j++)
      items.push({ kind: 'polygon', points: rectangle(5 + 2 * i, 1 + 2 * j, 2, 2), tone: 'b' })
  return { type: 'figure', grid: { width: 6 + 2 * k, height: 2 + 2 * k }, items }
}

/** Two segments: the original length and its image, drawn to scale. */
function segmentsScene(t: Toolkit, from: number, to: number): FigureScene {
  const scale = Math.min(2, 24 / Math.max(from, to))
  const r = (x: number) => Math.round(x * scale * 100) / 100
  return {
    type: 'figure',
    items: [
      { kind: 'segment', from: [0, 3], to: [r(from), 3], label: label(t, from, 'cm'), tone: 'a' },
      { kind: 'segment', from: [0, 0], to: [r(to), 0], label: label(t, to, 'cm'), tone: 'b' },
    ],
  }
}

const cm = (t: Toolkit) => ({ text: unitText(t, 'cm') })

export const enlargeGenerator = defineGenerator({
  id: 'geo.enlarge.basic',
  skill: 'geo.enlarge',
  levels: LEVELS,
  generate: (level, rng): EnlargeData => generate(level, rng),
  check(d, level) {
    const problems: string[] = []
    const forms: Record<Stage, readonly EnlargeData['form'][]> = {
      grid: ['grid'],
      reduce: ['reduce'],
      factor: ['factor'],
      choose: ['choose'],
      'angle-area': ['angle', 'area'],
    }
    if (!forms[level.stage].includes(d.form)) problems.push('item form not of this level')
    switch (d.form) {
      case 'grid':
        if (d.a === d.b) problems.push('sides must differ (the added mistake would be right)')
        if (![2, 3].includes(d.k)) problems.push('factor 2 or 3')
        if (Math.max(d.a, d.b) > 5) problems.push('sides up to 5')
        break
      case 'reduce':
        if (d.a % d.n !== 0 || d.b % d.n !== 0) problems.push('sides must be multiples of n')
        if (d.a === d.b) problems.push('no square')
        break
      case 'factor': {
        const to = times(d.from, d.k)
        if (!oneDecimal(to) || to > 40) problems.push('image length with one decimal, up to 40')
        if (d.k.n === d.k.d) problems.push('k = 1')
        break
      }
      case 'angle':
        if (d.alpha * kValue(d.k) >= 180) problems.push('scaled angle must stay below 180°')
        if (d.alpha < 20 || d.alpha > 85) problems.push('angle from 20° to 85°')
        break
      case 'area':
        if (!oneDecimal(answerOf(d))) problems.push('image area with one decimal')
        break
      case 'choose':
        if (d.a === d.b || new Set(d.order).size !== 4) problems.push('four different candidates')
        break
    }
    return problems
  },
  answer(d) {
    if (d.form === 'choose') return { kind: 'choice', count: 4, correct: answerOf(d) }
    return { kind: 'number', value: len(answerOf(d)) }
  },
  bugs(d) {
    if (d.form === 'choose') {
      return [
        { tag: 'geo.enlarge.added', answer: { kind: 'choice', index: d.order.indexOf('added') } },
      ]
    }
    const correct = numberValue(len(answerOf(d)))
    switch (d.form) {
      case 'grid': {
        const [x, y] = d.given === 'a' ? [d.b, d.a] : [d.a, d.b]
        return distinctBugs(correct, [
          { tag: 'geo.enlarge.added', answer: numberValue(x + (d.k * y - y)) },
        ])
      }
      case 'reduce':
        return distinctBugs(correct, [
          {
            tag: 'geo.enlarge.reduce-multiplied',
            answer: numberValue((d.asked === 'a' ? d.a : d.b) * d.n),
          },
        ])
      case 'factor': {
        const inverted = R.inv(factorOf(d.k))
        return distinctBugs(correct, [
          typable(inverted)
            ? { tag: 'geo.enlarge.factor-inverted', answer: numberValue(inverted) }
            : undefined,
        ])
      }
      case 'angle': {
        const scaled = R.mul(len(d.alpha), factorOf(d.k))
        return distinctBugs(correct, [
          R.toNumber(scaled) < 180
            ? { tag: 'geo.enlarge.angle-scaled', answer: numberValue(scaled) }
            : undefined,
        ])
      }
      case 'area':
        return distinctBugs(correct, [
          { tag: 'geo.enlarge.area-k', answer: numberValue(times(d.area, d.k)) },
        ])
    }
  },
  render(d, t) {
    const number = { kind: 'number', keypad: 'decimal' } as const
    switch (d.form) {
      case 'grid': {
        const a2 = d.k * d.a
        const b2 = d.k * d.b
        const imageLabels =
          d.given === 'a' ? { a: label(t, a2, 'cm'), b: '?' } : { a: '?', b: label(t, b2, 'cm') }
        return {
          ...t.say('geo.enlarge.prompt.grid', { k: d.k }),
          scenes: [gridScene(t, d.shape, d.a, d.b, a2, b2, imageLabels)],
          input: { ...number, unit: cm(t) },
        }
      }
      case 'reduce': {
        const a2 = d.a / d.n
        const b2 = d.b / d.n
        return {
          ...t.say('geo.enlarge.prompt.reduce', { k: fracExpr(1, d.n) }),
          scenes: [
            gridScene(t, 'rect', d.a, d.b, a2, b2, {
              a: d.asked === 'a' ? '?' : null,
              b: d.asked === 'b' ? '?' : null,
            }),
          ],
          input: { ...number, unit: cm(t) },
        }
      }
      case 'factor': {
        const to = times(d.from, d.k)
        return {
          ...t.say('geo.enlarge.prompt.factor', { a: d.from, b: to }),
          scenes: [segmentsScene(t, d.from, to)],
          input: { ...number, before: '$k =$' },
        }
      }
      case 'angle':
        return {
          ...t.say('geo.enlarge.prompt.angle', { k: kExpr(d.k), alpha: d.alpha }),
          scenes: [angleScene(d.alpha, d.k, label(t, d.alpha, 'deg'), '?')],
          input: { ...number, unit: { text: unitText(t, 'deg') } },
        }
      case 'area':
        return {
          ...t.say('geo.enlarge.prompt.area', {
            A: d.area,
            k: kExpr(d.k),
            dir: d.k.n > d.k.d ? 'up' : 'down',
          }),
          input: { ...number, unit: { text: unitText(t, 'cm2') } },
        }
      case 'choose':
        return {
          ...t.say('geo.enlarge.prompt.choose'),
          scenes: [chooseScene(t, d)],
          input: { kind: 'choice', options: [...LETTERS] },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'grid': {
        const [x, y] = d.given === 'a' ? [d.b, d.a] : [d.a, d.b]
        return [
          {
            ...t.say('geo.enlarge.step.times', { k: d.k }),
            scene: lengthTable(t, [y, x], [d.k * y, '?']),
          },
          t.say('geo.enlarge.step.check', { eq: E.eq(E.mul(n(y), n(d.k)), n(d.k * y)) }),
          t.say('geo.enlarge.step.side', {
            eq: E.eq(E.mul(n(x), n(d.k)), n(d.k * x)),
            r: d.k * x,
          }),
        ]
      }
      case 'reduce': {
        const x = d.asked === 'a' ? d.a : d.b
        return [
          t.say('geo.enlarge.step.reduce', { k: fracExpr(1, d.n), n: d.n }),
          t.say('geo.enlarge.step.side', {
            eq: E.eq(E.divide(n(x), n(d.n)), n(x / d.n)),
            r: x / d.n,
          }),
        ]
      }
      case 'factor': {
        const to = times(d.from, d.k)
        return [
          t.say('geo.enlarge.step.factor-rule'),
          t.say('geo.enlarge.step.factor', { eq: E.eq(E.divide(n(to), n(d.from)), kExpr(d.k)) }),
          t.say('geo.enlarge.step.factor-check', {
            dir: d.k.n > d.k.d ? 'up' : 'down',
            k: kExpr(d.k),
          }),
        ]
      }
      case 'angle':
        return [
          {
            ...t.say('geo.enlarge.step.angle'),
            scene: angleScene(d.alpha, d.k, label(t, d.alpha, 'deg'), label(t, d.alpha, 'deg')),
          },
          t.say('geo.enlarge.step.angle-result', { alpha: d.alpha }),
        ]
      case 'area': {
        const k2 = R.mul(factorOf(d.k), factorOf(d.k))
        const whole = d.k.d === 1
        const first = {
          ...t.say('geo.enlarge.step.area-k2', {
            k: kExpr(d.k),
            eq: E.eq(E.mul(kExpr(d.k), kExpr(d.k)), E.num(k2)),
          }),
          ...(whole ? { scene: copiesScene(d.k.n) } : {}),
        }
        return [
          first,
          t.say('geo.enlarge.step.area', {
            eq: E.eq(E.mul(n(d.area), E.num(k2)), n(answerOf(d))),
            r: answerOf(d),
          }),
        ]
      }
      case 'choose': {
        const right = LETTERS[d.order.indexOf('right')]!
        const added = LETTERS[d.order.indexOf('added')]!
        return [
          t.say('geo.enlarge.step.choose-rule'),
          t.say('geo.enlarge.step.choose-right', {
            L: right,
            a: d.a,
            b: d.b,
            a2: 2 * d.a,
            b2: 2 * d.b,
          }),
          t.say('geo.enlarge.step.choose-added', {
            L: added,
            a2: 2 * d.a,
            b2: d.a + d.b,
            s: d.a,
          }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'grid':
        return [
          t.say('geo.enlarge.hint.times'),
          t.say('geo.enlarge.hint.side', { x: d.given === 'a' ? d.b : d.a, k: d.k }),
        ]
      case 'reduce':
        return [
          t.say('geo.enlarge.hint.shorter'),
          t.say('geo.enlarge.hint.divide', { x: d.asked === 'a' ? d.a : d.b, n: d.n }),
        ]
      case 'factor':
        return [
          t.say('geo.enlarge.hint.factor'),
          t.say('geo.enlarge.hint.factor-calc', { a: d.from, b: times(d.from, d.k) }),
        ]
      case 'angle':
        return [t.say('geo.enlarge.hint.shape'), t.say('geo.enlarge.hint.angle')]
      case 'area':
        return [
          t.say('geo.enlarge.hint.area', { dir: d.k.n > d.k.d ? 'up' : 'down' }),
          t.say('geo.enlarge.hint.area-k2', { k: kExpr(d.k) }),
        ]
      case 'choose':
        return [
          t.say('geo.enlarge.hint.times'),
          t.say('geo.enlarge.hint.choose', { a: d.a, b: d.b }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.enlarge.added':
        return d.form === 'choose'
          ? t.say('geo.enlarge.feedback.added-choice')
          : t.say('geo.enlarge.feedback.added')
      case 'geo.enlarge.reduce-multiplied':
        return d.form === 'reduce'
          ? t.say('geo.enlarge.feedback.reduce-multiplied', { k: fracExpr(1, d.n), n: d.n })
          : undefined
      case 'geo.enlarge.factor-inverted':
        return t.say('geo.enlarge.feedback.factor-inverted')
      case 'geo.enlarge.angle-scaled':
        return t.say('geo.enlarge.feedback.angle-scaled')
      case 'geo.enlarge.area-k':
        return d.form === 'area'
          ? t.say('geo.enlarge.feedback.area-k', {
              k: kExpr(d.k),
              dir: d.k.n > d.k.d ? 'up' : 'down',
            })
          : undefined
    }
    return undefined
  },
})
