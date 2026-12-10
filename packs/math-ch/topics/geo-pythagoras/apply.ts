/**
 * Applications (`geo.pyth.apply`): diagonal of a rectangle; ladder and rectangle side; distance of
 * two points and the converse; height of an isosceles triangle and distances across the axes; all
 * mixed with larger numbers; extended: the space diagonal of a cuboid.
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type PlaneScene,
  type Point,
  type Said,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  chain,
  DECIMAL,
  isRight,
  label,
  LARGE,
  len,
  letter,
  MEDIUM,
  mRoot,
  mx,
  named,
  num,
  pythSteps,
  Q,
  r1,
  round2,
  sharedFeedback,
  SMALL,
  sq,
  squareOf,
  sumSq,
  type Triple,
  tripleUnit,
  type Unit,
} from './common.ts'

/**
 * - rect: rectangle w × h with diagonal d; the diagonal or (side) the height h asked.
 * - ladder: foot distance, height on the wall, ladder length; the height or the length asked.
 * - dist: distance of the points A and B in the plane.
 * - iso: isosceles triangle with base g and legs s; the height h asked.
 * - converse: three sides; is the triangle right-angled?
 * - space: cuboid a × b × c with space diagonal d (extended).
 */
export type ApplyData =
  | {
      readonly form: 'rect'
      readonly w: number
      readonly h: number
      readonly d: number
      readonly unit: Unit
      readonly ask: 'diag' | 'side'
    }
  | {
      readonly form: 'ladder'
      readonly foot: number
      readonly height: number
      readonly len: number
      readonly ask: 'height' | 'len'
    }
  | { readonly form: 'dist'; readonly from: Point; readonly to: Point }
  | {
      readonly form: 'iso'
      readonly base: number
      readonly leg: number
      readonly height: number
      readonly unit: Unit
    }
  | {
      readonly form: 'converse'
      readonly sides: readonly [number, number, number]
      readonly right: boolean
      readonly unit: Unit
    }
  | {
      readonly form: 'space'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly d: number
      readonly unit: Unit
    }

type Family =
  'rect' | 'rect-side' | 'ladder' | 'dist' | 'dist-across' | 'iso' | 'converse' | 'space'

interface ApplyLevel extends LevelDef {
  readonly families: readonly Family[]
  /** Larger and decimal triples. */
  readonly large?: boolean
}

const APPLY_LEVELS: readonly ApplyLevel[] = [
  {
    b: -1.2,
    families: ['rect'],
    names: localized(
      'Diagonale im Rechteck',
      'Diagonale d’un rectangle',
      'Diagonale del rettangolo',
      'Diagonal of a rectangle',
      'Diagonala dal rectangul',
    ),
  },
  {
    b: -0.5,
    families: ['ladder', 'rect-side'],
    names: localized(
      'Leiter an der Wand, Rechteckseite',
      'Échelle contre un mur, côté d’un rectangle',
      'Scala contro il muro, lato del rettangolo',
      'Ladder against a wall, side of a rectangle',
      'Stgala vi da la paraid, vart dal rectangul',
    ),
  },
  {
    b: 0.1,
    families: ['dist', 'converse'],
    names: localized(
      'Abstand im Koordinatensystem, Umkehrung',
      'Distance dans le repère, réciproque',
      'Distanza nel piano cartesiano, teorema inverso',
      'Distance in the coordinate plane, converse',
      'Distanza en il sistem da coordinatas, inversiun',
    ),
  },
  {
    b: 0.7,
    families: ['iso', 'dist-across'],
    names: localized(
      'Höhe im gleichschenkligen Dreieck, Abstand über die Achsen',
      'Hauteur du triangle isocèle, distance à travers les axes',
      'Altezza del triangolo isoscele, distanza attraverso gli assi',
      'Height of an isosceles triangle, distance across the axes',
      'Autezza dal triangel isoscel, distanza sur ils axs',
    ),
  },
  {
    b: 1.3,
    families: ['rect', 'rect-side', 'ladder', 'dist-across', 'iso', 'converse'],
    large: true,
    names: localized(
      'Alles gemischt, grössere Zahlen',
      'Tout mélangé, nombres plus grands',
      'Tutto misto, numeri più grandi',
      'Everything mixed, larger numbers',
      'Tut maschadà, dumbers pli gronds',
    ),
  },
  {
    b: 1.8,
    extended: true,
    families: ['space'],
    names: localized(
      'Raumdiagonale im Quader',
      'Diagonale d’un pavé droit',
      'Diagonale del parallelepipedo',
      'Space diagonal of a cuboid',
      'Diagonala spaziala dal quader',
    ),
  },
]

/** Ladders [foot, height, length] in m: steep, from scaled triples. */
const LADDERS: readonly Triple[] = [
  [0.7, 2.4, 2.5],
  [1.4, 4.8, 5],
  [2.1, 7.2, 7.5],
  [2.8, 9.6, 10],
  [1.5, 3.6, 3.9],
  [2, 4.8, 5.2],
  [2.5, 6, 6.5],
  [1.6, 3, 3.4],
  [2.4, 4.5, 5.1],
  [4, 7.5, 8.5],
  [1.8, 2.4, 3],
  [2.4, 3.2, 4],
]

/** Cuboids [a, b, c, d] with a whole space diagonal d. */
const CUBOIDS: readonly (readonly [number, number, number, number])[] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
  [2, 10, 11, 15],
  [2, 5, 14, 15],
  [8, 9, 12, 17],
  [4, 6, 12, 14],
  [4, 8, 8, 12],
]

/** Steps (dx, dy) of distance items. */
const STEPS: readonly (readonly [number, number])[] = [
  [3, 4],
  [6, 8],
  [5, 12],
  [8, 15],
  [9, 12],
  [12, 16],
]

const PLANE_MAX = 10

function distItem(rng: Rng, across: boolean): ApplyData {
  const pick = rng.pick(across ? STEPS : STEPS.filter((s) => s[1] <= 12))
  const [ax, ay] = rng.chance(0.5) ? [pick[0], pick[1]] : [pick[1], pick[0]]
  const dx = rng.chance(0.5) ? ax : -ax
  const dy = rng.chance(0.5) ? ay : -ay
  const lo = across ? -PLANE_MAX : 0
  const hi = across ? PLANE_MAX : 13
  for (let i = 0; i < 40; i++) {
    const x1 = rng.int(Math.max(lo, lo - dx), Math.min(hi, hi - dx))
    const y1 = rng.int(Math.max(lo, lo - dy), Math.min(hi, hi - dy))
    const from: Point = [x1, y1]
    const to: Point = [x1 + dx, y1 + dy]
    if (!across || crossesAxis(from, to)) return { form: 'dist', from, to }
  }
  return { form: 'dist', from: [-2, -1], to: [1, 3] }
}

/** The two points lie in different quadrants (or one on an axis): the step crosses an axis. */
const crossesAxis = (a: Point, b: Point) => a[0] * b[0] < 0 || a[1] * b[1] < 0

function triplePool(large: boolean): readonly Triple[] {
  return large ? [...LARGE, ...DECIMAL] : SMALL
}

function converseItem(rng: Rng, large: boolean): ApplyData {
  const t = rng.pick(large ? MEDIUM : SMALL)
  const right = rng.chance(0.5)
  let sides: [number, number, number] = [t[0], t[1], t[2]]
  if (!right) {
    const i = rng.int(0, 2)
    const delta = rng.chance(0.5) ? 1 : -1
    sides = sides.map((s, j) => (j === i ? s + delta : s)) as [number, number, number]
  }
  return {
    form: 'converse',
    sides: rng.shuffle(sides) as [number, number, number],
    right,
    unit: 'cm',
  }
}

function isoItem(rng: Rng, large: boolean): ApplyData {
  const t = rng.pick(large ? MEDIUM : SMALL)
  const [half, height] = rng.chance(0.5) ? [t[0], t[1]] : [t[1], t[0]]
  return { form: 'iso', base: 2 * half, leg: t[2], height, unit: rng.pick(['cm', 'm'] as const) }
}

const sorted3 = (s: readonly number[]) => [...s].sort((x, y) => x - y) as [number, number, number]

/** A triangle with these sides, longest at the bottom, scaled to fit. */
function triangleWithSides(sides: readonly [number, number, number]): Point[] {
  const [x, y, z] = sorted3(sides)
  const s = 14 / z
  const cx = (x * x - y * y + z * z) / (2 * z)
  const cy = Math.sqrt(Math.max(0, x * x - cx * cx))
  return [
    [0, 0],
    [round2(z * s), 0],
    [round2(cx * s), round2(cy * s)],
  ]
}

export const applyGenerator = defineGenerator({
  id: 'geo.pyth.apply.basic',
  skill: 'geo.pyth.apply',
  levels: APPLY_LEVELS,
  generate(level, rng): ApplyData {
    const family = rng.pick(level.families)
    const large = level.large ?? false
    switch (family) {
      case 'rect':
      case 'rect-side': {
        const t = rng.pick(triplePool(large))
        const [w, h] = rng.chance(0.5) ? [t[0], t[1]] : [t[1], t[0]]
        return {
          form: 'rect',
          w,
          h,
          d: t[2],
          unit: tripleUnit(rng, t),
          ask: family === 'rect' ? 'diag' : 'side',
        }
      }
      case 'ladder': {
        const [foot, height, len] = rng.pick(LADDERS)
        return { form: 'ladder', foot, height, len, ask: rng.chance(0.7) ? 'height' : 'len' }
      }
      case 'dist':
        return distItem(rng, false)
      case 'dist-across':
        return distItem(rng, true)
      case 'iso':
        return isoItem(rng, large)
      case 'converse':
        return converseItem(rng, large)
      case 'space': {
        const [a, b, c, d] = rng.pick(CUBOIDS)
        const k = rng.pick([1, 1, 2, 10])
        const [x, y, z] = rng.shuffle([a * k, b * k, c * k])
        return { form: 'space', a: x!, b: y!, c: z!, d: d * k, unit: k === 10 ? 'mm' : 'cm' }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const fam = level.families
    const large = level.large ?? false
    const inPool = (p: number, q: number, r: number, pool: readonly Triple[]) =>
      pool.some((t) => t[2] === r && [p, q].sort().join() === [t[0], t[1]].sort().join())
    switch (d.form) {
      case 'rect':
        if (!fam.includes(d.ask === 'diag' ? 'rect' : 'rect-side'))
          problems.push('family not in the level')
        if (!inPool(d.w, d.h, d.d, triplePool(large))) problems.push('triple not in the level')
        break
      case 'ladder':
        if (!fam.includes('ladder')) problems.push('family not in the level')
        if (!LADDERS.some((t) => t[0] === d.foot && t[1] === d.height && t[2] === d.len))
          problems.push('not one of the ladders')
        break
      case 'dist': {
        if (fam.includes('dist-across')) {
          if (!crossesAxis(d.from, d.to)) problems.push('the step must cross an axis')
        } else if (!fam.includes('dist')) problems.push('family not in the level')
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        if (!STEPS.some((s) => (s[0] === dx && s[1] === dy) || (s[0] === dy && s[1] === dx)))
          problems.push('step not from a triple')
        if ([...d.from, ...d.to].some((v) => Math.abs(v) > 13 || !Number.isInteger(v)))
          problems.push('points out of the window')
        break
      }
      case 'iso':
        if (!fam.includes('iso')) problems.push('family not in the level')
        if (!isRight(d.base / 2, d.height, d.leg)) problems.push('not from a triple')
        break
      case 'converse': {
        if (!fam.includes('converse')) problems.push('family not in the level')
        const [x, y, z] = sorted3(d.sides)
        if (isRight(x, y, z) !== d.right) problems.push('right flag does not match')
        if (x + y <= z) problems.push('not a triangle')
        break
      }
      case 'space':
        if (!fam.includes('space')) problems.push('family not in the level')
        if (!R.eq(sumSq(d.a, d.b, d.c), sq(d.d))) problems.push('diagonal not whole')
        break
    }
    return problems
  },
  answer(d) {
    if (d.form === 'converse') return { kind: 'choice', count: 2, correct: d.right ? 0 : 1 }
    return { kind: 'number', value: applyAnswer(d) }
  },
  bugs(d) {
    if (d.form === 'converse') return []
    const correct = numberValue(applyAnswer(d))
    const hypBugs = (p: number, q: number): (BugDef | undefined)[] => [
      { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(p, q)) },
      { tag: 'geo.pyth.hyp.added', answer: numberValue(Q(round2(p + q))) },
      { tag: 'geo.pyth.hyp.doubled', answer: numberValue(Q(round2(2 * p + 2 * q))) },
    ]
    const legBugs = (c: number, b: number): (BugDef | undefined)[] => [
      { tag: 'geo.pyth.leg.added', answer: numberValue(Q(r1(Math.sqrt(c * c + b * b)))) },
      { tag: 'geo.pyth.leg.no-root', answer: numberValue(R.sub(sq(c), sq(b))) },
      { tag: 'geo.pyth.leg.subtracted', answer: numberValue(Q(round2(c - b))) },
    ]
    switch (d.form) {
      case 'rect':
        return distinctBugs(correct, d.ask === 'diag' ? hypBugs(d.w, d.h) : legBugs(d.d, d.w))
      case 'ladder':
        return distinctBugs(
          correct,
          d.ask === 'len' ? hypBugs(d.foot, d.height) : legBugs(d.len, d.foot),
        )
      case 'dist': {
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        return distinctBugs(correct, [
          { tag: 'geo.pyth.apply.taxicab', answer: numberValue(dx + dy) },
          { tag: 'geo.pyth.hyp.no-root', answer: numberValue(dx * dx + dy * dy) },
        ])
      }
      case 'iso': {
        const half = d.base / 2
        return distinctBugs(correct, [
          d.leg > d.base
            ? {
                tag: 'geo.pyth.apply.full-base',
                answer: numberValue(Q(r1(Math.sqrt(d.leg * d.leg - d.base * d.base)))),
              }
            : undefined,
          ...legBugs(d.leg, half),
        ])
      }
      case 'space':
        return distinctBugs(correct, [
          { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(d.a, d.b, d.c)) },
          { tag: 'geo.pyth.hyp.added', answer: numberValue(d.a + d.b + d.c) },
        ])
    }
  },
  render(d, t) {
    const unitOf = (u: Unit) => ({ text: t.msg(`geo.pythagoras.unit.${u}`) })
    switch (d.form) {
      case 'rect':
        return {
          ...t.say(d.ask === 'diag' ? 'geo.pyth.apply.prompt.rect' : 'geo.pyth.apply.prompt.side', {
            w: len(t, d.w, d.unit),
            h: len(t, d.h, d.unit),
            d: len(t, d.d, d.unit),
          }),
          scenes: [rectScene(t, d)],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
      case 'ladder':
        return {
          ...t.say(
            d.ask === 'height'
              ? 'geo.pyth.apply.prompt.ladder'
              : 'geo.pyth.apply.prompt.ladder-len',
            { len: len(t, d.len, 'm'), foot: len(t, d.foot, 'm'), height: len(t, d.height, 'm') },
          ),
          scenes: [ladderScene(t, d)],
          input: { kind: 'number', unit: unitOf('m') },
        }
      case 'dist':
        return {
          ...t.say('geo.pyth.apply.prompt.dist', {
            A: point(t, 'A', d.from),
            B: point(t, 'B', d.to),
          }),
          scenes: [planeScene(d.from, d.to, false)],
          input: { kind: 'number', before: '$\\overline{AB} =$' },
        }
      case 'iso':
        return {
          ...t.say('geo.pyth.apply.prompt.iso', {
            g: len(t, d.base, d.unit),
            s: len(t, d.leg, d.unit),
          }),
          scenes: [isoScene(t, d)],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
      case 'converse': {
        const [x, y, z] = d.sides
        return {
          ...t.say('geo.pyth.apply.prompt.converse', {
            x: len(t, x, d.unit),
            y: len(t, y, d.unit),
            z: len(t, z, d.unit),
          }),
          scenes: [
            {
              type: 'figure',
              items: [
                {
                  kind: 'polygon',
                  points: triangleWithSides(d.sides),
                  sideLabels: sorted3(d.sides)
                    .reverse()
                    .map((s) => label(t, undefined, s, d.unit)),
                },
              ],
            },
          ],
          input: {
            kind: 'choice',
            options: [t.msg('geo.pyth.apply.converse.yes'), t.msg('geo.pyth.apply.converse.no')],
          },
        }
      }
      case 'space':
        return {
          ...t.say('geo.pyth.apply.prompt.space', {
            a: named(t, 'a', d.a, d.unit),
            b: named(t, 'b', d.b, d.unit),
            c: named(t, 'c', d.c, d.unit),
          }),
          scenes: [
            {
              type: 'solid',
              kind: 'cuboid',
              labels: {
                a: label(t, undefined, d.a, d.unit),
                b: label(t, undefined, d.b, d.unit),
                c: label(t, undefined, d.c, d.unit),
              },
            },
          ],
          input: { kind: 'number', unit: unitOf(d.unit) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'rect':
        if (d.ask === 'diag')
          return [
            t.say('geo.pyth.apply.step.rect'),
            ...pythSteps(t, 'd', [d.w, d.h], 'add'),
            t.say('geo.pyth.apply.step.rect-result', { len: len(t, d.d, d.unit) }),
          ]
        return [
          t.say('geo.pyth.apply.step.rect-side'),
          ...pythSteps(t, 'h', [d.d, d.w], 'sub'),
          t.say('geo.pyth.apply.step.side-result', { len: len(t, d.h, d.unit) }),
        ]
      case 'ladder':
        if (d.ask === 'height')
          return [
            t.say('geo.pyth.apply.step.ladder'),
            ...pythSteps(t, 'h', [d.len, d.foot], 'sub'),
            t.say('geo.pyth.apply.step.ladder-result', { len: len(t, d.height, 'm') }),
          ]
        return [
          t.say('geo.pyth.apply.step.ladder'),
          ...pythSteps(t, 'l', [d.foot, d.height], 'add'),
          t.say('geo.pyth.apply.step.ladder-len-result', { len: len(t, d.len, 'm') }),
        ]
      case 'dist': {
        const dx = Math.abs(d.to[0] - d.from[0])
        const dy = Math.abs(d.to[1] - d.from[1])
        return [
          {
            ...t.say('geo.pyth.apply.step.dist', { dx, dy }),
            scene: planeScene(d.from, d.to, true),
          },
          ...pythSteps(t, 'd', [dx, dy], 'add'),
          t.say('geo.pyth.apply.step.dist-result', { d: Math.hypot(dx, dy) }),
        ]
      }
      case 'iso': {
        const half = d.base / 2
        return [
          t.say('geo.pyth.apply.step.iso', {
            half: E.eq(E.divide(num(d.base), E.num(2)), num(half)),
          }),
          ...pythSteps(t, 'h', [d.leg, half], 'sub'),
          t.say('geo.pyth.apply.step.iso-result', { len: len(t, d.height, d.unit) }),
        ]
      }
      case 'converse': {
        const [x, y, z] = sorted3(d.sides)
        const sum = sumSq(x, y)
        return [
          t.say('geo.pyth.apply.step.converse-longest', { z: len(t, z, d.unit) }),
          t.say('geo.pyth.apply.step.converse-squares', {
            short: chain(t, [
              mx(t, E.add(squareOf(x), squareOf(y))),
              mx(t, E.add(num(sq(x)), num(sq(y)))),
              mx(t, num(sum)),
            ]),
            long: chain(t, [mx(t, squareOf(z)), mx(t, num(sq(z)))]),
          }),
          d.right
            ? t.say('geo.pyth.apply.step.converse-yes', {
                answer: t.msg('geo.pyth.apply.converse.yes'),
              })
            : t.say('geo.pyth.apply.step.converse-no', {
                answer: t.msg('geo.pyth.apply.converse.no'),
              }),
        ]
      }
      case 'space': {
        const base = sumSq(d.a, d.b)
        const total = sumSq(d.a, d.b, d.c)
        return [
          t.say('geo.pyth.apply.step.space-base', {
            e: letter(t, 'e'),
            chain: chain(t, [
              mx(t, squareOf('e')),
              mx(t, E.add(squareOf(d.a), squareOf(d.b))),
              mx(t, E.add(num(sq(d.a)), num(sq(d.b)))),
              mx(t, num(base)),
            ]),
          }),
          t.say('geo.pyth.apply.step.space-diag', {
            e: letter(t, 'e'),
            c: letter(t, 'c'),
            d: letter(t, 'd'),
            chain: chain(t, [
              mx(t, squareOf('d')),
              mx(t, E.add(squareOf('e'), squareOf(d.c))),
              mx(t, E.add(num(base), num(sq(d.c)))),
              mx(t, num(total)),
            ]),
          }),
          {
            ...t.say('geo.pythagoras.step.root', {
              chain: chain(t, [mx(t, E.v('d')), mRoot(t, total), mx(t, num(d.d))]),
            }),
            uses: 'root.square',
            sub: {
              skill: 'root.square',
              generator: 'root.square.basic',
              data: { form: 'root', a: total, fraction: false },
            },
          },
          t.say('geo.pyth.apply.step.space-result', { len: len(t, d.d, d.unit) }),
        ]
      }
    }
  },
  hints(d, t) {
    const first = t.say('geo.pyth.apply.hint.find')
    switch (d.form) {
      case 'rect':
        return [first, t.say('geo.pyth.apply.hint.rect')]
      case 'ladder':
        return [first, t.say('geo.pyth.apply.hint.ladder')]
      case 'dist':
        return [
          first,
          t.say('geo.pyth.apply.hint.dist', {
            dx: Math.abs(d.to[0] - d.from[0]),
            dy: Math.abs(d.to[1] - d.from[1]),
          }),
        ]
      case 'iso':
        return [first, t.say('geo.pyth.apply.hint.iso', { half: len(t, d.base / 2, d.unit) })]
      case 'converse':
        return [t.say('geo.pyth.apply.hint.converse'), t.say('geo.pyth.apply.hint.longest')]
      case 'space':
        return [
          t.say('geo.pyth.apply.hint.space'),
          t.say('geo.pyth.apply.hint.space-formula', {
            eq: E.eq(squareOf('d'), E.add(squareOf('a'), squareOf('b'), squareOf('c'))),
          }),
        ]
    }
  },
  feedback: (tag, _d, t) => sharedFeedback(tag, t),
})

function applyAnswer(d: Exclude<ApplyData, { form: 'converse' }>): Rational {
  switch (d.form) {
    case 'rect':
      return Q(d.ask === 'diag' ? d.d : d.h)
    case 'ladder':
      return Q(d.ask === 'height' ? d.height : d.len)
    case 'dist':
      return rat(Math.round(Math.hypot(d.to[0] - d.from[0], d.to[1] - d.from[1])))
    case 'iso':
      return Q(d.height)
    case 'space':
      return Q(d.d)
  }
}

function point(t: Toolkit, name: string, p: Point): Said {
  return t.say('geo.pyth.apply.point', { name, x: p[0], y: p[1] })
}

function rectScene(t: Toolkit, d: Extract<ApplyData, { form: 'rect' }>): FigureScene {
  const s = 12 / Math.max(d.w, d.h)
  const W = round2(d.w * s)
  const H = round2(d.h * s)
  const side = d.ask === 'side'
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        sideLabels: [
          label(t, undefined, d.w, d.unit),
          side ? '?' : label(t, undefined, d.h, d.unit),
          null,
          null,
        ],
        rightAngles: [0, 1, 2, 3],
      },
      {
        kind: 'segment',
        from: [0, 0],
        to: [W, H],
        label: side ? label(t, undefined, d.d, d.unit) : '?',
        tone: 'a',
      },
    ],
  }
}

function ladderScene(t: Toolkit, d: Extract<ApplyData, { form: 'ladder' }>): FigureScene {
  const s = 12 / d.height
  const F = round2(d.foot * s)
  const H = 12
  const items: FigureItem[] = [
    { kind: 'segment', from: [1, 0], to: [1, H + 1] },
    { kind: 'segment', from: [0, 0], to: [round2(F + 3), 0] },
    {
      kind: 'polygon',
      points: [
        [1, 0],
        [round2(F + 1), 0],
        [1, H],
      ],
      tone: 'a',
      sideLabels: [
        label(t, undefined, d.foot, 'm'),
        d.ask === 'len' ? '?' : label(t, undefined, d.len, 'm'),
        d.ask === 'height' ? '?' : label(t, undefined, d.height, 'm'),
      ],
      rightAngles: [0],
    },
  ]
  return { type: 'figure', items }
}

function isoScene(t: Toolkit, d: Extract<ApplyData, { form: 'iso' }>): FigureScene {
  const s = 12 / Math.max(d.base, d.height)
  const G = round2(d.base * s)
  const H = round2(d.height * s)
  const M: Point = [round2(G / 2), 0]
  const top: Point = [round2(G / 2), H]
  const legLabel = label(t, undefined, d.leg, d.unit)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [[0, 0], [G, 0], top],
        sideLabels: [label(t, undefined, d.base, d.unit), legLabel, legLabel],
      },
      { kind: 'segment', from: M, to: top, label: '?', dashed: true, tone: 'a' },
      { kind: 'angle', vertex: M, from: [G, 0], to: top, right: true },
    ],
  }
}

/** A and B with the segment AB; with `steps`, also the step triangle (horizontal, vertical). */
function planeScene(a: Point, b: Point, steps: boolean): PlaneScene {
  const xs = [a[0], b[0], 0]
  const ys = [a[1], b[1], 0]
  const corner: Point = [b[0], a[1]]
  return {
    type: 'plane',
    x: [Math.min(...xs) - 1, Math.max(...xs) + 1],
    y: [Math.min(...ys) - 1, Math.max(...ys) + 1],
    points: [
      { x: a[0], y: a[1], label: 'A' },
      { x: b[0], y: b[1], label: 'B' },
    ],
    lines: [
      { kind: 'segment', from: a, to: b, tone: 'a' },
      ...(steps
        ? [
            { kind: 'segment' as const, from: a, to: corner, tone: 'b' as const },
            { kind: 'segment' as const, from: corner, to: b, tone: 'b' as const },
          ]
        : []),
    ],
  }
}
