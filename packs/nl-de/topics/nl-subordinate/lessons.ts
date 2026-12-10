/**
 * Lessons of nl.subordinate (theory.md section 8), one per skill: the theory
 * the autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.subordinate.conjunctions'
const O = 'nl.subordinate.order'
const V = 'nl.subordinate.clusters'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${C}.meaning`,
    skill: C,
    names: untranslated('dat, omdat, als, toen, of'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${C}.lesson.explain`,
          dutch(t, {
            dat: 'dat',
            omdat: 'omdat',
            als: 'als',
            of: 'of',
            ex: 'Ik blijf thuis omdat ik ziek ben.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${C}.lesson.more`,
          dutch(t, {
            toen: 'toen',
            als: 'als',
            want: 'want',
            ex1: 'Toen ik thuiskwam, was het donker.',
            ex2: 'Ik blijf thuis, want ik ben ziek.',
          }),
        ),
      },
      { kind: 'example', generator: `${C}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${C}.basic`, level: 0, said: t.say(`${C}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${O}.verb-last`,
    skill: O,
    names: untranslated('Das Verb ans Ende'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${O}.lesson.explain`,
          dutch(t, {
            ex1: 'Ik weet dat hij in Utrecht woont.',
            ex2: 'Hij zegt dat hij om zeven uur opstaat.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(`${O}.lesson.more`, dutch(t, { ex: 'Omdat ik moe ben, ga ik naar bed.' })),
      },
      { kind: 'example', generator: `${O}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${O}.basic`, level: 0, said: t.say(`${O}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${V}.modal-first`,
    skill: V,
    names: untranslated('moet werken statt «arbeiten muss»'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${V}.lesson.explain`, dutch(t, { ex1: 'dat ik moet werken.' })),
      },
      {
        kind: 'explain',
        said: t.say(
          `${V}.lesson.more`,
          dutch(t, {
            ex2: 'dat hij heeft gewerkt, dat hij gewerkt heeft.',
            ex3: 'dat ik heb moeten werken.',
          }),
        ),
      },
      { kind: 'example', generator: `${V}.basic`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${V}.basic`, level: 0, said: t.say(`${V}.lesson.practice`) },
    ],
  }),
]
