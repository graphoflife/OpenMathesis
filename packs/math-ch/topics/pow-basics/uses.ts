/**
 * "Wozu?" cards of pow.basics (theory.md section 11). The phone card is left
 * out (what a device shows depends on the system), and so is the blood count
 * (marked *(check)*). Switzerland's population is given only as "about
 * 9 million".
 */
import { E, rat, type Expr } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { sciExpr } from './ten.ts'

const TOPIC = 'pow.basics'

const num = (n: number, d = 1): Expr => E.num(n, d)
const pow = (a: Expr, n: number): Expr => E.pow(a, n)

export const uses = [
  defineUse({
    id: 'pow.basics.tiles',
    topic: TOPIC,
    years: [7, 8],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('pow.basics.use.tiles.who'),
      said: t.say('pow.basics.use.tiles.said', {
        s: rat(6, 5),
        c: 30,
        floor: E.eq(pow(num(12, 10), 2), num(144, 100)),
        tile: E.eq(pow(num(3, 10), 2), num(9, 100)),
        q: E.eq(E.divide(num(144, 100), num(9, 100)), num(16)),
      }),
      scene: {
        type: 'dot-field',
        rows: 4,
        cols: 4,
        squares: true,
      },
      model: {
        variable: 'n',
        label: t.say('pow.basics.use.tiles.slider'),
        min: 1,
        max: 12,
        step: 1,
        start: 4,
        lines: [
          { label: t.say('pow.basics.use.tiles.line-count'), expr: 'n^2' },
          { label: t.say('pow.basics.use.tiles.line-side'), expr: '120/n', unit: 'cm', digits: 1 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pow.basics.pin',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say('pow.basics.use.pin.who'),
      said: t.say('pow.basics.use.pin.said', {
        pins: E.eq(pow(num(10), 4), num(10000)),
        pw: pow(num(26), 8),
        sci: sciExpr(rat(21, 10), 11),
      }),
      model: {
        variable: 'n',
        label: t.say('pow.basics.use.pin.slider'),
        min: 1,
        max: 8,
        step: 1,
        start: 4,
        lines: [
          { label: t.say('pow.basics.use.pin.line-digits'), expr: '10^n' },
          { label: t.say('pow.basics.use.pin.line-letters'), expr: '26^n' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'pow.basics.switzerland',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('pow.basics.use.swiss.who'),
      said: t.say('pow.basics.use.swiss.said', {
        area: 41285,
        a: sciExpr(rat(413, 100), 4),
        p: E.eq(num(9000000), sciExpr(rat(9), 6)),
      }),
    }),
  }),
  defineUse({
    id: 'pow.basics.sun',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('pow.basics.use.sun.who'),
      said: t.say('pow.basics.use.sun.said', {
        d: sciExpr(rat(15, 10), 8),
        c: sciExpr(rat(3), 5),
        q: E.eq(E.divide(sciExpr(rat(15, 10), 8), sciExpr(rat(3), 5)), num(500)),
      }),
    }),
  }),
]
