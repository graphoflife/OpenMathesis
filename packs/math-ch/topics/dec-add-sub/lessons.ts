import { E, rat } from '@openmathesis/core'
import { defineLesson, type NumberLineScene, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import type { DecCompareData } from './compare.ts'
import { columnTable, padded, type DecAddSubData } from './generators.ts'
import { decLatex, decSaid, decTable, money, type Dec } from './numbers.ts'
import { joinList, type PlaceValueData } from './place.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of theory.md: 3.45 + 2.7 = 6.15 (and not 3.72 or 5.52). */
export const EXAMPLE: DecAddSubData = {
  terms: [
    { m: 345, p: 2 },
    { m: 27, p: 1 },
  ],
  op: 'add',
}

/** Change from Fr. 10.– for Fr. 3.65 (theory.md section 5, complementing). */
export const CHANGE: DecAddSubData = {
  terms: [
    { m: 10, p: 0 },
    { m: 365, p: 2 },
  ],
  op: 'sub',
}

/** 3.05: a zero inside (theory.md section 1). */
const THREE_O_FIVE: PlaceValueData = { form: 'words', x: { m: 305, p: 2 }, place: 0, options: [] }

/** 3.09 and 3.1, where "longer is larger" fails (theory.md section 3). */
const LONGER: DecCompareData = {
  form: 'relation',
  xs: [
    { m: 309, p: 2 },
    { m: 31, p: 1 },
  ],
}

/** "a = b" (or another relation) of two written decimals as one piece of math. */
export function decRelation(t: Toolkit, x: Dec, rel: '=' | '>' | '<', y: Dec): Said {
  const words = { '=': 'eq', '>': 'gt', '<': 'lt' } as const
  return {
    text: `$${decLatex(t, x)} ${rel} ${decLatex(t, y)}$`,
    spoken: t.say('dec.compare.relation', {
      a: decSaid(t, x),
      rel: words[rel],
      b: decSaid(t, y),
    }).spoken,
  }
}

/** Counting up from Fr. 3.65 to Fr. 10.– on an empty number line. */
export function changeLine(t: Toolkit): NumberLineScene {
  const label = (v: number) => t.num(v, Number.isInteger(v) ? {} : { minFractionDigits: 2 })
  const stops = [3.65, 3.7, 4, 10]
  return {
    type: 'number-line',
    min: 3,
    max: 10,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: stops.map((at, i) => ({
      at,
      label: label(at),
      ...(i === 0 ? { tone: 'a' as const } : {}),
    })),
    jumps: stops.slice(1).map((to, i) => ({
      from: stops[i]!,
      to,
      label: `+${label(Number((to - stops[i]!).toFixed(2)))}`,
    })),
  }
}

export const lessons = [
  defineLesson({
    id: 'dec.place-value.table',
    skill: 'dec.place-value',
    names: names(
      'Die Stellenwerttafel nach dem Punkt',
      'Le tableau de numération après la virgule',
      'La tabella dei valori posizionali dopo la virgola',
      'The place-value table after the point',
      'La tabella da posiziuns suenter il punct',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.place.lesson.places', {
          eq: E.eq(E.num(rat(345, 100)), E.add(E.num(3), fracExpr(4, 10), fracExpr(5, 100))),
        }),
        scene: decTable({ m: 345, p: 2 }),
      },
      {
        kind: 'explain',
        said: t.say('dec.place.lesson.zero', {
          a: decSaid(t, { m: 305, p: 2 }),
          b: decSaid(t, { m: 35, p: 1 }),
          c: decRelation(t, { m: 5, p: 1 }, '=', { m: 50, p: 2 }),
        }),
        scene: decTable({ m: 305, p: 2 }),
      },
      {
        kind: 'example',
        generator: 'dec.place-value.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_O_FIVE,
      },
      {
        kind: 'practice',
        generator: 'dec.place-value.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.compare.pad',
    skill: 'dec.compare',
    names: names(
      'Gleich viele Stellen, dann von links',
      'Autant de chiffres, puis depuis la gauche',
      'Tante cifre, poi da sinistra',
      'Same number of places, then from the left',
      'Tuttina bleras posiziuns, lura da sanestra',
    ),
    cards: (t) => {
      const half: Dec = { m: 5, p: 1 }
      const other: Dec = { m: 45, p: 2 }
      return [
        {
          kind: 'explain',
          said: t.say('dec.compare.lesson.explain', {
            a: decSaid(t, half),
            b: decSaid(t, other),
            pad: decRelation(t, half, '=', { m: 50, p: 2 }),
            rel: decRelation(t, half, '>', other),
          }),
          scene: {
            type: 'number-line',
            min: 0.4,
            max: 0.6,
            tick: 0.01,
            labelEvery: 10,
            marks: [
              { at: 0.45, tone: 'b' },
              { at: 0.5, tone: 'a' },
            ],
          },
        },
        { kind: 'example', generator: 'dec.compare.basic', level: 1, seed: 'lesson', data: LONGER },
        {
          kind: 'practice',
          generator: 'dec.compare.basic',
          level: 0,
          said: t.say('common.your-turn'),
        },
      ]
    },
  }),
  defineLesson({
    id: 'dec.addsub.align',
    skill: 'dec.addsub',
    names: names(
      'Punkt unter Punkt',
      'Virgule sous virgule',
      'Virgola sotto virgola',
      'Point under point',
      'Punct sut punct',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.addsub.lesson.explain', {
          fill: padded(t, { m: 27, p: 1 }, 2),
          eq: E.eq(E.add(E.num(rat(345, 100)), E.num(rat(27, 10))), E.num(rat(615, 100))),
        }),
        scene: columnTable(EXAMPLE, true, true),
      },
      { kind: 'example', generator: 'dec.addsub.basic', level: 2, seed: 'lesson', data: EXAMPLE },
      {
        kind: 'practice',
        generator: 'dec.addsub.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.addsub.money',
    skill: 'dec.addsub',
    names: names(
      'Mit Franken und Rappen',
      'Avec des francs et des centimes',
      'Con franchi e centesimi',
      'With francs and centimes',
      'Cun francs e raps',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.addsub.lesson.money', {
          a: money(t, rat(345, 100)),
          b: money(t, rat(27, 10)),
          c: money(t, rat(615, 100)),
          eq: E.eq(E.add(E.num(345), E.num(270)), E.num(615)),
          short: t.say('dec.money', { x: t.num(rat(27, 10)), fr: 2, rp: 70, cents: 'some' }),
        }),
      },
      {
        kind: 'explain',
        said: t.say('dec.addsub.lesson.change', {
          price: money(t, rat(365, 100)),
          paid: money(t, rat(10)),
          jumps: joinList(t, [money(t, rat(5, 100)), money(t, rat(3, 10)), money(t, rat(6))]),
          change: money(t, rat(635, 100)),
        }),
        scene: changeLine(t),
      },
      { kind: 'example', generator: 'dec.addsub.basic', level: 2, seed: 'lesson', data: CHANGE },
      {
        kind: 'practice',
        generator: 'dec.addsub.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
