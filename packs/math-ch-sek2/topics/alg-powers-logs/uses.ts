/**
 * "Wozu?" cards of alg.powers-logs (theory.md section 11): pH (everyday), A-format paper,
 * piano tuning and sound levels (trades). The earthquake card is left out: its number is
 * marked *(check)* in the note.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { chain, ex, join, lit, nm, power, root, said } from './notation.ts'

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
        ph: said(lit('\\mathrm{pH} = -\\log c', t.msg('alg.powers-logs.use.ph.formula'))),
        c: said(power(t, nm(t, 10), ex(t, E.num(rat(-72, 10))))),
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
        ratio: said(
          join(t, 'approx', ex(t, E.frac(E.num(297), E.num(210))), ex(t, E.num(rat(1414, 1000)))),
        ),
        root: said(join(t, 'approx', root(t, 2, nm(t, 2)), ex(t, E.num(rat(1414, 1000))))),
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
        step: said(power(t, nm(t, 2), ex(t, E.frac(E.num(1), E.num(12))))),
        octave: said(
          chain(
            t,
            power(t, power(t, nm(t, 2), ex(t, E.frac(E.num(1), E.num(12)))), nm(t, 12), true),
            nm(t, 2),
          ),
        ),
        c: said(
          join(
            t,
            'approx',
            join(t, 'mul', nm(t, 440), power(t, nm(t, 2), ex(t, E.frac(E.num(3), E.num(12))))),
            nm(t, 523),
          ),
        ),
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
        l: said(
          lit('L = 10 \\cdot \\log \\frac{I}{I_0}', t.msg('alg.powers-logs.use.sound.formula')),
        ),
      }),
    }),
  }),
]
