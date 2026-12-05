/**
 * Lessons of geo.angles (theory.md section 8): angles as turns (A), the
 * straight line and the full turn (B), tearing off the corners of a triangle
 * (C) and, as the second variant of the key skill, the parallel through the
 * apex; degrees on the clock and on squared paper; polygons split into
 * triangles.
 */
import { defineLesson, type FigureScene, localized, type Point } from '@openmathesis/pack-sdk'
import { along, angleItem, regularPoints, trianglePoints } from './helpers.ts'
import { kindScene, TYPES_GENERATOR } from './kinds.ts'
import { LINES_GENERATOR, parallelScene } from './lines.ts'
import { MEASURE_GENERATOR } from './measure.ts'
import { POLYGON_GENERATOR } from './polygon.ts'
import { TRIANGLE_GENERATOR, triangleScene, type TriangleData } from './triangle.ts'

/** Spitz, recht and stumpf side by side: α = 50°, β = 90°, γ = 130°. */
export const THREE_KINDS: FigureScene = {
  type: 'figure',
  items: [
    angleItem([0, 0], 0, 50, 4, 'α'),
    { kind: 'angle', vertex: [7, 0], from: [11, 0], to: [7, 4], label: 'β', right: true },
    angleItem([16, 0], 0, 130, 4, 'γ'),
  ],
}

/** A 45° angle on squared paper. */
const GRID_45: FigureScene = {
  type: 'figure',
  grid: { width: 6, height: 5 },
  items: [{ kind: 'angle', vertex: [1, 1], from: [5, 1], to: [4, 4], label: '45°' }],
}

/** α, β and γ of a torn triangle side by side on a line. */
const TORN: FigureScene = {
  type: 'figure',
  items: [
    angleItem([0, 0], 0, 70, 5, 'β'),
    angleItem([0, 0], 70, 130, 5, 'γ'),
    angleItem([0, 0], 130, 180, 5, 'α'),
  ],
}

const TRIANGLE: readonly [number, number, number] = [50, 70, 60]

/** The parallel to AB through C: α and β come back at C as Wechselwinkel. */
export function parallelProof(): FigureScene {
  const pts = trianglePoints(TRIANGLE)
  const [a, b, c] = pts as [Point, Point, Point]
  const toA = (Math.atan2(a[1] - c[1], a[0] - c[0]) * 180) / Math.PI
  const toB = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: pts,
        angleLabels: ['α', 'β', null],
        vertexLabels: ['A', 'B', 'C'],
      },
      { kind: 'segment', from: along(180, 4, c), to: along(0, 4, c), dashed: true },
      angleItem(c, toA, 180, 2, 'α'),
      angleItem(c, toB, toA, 2, 'γ'),
      angleItem(c, 0, toB, 2, 'β'),
    ],
  }
}

/** A pentagon with the diagonals from one corner: three triangles. */
export function pentagonSplit(): FigureScene {
  const pts = regularPoints(5)
  const p0 = pts[0]!
  return {
    type: 'figure',
    items: [
      { kind: 'polygon', points: pts },
      { kind: 'segment', from: p0, to: pts[2]!, dashed: true },
      { kind: 'segment', from: p0, to: pts[3]!, dashed: true },
    ],
  }
}

/** Section 8 C: 50° and 60° given. */
const TWO_ANGLES: TriangleData = { form: 'two', angles: [50, 60, 70], ask: 2 }

export const lessons = [
  defineLesson({
    id: 'geo.angle.types.turn',
    skill: 'geo.angle.types',
    names: localized(
      'Winkel sind Drehungen',
      'Les angles sont des rotations',
      'Gli angoli sono rotazioni',
      'Angles are turns',
      'Angels èn rotaziuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.angle.types.lesson.turn'),
        scene: kindScene(90, 0, [5, 5]),
      },
      { kind: 'explain', said: t.say('geo.angle.types.lesson.kinds'), scene: THREE_KINDS },
      { kind: 'explain', said: t.say('geo.angle.types.lesson.more') },
      { kind: 'example', generator: TYPES_GENERATOR, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: TYPES_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'geo.angle.measure.degrees',
    skill: 'geo.angle.measure',
    names: localized(
      'Grad auf der Uhr und auf Karopapier',
      'Les degrés sur l’horloge et le quadrillage',
      'I gradi sull’orologio e sulla carta a quadretti',
      'Degrees on the clock and on squared paper',
      'Grads sin l’ura e sin il palpiri quadriglià',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.angle.measure.lesson.clock'),
        scene: { type: 'clock', hours: 3, minutes: 0 },
      },
      { kind: 'explain', said: t.say('geo.angle.measure.lesson.grid'), scene: GRID_45 },
      { kind: 'explain', said: t.say('geo.angle.measure.lesson.estimate') },
      { kind: 'example', generator: MEASURE_GENERATOR, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: MEASURE_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'geo.angle.lines.straight',
    skill: 'geo.angle.lines',
    names: localized(
      'Gerade und volle Drehung',
      'La droite et le tour complet',
      'La retta e il giro completo',
      'Straight line and full turn',
      'Lingia dretga e rotaziun cumpletta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.angle.lines.lesson.straight'),
        scene: {
          type: 'figure',
          items: [angleItem([0, 0], 0, 65, 5, '65°'), angleItem([0, 0], 65, 180, 5, '115°')],
        },
      },
      {
        kind: 'explain',
        said: t.say('geo.angle.lines.lesson.cross'),
        scene: {
          type: 'figure',
          items: [
            angleItem([0, 0], 0, 70, 4, 'α'),
            angleItem([0, 0], 70, 180, 4, 'β'),
            angleItem([0, 0], 180, 250, 4, 'α'),
            angleItem([0, 0], 250, 360, 4, 'β'),
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('geo.angle.lines.lesson.parallel'),
        scene: parallelScene(60, [
          { at: 'g', pos: 'ur', label: 'α' },
          { at: 'h', pos: 'ur', label: 'α' },
          { at: 'h', pos: 'll', label: 'α' },
        ]),
      },
      { kind: 'example', generator: LINES_GENERATOR, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: LINES_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'geo.angle.triangle.corners',
    skill: 'geo.angle.triangle',
    names: localized(
      'Die Ecken abreissen',
      'Déchirer les coins',
      'Strappare gli angoli',
      'Tearing off the corners',
      'Stgarpar ils cantuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.angle.triangle.lesson.tear'),
        scene: triangleScene(TRIANGLE, ['α', 'β', 'γ']),
      },
      { kind: 'explain', said: t.say('geo.angle.triangle.lesson.line'), scene: TORN },
      {
        kind: 'example',
        generator: TRIANGLE_GENERATOR,
        level: 0,
        seed: 'lesson',
        data: TWO_ANGLES,
      },
      {
        kind: 'practice',
        generator: TRIANGLE_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  // Second variant of the key skill: the reason with the parallel through C (section 1).
  defineLesson({
    id: 'geo.angle.triangle.parallel',
    skill: 'geo.angle.triangle',
    names: localized(
      'Die Parallele durch die Spitze',
      'La parallèle par le sommet',
      'La parallela per il vertice',
      'The parallel through the top corner',
      'La parallela tras il piz',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.angle.triangle.lesson.parallel'),
        scene: parallelProof(),
      },
      { kind: 'explain', said: t.say('geo.angle.triangle.lesson.isosceles') },
      { kind: 'example', generator: TRIANGLE_GENERATOR, level: 2, seed: 'parallel' },
      {
        kind: 'practice',
        generator: TRIANGLE_GENERATOR,
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.angle.polygon.split',
    skill: 'geo.angle.polygon',
    names: localized(
      'Vielecke in Dreiecke zerlegen',
      'Découper les polygones en triangles',
      'Dividere i poligoni in triangoli',
      'Splitting polygons into triangles',
      'Divider poligons en triangels',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.angle.polygon.lesson.split'), scene: pentagonSplit() },
      { kind: 'explain', said: t.say('geo.angle.polygon.lesson.regular') },
      { kind: 'example', generator: POLYGON_GENERATOR, level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: POLYGON_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
