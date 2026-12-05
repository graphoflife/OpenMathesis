/**
 * Lessons of num.written-add-sub (theory.md section 8): bundling in the table
 * for addition (C), and for subtraction, the key skill, adding on column by
 * column (A, the method of the generators) and exchanging with blocks (B).
 */
import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { n } from '../num-round-estimate/shared.ts'
import { ADD_GENERATOR, addEstimate, type AddData } from './add.ts'
import { layoutScene } from './columns.ts'
import { SUB_GENERATOR, type SubData } from './sub.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** Theory.md sections 1 and 8: 368 + 275 and 643 − 275. */
const ADD_368: AddData = { form: 'column', nums: [368, 275] }
const SUB_643: SubData = { form: 'column', m: 643, s: 275 }
/** Section 1: a zero in the minuend, 503 − 268. */
const SUB_503: SubData = { form: 'column', m: 503, s: 268 }

const ADD_LAYOUT = layoutScene('+', [{ text: '368' }, { text: '275' }], [undefined, 1, 1], '643')
const SUB_LAYOUT = layoutScene('−', [{ text: '643' }, { text: '275' }], [undefined, 1, 1], '368')

export const lessons = [
  defineLesson({
    id: 'num.add.written.bundling',
    skill: 'num.add.written',
    names: names(
      'Schriftlich addieren: Zehn bündeln',
      'L’addition en colonnes : grouper par dix',
      'Addizione in colonna: raggruppare per dieci',
      'Column addition: bundling tens',
      'Adiziun en scrit: fasschar diesch',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add.written.lesson.blocks'),
        scene: {
          type: 'base-ten-blocks',
          groups: [
            { hundreds: 3, tens: 6, ones: 8 },
            { hundreds: 2, tens: 7, ones: 5, tone: 'b' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.add.written.lesson.table'),
        scene: {
          type: 'place-value-table',
          places: [2, 1, 0],
          rows: [
            { digits: [3, 6, 8] },
            { digits: [2, 7, 5], op: '+' },
            { digits: [6, 4, 3], op: '=' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.add.written.lesson.columns', { est: addEstimate(t, [368, 275]) }),
        scene: ADD_LAYOUT,
      },
      { kind: 'example', generator: ADD_GENERATOR, level: 2, seed: 'lesson', data: ADD_368 },
      { kind: 'practice', generator: ADD_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Key skill, variant A: adding on (theory.md section 8 A), the method the explanations use.
  defineLesson({
    id: 'num.sub.written.adding-on',
    skill: 'num.sub.written',
    names: names(
      'Schriftlich subtrahieren: Ergänzen',
      'La soustraction en colonnes : compléter',
      'Sottrazione in colonna: completare',
      'Column subtraction: adding on',
      'Subtracziun en scrit: cumplettar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.ones'),
        scene: layoutScene('−', [{ text: '643' }, { text: '275' }], [undefined, 1], '8'),
      },
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.rest'),
        scene: SUB_LAYOUT,
      },
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.why', {
          same: E.eq(E.sub(n(643), n(275)), E.sub(n(653), n(285))),
          check: E.eq(E.add(n(368), n(275)), n(643)),
        }),
      },
      { kind: 'example', generator: SUB_GENERATOR, level: 2, seed: 'lesson', data: SUB_643 },
      { kind: 'practice', generator: SUB_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Key skill, variant B: exchanging with blocks (theory.md section 8 B).
  defineLesson({
    id: 'num.sub.written.exchanging',
    skill: 'num.sub.written',
    names: names(
      'Schriftlich subtrahieren: Entbündeln',
      'La soustraction en colonnes : échanger',
      'Sottrazione in colonna: cambiare',
      'Column subtraction: exchanging',
      'Subtracziun en scrit: barattar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.blocks-ones'),
        scene: { type: 'base-ten-blocks', groups: [{ hundreds: 6, tens: 3, ones: 13 }] },
      },
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.blocks-tens'),
        scene: { type: 'base-ten-blocks', groups: [{ hundreds: 5, tens: 13, ones: 8 }] },
      },
      {
        kind: 'explain',
        said: t.say('num.sub.written.lesson.same-digits'),
        scene: SUB_LAYOUT,
      },
      { kind: 'example', generator: SUB_GENERATOR, level: 3, seed: 'lesson', data: SUB_503 },
      { kind: 'practice', generator: SUB_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
]
