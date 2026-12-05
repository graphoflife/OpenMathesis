/**
 * Lessons of geo.similarity (theory.md section 8): enlarging as "times, not
 * plus" (B), the photo that must not get squashed (A), area in copies (C), and
 * similar figures by their ratios and matching angles.
 */
import { E } from '@openmathesis/core'
import {
  defineLesson,
  type FigureScene,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { fracExpr, NBSP } from '../../src/lib.ts'
import { copiesScene, type EnlargeData } from './enlarge.ts'
import { label, rectangle } from './figures.ts'
import type { SimilarData } from './similar.ts'

/** 4 × 6 enlarged by 2.5 to 10 × 15, as a table. */
export function enlargeTable(t: Toolkit): TableScene {
  return {
    type: 'table',
    rows: [
      [t.msg('geo.similarity.original'), 4, 6],
      [t.msg('geo.similarity.image'), 10, 15],
    ],
    firstColumnHeader: true,
  }
}

/** A 2 × 3 rectangle, enlarged by 2 (4 × 6), and with 2 added to each side (4 × 5). */
export function photoScene(t: Toolkit): FigureScene {
  const rect = (x: number, w: number, h: number, tone: 'a' | 'b' | 'c', fill: boolean) => ({
    kind: 'polygon' as const,
    points: rectangle(x, 1, w, h),
    tone,
    fill,
    sideLabels: [label(t, w, 'cm'), label(t, h, 'cm'), null, null],
    rightAngles: [0, 1, 2, 3],
  })
  return {
    type: 'figure',
    grid: { width: 17, height: 8 },
    items: [rect(1, 2, 3, 'a', true), rect(6, 4, 6, 'b', false), rect(12, 4, 5, 'c', false)],
  }
}

/** Example of a mirrored pair of similar triangles. */
export const MIRRORED_TRIANGLES: SimilarData = {
  form: 'triangle',
  sides: [4, 6, 7],
  k: { n: 3, d: 2 },
  given: 2,
  asked: 0,
  how: 'mirror',
}

export const lessons = [
  defineLesson({
    id: 'geo.enlarge.times',
    skill: 'geo.enlarge',
    names: localized(
      'Vergrössern: mal, nicht plus',
      `Agrandir${NBSP}: fois, pas plus`,
      'Ingrandire: per, non più',
      'Enlarging: times, not plus',
      'Engrondir: giada, betg plus',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.enlarge.lesson.times', {
          eq: E.eq(E.divide(E.num(10), E.num(4)), E.num(5, 2)),
          eq2: E.eq(E.mul(E.num(6), E.num(5, 2)), E.num(15)),
        }),
        scene: enlargeTable(t),
      },
      { kind: 'example', generator: 'geo.enlarge.basic', level: 0, seed: 'lesson' },
      {
        kind: 'explain',
        said: t.say('geo.enlarge.lesson.reduce', { k: fracExpr(1, 2) }),
      },
      { kind: 'example', generator: 'geo.enlarge.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.enlarge.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.enlarge.photo',
    skill: 'geo.enlarge',
    names: localized(
      'Das Foto darf nicht gestaucht werden',
      'La photo ne doit pas être déformée',
      'La foto non deve deformarsi',
      'The photo must not get squashed',
      'La foto na dastga betg vegnir deformada',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.enlarge.lesson.photo'), scene: photoScene(t) },
      { kind: 'explain', said: t.say('geo.enlarge.lesson.photo-check') },
      { kind: 'example', generator: 'geo.enlarge.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'geo.enlarge.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.enlarge.area',
    skill: 'geo.enlarge',
    names: localized(
      'Flächen wachsen mit k mal k',
      'Les aires grandissent de k fois k',
      'Le aree crescono di k per k',
      'Areas grow by k times k',
      'Las surfatschas creschan cun k giada k',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('geo.enlarge.lesson.area'), scene: copiesScene(3) },
      { kind: 'explain', said: t.say('geo.enlarge.lesson.angles') },
      {
        kind: 'example',
        generator: 'geo.enlarge.basic',
        level: 4,
        seed: 'lesson',
        data: { form: 'area', area: 12, k: { n: 3, d: 1 } } satisfies EnlargeData,
      },
      {
        kind: 'practice',
        generator: 'geo.enlarge.basic',
        level: 4,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.similar.ratios',
    skill: 'geo.similar',
    names: localized(
      'Ähnlich: gleiche Form, gleiche Verhältnisse',
      `Semblables${NBSP}: même forme, mêmes rapports`,
      'Simili: stessa forma, stessi rapporti',
      'Similar: same shape, same ratios',
      'Sumegliant: medema furma, medemas proporziuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.similar.lesson.ratios', {
          eq1: E.eq(fracExpr(4, 6), fracExpr(2, 3)),
          eq2: E.eq(fracExpr(6, 9), fracExpr(2, 3)),
          eq3: E.eq(fracExpr(6, 8), fracExpr(3, 4)),
        }),
      },
      { kind: 'example', generator: 'geo.similar.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('geo.similar.lesson.match') },
      {
        kind: 'example',
        generator: 'geo.similar.basic',
        level: 3,
        seed: 'lesson',
        data: MIRRORED_TRIANGLES,
      },
      {
        kind: 'practice',
        generator: 'geo.similar.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
