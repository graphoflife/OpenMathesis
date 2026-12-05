/** Lessons of num.add-sub-1000 (theory.md section 8): A and B–C for addition, E for the mental steps. */
import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { rechenstrich } from '../num-add-sub-100/generators.ts'
import type { Add1000Data } from './generators.ts'
import { sumTable, type Mental1000Data } from './mental.ts'
import type { Sub1000Data } from './sub1000.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The focus example of theory.md: 368 + 275, place by place. */
const FOCUS: Add1000Data = { a: 368, b: 275, missing: 'sum' }
const COMPENSATE: Add1000Data = { a: 368, b: 297, missing: 'sum' }
const LIKE: Mental1000Data = { a: 340, op: 'add', b: 200, missing: 'result' }
const ACROSS: Mental1000Data = { a: 450, op: 'add', b: 70, missing: 'result' }
const TAKE_AWAY: Sub1000Data = { m: 643, s: 275, missing: 'diff' }

export const lessons = [
  defineLesson({
    id: 'num.addsub1000.mental.through-hundred',
    skill: 'num.addsub1000.mental',
    names: names(
      'Über den Hunderter',
      'Passer la centaine',
      'Passare il centinaio',
      'Across the hundred',
      'Sur la tschientaina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.addsub1000.mental.lesson.like', {
          fact: E.eq(E.add(E.num(3), E.num(2)), E.num(5)),
          eq: E.eq(E.add(E.num(340), E.num(200)), E.num(540)),
        }),
        scene: sumTable(LIKE),
      },
      {
        kind: 'explain',
        said: t.say('num.addsub1000.mental.lesson.through', {
          task: E.add(E.num(450), E.num(70)),
          first: E.eq(E.add(E.num(450), E.num(50)), E.num(500)),
          second: E.eq(E.add(E.num(500), E.num(20)), E.num(520)),
        }),
        scene: {
          type: 'number-line',
          min: 400,
          max: 600,
          tick: 10,
          labelEvery: 5,
          marks: [
            { at: 450, tone: 'a' },
            { at: 520, tone: 'c' },
          ],
          jumps: [
            { from: 450, to: 500, label: '+50' },
            { from: 500, to: 520, label: '+20' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.addsub1000.mental.lesson.count-tens', {
          fact: E.eq(E.add(E.num(45), E.num(7)), E.num(52)),
        }),
        scene: {
          type: 'base-ten-blocks',
          groups: [
            { hundreds: 4, tens: 5, ones: 0, tone: 'a' },
            { hundreds: 0, tens: 7, ones: 0, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.addsub1000.mental.basic',
        level: 2,
        seed: 'lesson',
        data: ACROSS,
      },
      {
        kind: 'practice',
        generator: 'num.addsub1000.mental.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add1000.semi.place-value',
    skill: 'num.add1000.semi',
    names: names(
      'Stellenwerte extra: Hunderter, Zehner, Einer',
      `Position par position${NBSP}: centaines, dizaines, unités`,
      'Posizione per posizione: centinaia, decine, unità',
      'Place by place: hundreds, tens, ones',
      'Posiziun per posiziun: tschientainas, dieschinas, unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add1000.semi.lesson.explain', {
          task: E.add(E.num(368), E.num(275)),
          eq: E.eq(E.add(E.num(500), E.num(130), E.num(13)), E.num(643)),
        }),
        scene: {
          type: 'base-ten-blocks',
          groups: [
            { hundreds: 3, tens: 6, ones: 8, tone: 'a' },
            { hundreds: 2, tens: 7, ones: 5, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.add1000.semi.basic',
        level: 2,
        seed: 'lesson',
        data: FOCUS,
      },
      {
        kind: 'practice',
        generator: 'num.add1000.semi.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add1000.semi.stepwise',
    skill: 'num.add1000.semi',
    names: names(
      'Schrittweise und mit Hilfsaufgabe',
      'Par étapes et en arrondissant',
      'Per passi e arrotondando',
      'Step by step and by compensating',
      'Pass per pass e cun in quint d’agid',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add1000.semi.lesson.stepwise'),
        scene: rechenstrich([
          [368, 568],
          [568, 638],
          [638, 643],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.add1000.semi.lesson.compensate', {
          task: E.add(E.num(368), E.num(297)),
          first: E.eq(E.add(E.num(368), E.num(300)), E.num(668)),
          second: E.eq(E.sub(E.num(668), E.num(3)), E.num(665)),
        }),
        scene: rechenstrich([
          [368, 668],
          [668, 665],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.add1000.semi.basic',
        level: 3,
        seed: 'lesson',
        data: COMPENSATE,
      },
      {
        kind: 'practice',
        generator: 'num.add1000.semi.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sub1000.semi.stepwise',
    skill: 'num.sub1000.semi',
    names: names(
      'Schrittweise wegnehmen und ergänzen',
      'Enlever par étapes et compléter',
      'Togliere per passi e completare',
      'Taking away step by step and counting up',
      'Prender davent pass per pass e cumplettar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub1000.semi.lesson.take-away', { task: E.sub(E.num(643), E.num(275)) }),
        scene: rechenstrich([
          [643, 443],
          [443, 373],
          [373, 368],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.sub1000.semi.lesson.count-up', {
          task: E.sub(E.num(612), E.num(587)),
          sum: E.eq(E.add(E.num(13), E.num(12)), E.num(25)),
        }),
        scene: rechenstrich([
          [587, 600],
          [600, 612],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.sub1000.semi.basic',
        level: 2,
        seed: 'lesson',
        data: TAKE_AWAY,
      },
      {
        kind: 'practice',
        generator: 'num.sub1000.semi.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
