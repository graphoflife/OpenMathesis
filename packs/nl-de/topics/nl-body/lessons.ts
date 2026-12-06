/** Lessons of nl.body (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.body.cards.pictures',
    skill: 'nl.body.cards',
    names: untranslated('Körper, Kleider und Farben am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.body.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.body.cards.lesson.het') },
      { kind: 'example', generator: 'nl.body.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.body.cards.cards',
        level: 0,
        said: t.say('nl.body.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.body.words.articles',
    skill: 'nl.body.words',
    names: untranslated('Mit Artikel schreiben, Farben ohne'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.body.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.body.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.body.words.lesson.colour') },
      { kind: 'example', generator: 'nl.body.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.body.words.translate',
        level: 0,
        said: t.say('nl.body.words.lesson.practice'),
      },
    ],
  }),
]
