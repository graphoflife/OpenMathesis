/**
 * Lessons of geo.perimeter-area (theory.md section 8): fence and lawn, rows of squares, cut and move.
 * The key skill geo.rect.area has two variants: rows of squares, and fence against lawn.
 */
import { E } from '@openmathesis/core'
import { defineLesson, type FigureScene, type Toolkit, localized } from '@openmathesis/pack-sdk'
import { columnPoints, lab } from './common.ts'
import type { RectPerimeterData } from './rect-perimeter.ts'
import type { RectAreaData } from './rect-area.ts'
import type { CompositeData } from './composite.ts'
import type { TriangleData } from './triangle.ts'

/** A w × h rectangle on squared paper, sides labelled in cm (or not). */
export function gridRect(t: Toolkit | undefined, w: number, h: number): FigureScene {
  const points = columnPoints(
    Array.from({ length: w }, () => h),
    1,
    1,
  )
  return {
    type: 'figure',
    grid: { width: w + 2, height: h + 2 },
    items: [
      {
        kind: 'polygon',
        points,
        fill: true,
        ...(t ? { sideLabels: [lab(t, w, 'cm'), lab(t, h, 'cm'), null, null] } : {}),
      },
    ],
  }
}

/** 6 × 2 and 4 × 4: the same perimeter, different areas (theory.md section 1). */
export const SAME_PERIMETER: FigureScene = {
  type: 'figure',
  grid: { width: 14, height: 6 },
  items: [
    {
      kind: 'polygon',
      points: [
        [1, 1],
        [7, 1],
        [7, 3],
        [1, 3],
      ],
      fill: true,
    },
    {
      kind: 'polygon',
      points: [
        [9, 1],
        [13, 1],
        [13, 5],
        [9, 5],
      ],
      fill: true,
      tone: 'b',
    },
  ],
}

/** Shape with whole and half squares: a 3 × 2 rectangle with a triangle at the right end. */
export const HALVES: FigureScene = {
  type: 'figure',
  grid: { width: 7, height: 4 },
  items: [
    {
      kind: 'polygon',
      points: [
        [1, 1],
        [6, 1],
        [4, 3],
        [1, 3],
      ],
      fill: true,
    },
  ],
}

/** Parallelogram g = 6, h = 4 and the rectangle after cutting and moving. */
export const CUT_AND_MOVE: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [6, 0],
        [9, 4],
        [3, 4],
      ],
    },
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [3, 0],
        [3, 4],
      ],
      fill: true,
      tone: 'b',
    },
    {
      kind: 'polygon',
      points: [
        [6, 0],
        [9, 0],
        [9, 4],
      ],
      fill: true,
      tone: 'c',
    },
    { kind: 'segment', from: [3, 4], to: [3, 0], dashed: true, label: 'h' },
  ],
}

/** Two equal triangles make a parallelogram. */
export const TWO_TRIANGLES: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [6, 0],
        [3, 4],
      ],
      fill: true,
    },
    {
      kind: 'polygon',
      points: [
        [6, 0],
        [9, 4],
        [3, 4],
      ],
      fill: true,
      tone: 'b',
    },
    { kind: 'segment', from: [3, 4], to: [3, 0], dashed: true, label: 'h' },
  ],
}

const P = 'geo.perimeter-area.lesson'

export const lessons = [
  defineLesson({
    id: 'geo.perimeter.grid.walk',
    skill: 'geo.perimeter.grid',
    names: localized(
      'Umfang: einmal rundherum',
      'Périmètre : faire le tour',
      'Perimetro: fare il giro',
      'Perimeter: once round',
      'Circumferenza: ina giada enturn',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.walk`), scene: gridRect(t, 5, 3) },
      {
        kind: 'explain',
        said: t.say(`${P}.walk-count`, {
          eq: E.eq(E.add(E.num(5), E.num(3), E.num(5), E.num(3)), E.num(16)),
        }),
      },
      { kind: 'example', generator: 'geo.perimeter.grid.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.perimeter.grid.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.area.grid.cover',
    skill: 'geo.area.grid',
    names: localized(
      'Fläche: Häuschen zählen',
      'Aire : compter les carrés',
      'Area: contare i quadretti',
      'Area: counting squares',
      'Surfatscha: dumbrar quadrats',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.cover`), scene: gridRect(undefined, 5, 3) },
      { kind: 'explain', said: t.say(`${P}.halves`), scene: HALVES },
      { kind: 'example', generator: 'geo.area.grid.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.area.grid.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.rect.perimeter.fence',
    skill: 'geo.rect.perimeter',
    names: localized(
      'Umfang des Rechtecks: der Zaun',
      'Périmètre du rectangle : la clôture',
      'Perimetro del rettangolo: il recinto',
      'Perimeter of a rectangle: the fence',
      'Circumferenza dal rectangel: la saiv',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${P}.fence`, {
          eq: E.eq(E.add(E.num(7), E.num(4), E.num(7), E.num(4)), E.num(22)),
          eq2: E.eq(E.mul(E.num(2), E.group(E.add(E.num(7), E.num(4)))), E.num(22)),
        }),
      },
      {
        kind: 'example',
        generator: 'geo.rect.perimeter.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'rect', a: 7, b: 4, unit: 'cm' } satisfies RectPerimeterData,
      },
      {
        kind: 'example',
        generator: 'geo.rect.perimeter.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'missing', a: 10, b: 5, unit: 'cm' } satisfies RectPerimeterData,
      },
      {
        kind: 'practice',
        generator: 'geo.rect.perimeter.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.rect.area.rows',
    skill: 'geo.rect.area',
    names: localized(
      'Fläche des Rechtecks: Reihen mal Häuschen',
      'Aire du rectangle : rangées fois carrés',
      'Area del rettangolo: righe per quadretti',
      'Area of a rectangle: rows times squares',
      'Surfatscha dal rectangel: lingias giada quadrats',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${P}.rows`, { eq: E.eq(E.mul(E.num(4), E.num(7)), E.num(28)) }),
        scene: gridRect(t, 7, 4),
      },
      { kind: 'explain', said: t.say(`${P}.formula`) },
      {
        kind: 'example',
        generator: 'geo.rect.area.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'rect', a: 8, b: 5, unit: 'cm' } satisfies RectAreaData,
      },
      {
        kind: 'practice',
        generator: 'geo.rect.area.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.rect.area.fence-lawn',
    skill: 'geo.rect.area',
    names: localized(
      'Zaun oder Rasen?',
      'Clôture ou pelouse ?',
      'Recinto o prato?',
      'Fence or lawn?',
      'Saiv u prà?',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.fence-lawn`), scene: gridRect(t, 7, 4) },
      { kind: 'explain', said: t.say(`${P}.same-perimeter`), scene: SAME_PERIMETER },
      {
        kind: 'example',
        generator: 'geo.rect.area.basic',
        level: 3,
        seed: 'lesson',
        data: { form: 'word', a: 6, b: 4, unit: 'm', context: 'lawn' } satisfies RectAreaData,
      },
      {
        kind: 'practice',
        generator: 'geo.rect.area.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.area.composite.split',
    skill: 'geo.area.composite',
    names: localized(
      'Zerlegen oder ergänzen',
      'Décomposer ou compléter',
      'Scomporre o completare',
      'Split or complete',
      'Decumponer u cumplettar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.split`) },
      {
        kind: 'example',
        generator: 'geo.area.composite.basic',
        level: 0,
        seed: 'lesson',
        data: {
          form: 'l-area',
          W: 12,
          H: 8,
          w: 4,
          h: 3,
          x: 0,
          y: 0,
          unit: 'm',
        } satisfies CompositeData,
      },
      { kind: 'explain', said: t.say(`${P}.complete`) },
      {
        kind: 'example',
        generator: 'geo.area.composite.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'minus',
          W: 5,
          H: 3,
          w: 2,
          h: 1,
          x: 2,
          y: 1,
          unit: 'm',
          context: 'wall',
        } satisfies CompositeData,
      },
      {
        kind: 'practice',
        generator: 'geo.area.composite.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.triangle.area.cut',
    skill: 'geo.triangle.area',
    names: localized(
      'Schneiden und verschieben',
      'Découper et déplacer',
      'Tagliare e spostare',
      'Cut and move',
      'Tagliar e spustar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${P}.cut`), scene: CUT_AND_MOVE },
      { kind: 'explain', said: t.say(`${P}.two-triangles`), scene: TWO_TRIANGLES },
      {
        kind: 'example',
        generator: 'geo.triangle.area.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'acute', g: 8, h: 5, d: 3, s: 0, unit: 'cm' } satisfies TriangleData,
      },
      {
        kind: 'practice',
        generator: 'geo.triangle.area.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
