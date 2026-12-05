/**
 * geo.cubes.count (theory.md sections 3, 5 and 7): count the cubes of a building. Level 1 one layer,
 * level 2 two or three layers with every cube showing, level 3 a Bauplan (top view with heights),
 * level 4 hidden cubes under visible ones ("Kein Würfel schwebt."), level 5 the cubes missing to a
 * cuboid.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type CubesScene,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  columns,
  connected,
  layer,
  topsShow,
  total,
  visibleCubes,
  type Heights,
} from './helpers.ts'

export const CUBES_GENERATOR = 'geo.cubes.count.basic'

export type CubesData =
  /** How many cubes has the building (isometric drawing)? */
  | { readonly form: 'iso'; readonly heights: Heights }
  /** How many cubes has the building of this Bauplan? */
  | { readonly form: 'plan'; readonly heights: Heights }
  /** How many cubes are missing to the cuboid rows × columns × height? */
  | { readonly form: 'missing'; readonly heights: Heights; readonly height: number }

type CubesStage = 'one-layer' | 'layers' | 'plan' | 'hidden' | 'missing'

interface CubesLevel extends LevelDef {
  readonly stage: CubesStage
}

const LEVELS: readonly CubesLevel[] = [
  {
    b: -1.2,
    stage: 'one-layer',
    names: localized('Eine Schicht', 'Une couche', 'Uno strato', 'One layer', 'Ina stresa'),
  },
  {
    b: -0.5,
    stage: 'layers',
    names: localized(
      'Mehrere Schichten',
      'Plusieurs couches',
      'Più strati',
      'Several layers',
      'Pliras stresas',
    ),
  },
  {
    b: 0.1,
    stage: 'plan',
    names: localized(
      'Bauplan',
      'Plan de construction',
      'Pianta',
      'Building plan',
      'Plan da construcziun',
    ),
  },
  {
    b: 0.7,
    stage: 'hidden',
    names: localized(
      'Versteckte Würfel',
      'Cubes cachés',
      'Cubi nascosti',
      'Hidden cubes',
      'Cubs zuppads',
    ),
  },
  {
    b: 1.3,
    stage: 'missing',
    names: localized(
      'Wie viele fehlen zum Quader?',
      'Combien en manque-t-il pour le pavé ?',
      'Quanti mancano al parallelepipedo?',
      'How many to a cuboid?',
      'Quants mancan per il quader?',
    ),
  },
]

const grid = (rows: number, cols: number, fill = 0): number[][] =>
  Array.from({ length: rows }, () => Array.from({ length: cols }, () => fill))

/** A connected footprint of `cells` cells in a rows × cols grid (heights 1). */
function footprint(rng: Rng, rows: number, cols: number, cells: number): number[][] {
  const h = grid(rows, cols)
  h[rng.int(0, rows - 1)]![rng.int(0, cols - 1)] = 1
  for (let n = 1; n < Math.min(cells, rows * cols);) {
    const r = rng.int(0, rows - 1)
    const k = rng.int(0, cols - 1)
    if (h[r]![k]) continue
    const touches = [
      [r - 1, k],
      [r + 1, k],
      [r, k - 1],
      [r, k + 1],
    ].some(([a, b]) => h[a!]?.[b!] === 1)
    if (touches) {
      h[r]![k] = 1
      n++
    }
  }
  return h
}

/** Heights of a building: a footprint with towers on it, until `ok` accepts it. */
function building(
  rng: Rng,
  shape: () => [number, number, number],
  maxHeight: number,
  ok: (h: Heights) => boolean,
  fallback: Heights,
): number[][] {
  for (let i = 0; i < 300; i++) {
    const [rows, cols, cells] = shape()
    const h = footprint(rng, rows, cols, cells).map((row) =>
      row.map((v) => (v ? rng.int(1, maxHeight) : 0)),
    )
    if (ok(h)) return h
  }
  return fallback.map((row) => [...row])
}

function generate(level: CubesLevel, rng: Rng): CubesData {
  switch (level.stage) {
    case 'one-layer': {
      const rows = rng.int(2, 3)
      const cols = rng.int(2, 4)
      const cells = rng.int(3, Math.min(8, rows * cols))
      return { form: 'iso', heights: footprint(rng, rows, cols, cells) }
    }
    case 'layers': {
      const heights = building(
        rng,
        () => [rng.int(2, 3), rng.int(2, 3), rng.int(3, 6)],
        3,
        (h) =>
          total(h) >= 6 &&
          total(h) <= 15 &&
          Math.max(...h.flat()) >= 2 &&
          visibleCubes(h) === total(h),
        [
          [2, 1],
          [1, 1],
          [1, 0],
        ],
      )
      return { form: 'iso', heights }
    }
    case 'plan': {
      const heights = building(
        rng,
        () => {
          const rows = rng.int(2, 4)
          const cols = rng.int(2, 4)
          return [rows, cols, rng.int(Math.max(3, rows * cols - 4), rows * cols)]
        },
        4,
        (h) => total(h) >= 8 && total(h) <= 30 && Math.max(...h.flat()) >= 2,
        [
          [2, 3],
          [1, 4],
        ],
      )
      return { form: 'plan', heights }
    }
    case 'hidden': {
      const heights = building(
        rng,
        () => [rng.int(2, 4), rng.int(2, 4), rng.int(4, 9)],
        4,
        (h) => {
          const hidden = total(h) - visibleCubes(h)
          return hidden >= 1 && hidden <= 3 && total(h) <= 24 && topsShow(h)
        },
        [
          [2, 2],
          [2, 1],
        ],
      )
      return { form: 'iso', heights }
    }
    case 'missing': {
      const height = rng.int(2, 3)
      const rows = rng.int(2, 3)
      const cols = rng.int(2, 3)
      for (let i = 0; i < 300; i++) {
        const heights = grid(rows, cols).map((row) => row.map(() => rng.int(1, height)))
        const missing = rows * cols * height - total(heights)
        if (missing >= 2 && missing <= 9 && topsShow(heights)) {
          return { form: 'missing', heights, height }
        }
      }
      return { form: 'missing', heights: grid(rows, cols, 1), height }
    }
  }
}

function check(d: CubesData, level: CubesLevel): string[] {
  const problems: string[] = []
  const h = d.heights
  const n = total(h)
  const rows = h.length
  const cols = h[0]?.length ?? 0
  if (rows > 4 || cols > 4 || h.some((row) => row.length !== cols)) problems.push('at most 4 × 4')
  if (h.flat().some((v) => v < 0 || v > 4)) problems.push('heights 0–4')
  if (!connected(h)) problems.push('one building')
  switch (level.stage) {
    case 'one-layer':
      if (d.form !== 'iso' || Math.max(...h.flat()) !== 1 || n < 3 || n > 8)
        problems.push('one layer, 3–8 cubes')
      break
    case 'layers':
      if (d.form !== 'iso' || n > 15 || visibleCubes(h) !== n)
        problems.push('up to 15, all visible')
      break
    case 'plan':
      if (d.form !== 'plan' || n > 30 || columns(h) === n)
        problems.push('Bauplan up to 30, a tower')
      break
    case 'hidden': {
      const hidden = n - visibleCubes(h)
      if (d.form !== 'iso' || hidden < 1 || hidden > 3 || !topsShow(h))
        problems.push('1–3 hidden cubes, every tower shows')
      break
    }
    case 'missing':
      if (d.form !== 'missing' || h.flat().some((v) => v < 1 || v > d.height) || !topsShow(h))
        problems.push('missing to a cuboid, every tower shows')
      break
  }
  return problems
}

const answerOf = (d: CubesData) =>
  d.form === 'missing'
    ? d.heights.length * (d.heights[0]?.length ?? 0) * d.height - total(d.heights)
    : total(d.heights)

const isoScene = (h: Heights): CubesScene => ({ type: 'cubes', heights: h, conceal: true })
const planScene = (h: Heights, conceal = true): CubesScene => ({
  type: 'cubes',
  heights: h,
  view: 'top',
  conceal,
})

/** Layer by layer, bottom first; the Bauplan shows what is hidden. */
function layerSteps(t: Toolkit, h: Heights): Step[] {
  const top = Math.max(...h.flat())
  const counts = Array.from({ length: top }, (_, y) => layer(h, y))
  const steps: Step[] = counts.map((count, y) =>
    t.say('geo.cubes.count.step.layer', { layer: y + 1, count }),
  )
  if (counts.length > 1) {
    steps.push({
      ...t.say('geo.cubes.count.step.sum', { n: total(h) }),
      math: t.latex(E.eq(E.add(...counts.map((c) => E.num(c))), E.num(total(h)))),
    })
  } else steps.push(t.say('geo.cubes.count.step.sum', { n: total(h) }))
  return steps
}

export const cubesGenerator = defineGenerator({
  id: CUBES_GENERATOR,
  skill: 'geo.cubes.count',
  levels: LEVELS,
  generate,
  check,
  answer: (d: CubesData) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const correct = numberValue(answerOf(d))
    if (d.form === 'plan') {
      return distinctBugs(correct, [
        { tag: 'geo.cubes.count.columns-only', answer: numberValue(columns(d.heights)) },
      ])
    }
    if (d.form === 'iso') {
      return distinctBugs(correct, [
        { tag: 'geo.cubes.count.visible-only', answer: numberValue(visibleCubes(d.heights)) },
      ])
    }
    return []
  },
  render(d, t) {
    const input = { kind: 'number' as const }
    if (d.form === 'plan') {
      return {
        ...t.say('geo.cubes.count.prompt.plan'),
        scenes: [planScene(d.heights)],
        input,
      }
    }
    if (d.form === 'missing') {
      return {
        ...t.say('geo.cubes.count.prompt.missing', {
          cols: d.heights[0]?.length ?? 0,
          rows: d.heights.length,
          height: d.height,
        }),
        scenes: [isoScene(d.heights)],
        input,
      }
    }
    const hidden = visibleCubes(d.heights) < total(d.heights)
    return {
      ...t.say(hidden ? 'geo.cubes.count.prompt.hidden' : 'geo.cubes.count.prompt.iso'),
      scenes: [isoScene(d.heights)],
      input,
    }
  },
  explain(d, t) {
    const h = d.heights
    if (d.form === 'plan') {
      const towers = h.flat().filter((v) => v > 0)
      return [
        t.say('geo.cubes.count.step.towers'),
        {
          ...t.say('geo.cubes.count.step.sum', { n: total(h) }),
          math: t.latex(E.eq(E.add(...towers.map((v) => E.num(v))), E.num(total(h)))),
        },
      ]
    }
    const hidden = visibleCubes(h) < total(h)
    const intro: Step[] = hidden
      ? [{ ...t.say('geo.cubes.count.step.under'), scene: planScene(h, false) }]
      : []
    if (d.form === 'iso') return [...intro, ...layerSteps(t, h)]
    const rows = h.length
    const cols = h[0]?.length ?? 0
    const full = rows * cols * d.height
    return [
      ...intro,
      {
        ...t.say('geo.cubes.count.step.full', { n: full }),
        math: t.latex(E.eq(E.mul(E.num(cols), E.num(rows), E.num(d.height)), E.num(full))),
      },
      t.say('geo.cubes.count.step.there', { n: total(h) }),
      {
        ...t.say('geo.cubes.count.step.missing', { n: answerOf(d) }),
        math: t.latex(E.eq(E.sub(E.num(full), E.num(total(h))), E.num(answerOf(d)))),
      },
    ]
  },
  hints(d, t) {
    if (d.form === 'plan')
      return [t.say('geo.cubes.count.hint.tower'), t.say('geo.cubes.count.hint.add')]
    if (d.form === 'missing')
      return [t.say('geo.cubes.count.hint.full'), t.say('geo.cubes.count.hint.layers')]
    const hidden = visibleCubes(d.heights) < total(d.heights)
    return [
      t.say('geo.cubes.count.hint.layers'),
      t.say(hidden ? 'geo.cubes.count.hint.under' : 'geo.cubes.count.hint.bottom', {
        n: layer(d.heights, 0),
      }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'geo.cubes.count.columns-only') return t.say('geo.cubes.count.feedback.columns')
    if (tag === 'geo.cubes.count.visible-only')
      return t.say('geo.cubes.count.feedback.visible', {
        n: total(d.heights) - visibleCubes(d.heights),
      })
    return undefined
  },
})
