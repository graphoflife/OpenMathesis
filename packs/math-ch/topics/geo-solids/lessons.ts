/**
 * Lessons of geo.solids (theory.md section 8): naming by "kann rollen" and the faces; cube buildings
 * by layers (B) and by the Bauplan; touch and count edges (A); folding a net in the head (C).
 */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { COUNT_GENERATOR, type CountData } from './count.ts'
import { CUBES_GENERATOR, type CubesData } from './cubes.ts'
import { NAME_GENERATOR, type NameData } from './name.ts'
import { NETS_GENERATOR, type NetsData } from './nets.ts'

/** A cuboid with the face shown in front among the choices. */
const NAME_CUBOID: NameData = {
  form: 'picture',
  solid: 'cuboid',
  options: ['cube', 'rectangle', 'cuboid', 'cylinder'],
}
/** Two layers: 4 below, 2 above. */
const LAYERS: CubesData = {
  form: 'iso',
  heights: [
    [1, 2],
    [1, 2],
  ],
}
/** Bauplan 2, 3, 1, 1 (theory.md section 6). */
const PLAN: CubesData = {
  form: 'plan',
  heights: [
    [2, 3],
    [1, 1],
  ],
}
const CUBE_EDGES: CountData = { form: 'count', solid: 'cube', ask: 'edges' }
/** The cross net with letters; A in the middle, opposite F. */
const CROSS: NetsData = {
  form: 'opposite',
  cells: [
    [1, 3],
    [0, 2],
    [1, 2],
    [2, 2],
    [1, 1],
    [1, 0],
  ],
  letters: ['B', 'C', 'A', 'E', 'D', 'F'],
  options: ['B', 'C', 'D', 'F'],
}

export const lessons = [
  defineLesson({
    id: 'geo.solids.name.roll',
    skill: 'geo.solids.name',
    names: localized(
      'Rollt er oder nicht?',
      'Est-ce qu’il roule ?',
      'Rotola o no?',
      'Does it roll?',
      'Rulla el u betg?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.solids.name.lesson.roll'),
        scene: { type: 'solid', kind: 'cylinder' },
      },
      {
        kind: 'explain',
        said: t.say('geo.solids.name.lesson.faces'),
        scene: { type: 'solid', kind: 'cube' },
      },
      { kind: 'example', generator: NAME_GENERATOR, level: 1, seed: 'lesson', data: NAME_CUBOID },
      {
        kind: 'practice',
        generator: NAME_GENERATOR,
        level: 0,
        said: t.say('geo.solids.name.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.cubes.count.layers',
    skill: 'geo.cubes.count',
    names: localized(
      'Schicht für Schicht',
      'Couche par couche',
      'Strato per strato',
      'Layer by layer',
      'Stresa per stresa',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.cubes.count.lesson.layers'),
        scene: { type: 'cubes', heights: LAYERS.heights },
      },
      { kind: 'example', generator: CUBES_GENERATOR, level: 1, seed: 'lesson', data: LAYERS },
      {
        kind: 'explain',
        said: t.say('geo.cubes.count.lesson.float'),
        scene: {
          type: 'cubes',
          heights: [
            [2, 2],
            [2, 1],
          ],
        },
      },
      {
        kind: 'practice',
        generator: CUBES_GENERATOR,
        level: 1,
        said: t.say('geo.cubes.count.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.cubes.count.plan',
    skill: 'geo.cubes.count',
    names: localized(
      'Der Bauplan',
      'Le plan de construction',
      'La pianta',
      'The building plan',
      'Il plan da construcziun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.cubes.count.lesson.plan-iso'),
        scene: { type: 'cubes', heights: PLAN.heights },
      },
      {
        kind: 'explain',
        said: t.say('geo.cubes.count.lesson.plan'),
        scene: { type: 'cubes', heights: PLAN.heights, view: 'top' },
      },
      { kind: 'example', generator: CUBES_GENERATOR, level: 2, seed: 'lesson', data: PLAN },
      {
        kind: 'practice',
        generator: CUBES_GENERATOR,
        level: 2,
        said: t.say('geo.cubes.count.lesson.practice-plan'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.solids.count.touch',
    skill: 'geo.solids.count',
    names: localized(
      'Fahre den Kanten nach',
      'Suis les arêtes',
      'Segui gli spigoli',
      'Trace the edges',
      'Va lung ils urs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.solids.count.lesson.words'),
        scene: { type: 'solid', kind: 'cube' },
      },
      { kind: 'explain', said: t.say('geo.solids.count.lesson.touch') },
      { kind: 'example', generator: COUNT_GENERATOR, level: 1, seed: 'lesson', data: CUBE_EDGES },
      {
        kind: 'practice',
        generator: COUNT_GENERATOR,
        level: 0,
        said: t.say('geo.solids.count.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.nets.fold',
    skill: 'geo.nets',
    names: localized(
      'Falten im Kopf',
      'Plier dans sa tête',
      'Piegare nella testa',
      'Folding in your head',
      'Plegar en il chau',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.nets.lesson.net'),
        scene: { type: 'solid', kind: 'cube', net: true },
      },
      { kind: 'explain', said: t.say('geo.nets.lesson.fold') },
      { kind: 'explain', said: t.say('geo.nets.lesson.rules') },
      { kind: 'example', generator: NETS_GENERATOR, level: 2, seed: 'lesson', data: CROSS },
      {
        kind: 'practice',
        generator: NETS_GENERATOR,
        level: 0,
        said: t.say('geo.nets.lesson.practice'),
      },
    ],
  }),
]
