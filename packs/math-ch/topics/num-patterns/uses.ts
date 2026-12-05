/** "Wozu?" cards of num.patterns (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { stepLabel } from './shared.ts'
import { wallScene } from './walls.ts'

const TOPIC = 'num.patterns'

const ODD = [1, 3, 5, 7, 9, 11, 13, 15, 17]
const BUS = [5, 20, 35, 50]

export const uses = [
  defineUse({
    id: 'num.patterns.houses',
    topic: TOPIC,
    years: [1, 3],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('num.patterns.use.houses.who'),
      said: t.say('num.patterns.use.houses.said'),
      scene: {
        type: 'number-line',
        min: 0,
        max: 18,
        tick: 1,
        labelEvery: 1,
        marks: ODD.map((at) => ({ at, tone: at === 17 ? ('b' as const) : ('a' as const) })),
        jumps: ODD.slice(0, -1).map((from) => ({ from, to: from + 2 })),
      },
    }),
  }),
  defineUse({
    id: 'num.patterns.bus',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('num.patterns.use.bus.who'),
      said: t.say('num.patterns.use.bus.said'),
      scene: {
        type: 'number-line',
        min: 0,
        max: 60,
        tick: 5,
        labelEvery: 2,
        marks: BUS.map((at) => ({ at, tone: 'a' as const })),
        jumps: BUS.slice(0, -1).map((from) => ({ from, to: from + 15, label: stepLabel(15) })),
      },
    }),
  }),
  defineUse({
    id: 'num.patterns.joiner',
    topic: TOPIC,
    years: [3, 6],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('num.patterns.use.joiner.who'),
      said: t.say('num.patterns.use.joiner.said'),
    }),
  }),
  defineUse({
    id: 'num.patterns.gardener',
    topic: TOPIC,
    years: [3, 6],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say('num.patterns.use.gardener.who'),
      said: t.say('num.patterns.use.gardener.said'),
      scene: {
        type: 'number-line',
        min: 0,
        max: 300,
        tick: 50,
        labelEvery: 1,
        marks: [0, 50, 100, 150, 200, 250, 300].map((at) => ({ at, tone: 'a' as const })),
      },
    }),
  }),
  defineUse({
    id: 'num.patterns.algebra',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('num.patterns.use.algebra.who'),
      said: t.say('num.patterns.use.algebra.said'),
      scene: wallScene([3, 6, 5], ([r, i]) => r === 2 || (r === 0 && i !== 1), [0, 1]),
    }),
  }),
]
