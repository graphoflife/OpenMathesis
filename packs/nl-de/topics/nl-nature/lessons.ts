/** Lessons of nl.nature (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.nature.cards.pictures',
    skill: 'nl.nature.cards',
    names: untranslated('Tiere und Natur am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.nature.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.nature.cards.lesson.false-friends') },
      { kind: 'example', generator: 'nl.nature.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.nature.cards.cards',
        level: 0,
        said: t.say('nl.nature.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.nature.words.articles',
    skill: 'nl.nature.words',
    names: untranslated('Mit Artikel und Mehrzahl schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.nature.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.nature.words.lesson.sounds') },
      { kind: 'explain', said: t.say('nl.nature.words.lesson.plural') },
      { kind: 'example', generator: 'nl.nature.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.nature.words.translate',
        level: 0,
        said: t.say('nl.nature.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.nature.phrases.passive',
    skill: 'nl.nature.phrases',
    names: untranslated('Über Natur und Umwelt reden'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.nature.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.nature.phrases.lesson.plural') },
      { kind: 'explain', said: t.say('nl.nature.phrases.lesson.weather') },
      { kind: 'example', generator: 'nl.nature.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.nature.phrases.build',
        level: 0,
        said: t.say('nl.nature.phrases.lesson.practice'),
      },
    ],
  }),
]
