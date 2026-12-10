/**
 * "Wozu?" cards of seq.series (theory.md section 11). The interest rate and the medication example
 * are marked (check) in the note: both are given as examples (a rate of 2 %, a simplified dose that
 * halves), not as today's rates or as pharmacology.
 */
import { E, rat } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { plusList, say } from './shared.ts'

export const uses = [
  defineUse({
    id: 'seq.series.savings',
    topic: 'seq.series',
    years: [11, 13],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: say(t, 'seq.use.savings.who'),
      said: say(t, 'seq.use.savings.said', moneyArgs(t, [100000, 1094972])),
      model: {
        variable: 'n',
        label: say(t, 'seq.use.savings.years'),
        min: 1,
        max: 30,
        step: 1,
        start: 10,
        lines: [
          {
            label: say(t, 'seq.use.savings.paid'),
            expr: '1000 * n',
            unit: t.unit('fr').text,
            digits: 2,
          },
          {
            label: say(t, 'seq.use.savings.balance'),
            expr: '1000 * (1.02^n - 1) / 0.02',
            unit: t.unit('fr').text,
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'seq.series.medication',
    topic: 'seq.series',
    years: [11, 13],
    perspective: 'everyday',
    field: 'health',
    card: (t) => ({
      who: say(t, 'seq.use.medication.who'),
      said: say(t, 'seq.use.medication.said', {
        sum: plusList(t, [rat(400), rat(200), rat(100)]),
      }),
      model: {
        variable: 'n',
        label: say(t, 'seq.use.medication.doses'),
        min: 1,
        max: 12,
        step: 1,
        start: 3,
        lines: [
          {
            label: say(t, 'seq.use.medication.amount'),
            expr: '800 * (1 - 0.5^n)',
            unit: 'mg',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'seq.series.pipes',
    topic: 'seq.series',
    years: [11, 13],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: say(t, 'seq.use.pipes.who'),
      said: say(t, 'seq.use.pipes.said'),
      model: {
        variable: 'n',
        label: say(t, 'seq.use.pipes.rows'),
        min: 1,
        max: 30,
        step: 1,
        start: 10,
        lines: [{ label: say(t, 'seq.use.pipes.count'), expr: 'n * (n + 1) / 2', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'seq.series.spindle',
    topic: 'seq.series',
    years: [11, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: say(t, 'seq.use.spindle.who'),
      said: say(t, 'seq.use.spindle.said'),
      model: {
        variable: 'k',
        label: say(t, 'seq.use.spindle.step'),
        min: 0,
        max: 10,
        step: 1,
        start: 3,
        lines: [
          {
            label: say(t, 'seq.use.spindle.speed'),
            expr: '100 * 1.2589^k',
            unit: '1/min',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'seq.series.pension',
    topic: 'seq.series',
    years: [11, 13],
    perspective: 'study',
    field: 'money',
    card: (t) => ({
      who: say(t, 'seq.use.pension.who'),
      said: say(t, 'seq.use.pension.said', {
        ...moneyArgs(t, [100000]),
        sum: {
          text: t.math(
            E.add(
              E.num(1000),
              E.frac(E.num(1000), E.num(rat(102, 100))),
              E.frac(E.num(1000), E.pow(E.num(rat(102, 100)), 2)),
              E.v('\\ldots'),
            ),
          ),
          spoken: t.msg('seq.use.pension.sum'),
        },
      }),
    }),
  }),
]
