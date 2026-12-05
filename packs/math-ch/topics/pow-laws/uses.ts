/**
 * "Wozu?" cards of pow.laws (theory.md section 11). The cards use only the
 * decimal and SI prefixes (giga, mega, milli, micro, nano) and powers of two.
 * The dilution and the tablet cards are left out (marked *(check)*).
 */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { sciExpr } from '../pow-basics/ten.ts'
import { pw } from './generators.ts'
import { row } from './rows.ts'

const TOPIC = 'pow.laws'

const num = (n: number, d = 1): Expr => E.num(n, d)
const times = (c: number, k: number): Expr => E.mul(num(c), pw(10, k))

export const uses = [
  defineUse({
    id: 'pow.laws.photos',
    topic: TOPIC,
    years: [9, 9],
    perspective: 'everyday',
    field: 'computing',
    card: (t) => ({
      who: t.say('pow.laws.use.photos.who'),
      said: t.say('pow.laws.use.photos.said', {
        g: row(t, pw(10, 9)),
        m: row(t, pw(10, 6)),
        q: row(
          t,
          E.divide(times(128, 9), E.group(times(4, 6))),
          E.mul(E.group(E.divide(num(128), num(4))), pw(10, 3)),
          num(32000),
        ),
      }),
      model: {
        variable: 'n',
        label: t.say('pow.laws.use.photos.slider'),
        min: 1,
        max: 10,
        step: 1,
        start: 4,
        lines: [{ label: t.say('pow.laws.use.photos.line'), expr: '128000/n', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'pow.laws.tolerance',
    topic: TOPIC,
    years: [9, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('pow.laws.use.tolerance.who'),
      said: t.say('pow.laws.use.tolerance.said', {
        mm: num(2, 100),
        m: row(
          t,
          E.mul(num(2, 100), pw(10, -3)),
          E.mul(num(2), pw(10, -2), pw(10, -3)),
          sciExpr(rat(2), -5),
        ),
        um: row(
          t,
          E.divide(sciExpr(rat(2), -5), pw(10, -6)),
          E.mul(num(2), E.pow(num(10), 1)),
          num(20),
        ),
      }),
    }),
  }),
  defineUse({
    id: 'pow.laws.electronics',
    topic: TOPIC,
    years: [9, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('pow.laws.use.electronics.who'),
      said: t.say('pow.laws.use.electronics.said', {
        nano: row(t, pw(10, -9)),
        c: row(t, E.mul(num(100), pw(10, -9)), E.mul(pw(10, 2), pw(10, -9)), pw(10, -7)),
        i: row(t, E.mul(num(20), pw(10, -3)), sciExpr(rat(2), -2)),
      }),
    }),
  }),
  defineUse({
    id: 'pow.laws.memory',
    topic: TOPIC,
    years: [9, 9],
    perspective: 'study',
    field: 'computing',
    card: (t) => ({
      who: t.say('pow.laws.use.memory.who'),
      said: t.say('pow.laws.use.memory.said', {
        k: row(t, pw(2, 10), num(1024)),
        mega: row(t, [pw(2, 10), pw(2, 10)], pw(2, 20), num(1048576)),
        giga: row(t, E.pow(E.group(pw(2, 10)), 3), pw(2, 30)),
      }),
      model: {
        variable: 'n',
        label: t.say('pow.laws.use.memory.slider'),
        min: 1,
        max: 30,
        step: 1,
        start: 10,
        lines: [{ label: t.say('pow.laws.use.memory.line'), expr: '2^n' }],
      },
    }),
  }),
]
