/**
 * "Wozu?" cards of fn.exp-log (theory.md section 11). Numbers marked (check)
 * in the note (caffeine, drug half-lives, Cs-137 in Swiss soil) are left out:
 * those cards stay generic. The savings card uses the note's example rate.
 */
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'

export const uses = [
  defineUse({
    id: 'fn.exp-log.savings',
    topic: 'fn.exp-log',
    years: [11, 13],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('fn.exp-log.use.savings.who'),
      said: t.say('fn.exp-log.use.savings.said', moneyArgs(t, [500000, 575000, 580270])),
    }),
  }),
  defineUse({
    id: 'fn.exp-log.bacteria',
    topic: 'fn.exp-log',
    years: [11, 13],
    perspective: 'trade',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.exp-log.use.bacteria.who'),
      said: t.say('fn.exp-log.use.bacteria.said'),
      model: {
        variable: 't',
        label: t.say('fn.exp-log.use.bacteria.time'),
        min: 0,
        max: 300,
        step: 20,
        start: 180,
        lines: [
          {
            label: t.say('fn.exp-log.use.bacteria.count'),
            expr: '1000 * 2^(t / 20)',
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.exp-log.nurse',
    topic: 'fn.exp-log',
    years: [11, 13],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('fn.exp-log.use.nurse.who'),
      said: t.say('fn.exp-log.use.nurse.said'),
      model: {
        variable: 'n',
        label: t.say('fn.exp-log.use.nurse.halflives'),
        min: 0,
        max: 8,
        step: 1,
        start: 3,
        lines: [
          {
            label: t.say('fn.exp-log.use.nurse.left'),
            expr: '100 * (1/2)^n',
            suffix: '%',
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'fn.exp-log.later',
    topic: 'fn.exp-log',
    years: [11, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('fn.exp-log.use.later.who'),
      said: t.say('fn.exp-log.use.later.said'),
    }),
  }),
]
