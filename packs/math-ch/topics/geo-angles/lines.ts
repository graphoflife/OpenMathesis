/**
 * geo.angle.lines (theory.md sections 1, 5–7): Nebenwinkel (180° − α);
 * Scheitelwinkel and Nebenwinkel at two crossing lines; four angles round a
 * point (360°); two parallels and a transversal (Stufen-, Wechsel- and
 * Nachbarwinkel); two steps at the parallels.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  localized,
  numberValue,
  type Point,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { along, angleItem, deg, degInput, degLabel, minusChain, sizes } from './helpers.ts'

export const LINES_GENERATOR = 'geo.angle.lines.basic'

/** Corner of a crossing: upper right, upper left, lower left, lower right of the transversal. */
export type Pos = 'ur' | 'ul' | 'll' | 'lr'
const POSITIONS: readonly Pos[] = ['ur', 'ul', 'll', 'lr']

export type LinesData =
  /** A line and a ray: α given, the Nebenwinkel asked; `left`: the given angle is on the left. */
  | { readonly form: 'adjacent'; readonly a: number; readonly turn: number; readonly left: boolean }
  /** Two crossing lines, α given; the Scheitelwinkel or a Nebenwinkel asked. */
  | {
      readonly form: 'cross'
      readonly a: number
      readonly turn: number
      readonly ask: 'vertical' | 'adjacent'
    }
  /** Four angles round a point, three given. */
  | { readonly form: 'point'; readonly parts: readonly number[]; readonly turn: number }
  /** Parallels g (below) and h (above), transversal at `t` to them; given at g, asked at h. */
  | { readonly form: 'parallel'; readonly t: number; readonly given: Pos; readonly ask: Pos }

type Stage = 'adjacent' | 'cross' | 'point' | 'direct' | 'two-step'

interface LinesLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LinesLevel[] = [
  {
    b: -1.2,
    stage: 'adjacent',
    names: localized(
      'Nebenwinkel',
      'Angles adjacents supplémentaires',
      'Angoli adiacenti',
      'Angles on a straight line',
      'Angels vischins',
    ),
  },
  {
    b: -0.5,
    stage: 'cross',
    names: localized(
      'Scheitelwinkel',
      'Angles opposés par le sommet',
      'Angoli opposti al vertice',
      'Vertically opposite angles',
      'Angels opposts',
    ),
  },
  {
    b: 0,
    stage: 'point',
    names: localized(
      'Rund um einen Punkt',
      'Autour d’un point',
      'Intorno a un punto',
      'Round a point',
      'Enturn in punct',
    ),
  },
  {
    b: 0.7,
    stage: 'direct',
    names: localized(
      'Stufen- und Wechselwinkel',
      'Angles correspondants et alternes-internes',
      'Angoli corrispondenti e alterni',
      'Corresponding and alternate angles',
      'Angels correspundents ed alternants',
    ),
  },
  {
    b: 1.3,
    stage: 'two-step',
    names: localized(
      'In zwei Schritten',
      'En deux étapes',
      'In due passi',
      'In two steps',
      'En dus pass',
    ),
  },
]

/** Size of the corner at a crossing when the transversal makes the angle t with the parallels. */
export const sizeAt = (t: number, p: Pos) => (p === 'ur' || p === 'll' ? t : 180 - t)
const opposite: Record<Pos, Pos> = { ur: 'll', ll: 'ur', ul: 'lr', lr: 'ul' }
/** Direct pairs from g to h: Wechselwinkel and Nachbarwinkel (interior angles of g are above). */
const ALTERNATE: Partial<Record<Pos, Pos>> = { ur: 'll', ul: 'lr' }
const COINTERIOR: Partial<Record<Pos, Pos>> = { ur: 'lr', ul: 'll' }

export type Relation = 'corresponding' | 'alternate' | 'cointerior'

export function relationOf(given: Pos, ask: Pos): Relation | undefined {
  if (given === ask) return 'corresponding'
  if (ALTERNATE[given] === ask) return 'alternate'
  if (COINTERIOR[given] === ask) return 'cointerior'
  return undefined
}

function generate(level: LinesLevel, rng: Rng): LinesData {
  const turn = rng.int(0, 11) * 15
  switch (level.stage) {
    case 'adjacent':
      return { form: 'adjacent', a: rng.pick(sizes(20, 160)), turn, left: rng.chance(0.5) }
    case 'cross':
      return {
        form: 'cross',
        a: rng.pick(sizes(25, 155)),
        turn,
        ask: rng.chance(0.5) ? 'vertical' : 'adjacent',
      }
    case 'point': {
      if (rng.chance(0.35)) {
        // Small given angles: the fourth is reflex (and 180° minus the three is positive).
        for (;;) {
          const parts = [rng.int(6, 14) * 5, rng.int(6, 14) * 5, rng.int(6, 14) * 5]
          if (parts.reduce((s, p) => s + p, 0) <= 165) return { form: 'point', parts, turn }
        }
      }
      for (;;) {
        const parts = [rng.int(8, 30) * 5, rng.int(8, 30) * 5, rng.int(8, 30) * 5]
        const d = 360 - parts.reduce((s, p) => s + p, 0)
        if (d >= 40 && d <= 150) return { form: 'point', parts, turn }
      }
    }
    case 'direct': {
      const relation = rng.pick<Relation>(['corresponding', 'alternate', 'cointerior'])
      const given = rng.pick(relation === 'corresponding' ? POSITIONS : (['ur', 'ul'] as const))
      const ask =
        relation === 'corresponding'
          ? given
          : relation === 'alternate'
            ? ALTERNATE[given]!
            : COINTERIOR[given]!
      return { form: 'parallel', t: rng.pick(sizes(40, 140)), given, ask }
    }
    case 'two-step': {
      const given = rng.pick(POSITIONS)
      const ask = rng.pick(POSITIONS.filter((p) => relationOf(given, p) === undefined))
      return { form: 'parallel', t: rng.pick(sizes(40, 140)), given, ask }
    }
  }
}

function check(d: LinesData, level: LinesLevel): string[] {
  const out: string[] = []
  switch (d.form) {
    case 'adjacent':
      if (level.stage !== 'adjacent') out.push('form')
      if (d.a < 20 || d.a > 160 || Math.abs(d.a - 90) <= 5) out.push('α 20°–160°, not near 90°')
      break
    case 'cross':
      if (level.stage !== 'cross') out.push('form')
      if (Math.abs(d.a - 90) <= 5) out.push('not near 90°')
      break
    case 'point': {
      if (level.stage !== 'point') out.push('form')
      const rest = 360 - d.parts.reduce((s, p) => s + p, 0)
      if (d.parts.some((p) => p < 30 || p >= 180) || rest < 30) out.push('angles 30° or more')
      break
    }
    case 'parallel': {
      const direct = relationOf(d.given, d.ask) !== undefined
      if (level.stage === 'direct' && !direct) out.push('a direct pair')
      if (level.stage === 'two-step' && direct) out.push('needs two steps')
      if (Math.abs(d.t - 90) <= 5 || d.t < 40 || d.t > 140) out.push('transversal 40°–140°')
      break
    }
  }
  return out
}

function answerOf(d: LinesData): number {
  switch (d.form) {
    case 'adjacent':
      return 180 - d.a
    case 'cross':
      return d.ask === 'vertical' ? d.a : 180 - d.a
    case 'point':
      return 360 - d.parts.reduce((s, p) => s + p, 0)
    case 'parallel':
      return sizeAt(d.t, d.ask)
  }
}

const givenOf = (d: LinesData): number =>
  d.form === 'parallel' ? sizeAt(d.t, d.given) : d.form === 'point' ? 0 : d.a

/** Directions of the two arms of a corner at a crossing. */
function arms(t: number, p: Pos): [number, number] {
  switch (p) {
    case 'ur':
      return [0, t]
    case 'ul':
      return [t, 180]
    case 'll':
      return [180, t + 180]
    case 'lr':
      return [t + 180, 360]
  }
}

export function parallelScene(
  tAngle: number,
  marks: readonly { readonly at: 'g' | 'h'; readonly pos: Pos; readonly label: string }[],
): FigureScene {
  const dx = 4 / Math.tan((tAngle * Math.PI) / 180)
  const x0 = dx >= 0 ? 4 : 10
  const low: Point = [x0, 0]
  const high: Point = [Math.round((x0 + dx) * 100) / 100, 4]
  const items: FigureItem[] = [
    { kind: 'segment', from: [0, 0], to: [14, 0], label: 'g' },
    { kind: 'segment', from: [0, 4], to: [14, 4], label: 'h' },
    { kind: 'segment', from: along(tAngle + 180, 1.6, low), to: along(tAngle, 1.6, high) },
  ]
  for (const m of marks) {
    const [a, b] = arms(tAngle, m.pos)
    items.push(angleItem(m.at === 'g' ? low : high, a, b, 1.4, m.label))
  }
  return { type: 'figure', items }
}

function scene(d: LinesData, t: Toolkit): FigureScene {
  switch (d.form) {
    case 'adjacent': {
      const ray = d.turn + d.a
      const given = angleItem([0, 0], d.turn, ray, 5, degLabel(t, d.a))
      const asked = angleItem([0, 0], ray, d.turn + 180, 5, '?')
      if (!d.left) return { type: 'figure', items: [given, asked] }
      // Mirror: the given angle on the left of the ray.
      const r = d.turn + 180 - d.a
      return {
        type: 'figure',
        items: [
          angleItem([0, 0], d.turn, r, 5, '?'),
          angleItem([0, 0], r, d.turn + 180, 5, degLabel(t, d.a)),
        ],
      }
    }
    case 'cross': {
      const lines: FigureItem[] = [
        { kind: 'segment', from: along(d.turn, 5), to: along(d.turn + 180, 5) },
        { kind: 'segment', from: along(d.turn + d.a, 5), to: along(d.turn + d.a + 180, 5) },
      ]
      const given = angleItem([0, 0], d.turn, d.turn + d.a, 3, degLabel(t, d.a))
      const asked =
        d.ask === 'vertical'
          ? angleItem([0, 0], d.turn + 180, d.turn + d.a + 180, 3, '?')
          : angleItem([0, 0], d.turn + d.a, d.turn + 180, 3, '?')
      return { type: 'figure', items: [...lines, given, asked] }
    }
    case 'point': {
      let at = d.turn
      const items: FigureItem[] = d.parts.map((p) => {
        const item = angleItem([0, 0], at, at + p, 5, degLabel(t, p))
        at += p
        return item
      })
      const rest = answerOf(d)
      if (rest < 180) items.push(angleItem([0, 0], at, d.turn + 360, 5, '?'))
      return { type: 'figure', items }
    }
    case 'parallel':
      return parallelScene(d.t, [
        { at: 'g', pos: d.given, label: degLabel(t, sizeAt(d.t, d.given)) },
        { at: 'h', pos: d.ask, label: '?' },
      ])
  }
}

function explain(d: LinesData, t: Toolkit): Said[] {
  const x = answerOf(d)
  switch (d.form) {
    case 'adjacent':
      return [
        t.say('geo.angle.lines.step.straight'),
        t.say('geo.angle.lines.step.result', { eq: minusChain(t, 180, [d.a]) }),
      ]
    case 'cross':
      return d.ask === 'vertical'
        ? [
            t.say('geo.angle.lines.step.vertical'),
            t.say('geo.angle.lines.step.same', { size: deg(t, x) }),
          ]
        : [
            t.say('geo.angle.lines.step.straight'),
            t.say('geo.angle.lines.step.result', { eq: minusChain(t, 180, [d.a]) }),
          ]
    case 'point':
      return [
        t.say('geo.angle.lines.step.full'),
        t.say('geo.angle.lines.step.result', { eq: minusChain(t, 360, d.parts) }),
      ]
    case 'parallel': {
      const g = sizeAt(d.t, d.given)
      const rel = relationOf(d.given, d.ask)
      if (rel) {
        return [
          t.say('geo.angle.lines.step.relation', { rel }),
          rel === 'cointerior'
            ? t.say('geo.angle.lines.step.result', { eq: minusChain(t, 180, [g]) })
            : t.say('geo.angle.lines.step.same', { size: deg(t, x) }),
        ]
      }
      // Two steps: the Stufenwinkel at h, then Scheitel- or Nebenwinkel there.
      const vertical = opposite[d.given] === d.ask
      return [
        t.say('geo.angle.lines.step.copy', { size: deg(t, g) }),
        vertical
          ? t.say('geo.angle.lines.step.then-vertical', { size: deg(t, x) })
          : t.say('geo.angle.lines.step.then-adjacent', { eq: minusChain(t, 180, [g]) }),
      ]
    }
  }
}

export const linesGenerator = defineGenerator<LinesData, LinesLevel>({
  id: LINES_GENERATOR,
  skill: 'geo.angle.lines',
  levels: LEVELS,
  generate,
  check,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const x = answerOf(d)
    const correct = numberValue(x)
    switch (d.form) {
      case 'adjacent':
      case 'cross':
        return d.form === 'cross' && d.ask === 'vertical'
          ? []
          : distinctBugs(correct, [
              { tag: 'geo.angle.lines.supplement-as-equal', answer: numberValue(d.a) },
              d.a < 90
                ? { tag: 'geo.angle.lines.complement', answer: numberValue(90 - d.a) }
                : undefined,
            ])
      case 'point': {
        const wrong = 180 - d.parts.reduce((s, p) => s + p, 0)
        return distinctBugs(correct, [
          wrong > 0 ? { tag: 'geo.angle.lines.point-180', answer: numberValue(wrong) } : undefined,
        ])
      }
      case 'parallel': {
        const g = sizeAt(d.t, d.given)
        const equal = x === g
        if (relationOf(d.given, d.ask) || equal) {
          return distinctBugs(correct, [
            {
              tag: 'geo.angle.lines.alternate-supplement',
              answer: numberValue(equal ? 180 - g : g),
            },
          ])
        }
        return distinctBugs(correct, [
          { tag: 'geo.angle.lines.supplement-as-equal', answer: numberValue(g) },
        ])
      }
    }
  },
  render: (d, t) => ({
    ...t.say(
      d.form === 'point'
        ? 'geo.angle.lines.prompt.point'
        : d.form === 'parallel'
          ? 'geo.angle.lines.prompt.parallel'
          : 'geo.angle.lines.prompt.asked',
    ),
    scenes: [scene(d, t)],
    input: degInput(t),
  }),
  explain,
  hints(d, t) {
    switch (d.form) {
      case 'adjacent':
        return [
          t.say('geo.angle.lines.hint.straight'),
          t.say('geo.angle.lines.hint.subtract', { a: deg(t, d.a) }),
        ]
      case 'cross':
        return d.ask === 'vertical'
          ? [t.say('geo.angle.lines.hint.cross'), t.say('geo.angle.lines.hint.vertical')]
          : [
              t.say('geo.angle.lines.hint.cross'),
              t.say('geo.angle.lines.hint.subtract', { a: deg(t, d.a) }),
            ]
      case 'point':
        return [t.say('geo.angle.lines.hint.full'), t.say('geo.angle.lines.hint.add-three')]
      case 'parallel':
        return [
          t.say('geo.angle.lines.hint.slide'),
          relationOf(d.given, d.ask)
            ? t.say('geo.angle.lines.hint.shape', { rel: relationOf(d.given, d.ask)! })
            : t.say('geo.angle.lines.hint.copy-first'),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.angle.lines.supplement-as-equal':
        return t.say('geo.angle.lines.feedback.equal', { a: deg(t, givenOf(d)) })
      case 'geo.angle.lines.complement':
        return t.say('geo.angle.lines.feedback.complement')
      case 'geo.angle.lines.point-180':
        return t.say('geo.angle.lines.feedback.point')
      case 'geo.angle.lines.alternate-supplement':
        return t.say('geo.angle.lines.feedback.alternate', {
          equal: answerOf(d) === givenOf(d) ? 'yes' : 'no',
        })
      default:
        return undefined
    }
  },
})
