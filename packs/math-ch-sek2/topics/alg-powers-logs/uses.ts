/**
 * "Wozu?" cards of alg.powers-logs (theory.md section 11): pH (everyday), A-format paper,
 * piano tuning and sound levels (trades). The earthquake card is left out: its number is
 * marked *(check)* in the note.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const TOPIC = 'alg.powers-logs'

export const uses = [
  defineUse({
    id: 'alg.powers-logs.ph',
    topic: TOPIC,
    years: [10, 11],
    perspective: 'everyday',
    field: 'science',
    card: (t) => ({
      who: t.say('alg.powers-logs.use.ph.who'),
      said: t.say('alg.powers-logs.use.ph.said', {
        // Core has no upright names (pH): the formula is written and read by the topic.
        ph: { text: '$\\mathrm{pH} = -\\log c$', spoken: t.msg('alg.powers-logs.use.ph.formula') },
        c: E.pow(E.num(10), E.num(rat(-72, 10))),
      }),
    }),
  }),
  defineUse({
    id: 'alg.powers-logs.paper',
    topic: TOPIC,
    years: [10, 10],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say('alg.powers-logs.use.paper.who'),
      said: t.say('alg.powers-logs.use.paper.said', {
        ratio: E.rel(E.frac(E.num(297), E.num(210)), '≈', E.num(rat(1414, 1000))),
        root: E.rel(E.root(2, E.num(2)), '≈', E.num(rat(1414, 1000))),
      }),
      model: {
        variable: 'n',
        label: t.say('alg.powers-logs.use.paper.slider'),
        min: 0,
        max: 6,
        step: 1,
        start: 4,
        lines: [
          {
            label: t.say('alg.powers-logs.use.paper.line'),
            expr: '10000/2^n',
            unit: 'cm²',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'alg.powers-logs.piano',
    topic: TOPIC,
    years: [10, 11],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('alg.powers-logs.use.piano.who'),
      said: t.say('alg.powers-logs.use.piano.said', {
        step: E.pow(E.num(2), E.frac(E.num(1), E.num(12))),
        octave: E.chain('=', E.pow(E.pow(E.num(2), E.frac(E.num(1), E.num(12))), 12), E.num(2)),
        c: E.rel(E.mul(E.num(440), E.pow(E.num(2), E.frac(E.num(3), E.num(12)))), '≈', E.num(523)),
      }),
    }),
  }),
  defineUse({
    id: 'alg.powers-logs.sound',
    topic: TOPIC,
    years: [11, 11],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('alg.powers-logs.use.sound.who'),
      said: t.say('alg.powers-logs.use.sound.said', {
        // Core has no subscripted names (I₀): the formula is written and read by the topic.
        l: {
          text: '$L = 10 \\cdot \\log \\frac{I}{I_0}$',
          spoken: t.msg('alg.powers-logs.use.sound.formula'),
        },
      }),
    }),
  }),
]
