/**
 * Lessons of geo.trig-right (theory.md section 8): similar triangles for the ratios; for the key skill
 * trig.solve-right the recipe (C) and the unit triangle (B); a sketch first for the applications.
 */
import { defineLesson, localized, type FigureScene } from '@openmathesis/pack-sdk'
import { rightTriangle } from './trig.ts'

const K = 'geo.trig-right.lesson'

/** Three right triangles 3-4-5, 6-8-10, 9-12-15 sharing the corner with the angle α. */
export const NESTED: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [12, 0],
        [12, 9],
        [0, 0],
      ],
      sideLabels: ['9', '15', '12'],
      rightAngles: [0],
      angleLabels: [null, null, 'α'],
    },
    {
      kind: 'polygon',
      points: [
        [8, 0],
        [8, 6],
        [0, 0],
      ],
      sideLabels: ['6', '10', null],
      rightAngles: [0],
      tone: 'a',
    },
    {
      kind: 'polygon',
      points: [
        [4, 0],
        [4, 3],
        [0, 0],
      ],
      sideLabels: ['3', '5', null],
      rightAngles: [0],
      tone: 'b',
    },
  ],
}

/** The triangle with the names of the sides seen from α. */
export const NAMED: FigureScene = rightTriangle(4, 3, 1, {
  ca: 'b',
  ab: 'c',
  bc: 'a',
  atA: 'α',
  atB: 'β',
})

/** The unit triangle: hypotenuse 1, legs sin α and cos α. */
export const UNIT: FigureScene = rightTriangle(8.19, 5.74, 1, {
  ca: 'cos α',
  ab: '1',
  bc: 'sin α',
  atA: 'α',
  atB: null,
})

/** The same triangle enlarged 12 times. */
const UNIT_12: FigureScene = rightTriangle(8.19, 5.74, 1, {
  ca: '12 · cos α',
  ab: '12',
  bc: '12 · sin α',
  atA: 'α',
  atB: null,
})

/** Slope triangle: 12 m up over 100 m. */
const SLOPE: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [12, 0],
        [12, 1.44],
        [0, 0],
      ],
      sideLabels: ['12 m', null, '100 m'],
      rightAngles: [0],
      angleLabels: [null, null, 'α'],
    },
  ],
}

/** Höhenwinkel at the hut, Tiefenwinkel at the summit: both start at a horizontal. */
const ELEVATION_DEPRESSION: FigureScene = {
  type: 'figure',
  items: [
    { kind: 'segment', from: [0, 0], to: [12, 0], dashed: true },
    { kind: 'segment', from: [0, 6], to: [12, 6], dashed: true },
    { kind: 'segment', from: [0, 0], to: [12, 6] },
    { kind: 'point', at: [0, 0], label: 'H' },
    { kind: 'point', at: [12, 6], label: 'G' },
    { kind: 'angle', vertex: [0, 0], from: [12, 0], to: [12, 6], label: 'ε' },
    { kind: 'angle', vertex: [12, 6], from: [0, 6], to: [0, 0], label: 'δ' },
  ],
}

export const lessons = [
  defineLesson({
    id: 'trig.ratios.similar',
    skill: 'trig.ratios',
    names: localized(
      'Ähnliche Dreiecke, gleiche Verhältnisse',
      'Triangles semblables, mêmes rapports',
      'Triangoli simili, stessi rapporti',
      'Similar triangles, equal ratios',
      'Triangels sumegliants, medems rapports',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.ratios.names`), scene: NAMED },
      { kind: 'explain', said: t.say(`${K}.ratios.similar`), scene: NESTED },
      { kind: 'explain', said: t.say(`${K}.ratios.definitions`) },
      { kind: 'example', generator: 'trig.ratios.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.ratios.basic',
        level: 1,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.solve-right.recipe',
    skill: 'trig.solve-right',
    names: localized(
      'Seiten und Winkel nach Rezept',
      'Côtés et angles avec la recette',
      'Lati e angoli con la ricetta',
      'Sides and angles by recipe',
      'Varts ed anguls tenor recept',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.solve.recipe`), scene: NAMED },
      { kind: 'example', generator: 'trig.solve-right.basic', level: 1, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.solve.denominator`) },
      { kind: 'example', generator: 'trig.solve-right.basic', level: 2, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.solve.angle`) },
      {
        kind: 'practice',
        generator: 'trig.solve-right.basic',
        level: 1,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.solve-right.unit-triangle',
    skill: 'trig.solve-right',
    names: localized(
      'Das Einheitsdreieck',
      'Le triangle unité',
      'Il triangolo unitario',
      'The unit triangle',
      'Il triangel unitar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.solve.unit`), scene: UNIT },
      { kind: 'explain', said: t.say(`${K}.solve.unit-enlarged`), scene: UNIT_12 },
      { kind: 'example', generator: 'trig.solve-right.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.solve-right.basic',
        level: 0,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
  defineLesson({
    id: 'trig.apply.sketch',
    skill: 'trig.apply',
    names: localized(
      'Zuerst eine Skizze',
      'D’abord un croquis',
      'Prima uno schizzo',
      'A sketch first',
      'L’emprim ina skizza',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${K}.apply.sketch`) },
      { kind: 'explain', said: t.say(`${K}.apply.slope`), scene: SLOPE },
      { kind: 'example', generator: 'trig.apply.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say(`${K}.apply.horizontal`), scene: ELEVATION_DEPRESSION },
      { kind: 'example', generator: 'trig.apply.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'trig.apply.basic',
        level: 1,
        said: t.say(`${K}.practice`),
      },
    ],
  }),
]
