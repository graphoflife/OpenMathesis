/** Lessons of num.numbers-1000 (theory.md section 8): two for the places, one for order. */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import type { OrderData } from './order.ts'
import type { PlaceData } from './place.ts'
import { blocks, partsExpr, table, zoomLine } from './shared.ts'

const ZERO_BLOCKS: PlaceData = { form: 'blocks', n: 507 }
const GAP: PlaceData = { form: 'gap', n: 528, place: 1 }
const BUNDLES: PlaceData = { form: 'bundles', h: 3, t: 14, u: 5 }
const LINE: OrderData = { form: 'line', min: 300, tick: 10, n: 370 }

/** The focus number of the zoom: 347 on three lines (theory.md section 8 C). */
const mark347 = { marks: [{ at: 347, tone: 'a' as const }] }

export const lessons = [
  defineLesson({
    id: 'num.place1000.empty-place',
    skill: 'num.place1000',
    names: localized(
      'Eine leere Stelle bekommt eine 0',
      'Une position vide reçoit un 0',
      'Una posizione vuota riceve uno 0',
      'An empty place gets a 0',
      'Ina posiziun vida survegn ina 0',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place1000.lesson.empty'),
        scene: table([305], true),
      },
      {
        kind: 'explain',
        said: t.say('num.place1000.lesson.zero'),
        scene: table([305, 35]),
      },
      {
        kind: 'example',
        generator: 'num.place1000.basic',
        level: 1,
        seed: 'lesson',
        data: ZERO_BLOCKS,
      },
      {
        kind: 'practice',
        generator: 'num.place1000.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.place1000.bundles',
    skill: 'num.place1000',
    names: localized(
      'Zehn Zehner sind ein Hunderter',
      'Dix dizaines font une centaine',
      'Dieci decine fanno un centinaio',
      'Ten tens make a hundred',
      'Diesch dieschers fan in tschientaner',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place1000.lesson.bundle', { eq: E.eq(E.num(347), partsExpr(347)) }),
        scene: blocks(3, 4, 7),
      },
      { kind: 'example', generator: 'num.place1000.basic', level: 2, seed: 'lesson', data: GAP },
      {
        kind: 'explain',
        said: t.say('num.place1000.lesson.overfull'),
        scene: blocks(3, 14, 5),
      },
      {
        kind: 'example',
        generator: 'num.place1000.basic',
        level: 3,
        seed: 'lesson',
        data: BUNDLES,
      },
      {
        kind: 'practice',
        generator: 'num.place1000.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.order1000.zoom',
    skill: 'num.order1000',
    names: localized(
      'Den Zahlenstrahl vergrössern',
      'Agrandir une partie de la droite numérique',
      'Ingrandire una parte della retta numerica',
      'Zooming into the number line',
      'Engrondir ina part da la lingia da dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.order1000.lesson.hundreds'),
        scene: zoomLine(0, 100, mark347),
      },
      {
        kind: 'explain',
        said: t.say('num.order1000.lesson.tens'),
        scene: zoomLine(300, 10, mark347),
      },
      {
        kind: 'explain',
        said: t.say('num.order1000.lesson.ones'),
        scene: zoomLine(340, 1, mark347),
      },
      { kind: 'example', generator: 'num.order1000.basic', level: 1, seed: 'lesson', data: LINE },
      {
        kind: 'practice',
        generator: 'num.order1000.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
