/** "Wozu?" cards of qty.area-volume-units (theory.md section 11). */
import { rat } from '@openmathesis/core'
import { defineUse, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { qtySay, T } from './units.ts'

const U = `${T}.use`

/** "4.5 m", spoken with the unit's name. */
const metres = (t: Toolkit, v: number | ReturnType<typeof rat>): Said =>
  t.say(`${T}.qty`, { v, u: t.say(`${T}.len.m`, { n: v }) })

export const uses = [
  defineUse({
    id: 'qty.area-volume-units.flat',
    topic: 'qty.area-volume-units',
    years: [5, 7],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.flat.who`),
      said: t.say(`${U}.flat`, {
        a: qtySay(t, 78, 'm2'),
        b: qtySay(t, 85, 'm2'),
        d: qtySay(t, 7, 'm2'),
      }),
    }),
  }),
  defineUse({
    id: 'qty.area-volume-units.aquarium',
    topic: 'qty.area-volume-units',
    years: [6, 7],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.aquarium.who`),
      said: t.say(`${U}.aquarium`, {
        v: qtySay(t, 63000, 'cm3'),
        w: qtySay(t, 63, 'dm3'),
        l: qtySay(t, 63, 'l'),
      }),
      model: {
        variable: 'h',
        label: t.say(`${U}.aquarium.slider`),
        min: 10,
        max: 50,
        step: 5,
        start: 35,
        lines: [
          { label: t.say(`${U}.aquarium.cm3`), expr: '60 * 30 * h', unit: 'cm³' },
          {
            label: t.say(`${U}.aquarium.litres`),
            expr: '60 * 30 * h / 1000',
            unit: 'l',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.area-volume-units.parquet',
    topic: 'qty.area-volume-units',
    years: [6, 7],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.parquet.who`),
      said: t.say(`${U}.parquet`, {
        a: metres(t, rat(9, 2)),
        b: metres(t, rat(19, 5)),
        area: qtySay(t, rat(171, 10), 'm2'),
        order: qtySay(t, 19, 'm2'),
      }),
    }),
  }),
  defineUse({
    id: 'qty.area-volume-units.concrete',
    topic: 'qty.area-volume-units',
    years: [6, 7],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.concrete.who`),
      said: t.say(`${U}.concrete`, {
        a: metres(t, 6),
        b: metres(t, 5),
        d: metres(t, rat(1, 5)),
        v: qtySay(t, 6, 'm3'),
      }),
      model: {
        variable: 'd',
        label: t.say(`${U}.concrete.slider`),
        min: 10,
        max: 40,
        step: 5,
        start: 20,
        lines: [
          { label: t.say(`${U}.concrete.volume`), expr: '6 * 5 * d / 100', unit: 'm³', digits: 2 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.area-volume-units.field',
    topic: 'qty.area-volume-units',
    years: [6, 7],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say(`${U}.field.who`),
      said: t.say(`${U}.field`, { m: qtySay(t, 30000, 'm2'), ha: qtySay(t, 3, 'ha') }),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [25, 0],
              [25, 12],
              [0, 12],
            ],
            fill: true,
            sideLabels: ['250 m', '120 m', null, null],
            rightAngles: [0, 1, 2, 3],
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.area-volume-units.land-register',
    topic: 'qty.area-volume-units',
    years: [7, 9],
    perspective: 'study',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.register.who`),
      said: t.say(`${U}.register`, { m: qtySay(t, 812, 'm2'), a: qtySay(t, rat(812, 100), 'a') }),
    }),
  }),
]
