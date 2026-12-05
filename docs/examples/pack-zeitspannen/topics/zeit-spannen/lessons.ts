/** Lessons of zeit.spannen (theory.md section 8): one per skill. */
import { defineLesson, localized } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'zeit.hmin.main',
    skill: 'zeit.hmin',
    names: localized(
      'Stunden in Minuten',
      'Les heures en minutes',
      'Le ore in minuti',
      'Hours into minutes',
      'Uras en minutas',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('zeit.hmin.lesson.explain1') },
      { kind: 'explain', said: t.say('zeit.hmin.lesson.explain2') },
      { kind: 'example', generator: 'zeit.hmin.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'zeit.hmin.basic',
        level: 0,
        said: t.say('zeit.hmin.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'zeit.spanne.main',
    skill: 'zeit.spanne',
    names: localized(
      'Zur vollen Stunde springen',
      "Sauter jusqu'à l'heure pleine",
      "Saltare fino all'ora piena",
      'Jumping to the full hour',
      "Siglir fin a l'ura plaina",
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('zeit.spanne.lesson.explain1') },
      { kind: 'explain', said: t.say('zeit.spanne.lesson.explain2') },
      {
        kind: 'example',
        generator: 'zeit.spanne.basic',
        level: 1,
        seed: 'lesson',
        data: { start: 14 * 60 + 35, end: 15 * 60 + 20 },
      },
      { kind: 'explain', said: t.say('zeit.spanne.lesson.explain3') },
      {
        kind: 'practice',
        generator: 'zeit.spanne.basic',
        level: 1,
        said: t.say('zeit.spanne.lesson.practice'),
      },
    ],
  }),
]
