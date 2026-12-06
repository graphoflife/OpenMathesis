/**
 * "Wozu?" cards of vec.lines (theory.md section 11). The trade sources are marked (check) in
 * the note, so the cards describe the work generically; the drone numbers are an invented
 * example.
 */
import { defineUse } from '@openmathesis/pack-sdk'

const U = 'vec.lines.use'

export const uses = [
  defineUse({
    id: 'vec.lines.drone',
    topic: 'vec.lines',
    years: [12, 13],
    perspective: 'everyday',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.drone.who`),
      said: t.say(`${U}.drone`),
      model: {
        variable: 't',
        label: t.say(`${U}.drone.time`),
        min: 0,
        max: 1,
        step: 0.05,
        start: 0.5,
        lines: [
          { label: t.say(`${U}.drone.x`), expr: '40 * t', unit: 'm', digits: 1 },
          { label: t.say(`${U}.drone.y`), expr: '30 * t', unit: 'm', digits: 1 },
          { label: t.say(`${U}.drone.z`), expr: '2 + 12 * t', unit: 'm', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'vec.lines.geomatics',
    topic: 'vec.lines',
    years: [12, 13],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.geomatics.who`),
      said: t.say(`${U}.geomatics`),
    }),
  }),
  defineUse({
    id: 'vec.lines.roof',
    topic: 'vec.lines',
    years: [12, 13],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say(`${U}.roof.who`),
      said: t.say(`${U}.roof`),
    }),
  }),
  defineUse({
    id: 'vec.lines.graphics',
    topic: 'vec.lines',
    years: [12, 13],
    perspective: 'study',
    field: 'computing',
    card: (t) => ({
      who: t.say(`${U}.graphics.who`),
      said: t.say(`${U}.graphics`),
    }),
  }),
]
