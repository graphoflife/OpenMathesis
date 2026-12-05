/**
 * Lessons of geo.symmetry (theory.md section 8): folding (A) for the axis; for reflecting, the
 * pocket mirror on the axis (B) and corner by corner (C).
 */
import { defineLesson, type FigureScene, localized } from '@openmathesis/pack-sdk'
import { AXIS_GENERATOR, type AxisData } from './axis.ts'
import { MIRROR_GENERATOR } from './mirror.ts'
import { fitScene, shapePolygon } from './shapes.ts'

/** The house and its upright axis: "is the line an axis?" (yes). */
const HOUSE_AXIS: AxisData = { form: 'yesno', shape: 'house', turn: 0, line: 0 }

/** Section 8 B: P three squares left of the axis, P' three squares right of it. */
const MIRROR_P: FigureScene = {
  type: 'figure',
  grid: { width: 12, height: 8 },
  items: [
    { kind: 'axis', from: [6, 0], to: [6, 8] },
    { kind: 'point', at: [3, 4], label: 'P', tone: 'a' },
    { kind: 'point', at: [9, 4], label: "P'", tone: 'b' },
    { kind: 'segment', from: [3, 4], to: [9, 4], dashed: true, tone: 'b' },
  ],
}

/** Section 8 C: triangle ABC and its image A'B'C' in a vertical axis. */
const CORNERS: FigureScene = {
  type: 'figure',
  grid: { width: 12, height: 8 },
  items: [
    { kind: 'axis', from: [6, 0], to: [6, 8] },
    {
      kind: 'polygon',
      points: [
        [1, 1],
        [4, 2],
        [2, 6],
      ],
      fill: true,
      tone: 'a',
      vertexLabels: ['A', 'B', 'C'],
    },
    {
      kind: 'polygon',
      points: [
        [11, 1],
        [8, 2],
        [10, 6],
      ],
      fill: true,
      tone: 'b',
      vertexLabels: ["A'", "B'", "C'"],
    },
  ],
}

export const lessons = [
  defineLesson({
    id: 'geo.symmetry.axis.fold',
    skill: 'geo.symmetry.axis',
    names: localized(
      'Im Kopf falten',
      'Plier dans sa tête',
      'Piegare a mente',
      'Folding in your head',
      'Ballar en il chau',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.symmetry.axis.lesson.fold'),
        scene: fitScene(
          [shapePolygon('rectangle'), { kind: 'axis', from: [3, -1], to: [3, 5] }],
          true,
        ),
      },
      {
        kind: 'explain',
        said: t.say('geo.symmetry.axis.lesson.diagonal'),
        scene: fitScene(
          [shapePolygon('rectangle'), { kind: 'axis', from: [-1.5, -1], to: [7.5, 5] }],
          true,
        ),
      },
      { kind: 'example', generator: AXIS_GENERATOR, level: 0, seed: 'lesson', data: HOUSE_AXIS },
      {
        kind: 'practice',
        generator: AXIS_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.symmetry.mirror.mirror',
    skill: 'geo.symmetry.mirror',
    names: localized(
      'Ein Spiegel auf der Achse',
      'Un miroir sur l’axe',
      'Uno specchio sull’asse',
      'A mirror on the line',
      'In spievel sin l’axa',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.symmetry.mirror.lesson.mirror'), scene: MIRROR_P },
      { kind: 'example', generator: MIRROR_GENERATOR, level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: MIRROR_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  // Second variant of the key skill: corner by corner (section 8 C).
  defineLesson({
    id: 'geo.symmetry.mirror.corners',
    skill: 'geo.symmetry.mirror',
    names: localized(
      'Ecke für Ecke',
      'Coin par coin',
      'Angolo per angolo',
      'Corner by corner',
      'Cantun per cantun',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.symmetry.mirror.lesson.corners'), scene: CORNERS },
      { kind: 'example', generator: MIRROR_GENERATOR, level: 2, seed: 'lesson-corners' },
      {
        kind: 'practice',
        generator: MIRROR_GENERATOR,
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
