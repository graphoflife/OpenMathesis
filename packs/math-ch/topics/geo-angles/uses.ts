/** "Wozu?" cards of geo.angles (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { triangleScene } from './triangle.ts'

const U = 'geo.angles.use'
const TOPIC = 'geo.angles'

export const uses = [
  defineUse({
    id: 'geo.angles.station-clock',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.clock.who`),
      said: t.say(`${U}.clock.said`),
      scene: { type: 'clock', hours: 15, minutes: 0 },
    }),
  }),
  defineUse({
    id: 'geo.angles.frame',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.frame.who`),
      said: t.say(`${U}.frame.said`),
      model: {
        variable: 'n',
        label: t.say(`${U}.frame.corners`),
        min: 3,
        max: 12,
        step: 1,
        start: 6,
        lines: [
          { label: t.say(`${U}.frame.sum`), expr: '(n - 2) * 180', suffix: '°' },
          { label: t.say(`${U}.frame.each`), expr: '(n - 2) * 180 / n', suffix: '°', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.angles.roof',
    topic: TOPIC,
    years: [7, 8],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.roof.who`),
      said: t.say(`${U}.roof.said`),
      scene: triangleScene([35, 35, 110], ['35°', '35°', '110°']),
    }),
  }),
  defineUse({
    id: 'geo.angles.survey',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.survey.who`),
      said: t.say(`${U}.survey.said`),
    }),
  }),
]
