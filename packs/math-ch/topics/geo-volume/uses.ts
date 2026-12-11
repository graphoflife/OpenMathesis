/** "Wozu?" cards of geo.volume (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'geo.volume.aquarium',
    topic: 'geo.volume',
    years: [6, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.volume.use.everyday'),
      said: t.say('geo.volume.use.aquarium'),
      scene: { type: 'solid', kind: 'cuboid', labels: { a: '60 cm', b: '30 cm', c: '35 cm' } },
      model: {
        variable: 'h',
        label: t.say('geo.volume.use.aquarium.slider'),
        min: 5,
        max: 35,
        step: 5,
        start: 35,
        lines: [
          {
            label: t.say('geo.volume.use.aquarium.water'),
            expr: '60 * 30 * h / 1000',
            unit: 'l',
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.volume.present',
    topic: 'geo.volume',
    years: [6, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.volume.use.everyday'),
      said: t.say('geo.volume.use.present'),
      scene: {
        type: 'solid',
        kind: 'cuboid',
        net: true,
        labels: { a: '30 cm', b: '20 cm', c: '10 cm' },
      },
    }),
  }),
  defineUse({
    id: 'geo.volume.foundation',
    topic: 'geo.volume',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.volume.use.foundation.who'),
      said: t.say('geo.volume.use.foundation'),
      model: {
        variable: 'l',
        label: t.say('geo.volume.use.foundation.slider'),
        min: 2,
        max: 20,
        step: 1,
        start: 8,
        lines: [
          {
            label: t.say('geo.volume.use.foundation.concrete'),
            expr: 'l * 4/10 * 6/10',
            unit: 'm3',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.volume.painter',
    topic: 'geo.volume',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.volume.use.painter.who'),
      said: t.say('geo.volume.use.painter'),
      scene: {
        type: 'solid',
        kind: 'cuboid',
        labels: { a: '5 m', b: '4 m', c: `${t.num(2.5)} m` },
      },
    }),
  }),
  defineUse({
    id: 'geo.volume.can',
    topic: 'geo.volume',
    years: [8, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('geo.volume.use.can.who'),
      said: t.say('geo.volume.use.can'),
      scene: { type: 'solid', kind: 'cylinder', labels: { r: '4 cm', h: '10 cm' } },
      model: {
        variable: 'h',
        label: t.say('geo.volume.use.can.slider'),
        min: 5,
        max: 20,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('geo.volume.use.can.content'),
            expr: '314/100 * 4 * 4 * h',
            unit: 'cm3',
            digits: 1,
          },
        ],
      },
    }),
  }),
]
