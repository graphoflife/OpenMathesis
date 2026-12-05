/** Lessons (theory.md section 8): evening out and sharing a total for the mean, the middle for the median. */
import { E } from '@openmathesis/core'
import { type ChartScene, defineLesson, localized } from '@openmathesis/pack-sdk'
import type { DataMeanData, DataMedianData } from './generators.ts'

/** Three towers of 3, 5 and 7 cubes (theory.md section 8 A). */
export const TOWERS: ChartScene = {
  type: 'chart',
  kind: 'column',
  categories: ['A', 'B', 'C'],
  values: [3, 5, 7],
  max: 8,
  step: 1,
}

/** The same towers evened out: 5, 5, 5. */
export const TOWERS_EVEN: ChartScene = { ...TOWERS, values: [5, 5, 5] }

const n = (v: number) => E.num(v)

export const lessons = [
  defineLesson({
    id: 'data.mean.even-out',
    skill: 'data.mean',
    names: localized(
      'Mittelwert: ausgleichen',
      'Moyenne : égaliser',
      'Media: pareggiare',
      'Mean: evening out',
      'Media: egualisar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('data.mean.lesson.towers'), scene: TOWERS },
      { kind: 'explain', said: t.say('data.mean.lesson.evened'), scene: TOWERS_EVEN },
      {
        kind: 'example',
        generator: 'data.mean.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'chart', ctx: 'towers', dp: 0, values: [2, 6, 4, 8] } satisfies DataMeanData,
      },
      {
        kind: 'practice',
        generator: 'data.mean.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.mean.share',
    skill: 'data.mean',
    names: localized(
      'Mittelwert: die Summe gerecht teilen',
      'Moyenne : partager la somme équitablement',
      'Media: dividere la somma in parti uguali',
      'Mean: sharing the total fairly',
      'Media: parter la summa giustamain',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.mean.lesson.share', {
          sum: E.eq(E.add(n(4), n(7), n(7), n(10)), n(28)),
          mean: E.eq(E.divide(n(28), n(4)), n(7)),
        }),
      },
      {
        kind: 'example',
        generator: 'data.mean.basic',
        level: 1,
        seed: 'lesson',
        data: {
          form: 'list',
          ctx: 'reading',
          dp: 0,
          values: [20, 35, 15, 40, 27],
        } satisfies DataMeanData,
      },
      {
        kind: 'example',
        generator: 'data.mean.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'table',
          ctx: 'goals',
          dp: 0,
          values: [2, 0, 3, 0, 5],
        } satisfies DataMeanData,
      },
      {
        kind: 'practice',
        generator: 'data.mean.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.median.middle',
    skill: 'data.median',
    names: localized(
      'Median: der Wert in der Mitte',
      'Médiane : la valeur du milieu',
      'Mediana: il valore centrale',
      'Median: the value in the middle',
      'Median: la valur en il mez',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('data.median.lesson.row') },
      {
        kind: 'example',
        generator: 'data.median.basic',
        level: 1,
        seed: 'lesson',
        data: {
          form: 'median',
          ctx: 'apples',
          values: [70, 25, 90, 40, 55],
        } satisfies DataMedianData,
      },
      { kind: 'explain', said: t.say('data.median.lesson.even') },
      {
        kind: 'example',
        generator: 'data.median.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'median', ctx: 'points', values: [3, 20, 5, 8] } satisfies DataMedianData,
      },
      {
        kind: 'practice',
        generator: 'data.median.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
