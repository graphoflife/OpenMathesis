/**
 * geo.solids.name (theory.md sections 3 and 6): name a solid. Level 1 a drawing of a cube, cuboid,
 * sphere or cylinder; level 2 all seven solids with the face's name among the choices; level 3 an
 * everyday object; level 4 a property ("kann rollen", "nur ebene Flächen").
 */
import type { AnswerValue, Rng } from '@openmathesis/core'
import { defineGenerator, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'
import {
  FLAT_NAME,
  POLYHEDRA,
  ROUND,
  SCENE_KIND,
  SOLIDS,
  SWAPPED,
  shapeWord,
  swapTag,
  type ShapeName,
  type Solid,
} from './helpers.ts'

export const NAME_GENERATOR = 'geo.solids.name.basic'

/** Everyday objects and their solid (theory.md section 7, contexts). */
export const OBJECTS = {
  can: 'cylinder',
  candle: 'cylinder',
  ball: 'sphere',
  orange: 'sphere',
  marble: 'sphere',
  die: 'cube',
  shoebox: 'cuboid',
  brick: 'cuboid',
  znueniBox: 'cuboid',
  cornet: 'cone',
  partyHat: 'cone',
  tent: 'prism',
  chocolatePack: 'prism',
} as const satisfies Record<string, Solid>
export type ObjectKey = keyof typeof OBJECTS

export type NameData =
  /** Which solid is drawn? */
  | { readonly form: 'picture'; readonly solid: Solid; readonly options: readonly ShapeName[] }
  /** Which solid looks like this object? */
  | { readonly form: 'object'; readonly object: ObjectKey; readonly options: readonly ShapeName[] }
  /** Which of these solids can roll / has only flat faces? */
  | {
      readonly form: 'property'
      readonly property: 'rolls' | 'flat'
      readonly options: readonly Solid[]
    }

type NameStage = 'four' | 'seven' | 'object' | 'property'

interface NameLevel extends LevelDef {
  readonly stage: NameStage
}

const LEVELS: readonly NameLevel[] = [
  {
    b: -1.2,
    stage: 'four',
    names: localized(
      'Würfel, Quader, Kugel, Zylinder',
      'Cube, pavé, boule, cylindre',
      'Cubo, parallelepipedo, sfera, cilindro',
      'Cube, cuboid, sphere, cylinder',
      'Cub, quader, culla, cilinder',
    ),
  },
  {
    b: -0.4,
    stage: 'seven',
    names: localized(
      'Alle sieben Körper',
      'Les sept solides',
      'Tutti e sette i solidi',
      'All seven solids',
      'Tut ils set corps',
    ),
  },
  {
    b: 0.4,
    stage: 'object',
    names: localized(
      'Körper im Alltag',
      'Les solides au quotidien',
      'Solidi nella vita di tutti i giorni',
      'Solids in everyday life',
      'Corps en la vita da mintgadi',
    ),
  },
  {
    b: 1.1,
    stage: 'property',
    names: localized(
      'Rollen oder nicht rollen',
      'Rouler ou ne pas rouler',
      'Rotolare o no',
      'Rolling or not rolling',
      'Rullar u betg rullar',
    ),
  },
]

const FOUR: readonly Solid[] = ['cube', 'cuboid', 'sphere', 'cylinder']

/** The solid the item asks for. */
export function solidOf(d: NameData): Solid {
  if (d.form === 'picture') return d.solid
  if (d.form === 'object') return OBJECTS[d.object]
  const right = d.property === 'rolls' ? ROUND : POLYHEDRA
  return d.options.find((s) => right.includes(s))!
}

/** Four options: the solid, its face's name, the swapped name (or another solid), one more solid. */
function optionsFor(rng: Rng, solid: Solid): ShapeName[] {
  const options: ShapeName[] = [solid, FLAT_NAME[solid]]
  const swap = SWAPPED[solid]
  if (swap) options.push(swap)
  const others = SOLIDS.filter((s) => !options.includes(s))
  options.push(...rng.sample(others, 4 - options.length))
  return rng.shuffle(options)
}

function generate(level: NameLevel, rng: Rng): NameData {
  switch (level.stage) {
    case 'four':
      return { form: 'picture', solid: rng.pick(FOUR), options: rng.shuffle(FOUR) }
    case 'seven': {
      const solid = rng.pick(SOLIDS)
      return { form: 'picture', solid, options: optionsFor(rng, solid) }
    }
    case 'object': {
      const object = rng.pick(Object.keys(OBJECTS) as ObjectKey[])
      return { form: 'object', object, options: optionsFor(rng, OBJECTS[object]) }
    }
    case 'property': {
      const property = rng.chance(0.5) ? 'rolls' : 'flat'
      const [right, wrong] = property === 'rolls' ? [ROUND, POLYHEDRA] : [POLYHEDRA, ROUND]
      const options = rng.shuffle([rng.pick(right), ...rng.sample(wrong, 3)])
      return { form: 'property', property, options }
    }
  }
}

function check(d: NameData, level: NameLevel): string[] {
  const problems: string[] = []
  const stageForm = { four: 'picture', seven: 'picture', object: 'object', property: 'property' }
  if (d.form !== stageForm[level.stage]) problems.push(`form ${d.form} is not in the level`)
  if (d.options.length !== 4 || new Set(d.options).size !== 4)
    problems.push('four different options')
  const solid = solidOf(d)
  if (!(d.options as readonly ShapeName[]).includes(solid)) problems.push('the answer is an option')
  if (level.stage === 'four' && !FOUR.includes(solid))
    problems.push('only cube, cuboid, sphere, cylinder')
  if (d.form === 'property') {
    const right = d.property === 'rolls' ? ROUND : POLYHEDRA
    if (d.options.filter((s) => right.includes(s)).length !== 1) problems.push('exactly one fits')
  }
  return problems
}

const correctIndex = (d: NameData) => (d.options as readonly ShapeName[]).indexOf(solidOf(d))

const choice = (d: NameData, s: ShapeName | undefined): AnswerValue | undefined => {
  const index = s === undefined ? -1 : (d.options as readonly ShapeName[]).indexOf(s)
  return index < 0 ? undefined : { kind: 'choice', index }
}

export const nameGenerator = defineGenerator({
  id: NAME_GENERATOR,
  skill: 'geo.solids.name',
  levels: LEVELS,
  generate,
  check,
  answer: (d: NameData) => ({ kind: 'choice', count: d.options.length, correct: correctIndex(d) }),
  bugs(d) {
    if (d.form === 'property') return []
    const solid = solidOf(d)
    const flat = choice(d, FLAT_NAME[solid])
    const swap = choice(d, SWAPPED[solid])
    return distinctBugs({ kind: 'choice', index: correctIndex(d) }, [
      flat ? { tag: 'geo.solids.name.flat-name', answer: flat } : undefined,
      swap ? { tag: swapTag(solid), answer: swap } : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'choice' as const, options: d.options.map((s) => shapeWord(t, s)) }
    if (d.form === 'picture') {
      return {
        ...t.say('geo.solids.name.prompt.picture'),
        scenes: [{ type: 'solid', kind: SCENE_KIND[d.solid], conceal: true }],
        input,
      }
    }
    if (d.form === 'object') {
      return { ...t.say('geo.solids.name.prompt.object', { object: d.object }), input }
    }
    return { ...t.say(`geo.solids.name.prompt.${d.property}`), input }
  },
  explain(d, t) {
    const solid = solidOf(d)
    const name = shapeWord(t, solid)
    if (d.form === 'property') {
      return [
        t.say(`geo.solids.name.step.${d.property}`),
        t.say('geo.solids.name.step.only', { name, property: d.property }),
      ]
    }
    return [
      t.say(`geo.solids.name.step.${solid}`),
      d.form === 'object'
        ? t.say('geo.solids.name.step.object', { object: d.object })
        : t.say('geo.solids.name.step.name', { name }),
    ]
  },
  hints(d, t) {
    if (d.form === 'property') {
      return [t.say('geo.solids.name.hint.try'), t.say(`geo.solids.name.hint.${d.property}`)]
    }
    return [t.say('geo.solids.name.hint.roll'), t.say(`geo.solids.name.hint.${solidOf(d)}`)]
  },
  feedback(tag, d, t) {
    const solid = solidOf(d)
    if (tag === 'geo.solids.name.flat-name') {
      return t.say('geo.solids.name.feedback.flat', { flat: shapeWord(t, FLAT_NAME[solid]) })
    }
    if (tag === 'geo.solids.name.cube-cuboid') return t.say(`geo.solids.name.feedback.${solid}`)
    if (tag === 'geo.solids.name.cone-pyramid') return t.say(`geo.solids.name.feedback.${solid}`)
    return undefined
  },
})
