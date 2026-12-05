/**
 * Lessons of geo.circle (theory.md section 8): the circumference by measuring (A); the area between
 * two squares (B) and from pizza slices (C). The sector picture of C is described in words: the
 * figure scene has no curved sectors (theory.md section 10).
 */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { circleFigure, squaresFigure } from './figures.ts'
import { PI, type AreaData, type CircumferenceData } from './generators.ts'

export const lessons = [
  defineLesson({
    id: 'geo.circle.circumference.measure',
    skill: 'geo.circle.circumference',
    names: localized(
      'Umfang: erst messen',
      'Périmètre : d’abord mesurer',
      'Circonferenza: prima misurare',
      'Circumference: measure first',
      'Circumferenza: l’emprim mesirar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.circle.circumference.lesson.measure'),
        scene: circleFigure('diameter', 'd'),
      },
      { kind: 'explain', said: t.say('geo.circle.circumference.lesson.pi', { pi: PI }) },
      { kind: 'explain', said: t.say('geo.circle.circumference.lesson.formula') },
      {
        kind: 'example',
        generator: 'geo.circle.circumference.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'from-d', context: 'circle', d: 10, unit: 'cm' } satisfies CircumferenceData,
      },
      {
        kind: 'example',
        generator: 'geo.circle.circumference.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'from-r', context: 'circle', d: 14, unit: 'cm' } satisfies CircumferenceData,
      },
      {
        kind: 'practice',
        generator: 'geo.circle.circumference.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.circle.area.squares',
    skill: 'geo.circle.area',
    names: localized(
      'Fläche: zwischen zwei Quadraten',
      'Aire : entre deux carrés',
      'Area: tra due quadrati',
      'Area: between two squares',
      'Surfatscha: tranter dus quadrats',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.circle.area.lesson.squares-outer'),
        scene: squaresFigure('r'),
      },
      { kind: 'explain', said: t.say('geo.circle.area.lesson.squares-inner') },
      { kind: 'explain', said: t.say('geo.circle.area.lesson.squares-formula', { pi: PI }) },
      {
        kind: 'example',
        generator: 'geo.circle.area.basic',
        level: 0,
        seed: 'lesson',
        data: {
          form: 'from-r',
          context: 'circle',
          r: 5,
          given: 'r',
          unit: 'cm',
        } satisfies AreaData,
      },
      {
        kind: 'practice',
        generator: 'geo.circle.area.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'geo.circle.area.pizza',
    skill: 'geo.circle.area',
    names: localized(
      'Fläche: Pizzastücke umlegen',
      'Aire : réarranger les parts de pizza',
      'Area: riordinare le fette di pizza',
      'Area: rearranging pizza slices',
      'Surfatscha: reorganisar tocs da pizza',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('geo.circle.area.lesson.pizza-cut'),
        scene: circleFigure('radius', 'r'),
      },
      { kind: 'explain', said: t.say('geo.circle.area.lesson.pizza-rect') },
      { kind: 'explain', said: t.say('geo.circle.area.lesson.pizza-formula') },
      {
        kind: 'example',
        generator: 'geo.circle.area.basic',
        level: 1,
        seed: 'lesson',
        data: {
          form: 'from-d',
          context: 'pizza',
          r: 15,
          given: 'd',
          unit: 'cm',
        } satisfies AreaData,
      },
      {
        kind: 'practice',
        generator: 'geo.circle.area.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
