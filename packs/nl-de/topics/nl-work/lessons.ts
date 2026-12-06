/** Lessons of nl.work (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.work.cards.pictures',
    skill: 'nl.work.cards',
    names: untranslated('Arbeit und Freizeit am Bild'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.work.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.work.cards.lesson.false-friends') },
      { kind: 'example', generator: 'nl.work.cards.cards', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.work.cards.cards',
        level: 0,
        said: t.say('nl.work.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.work.words.articles',
    skill: 'nl.work.words',
    names: untranslated('Mit Artikel schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.work.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.work.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.work.words.lesson.spelling') },
      { kind: 'example', generator: 'nl.work.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.work.words.translate',
        level: 0,
        said: t.say('nl.work.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.work.phrases.talking',
    skill: 'nl.work.phrases',
    names: untranslated('Über Arbeit und Hobbys sprechen'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.work.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.work.phrases.lesson.graag') },
      { kind: 'explain', said: t.say('nl.work.phrases.lesson.perfect') },
      { kind: 'example', generator: 'nl.work.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.work.phrases.build',
        level: 0,
        said: t.say('nl.work.phrases.lesson.practice'),
      },
    ],
  }),
]
