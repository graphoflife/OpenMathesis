/**
 * Lessons of num.large-numbers (theory.md sections 5 and 8): groups of three
 * (key skill, with the place-value table and bundles as second variant), the
 * zoomed number line, thinking in a unit, millions and billions.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { ADDSUB_GENERATOR, type AddSubData } from './addsub.ts'
import { ORDER_GENERATOR, type OrderData } from './order.ts'
import { PLACE6_GENERATOR, PLACE9_GENERATOR, type Place6Data, type Place9Data } from './place.ts'
import { groupsOf, heardSaid, numSaid, relationSaid, tableScene } from './shared.ts'

/** Section 8 A: 205'030, heard "205 Tausend 30". */
const HEARD_205030: Place6Data = { form: 'heard', n: 205_030 }
/** Section 7, stage 3: 34 T 15 H = 35'500. */
const BUNDLE_34_15: Place6Data = { form: 'bundle', place: 3, a: 34, b: 15 }
/** Section 8 C: 370'000 on the line from 300'000 to 400'000. */
const LINE_370: OrderData = { form: 'line', min: 300_000, tick: 10_000, labelEvery: 5, at: 370_000 }
/** Section 5, worked solution: 34'000 + 5'600. */
const ADD_34000: AddSubData = { form: 'calc', a: 34_000, b: 5_600, op: '+', story: 'none' }
/** Section 7, stage 2 of num.place1e9: 3'000'250'000. */
const HEARD_3MRD: Place9Data = { form: 'heard', n: 3_000_250_000 }

export const lessons = [
  defineLesson({
    id: 'num.place1e6.groups',
    skill: 'num.place1e6',
    names: localized(
      'Dreiergruppen',
      'Les tranches de trois chiffres',
      'I gruppi di tre cifre',
      'Groups of three',
      'Gruppas da trais cifras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place1e6.lesson.groups', { raw: '205030', n: 205_030, a: 205, b: '030' }),
        scene: tableScene(205_030, 5),
      },
      {
        kind: 'explain',
        said: t.say('num.place1e6.lesson.heard', {
          heard: heardSaid(t, groupsOf(205_030)),
          a: 205,
          g: 30,
          b: '030',
          n: 205_030,
        }),
      },
      {
        kind: 'example',
        generator: PLACE6_GENERATOR,
        level: 2,
        seed: 'lesson',
        data: HEARD_205030,
      },
      { kind: 'practice', generator: PLACE6_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  // Second variant of the key skill: the place-value table and bundles (section 4, section 7 stage 3).
  defineLesson({
    id: 'num.place1e6.table',
    skill: 'num.place1e6',
    names: localized(
      'Stellenwerttafel und Bündeln',
      'Le tableau de numération et les regroupements',
      'La tabella dei valori posizionali e i raggruppamenti',
      'The place-value table and bundles',
      'La tabella da posiziuns ed il fasschar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place1e6.lesson.table', { n: 34_560 }),
        scene: tableScene(34_560, 5),
      },
      {
        kind: 'explain',
        said: t.say('num.place1e6.lesson.million', {
          eq: E.eq(E.mul(E.num(1000), E.num(1000)), E.num(1_000_000)),
        }),
      },
      {
        kind: 'example',
        generator: PLACE6_GENERATOR,
        level: 3,
        seed: 'lesson',
        data: BUNDLE_34_15,
      },
      { kind: 'practice', generator: PLACE6_GENERATOR, level: 3, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.order1e6.zoom',
    skill: 'num.order1e6',
    names: localized(
      'Hineinzoomen und vergleichen',
      'Zoomer et comparer',
      'Zoomare e confrontare',
      'Zooming in and comparing',
      'Zoomar e cumparegliar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.order1e6.lesson.line', { tick: 100_000, n: 370_000 }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 1_000_000,
          tick: 100_000,
          labelEvery: 5,
          marks: [{ at: 370_000, tone: 'c' }],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.order1e6.lesson.zoom', {
          min: 300_000,
          max: 400_000,
          tick: 10_000,
          n: 370_000,
          k: 7,
        }),
        scene: {
          type: 'number-line',
          min: 300_000,
          max: 400_000,
          tick: 10_000,
          labelEvery: 5,
          marks: [{ at: 370_000, tone: 'c' }],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.order1e6.lesson.compare', {
          a: 98_500,
          b: 102_000,
          rel: relationSaid(t, numSaid(t, 98_500), numSaid(t, 102_000), 'lt'),
        }),
      },
      { kind: 'example', generator: ORDER_GENERATOR, level: 2, seed: 'lesson', data: LINE_370 },
      { kind: 'practice', generator: ORDER_GENERATOR, level: 2, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.addsub.large.unit',
    skill: 'num.addsub.large',
    names: localized(
      'In einer Einheit rechnen',
      'Calculer dans une unité',
      'Calcolare in un’unità',
      'Calculating in a unit',
      'Quintar en ina unitad',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.addsub.large.lesson.unit', {
          a: 34_000,
          b: 5_600,
          as: 340,
          bs: 56,
          eq: E.eq(E.add(E.num(340), E.num(56)), E.num(396)),
          rs: 396,
          r: 39_600,
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.addsub.large.lesson.steps', {
          task: E.sub(E.num(70_000), E.num(2_500)),
          first: E.eq(E.sub(E.num(70_000), E.num(2_000)), E.num(68_000)),
          second: E.eq(E.sub(E.num(68_000), E.num(500)), E.num(67_500)),
        }),
      },
      { kind: 'example', generator: ADDSUB_GENERATOR, level: 1, seed: 'lesson', data: ADD_34000 },
      { kind: 'practice', generator: ADDSUB_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.place1e9.groups',
    skill: 'num.place1e9',
    names: localized(
      'Millionen und Milliarden',
      'Millions et milliards',
      'Milioni e miliardi',
      'Millions and billions',
      'Milliuns e milliardas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place1e9.lesson.groups', { n: 3_000_250_000 }),
        scene: tableScene(3_000_250_000, 9),
      },
      {
        kind: 'explain',
        said: t.say('num.place1e9.lesson.zeros', {
          mio: 1_000_000,
          mrd: 1_000_000_000,
          amount: t.say('num.large.amount', { k: 2.5, unit: 'mio' }),
          v: 2_500_000,
        }),
      },
      { kind: 'explain', said: t.say('num.place1e9.lesson.billion') },
      { kind: 'example', generator: PLACE9_GENERATOR, level: 1, seed: 'lesson', data: HEARD_3MRD },
      { kind: 'practice', generator: PLACE9_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
]
