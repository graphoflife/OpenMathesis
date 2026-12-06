/** Lessons of nl.travel (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.travel.cards.pictures',
    skill: 'nl.travel.cards',
    names: untranslated('Reisen und Wetter am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.travel.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.travel.cards.lesson.het') },
      { kind: 'example', generator: 'nl.travel.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.travel.cards.cards',
        level: 0,
        said: t.say('nl.travel.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.travel.words.articles',
    skill: 'nl.travel.words',
    names: untranslated('Mit Artikel schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.travel.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.travel.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.travel.words.lesson.lake-sea') },
      { kind: 'example', generator: 'nl.travel.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.travel.words.translate',
        level: 0,
        said: t.say('nl.travel.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.travel.phrases.station',
    skill: 'nl.travel.phrases',
    names: untranslated('Wetter, Bahnhof und Hotel'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.travel.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.travel.phrases.lesson.station') },
      { kind: 'explain', said: t.say('nl.travel.phrases.lesson.modal') },
      { kind: 'example', generator: 'nl.travel.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.travel.phrases.build',
        level: 0,
        said: t.say('nl.travel.phrases.lesson.practice'),
      },
    ],
  }),
]
