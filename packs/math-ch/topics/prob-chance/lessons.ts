/**
 * Lessons of prob.chance (theory.md sections 3 and 8): words for chance on a
 * spinner, counting with a table, probability as a fair share of the outcomes
 * (A) and with the 6 × 6 table of two dice (C), and paths in a tree (D).
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { COUNT_GENERATOR, type CountData } from './count.ts'
import { chanceScene, type Part, sumTable } from './helpers.ts'
import { LAPLACE_GENERATOR, type LaplaceData } from './laplace.ts'
import { LIKELY_GENERATOR, type LikelyData } from './likely.ts'
import { TREE_GENERATOR, type TreeData } from './tree.ts'

/** Section 6: urn A 3 of 4, urn B 4 of 10. */
const URN_4_OF_10: readonly Part[] = [
  { tone: 'a', count: 4 },
  { tone: 'b', count: 6 },
]
const URNS_3_4_AND_4_10: LikelyData = {
  form: 'compare',
  device: 'urn',
  a: [
    { tone: 'a', count: 3 },
    { tone: 'b', count: 1 },
  ],
  b: URN_4_OF_10,
}
/** Section 6: 3 shirts, 4 trousers. */
const OUTFITS_3_4: CountData = { form: 'two', ctx: 'outfit', a: 3, b: 4 }
/** Section 1: 2 filled and 3 striped balls, P(filled) = 2/5. */
const PARTS_2_3: readonly Part[] = [
  { tone: 'a', count: 2 },
  { tone: 'b', count: 3 },
]
const URN_2_3: LaplaceData = {
  form: 'device',
  device: 'urn',
  parts: PARTS_2_3,
  ask: 'a',
  not: false,
}
/** Section 7: the 7 is the most frequent sum. */
const SUM_7: LaplaceData = { form: 'sum', event: { kind: 'sum', s: 7 } }
/** Section 1: 3 filled, 2 striped, twice filled without replacement: 3/10. */
const TREE_3_2: TreeData = {
  form: 'urn',
  ca: 3,
  cb: 2,
  replace: false,
  event: { kind: 'two', first: 'a', second: 'a' },
}

export const lessons = [
  defineLesson({
    id: 'prob.likely.scale',
    skill: 'prob.likely',
    names: localized(
      'Von unmöglich bis sicher',
      'De impossible à certain',
      'Da impossibile a certo',
      'From impossible to certain',
      'Da nunpussaivel fin segir',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('prob.likely.lesson.explain'),
        scene: chanceScene('spinner', [
          { tone: 'a', count: 7 },
          { tone: 'b', count: 1 },
        ]),
      },
      { kind: 'example', generator: LIKELY_GENERATOR, level: 1, seed: 'lesson' },
      {
        kind: 'explain',
        said: t.say('prob.likely.lesson.share'),
        scene: chanceScene('urn', URN_4_OF_10),
      },
      {
        kind: 'example',
        generator: LIKELY_GENERATOR,
        level: 3,
        seed: 'lesson',
        data: URNS_3_4_AND_4_10,
      },
      {
        kind: 'practice',
        generator: LIKELY_GENERATOR,
        level: 0,
        said: t.say('prob.likely.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'prob.count.table',
    skill: 'prob.count',
    names: localized(
      'Möglichkeiten mit einer Tabelle zählen',
      'Compter avec un tableau',
      'Contare con una tabella',
      'Counting with a table',
      'Dumbrar cun ina tabella',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('prob.count.lesson.explain') },
      { kind: 'example', generator: COUNT_GENERATOR, level: 0, seed: 'lesson', data: OUTFITS_3_4 },
      {
        kind: 'explain',
        said: t.say('prob.count.lesson.places', {
          eq: E.eq(E.mul(E.num(3), E.num(2), E.num(1)), E.num(6)),
        }),
      },
      { kind: 'example', generator: COUNT_GENERATOR, level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: COUNT_GENERATOR,
        level: 0,
        said: t.say('prob.count.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'prob.laplace.share',
    skill: 'prob.laplace',
    names: localized(
      'Günstige durch mögliche',
      'Cas favorables sur cas possibles',
      'Casi favorevoli su casi possibili',
      'Favourable over possible',
      'Favuraivels tras pussaivels',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('prob.laplace.lesson.explain', { p: E.frac(2, 5) }),
        scene: chanceScene('urn', PARTS_2_3),
      },
      { kind: 'example', generator: LAPLACE_GENERATOR, level: 1, seed: 'lesson', data: URN_2_3 },
      { kind: 'example', generator: LAPLACE_GENERATOR, level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: LAPLACE_GENERATOR,
        level: 1,
        said: t.say('prob.laplace.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'prob.laplace.table',
    skill: 'prob.laplace',
    names: localized(
      'Zwei Würfel in einer Tabelle',
      'Deux dés dans un tableau',
      'Due dadi in una tabella',
      'Two dice in a table',
      'Dus dads en ina tabella',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('prob.laplace.lesson.table', {
          eq: E.eq(E.mul(E.num(6), E.num(6)), E.num(36)),
        }),
        scene: sumTable(() => true),
      },
      {
        kind: 'explain',
        said: t.say('prob.laplace.lesson.seven', {
          eq: E.eq(E.frac(6, 36), E.frac(1, 6)),
        }),
        scene: sumTable((a, b) => a + b === 7),
      },
      { kind: 'example', generator: LAPLACE_GENERATOR, level: 4, seed: 'lesson', data: SUM_7 },
      {
        kind: 'practice',
        generator: LAPLACE_GENERATOR,
        level: 4,
        said: t.say('prob.laplace.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'prob.tree.paths',
    skill: 'prob.tree',
    names: localized(
      'Pfade im Baumdiagramm',
      'Chemins dans l’arbre',
      'Percorsi nell’albero',
      'Paths in a tree diagram',
      'Percurs en il diagram da planta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('prob.tree.lesson.explain', {
          eq: E.eq(E.mul(E.frac(3, 5), E.frac(2, 4)), E.frac(3, 10)),
        }),
      },
      { kind: 'example', generator: TREE_GENERATOR, level: 2, seed: 'lesson', data: TREE_3_2 },
      { kind: 'explain', said: t.say('prob.tree.lesson.add') },
      { kind: 'example', generator: TREE_GENERATOR, level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: TREE_GENERATOR,
        level: 1,
        said: t.say('prob.tree.lesson.practice'),
      },
    ],
  }),
]
