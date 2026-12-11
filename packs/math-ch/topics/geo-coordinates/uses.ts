/** "Wozu?" cards of geo.coordinates (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'geo.coordinates.cinema',
    topic: 'geo.coordinates',
    years: [5, 7],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.coordinates.use.everyday'),
      said: t.say('geo.coordinates.use.cinema'),
    }),
  }),
  defineUse({
    id: 'geo.coordinates.map',
    topic: 'geo.coordinates',
    years: [6, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('geo.coordinates.use.hiker.who'),
      said: t.say('geo.coordinates.use.hiker', { e: 2600000, n: 1200000 }),
    }),
  }),
  defineUse({
    id: 'geo.coordinates.cnc',
    topic: 'geo.coordinates',
    years: [7, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('geo.coordinates.use.cnc.who'),
      said: t.say('geo.coordinates.use.cnc'),
      scene: {
        type: 'plane',
        x: [-20, 20],
        y: [-20, 20],
        step: 5,
        points: [
          { x: 20, y: 15, label: 'A' },
          { x: -20, y: 15, label: 'B' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.coordinates.geomatics',
    topic: 'geo.coordinates',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.coordinates.use.geomatics.who'),
      said: t.say('geo.coordinates.use.geomatics'),
    }),
  }),
  defineUse({
    id: 'geo.coordinates.game',
    topic: 'geo.coordinates',
    years: [8, 9],
    perspective: 'study',
    field: 'computing',
    card: (t) => ({
      who: t.say('geo.coordinates.use.game.who'),
      said: t.say('geo.coordinates.use.game'),
      model: {
        variable: 'w',
        label: t.say('geo.coordinates.use.game.slider'),
        min: 320,
        max: 1920,
        step: 320,
        start: 1280,
        lines: [{ label: t.say('geo.coordinates.use.game.middle'), expr: 'w / 2', suffix: 'px' }],
      },
    }),
  }),
]
