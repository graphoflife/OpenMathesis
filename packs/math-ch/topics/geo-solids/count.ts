/**
 * geo.solids.count (theory.md sections 1, 5 and 6): count faces, edges or vertices of a drawn solid.
 * Level 1 faces of cube and cuboid; level 2 their edges or vertices; level 3 the flat faces of round
 * solids; level 4 prism and pyramid, any count; level 5 faces of one shape ("Wie viele Flächen sind
 * Quadrate?") and the edges of one length on a labelled cuboid.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type SolidScene,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { COUNTS, SCENE_KIND, SIDES_OF_FACES, VISIBLE, type Count } from './helpers.ts'

export const COUNT_GENERATOR = 'geo.solids.count.basic'

type Polyhedron = 'cube' | 'cuboid' | 'prism' | 'pyramid'
type Round = 'cylinder' | 'cone' | 'sphere'
/** Faces of one shape. */
type FaceShape = 'squares' | 'triangles' | 'rectangles'

export type CountData =
  /** How many faces / edges / vertices has the solid? */
  | { readonly form: 'count'; readonly solid: Polyhedron; readonly ask: Count }
  /** How many flat faces has the round solid? */
  | { readonly form: 'flat'; readonly solid: Round }
  /** How many faces of the solid are squares / triangles / rectangles? */
  | { readonly form: 'shape'; readonly solid: Polyhedron; readonly shape: FaceShape }
  /** How many edges of the labelled cuboid are `lengths[ask]` cm long? */
  | {
      readonly form: 'length'
      readonly lengths: readonly [number, number, number]
      readonly ask: 0 | 1 | 2
    }

type CountStage = 'faces' | 'edges' | 'round' | 'prism-pyramid' | 'special'

interface CountLevel extends LevelDef {
  readonly stage: CountStage
}

const LEVELS: readonly CountLevel[] = [
  {
    b: -1.1,
    stage: 'faces',
    names: localized(
      'Flächen von Würfel und Quader',
      'Faces du cube et du pavé',
      'Facce del cubo e del parallelepipedo',
      'Faces of cube and cuboid',
      'Fatschas dal cub e dal quader',
    ),
  },
  {
    b: -0.4,
    stage: 'edges',
    names: localized(
      'Kanten und Ecken von Würfel und Quader',
      'Arêtes et sommets du cube et du pavé',
      'Spigoli e vertici del cubo e del parallelepipedo',
      'Edges and vertices of cube and cuboid',
      'Urs e cantuns dal cub e dal quader',
    ),
  },
  {
    b: 0.1,
    stage: 'round',
    names: localized(
      'Ebene Flächen runder Körper',
      'Faces planes des solides ronds',
      'Facce piane dei solidi rotondi',
      'Flat faces of round solids',
      'Fatschas planas da corps radunds',
    ),
  },
  {
    b: 0.6,
    stage: 'prism-pyramid',
    names: localized(
      'Prisma und Pyramide',
      'Prisme et pyramide',
      'Prisma e piramide',
      'Prism and pyramid',
      'Prisma e piramida',
    ),
  },
  {
    b: 1.2,
    stage: 'special',
    names: localized(
      'Quadrate, Dreiecke, gleich lange Kanten',
      'Carrés, triangles, arêtes de même longueur',
      'Quadrati, triangoli, spigoli uguali',
      'Squares, triangles, equal edges',
      'Quadrats, triangels, urs tuttina lungs',
    ),
  },
]

const FLAT_FACES: Readonly<Record<Round, number>> = { cylinder: 2, cone: 1, sphere: 0 }

/** Faces of one shape (only the pairs the items use). */
const SHAPE_FACES: Readonly<Partial<Record<Polyhedron, Partial<Record<FaceShape, number>>>>> = {
  cube: { squares: 6 },
  prism: { triangles: 2, rectangles: 3 },
  pyramid: { squares: 1, triangles: 4 },
}
const SHAPE_ITEMS: readonly [Polyhedron, FaceShape][] = [
  ['cube', 'squares'],
  ['prism', 'triangles'],
  ['prism', 'rectangles'],
  ['pyramid', 'squares'],
  ['pyramid', 'triangles'],
]

function generate(level: CountLevel, rng: Rng): CountData {
  switch (level.stage) {
    case 'faces':
      return { form: 'count', solid: rng.pick(['cube', 'cuboid'] as const), ask: 'faces' }
    case 'edges':
      return {
        form: 'count',
        solid: rng.pick(['cube', 'cuboid'] as const),
        ask: rng.pick(['edges', 'vertices'] as const),
      }
    case 'round':
      return { form: 'flat', solid: rng.pick(['cylinder', 'cone', 'sphere'] as const) }
    case 'prism-pyramid':
      return {
        form: 'count',
        solid: rng.pick(['prism', 'pyramid'] as const),
        ask: rng.pick(['faces', 'edges', 'vertices'] as const),
      }
    case 'special': {
      if (rng.chance(0.5)) {
        const [a, b, c] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12], 3) as [
          number,
          number,
          number,
        ]
        return { form: 'length', lengths: [a, b, c], ask: rng.pick([0, 1, 2] as const) }
      }
      const [solid, shape] = rng.pick(SHAPE_ITEMS)
      return { form: 'shape', solid, shape }
    }
  }
}

function check(d: CountData, level: CountLevel): string[] {
  const ok = (() => {
    switch (level.stage) {
      case 'faces':
        return (
          d.form === 'count' && d.ask === 'faces' && (d.solid === 'cube' || d.solid === 'cuboid')
        )
      case 'edges':
        return (
          d.form === 'count' && d.ask !== 'faces' && (d.solid === 'cube' || d.solid === 'cuboid')
        )
      case 'round':
        return d.form === 'flat'
      case 'prism-pyramid':
        return d.form === 'count' && (d.solid === 'prism' || d.solid === 'pyramid')
      case 'special':
        return (
          (d.form === 'length' && new Set(d.lengths).size === 3) ||
          (d.form === 'shape' && SHAPE_FACES[d.solid]?.[d.shape] !== undefined)
        )
    }
  })()
  return ok ? [] : ['the item is not in the level']
}

function answerOf(d: CountData): number {
  switch (d.form) {
    case 'count':
      return COUNTS[d.solid][d.ask]
    case 'flat':
      return FLAT_FACES[d.solid]
    case 'shape':
      return SHAPE_FACES[d.solid]![d.shape]!
    case 'length':
      return 4
  }
}

const cm = (v: number) => `${v} cm`

function sceneOf(d: CountData): SolidScene {
  if (d.form === 'length') {
    const [a, b, c] = d.lengths
    return { type: 'solid', kind: 'cuboid', labels: { a: cm(a), b: cm(b), c: cm(c) } }
  }
  return { type: 'solid', kind: SCENE_KIND[d.solid] }
}

export const countGenerator = defineGenerator({
  id: COUNT_GENERATOR,
  skill: 'geo.solids.count',
  levels: LEVELS,
  generate,
  check,
  answer: (d: CountData) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const correct = numberValue(answerOf(d))
    if (d.form === 'length') {
      return distinctBugs(correct, [
        { tag: 'geo.solids.count.visible-only', answer: numberValue(3) },
      ])
    }
    if (d.form === 'shape') {
      return d.solid === 'cube'
        ? distinctBugs(correct, [{ tag: 'geo.solids.count.visible-only', answer: numberValue(3) }])
        : []
    }
    if (d.form !== 'count') return []
    const visible = VISIBLE[d.solid]?.[d.ask]
    const others = (['faces', 'edges', 'vertices'] as const).filter((c) => c !== d.ask)
    return distinctBugs(correct, [
      visible !== undefined
        ? { tag: 'geo.solids.count.visible-only', answer: numberValue(visible) }
        : undefined,
      d.ask === 'edges'
        ? { tag: 'geo.solids.count.edge-per-face', answer: numberValue(SIDES_OF_FACES[d.solid]) }
        : undefined,
      ...others.map((c) => ({
        tag: 'geo.solids.count.mixed-up',
        answer: numberValue(COUNTS[d.solid][c]),
      })),
    ])
  },
  render(d, t) {
    const input = { kind: 'number' as const }
    const scenes = [sceneOf(d)]
    switch (d.form) {
      case 'count':
        return { ...t.say(`geo.solids.count.prompt.${d.ask}`, { solid: d.solid }), scenes, input }
      case 'flat':
        return { ...t.say('geo.solids.count.prompt.flat', { solid: d.solid }), scenes, input }
      case 'shape':
        return {
          ...t.say(`geo.solids.count.prompt.${d.shape}`, { solid: d.solid }),
          scenes,
          input,
        }
      case 'length':
        return {
          ...t.say('geo.solids.count.prompt.length', { length: cm(d.lengths[d.ask]) }),
          scenes,
          input,
        }
    }
  },
  explain(d, t) {
    const n = answerOf(d)
    switch (d.form) {
      case 'count': {
        const how: Step =
          d.ask === 'edges'
            ? {
                ...t.say(`geo.solids.count.step.edges.${d.solid}`),
                math: t.latex(edgeSum(d.solid)),
              }
            : t.say(`geo.solids.count.step.${d.ask}.${d.solid}`)
        return [
          t.say(
            d.ask === 'faces'
              ? 'geo.solids.count.step.hidden-faces'
              : 'geo.solids.count.step.hidden',
          ),
          how,
          t.say(`geo.solids.count.step.result.${d.ask}`, { solid: d.solid, n }),
        ]
      }
      case 'flat':
        return [
          t.say(`geo.solids.count.step.flat.${d.solid}`),
          t.say('geo.solids.count.step.result.flat', { solid: d.solid, n }),
        ]
      case 'shape':
        return [
          t.say(`geo.solids.count.step.faces.${d.solid}`),
          t.say(`geo.solids.count.step.result.${d.shape}`, { solid: d.solid, n }),
        ]
      case 'length':
        return [
          t.say('geo.solids.count.step.directions'),
          t.say('geo.solids.count.step.result.length', { length: cm(d.lengths[d.ask]), n }),
        ]
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'count':
        return [t.say(`geo.solids.count.hint.${d.ask}`), t.say('geo.solids.count.hint.hidden')]
      case 'flat':
        return [t.say('geo.solids.count.hint.flat'), t.say(`geo.solids.count.hint.flat.${d.solid}`)]
      case 'shape':
        return [t.say('geo.solids.count.hint.hidden'), t.say(`geo.solids.count.hint.${d.solid}`)]
      case 'length':
        return [t.say('geo.solids.count.hint.parallel'), t.say('geo.solids.count.hint.hidden')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.solids.count.visible-only':
        return t.say('geo.solids.count.feedback.visible')
      case 'geo.solids.count.edge-per-face':
        return t.say('geo.solids.count.feedback.edge-per-face')
      case 'geo.solids.count.mixed-up':
        return d.form === 'count' ? t.say(`geo.solids.count.feedback.mixed.${d.ask}`) : undefined
      default:
        return undefined
    }
  },
})

/** Counting edges systematically (theory.md section 5): 4 + 4 + 4, 3 + 3 + 3, 4 + 4. */
function edgeSum(solid: Polyhedron) {
  const parts = solid === 'prism' ? [3, 3, 3] : solid === 'pyramid' ? [4, 4] : [4, 4, 4]
  return E.eq(E.add(...parts.map((p) => E.num(p))), E.num(COUNTS[solid].edges))
}
