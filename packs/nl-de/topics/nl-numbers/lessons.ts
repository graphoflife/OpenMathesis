/** Lessons of nl.numbers (theory.md section 8): the German bridge, unit first, the odd stems. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const A = 'nl.numbers.to20'
const B = 'nl.numbers.to1000'

export const lessons = [
  defineLesson({
    id: `${A}.main`,
    skill: A,
    names: untranslated('Zahlen bis 20'),
    cards: (t) => [
      {
        kind: 'explain',
        said: sayNl(t, `${A}.lesson.explain`, {
          cognates: t.foreign(NL, 'vier, vijf, zes, zeven, acht'),
          new: t.foreign(NL, 'twee, drie, negen, tien, twaalf'),
        }),
      },
      {
        kind: 'explain',
        said: sayNl(t, `${A}.lesson.teens`, {
          examples: t.foreign(NL, 'vijftien, zestien, zeventien'),
          traps: t.foreign(NL, 'dertien, veertien, achttien'),
        }),
      },
      {
        kind: 'example',
        generator: `${A}.basic`,
        level: 3,
        seed: 'lesson',
        data: { form: 'write', n: 14 },
      },
      {
        kind: 'practice',
        generator: `${A}.basic`,
        level: 0,
        said: sayNl(t, `${A}.lesson.practice`),
      },
    ],
  }),
  defineLesson({
    id: `${B}.main`,
    skill: B,
    names: untranslated('Zahlen bis 1000'),
    cards: (t) => [
      {
        kind: 'explain',
        said: sayNl(t, `${B}.lesson.explain`, { example: t.foreign(NL, 'eenentwintig') }),
      },
      {
        kind: 'explain',
        said: sayNl(t, `${B}.lesson.tens`, {
          example: t.foreign(NL, 'tweeëntwintig, drieëndertig'),
        }),
      },
      {
        kind: 'example',
        generator: `${B}.basic`,
        level: 2,
        seed: 'lesson',
        data: { form: 'write', n: 53 },
      },
      {
        kind: 'explain',
        said: sayNl(t, `${B}.lesson.hundreds`, {
          tweehonderd: t.foreign(NL, 'tweehonderd'),
          example: t.foreign(NL, 'honderdvijftig'),
        }),
      },
      {
        kind: 'practice',
        generator: `${B}.basic`,
        level: 2,
        said: sayNl(t, `${B}.lesson.practice`),
      },
    ],
  }),
]
