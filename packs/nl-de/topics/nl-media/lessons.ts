/** Lessons of nl.media (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.media.cards.pictures',
    skill: 'nl.media.cards',
    names: untranslated('Geräte und Medien am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.media.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.media.cards.lesson.compounds') },
      { kind: 'example', generator: 'nl.media.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.media.cards.cards',
        level: 0,
        said: t.say('nl.media.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.media.words.articles',
    skill: 'nl.media.words',
    names: untranslated('Mit Artikel und Mehrzahl schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.media.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.media.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.media.words.lesson.plural') },
      { kind: 'example', generator: 'nl.media.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.media.words.translate',
        level: 0,
        said: t.say('nl.media.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.media.phrases.separable',
    skill: 'nl.media.phrases',
    names: untranslated('Über Handy, Internet und Nachrichten reden'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.media.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.media.phrases.lesson.modal') },
      { kind: 'explain', said: t.say('nl.media.phrases.lesson.chunks') },
      { kind: 'example', generator: 'nl.media.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.media.phrases.build',
        level: 0,
        said: t.say('nl.media.phrases.lesson.practice'),
      },
    ],
  }),
]
