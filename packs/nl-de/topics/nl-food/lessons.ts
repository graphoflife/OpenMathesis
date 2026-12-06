/** Lessons of nl.food (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.food.cards.pictures',
    skill: 'nl.food.cards',
    names: untranslated('Essen und Trinken am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.food.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.food.cards.lesson.het') },
      { kind: 'example', generator: 'nl.food.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.food.cards.cards',
        level: 0,
        said: t.say('nl.food.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.food.words.articles',
    skill: 'nl.food.words',
    names: untranslated('Mit Artikel schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.food.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.food.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.food.words.lesson.spelling') },
      { kind: 'example', generator: 'nl.food.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.food.words.translate',
        level: 0,
        said: t.say('nl.food.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.food.phrases.ordering',
    skill: 'nl.food.phrases',
    names: untranslated('Bestellen und einkaufen'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.food.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.food.phrases.lesson.graag') },
      { kind: 'explain', said: t.say('nl.food.phrases.lesson.geen') },
      { kind: 'example', generator: 'nl.food.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.food.phrases.build',
        level: 0,
        said: t.say('nl.food.phrases.lesson.practice'),
      },
    ],
  }),
]
