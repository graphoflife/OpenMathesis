/**
 * "Wozu?" cards for terms (theory.md section 11). The fence card is left out:
 * its prices are marked (check). The mobile plan's prices are an example.
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const n = E.v('n')
const g = E.v('g')

export const uses = [
  defineUse({
    id: 'term.simplify.club',
    topic: 'term.simplify',
    years: [7, 9],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('term.simplify.use.club.who'),
      said: t.say('term.simplify.use.club.said', {
        term: E.add(E.num(80), E.mul(E.num(25), g)),
        g,
      }),
      model: {
        variable: 'g',
        label: t.say('term.simplify.use.club.groups'),
        min: 0,
        max: 5,
        step: 1,
        start: 2,
        lines: [
          {
            label: t.say('term.simplify.use.club.fee'),
            expr: '80 + 25 * g',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.simplify.tables',
    topic: 'term.simplify',
    years: [7, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('term.simplify.use.tables.who'),
      said: t.say('term.simplify.use.tables.said', {
        n,
        term: E.add(E.mul(E.num(2), n), E.num(2)),
        guests: 30,
        tables: 14,
      }),
      model: {
        variable: 'n',
        label: t.say('term.simplify.use.tables.count'),
        min: 1,
        max: 20,
        step: 1,
        start: 4,
        lines: [{ label: t.say('term.simplify.use.tables.seats'), expr: '2 * n + 2' }],
      },
    }),
  }),
  defineUse({
    id: 'term.simplify.tiles',
    topic: 'term.simplify',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('term.simplify.use.tiles.who'),
      said: t.say('term.simplify.use.tiles.said', {
        n,
        term: E.add(E.mul(E.num(4), n), E.num(4)),
        side: 12,
        border: 52,
      }),
      model: {
        variable: 'n',
        label: t.say('term.simplify.use.tiles.side'),
        min: 1,
        max: 20,
        step: 1,
        start: 12,
        lines: [
          { label: t.say('term.simplify.use.tiles.inner'), expr: 'n * n' },
          { label: t.say('term.simplify.use.tiles.border'), expr: '4 * n + 4' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.simplify.plan',
    topic: 'term.simplify',
    years: [8, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say('term.simplify.use.plan.who'),
      said: t.say('term.simplify.use.plan.said', {
        term: E.add(E.num(15), E.mul(E.num(5, 2), g)),
        g,
      }),
      model: {
        variable: 'g',
        label: t.say('term.simplify.use.plan.data'),
        min: 0,
        max: 20,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('term.simplify.use.plan.price'),
            expr: '15 + 2.5 * g',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'term.simplify.later',
    topic: 'term.simplify',
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('term.simplify.use.later.who'),
      said: t.say('term.simplify.use.later.said', {
        a: E.v('a'),
        cube: E.eq(E.mul(E.v('a'), E.v('a'), E.v('a')), E.pow(E.v('a'), 3)),
      }),
    }),
  }),
]
