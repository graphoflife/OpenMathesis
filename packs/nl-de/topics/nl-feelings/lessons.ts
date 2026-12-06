/** Lessons of nl.feelings (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.feelings.cards.faces',
    skill: 'nl.feelings.cards',
    names: untranslated('Gefühle am Gesicht'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.feelings.cards.lesson.explain') },
      { kind: 'explain', said: t.say('nl.feelings.cards.lesson.new') },
      { kind: 'example', generator: 'nl.feelings.cards.choose', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.feelings.cards.cards',
        level: 0,
        said: t.say('nl.feelings.cards.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.feelings.words.adjectives',
    skill: 'nl.feelings.words',
    names: untranslated('Gefühle und Charakter schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.feelings.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.feelings.words.lesson.ending') },
      { kind: 'explain', said: t.say('nl.feelings.words.lesson.false-friends') },
      { kind: 'example', generator: 'nl.feelings.words.translate', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.feelings.words.translate',
        level: 0,
        said: t.say('nl.feelings.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.feelings.phrases.because',
    skill: 'nl.feelings.phrases',
    names: untranslated('Sagen, wie es dir geht und warum'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.feelings.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.feelings.phrases.lesson.frames') },
      { kind: 'explain', said: t.say('nl.feelings.phrases.lesson.omdat') },
      { kind: 'example', generator: 'nl.feelings.phrases.build', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.feelings.phrases.choose',
        level: 0,
        said: t.say('nl.feelings.phrases.lesson.practice'),
      },
    ],
  }),
]
