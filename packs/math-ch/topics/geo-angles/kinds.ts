/**
 * geo.angle.types (theory.md sections 3–6): spitz, recht or stumpf from a
 * picture, first upright, then turned with arms of different lengths; all six
 * kinds from a size; which of two angles is larger (the smaller one drawn with
 * longer arms); the angles of a quadrilateral.
 */
import { rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureScene,
  type LevelDef,
  localized,
  type Point,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { angleItem, deg, interiorAngles, polygonPoints, sizes } from './helpers.ts'

export const TYPES_GENERATOR = 'geo.angle.types.basic'

export const KINDS = ['acute', 'right', 'obtuse', 'straight', 'reflex', 'full'] as const
export type AngleKind = (typeof KINDS)[number]

export function kindOf(size: number): AngleKind {
  if (size < 90) return 'acute'
  if (size === 90) return 'right'
  if (size < 180) return 'obtuse'
  if (size === 180) return 'straight'
  if (size < 360) return 'reflex'
  return 'full'
}

export const LETTERS = ['α', 'β', 'γ', 'δ'] as const

export type TypesData =
  /** One angle in a picture; `all`: the six kinds as options, else spitz / recht / stumpf. */
  | {
      readonly form: 'kind'
      readonly size: number
      readonly turn: number
      readonly arms: readonly [number, number]
    }
  /** "Ein Winkel von 250° ist …", six options. */
  | { readonly form: 'number'; readonly size: number }
  /** Which is larger, α or β? The smaller angle has the longer arms. */
  | { readonly form: 'larger'; readonly a: number; readonly b: number }
  /** A quadrilateral with α–δ: how many obtuse angles, or which angle is acute. */
  | { readonly form: 'shape'; readonly points: readonly Point[]; readonly ask: 'count' | 'acute' }

type Stage = 'upright' | 'turned' | 'number' | 'larger' | 'shape'

interface TypesLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TypesLevel[] = [
  {
    b: -1.2,
    stage: 'upright',
    names: localized(
      'Spitz, recht oder stumpf',
      'Aigu, droit ou obtus',
      'Acuto, retto o ottuso',
      'Acute, right or obtuse',
      'Acut, dretg u obtus',
    ),
  },
  {
    b: -0.6,
    stage: 'turned',
    names: localized(
      'Gedrehte Winkel',
      'Angles tournés',
      'Angoli ruotati',
      'Turned angles',
      'Angels girads',
    ),
  },
  {
    b: 0,
    stage: 'number',
    names: localized(
      'Alle Winkelarten',
      'Tous les types d’angles',
      'Tutti i tipi di angoli',
      'All kinds of angles',
      'Tut las sorts d’angels',
    ),
  },
  {
    b: 0.6,
    stage: 'larger',
    names: localized(
      'Welcher Winkel ist grösser?',
      'Quel angle est le plus grand ?',
      'Quale angolo è più grande?',
      'Which angle is larger?',
      'Tge angel è pli grond?',
    ),
  },
  {
    b: 1.2,
    stage: 'shape',
    names: localized(
      'Winkel in Figuren',
      'Angles dans les figures',
      'Angoli nelle figure',
      'Angles in shapes',
      'Angels en figuras',
    ),
  },
]

/** The interior angles of a quadrilateral, rounded for classifying. */
const shapeAngles = (points: readonly Point[]) => interiorAngles(points)

function shapeOk(points: readonly Point[], ask: 'count' | 'acute'): boolean {
  const n = points.length
  for (let i = 0; i < n; i++) {
    const a = points[i]!
    const b = points[(i + 1) % n]!
    const c = points[(i + 2) % n]!
    const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
    if (cross <= 0) return false
  }
  const angles = shapeAngles(points)
  if (angles.some((v) => v < 25 || Math.abs(v - 90) < 8)) return false
  return ask === 'count' || angles.filter((v) => v < 90).length === 1
}

/** Four angles (sum 360°, none within 10° of 90°); for `acute` exactly one acute angle. */
function quadAngles(rng: Rng, ask: 'count' | 'acute'): number[] {
  const clear = (v: number) => Math.abs(v - 90) >= 10
  for (;;) {
    const angles =
      ask === 'acute'
        ? [rng.int(9, 15) * 5, rng.int(20, 30) * 5, rng.int(20, 30) * 5]
        : [rng.int(9, 30) * 5, rng.int(9, 30) * 5, rng.int(9, 30) * 5]
    const last = 360 - angles.reduce((s, v) => s + v, 0)
    angles.push(last)
    if (last >= 45 && last <= 150 && angles.every(clear)) return rng.shuffle(angles)
  }
}

function quadrilateral(rng: Rng, ask: 'count' | 'acute'): Point[] {
  for (;;) {
    const pts = polygonPoints(rng, quadAngles(rng, ask))
    if (pts && shapeOk(pts, ask)) return pts
  }
}

function generate(level: TypesLevel, rng: Rng): TypesData {
  switch (level.stage) {
    case 'upright':
    case 'turned': {
      const turned = level.stage === 'turned'
      const size = rng.chance(turned ? 0.4 : 0.3) ? 90 : rng.pick(sizes(20, 160))
      let turn = 0
      if (turned) {
        const turns = Array.from({ length: 24 }, (_, i) => i * 15).filter(
          (v) => size !== 90 || v % 90 !== 0,
        )
        turn = rng.pick(turns)
      }
      const arms: [number, number] = turned
        ? rng.chance(0.5)
          ? [rng.int(5, 7), rng.int(2, 4)]
          : [rng.int(2, 4), rng.int(5, 7)]
        : [5, 5]
      return { form: 'kind', size, turn, arms }
    }
    case 'number': {
      const kind = rng.weighted<AngleKind>([
        ['acute', 2],
        ['right', 1],
        ['obtuse', 2],
        ['straight', 1],
        ['reflex', 4],
        ['full', 1],
      ])
      const pools: Record<AngleKind, readonly number[]> = {
        acute: sizes(10, 80),
        right: [90],
        obtuse: sizes(100, 175),
        straight: [180],
        reflex: sizes(185, 355),
        full: [360],
      }
      return { form: 'number', size: rng.pick(pools[kind]) }
    }
    case 'larger': {
      for (;;) {
        const a = rng.pick(sizes(30, 150))
        const b = rng.pick(sizes(30, 150))
        if (Math.abs(a - b) >= 20) return { form: 'larger', a, b }
      }
    }
    case 'shape': {
      const ask = rng.chance(0.5) ? 'count' : 'acute'
      return { form: 'shape', points: quadrilateral(rng, ask), ask }
    }
  }
}

function check(d: TypesData, level: TypesLevel): string[] {
  const out: string[] = []
  const formOf: Record<Stage, TypesData['form']> = {
    upright: 'kind',
    turned: 'kind',
    number: 'number',
    larger: 'larger',
    shape: 'shape',
  }
  if (d.form !== formOf[level.stage]) out.push(`form ${d.form} is not the level's`)
  if (d.form === 'kind') {
    if (d.size < 20 || d.size > 160 || (d.size !== 90 && Math.abs(d.size - 90) <= 5))
      out.push('size 20°–160°, not near 90°')
    if (level.stage === 'upright' && d.turn !== 0) out.push('upright: first arm horizontal')
    if (level.stage === 'turned' && d.size === 90 && d.turn % 90 === 0)
      out.push('a turned right angle is not upright')
  }
  if (d.form === 'number' && (d.size < 10 || d.size > 360 || d.size % 5 !== 0))
    out.push('size 10°–360°, a multiple of 5')
  if (d.form === 'larger' && Math.abs(d.a - d.b) < 20) out.push('sizes at least 20° apart')
  if (d.form === 'shape' && !shapeOk(d.points, d.ask)) out.push('convex, clear angles')
  return out
}

const OPTION_COUNT: Record<TypesData['form'], number> = { kind: 3, number: 6, larger: 3, shape: 4 }

function correctIndex(d: TypesData): number {
  switch (d.form) {
    case 'kind':
    case 'number':
      return KINDS.indexOf(kindOf(d.size))
    case 'larger':
      return d.a > d.b ? 0 : 1
    case 'shape':
      return d.ask === 'acute' ? shapeAngles(d.points).findIndex((v) => v < 90) : -1
  }
}

const obtuseCount = (points: readonly Point[]) => shapeAngles(points).filter((v) => v > 90).length

/** The two angles side by side; the smaller one with arms 7, the larger with arms 3. */
function largerScene(a: number, b: number): FigureScene {
  const armA = a < b ? 7 : 3
  const armB = a < b ? 3 : 7
  return {
    type: 'figure',
    items: [angleItem([0, 0], 0, a, armA, 'α'), angleItem([16, 0], 0, b, armB, 'β')],
  }
}

export function kindScene(
  size: number,
  turn: number,
  arms: readonly [number, number],
): FigureScene {
  return {
    type: 'figure',
    conceal: true,
    items: [angleItem([0, 0], turn, turn + size, arms[0], undefined, arms[1])],
  }
}

export const kindName = (t: Toolkit, kind: AngleKind) => t.msg('geo.angle.types.kind', { kind })

function kindVerdict(t: Toolkit, size: number): Said {
  return t.say('geo.angle.types.step.verdict', { size: deg(t, size), kind: kindOf(size) })
}

export const typesGenerator = defineGenerator<TypesData, TypesLevel>({
  id: TYPES_GENERATOR,
  skill: 'geo.angle.types',
  levels: LEVELS,
  generate,
  check,
  answer: (d) =>
    d.form === 'shape' && d.ask === 'count'
      ? { kind: 'number', value: rat(obtuseCount(d.points)) }
      : { kind: 'choice', count: OPTION_COUNT[d.form], correct: correctIndex(d) },
  bugs(d) {
    const choice = (index: number): AnswerValue => ({ kind: 'choice', index })
    switch (d.form) {
      case 'kind':
        return d.size === 90 && d.turn % 90 !== 0
          ? distinctBugs(choice(1), [
              { tag: 'geo.angle.types.upright-right', answer: choice(0) },
              { tag: 'geo.angle.types.upright-right', answer: choice(2) },
            ])
          : []
      case 'number':
        return kindOf(d.size) === 'reflex'
          ? [{ tag: 'geo.angle.types.reflex-as-obtuse', answer: choice(2) }]
          : []
      case 'larger':
        // The angle with the longer arms is the smaller one.
        return [{ tag: 'geo.angle.types.arm-length', answer: choice(d.a < d.b ? 0 : 1) }]
      case 'shape':
        return []
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'kind':
        return {
          ...t.say('geo.angle.types.prompt.kind'),
          scenes: [kindScene(d.size, d.turn, d.arms)],
          input: { kind: 'choice', options: KINDS.slice(0, 3).map((k) => kindName(t, k)) },
        }
      case 'number':
        return {
          ...t.say('geo.angle.types.prompt.number', { size: deg(t, d.size) }),
          input: { kind: 'choice', options: KINDS.map((k) => kindName(t, k)) },
        }
      case 'larger':
        return {
          ...t.say('geo.angle.types.prompt.larger'),
          scenes: [largerScene(d.a, d.b)],
          input: {
            kind: 'choice',
            options: [
              t.msg('geo.angle.types.option.larger', { x: 'α' }),
              t.msg('geo.angle.types.option.larger', { x: 'β' }),
              t.msg('geo.angle.types.option.same'),
            ],
          },
        }
      case 'shape':
        return {
          ...t.say(
            d.ask === 'count' ? 'geo.angle.types.prompt.count' : 'geo.angle.types.prompt.acute',
          ),
          scenes: [
            {
              type: 'figure',
              items: [{ kind: 'polygon', points: d.points, angleLabels: [...LETTERS] }],
            },
          ],
          input: d.ask === 'count' ? { kind: 'number' } : { kind: 'choice', options: [...LETTERS] },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'kind':
        return [
          t.say(d.turn === 0 ? 'geo.angle.types.step.compare' : 'geo.angle.types.step.turned'),
          kindVerdict(t, d.size),
        ]
      case 'number':
        return [t.say('geo.angle.types.step.borders'), kindVerdict(t, d.size)]
      case 'larger':
        return [
          t.say('geo.angle.types.step.arms'),
          t.say('geo.angle.types.step.sizes', { a: deg(t, d.a), b: deg(t, d.b) }),
          t.say('geo.angle.types.step.larger', { x: d.a > d.b ? 'α' : 'β' }),
        ]
      case 'shape': {
        const angles = shapeAngles(d.points)
        const each = angles.map((v, i) =>
          t.say('geo.angle.types.step.corner', {
            x: LETTERS[i]!,
            kind: v < 90 ? 'acute' : 'obtuse',
          }),
        )
        const last =
          d.ask === 'count'
            ? t.say('geo.angle.types.step.count', { n: obtuseCount(d.points) })
            : t.say('geo.angle.types.step.acute', { x: LETTERS[correctIndex(d)]! })
        return [t.say('geo.angle.types.step.compare'), ...each, last]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'kind':
        return [t.say('geo.angle.types.hint.corner'), t.say('geo.angle.types.hint.three')]
      case 'number':
        return [
          t.say('geo.angle.types.hint.borders'),
          t.say('geo.angle.types.hint.where', { size: deg(t, d.size) }),
        ]
      case 'larger':
        return [t.say('geo.angle.types.hint.arms'), t.say('geo.angle.types.hint.extend')]
      case 'shape':
        return [t.say('geo.angle.types.hint.corner'), t.say('geo.angle.types.hint.each')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.angle.types.upright-right':
        return t.say('geo.angle.types.feedback.upright')
      case 'geo.angle.types.reflex-as-obtuse':
        return d.form === 'number'
          ? t.say('geo.angle.types.feedback.reflex', { size: deg(t, d.size) })
          : undefined
      case 'geo.angle.types.arm-length':
        return t.say('geo.angle.types.feedback.arms')
      default:
        return undefined
    }
  },
})
