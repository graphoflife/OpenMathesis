/**
 * Lessons of geo.plane-shapes (theory.md section 8): looking at the shapes and
 * turning them in the head (two variants for geo.shapes.name), walking round a
 * figure to count corners, and the property check for quadrilaterals.
 */
import { defineLesson, localized, type FigureScene } from '@openmathesis/pack-sdk'
import { NON_CONVEX, outlineScene, PENTAGONS } from './count.ts'
import { PROTOTYPE, VARIANTS, type GeoShapesNameData } from './name.ts'
import { marked, SHAPES, type GeoShapesPropertiesData } from './properties.ts'
import { fourShapes, item, moved, shift } from './shapes.ts'

/** The four prototypes, not concealed: a lesson names them. */
const prototypes: FigureScene = {
  ...fourShapes(
    [PROTOTYPE.triangle, PROTOTYPE.square, PROTOTYPE.rectangle, PROTOTYPE.circle],
    4,
    2,
  ),
  conceal: false,
}

const squareOnCorner = VARIANTS.square[0]![0]

/** An upright square and the same square on its corner. */
const turnedSquare: FigureScene = {
  type: 'figure',
  items: [item(moved(PROTOTYPE.square, 0, 0)), item(moved(squareOnCorner, 6, 0))],
}

const TURNED_SQUARE: GeoShapesNameData = {
  form: 'tap',
  asked: 'square',
  turned: true,
  shapes: [PROTOTYPE.rectangle, squareOnCorner, PROTOTYPE.triangle, PROTOTYPE.circle],
}

const TILTED_SQUARE: GeoShapesPropertiesData = {
  form: 'exact',
  points: shift(SHAPES.square[2]!, 3, 2),
  options: ['rhombus', 'rectangle', 'square', 'kite'],
}

export const lessons = [
  defineLesson({
    id: 'geo.shapes.name.look',
    skill: 'geo.shapes.name',
    names: localized(
      'Vier Formen',
      'Quatre formes',
      'Quattro forme',
      'Four shapes',
      'Quatter furmas',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.shapes.name.lesson.look'), scene: prototypes },
      { kind: 'explain', said: t.say('geo.shapes.name.lesson.square') },
      { kind: 'example', generator: 'geo.shapes.name.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.shapes.name.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.shapes.name.turn',
    skill: 'geo.shapes.name',
    names: localized(
      'Im Kopf drehen',
      'Tourner dans sa tête',
      'Girare a mente',
      'Turning in your head',
      'Volver en il chau',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.shapes.name.lesson.turn'), scene: turnedSquare },
      {
        kind: 'example',
        generator: 'geo.shapes.name.basic',
        level: 1,
        seed: 'lesson',
        data: TURNED_SQUARE,
      },
      {
        kind: 'practice',
        generator: 'geo.shapes.name.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.shapes.count.walk',
    skill: 'geo.shapes.count',
    names: localized(
      'Rundherum zählen',
      'Compter en faisant le tour',
      'Contare facendo il giro',
      'Walking round',
      'Dumbrar enturn',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.shapes.count.lesson.walk'),
        scene: outlineScene(shift(PENTAGONS[0]!, 2, 0), true),
      },
      {
        kind: 'explain',
        said: t.say('geo.shapes.count.lesson.inner'),
        scene: outlineScene(shift(NON_CONVEX[0]!, 1, 0), true),
      },
      { kind: 'example', generator: 'geo.shapes.count.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.shapes.count.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.shapes.properties.check',
    skill: 'geo.shapes.properties',
    names: localized(
      'Eigenschaften prüfen',
      'Vérifier les propriétés',
      'Controllare le proprietà',
      'Checking properties',
      'Controllar caracteristicas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.shapes.properties.lesson.rectangle'),
        scene: marked(shift(SHAPES.rectangle[0]!, 2, 2)),
      },
      {
        kind: 'explain',
        said: t.say('geo.shapes.properties.lesson.square'),
        scene: marked(shift(SHAPES.square[0]!, 3, 2)),
      },
      {
        kind: 'explain',
        said: t.say('geo.shapes.properties.lesson.parallel'),
        scene: marked(shift(SHAPES.parallelogram[1]!, 2, 2), true),
      },
      {
        kind: 'example',
        generator: 'geo.shapes.properties.basic',
        level: 3,
        seed: 'lesson',
        data: TILTED_SQUARE,
      },
      {
        kind: 'practice',
        generator: 'geo.shapes.properties.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
