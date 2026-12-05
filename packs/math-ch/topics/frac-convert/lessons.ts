import { E, rat } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import {
  chain,
  equalsRepeating,
  hundredSquare,
  pctSaid,
  placeTable,
  type DecToFracData,
  type FracToDecData,
  type PctData,
} from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** 3/4 = 75/100 = 0.75, the first example of theory.md section 8 A. */
export const THREE_QUARTERS: FracToDecData = {
  n: 3,
  d: 4,
  whole: 0,
  shown: 'proper',
  ask: 'exact',
  places: 0,
  order: [],
}
/** 2/3 rounded to hundredths: the division never ends. */
export const TWO_THIRDS_ROUNDED: FracToDecData = {
  n: 2,
  d: 3,
  whole: 0,
  shown: 'proper',
  ask: 'round',
  places: 2,
  order: [],
}
/** 0.35 = 35/100 = 7/20. */
export const POINT_35: DecToFracData = { kind: 'finite', m: 35, p: 2, form: 'reduced' }
/** 3/4 = 75 %. */
export const THREE_QUARTERS_PCT: PctData = {
  kind: 'convert',
  dir: 'frac-to-pct',
  n: 3,
  d: 4,
  places: -1,
}

export const lessons = [
  defineLesson({
    id: 'frac.to-dec.hundredths',
    skill: 'frac.to-dec',
    names: names(
      'Auf Hundertstel erweitern',
      'Amplifier en centièmes',
      'Amplificare in centesimi',
      'Making hundredths',
      'Extender sin tschientavels',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.to-dec.lesson.hundredths', {
          prod: E.eq(E.mul(E.num(4), E.num(25)), E.num(100)),
          eq: chain(t, fracExpr(3, 4), fracExpr(75, 100), E.num(rat(3, 4))),
        }),
        scene: placeTable(rat(3, 4), 2),
      },
      {
        kind: 'example',
        generator: 'frac.to-dec.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_QUARTERS,
      },
      {
        kind: 'practice',
        generator: 'frac.to-dec.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.to-dec.divide',
    skill: 'frac.to-dec',
    names: names(
      'Ein Bruch ist eine Division',
      'Une fraction est une division',
      'Una frazione è una divisione',
      'A fraction is a division',
      'Ina fracziun è ina divisiun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.to-dec.lesson.divide', {
          eq: chain(t, fracExpr(3, 8), E.divide(E.num(3), E.num(8)), E.num(rat(3, 8))),
          third: equalsRepeating(t, fracExpr(1, 3), 1, 3),
        }),
      },
      {
        kind: 'example',
        generator: 'frac.to-dec.basic',
        level: 3,
        seed: 'lesson',
        data: TWO_THIRDS_ROUNDED,
      },
      {
        kind: 'practice',
        generator: 'frac.to-dec.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.to-frac.places',
    skill: 'dec.to-frac',
    names: names(
      'Die letzte Stelle gibt den Nenner',
      'La dernière décimale donne le dénominateur',
      'L’ultima cifra decimale dà il denominatore',
      'The last place gives the denominator',
      'L’ultim post dat il numnader',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.to-frac.lesson.places', {
          x: E.num(rat(35, 100)),
          eq: chain(t, E.num(rat(35, 100)), fracExpr(35, 100), fracExpr(7, 20)),
        }),
        scene: placeTable(rat(35, 100), 2),
      },
      {
        kind: 'example',
        generator: 'dec.to-frac.basic',
        level: 1,
        seed: 'lesson',
        data: POINT_35,
      },
      {
        kind: 'practice',
        generator: 'dec.to-frac.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pct.idea.hundredths',
    skill: 'pct.idea',
    names: names(
      'Prozent heisst Hundertstel',
      'Pour cent veut dire centièmes',
      'Percento vuol dire centesimi',
      'Percent means hundredths',
      'Pertschient vul dir tschientavels',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pct.idea.lesson.hundredths', {
          one: pctSaid(t, rat(1)),
          pct: pctSaid(t, rat(25)),
          eq: chain(t, fracExpr(25, 100), E.num(rat(1, 4)), fracExpr(1, 4)),
          whole: pctSaid(t, rat(100)),
        }),
        scene: hundredSquare(25)!,
      },
      {
        kind: 'example',
        generator: 'pct.idea.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_QUARTERS_PCT,
      },
      {
        kind: 'practice',
        generator: 'pct.idea.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
