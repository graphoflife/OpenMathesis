/** Lessons of nl.health (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.health.cards.pictures',
    skill: 'nl.health.cards',
    names: untranslated('Gesundheit am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.health.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.health.cards.lesson.lookalike') },
      { kind: 'example', generator: 'nl.health.cards.choose', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.health.cards.cards',
        level: 0,
        said: t.say('nl.health.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.health.words.articles',
    skill: 'nl.health.words',
    names: untranslated('Mit Artikel schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.health.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.health.words.lesson.traps') },
      { kind: 'explain', said: t.say('nl.health.words.lesson.compounds') },
      { kind: 'example', generator: 'nl.health.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.health.words.translate',
        level: 0,
        said: t.say('nl.health.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.health.phrases.doctor',
    skill: 'nl.health.phrases',
    names: untranslated('Beim Arzt und in der Apotheke'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.health.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.health.phrases.lesson.pain') },
      { kind: 'explain', said: t.say('nl.health.phrases.lesson.visit') },
      { kind: 'example', generator: 'nl.health.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.health.phrases.choose',
        level: 0,
        said: t.say('nl.health.phrases.lesson.practice'),
      },
    ],
  }),
]
