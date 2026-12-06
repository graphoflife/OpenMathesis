/** Lessons of nl.town (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.town.cards.pictures',
    skill: 'nl.town.cards',
    names: untranslated('Stadt und Einkaufen am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.town.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.town.cards.lesson.false-friends') },
      { kind: 'example', generator: 'nl.town.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.town.cards.cards',
        level: 0,
        said: t.say('nl.town.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.town.words.articles',
    skill: 'nl.town.words',
    names: untranslated('Mit Artikel schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.town.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.town.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.town.words.lesson.spelling') },
      { kind: 'example', generator: 'nl.town.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.town.words.translate',
        level: 0,
        said: t.say('nl.town.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.town.phrases.way-and-shop',
    skill: 'nl.town.phrases',
    names: untranslated('Nach dem Weg fragen und einkaufen'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.town.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.town.phrases.lesson.imperative') },
      { kind: 'explain', said: t.say('nl.town.phrases.lesson.shop') },
      { kind: 'example', generator: 'nl.town.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.town.phrases.build',
        level: 0,
        said: t.say('nl.town.phrases.lesson.practice'),
      },
    ],
  }),
]
