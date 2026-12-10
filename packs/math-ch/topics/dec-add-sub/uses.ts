/** "Wozu?" cards of dec.add-sub (theory.md section 11). */
import { rat, toRappen } from '@openmathesis/core'
import { defineUse, type Said, type Toolkit } from '@openmathesis/pack-sdk'

/** A length or mass with its written places: 25.00, 8.05. */
const fixed = (t: Toolkit, n: number, d: number, places: number) =>
  t.num(rat(n, d), { minFractionDigits: places })

/** "a → b → c" as plain text and speech. */
function steps(t: Toolkit, items: readonly Said[]): Said {
  return {
    text: items.map((s) => s.text).join(' → '),
    spoken: items.map((s) => s.spoken).join(', '),
  }
}

export const uses = [
  defineUse({
    id: 'dec.add-sub.bakery',
    topic: 'dec.add-sub',
    years: [5, 6],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('dec.add-sub.use.everyday'),
      said: t.say('dec.add-sub.use.bakery', {
        a: t.money(toRappen(rat(280, 100))),
        b: t.money(toRappen(rat(195, 100))),
        sum: t.money(toRappen(rat(475, 100))),
        change: t.money(toRappen(rat(25, 100))),
      }),
    }),
  }),
  defineUse({
    id: 'dec.add-sub.hike',
    topic: 'dec.add-sub',
    years: [5, 7],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('dec.add-sub.use.hike.who'),
      said: t.say('dec.add-sub.use.hike', {
        a: t.num(rat(42, 10)),
        b: t.num(rat(385, 100)),
        sum: t.num(rat(805, 100)),
      }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 9,
        tick: 1,
        labelEvery: 1,
        marks: [{ at: 8.05, tone: 'c' }],
        jumps: [
          { from: 0, to: 4.2, label: `${t.num(rat(42, 10))} km` },
          { from: 4.2, to: 8.05, label: `${t.num(rat(385, 100))} km` },
        ],
      },
    }),
  }),
  defineUse({
    id: 'dec.add-sub.till',
    topic: 'dec.add-sub',
    years: [6, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => {
      const stops = [3765, 3770, 3800, 4000, 5000]
      const label = (v: number) => t.num(rat(v, 100), v % 100 === 0 ? {} : { minFractionDigits: 2 })
      return {
        who: t.say('dec.add-sub.use.till.who'),
        said: t.say('dec.add-sub.use.till', {
          price: t.money(toRappen(rat(3765, 100))),
          steps: steps(
            t,
            stops.map((v) => t.money(toRappen(rat(v, 100)))),
          ),
          change: t.money(toRappen(rat(1235, 100))),
        }),
        scene: {
          type: 'number-line',
          min: 37,
          max: 50,
          tick: 1,
          labelEvery: 1,
          empty: true,
          marks: stops.map((v, i) => ({
            at: v / 100,
            label: label(v),
            ...(i === 0 ? { tone: 'a' as const } : {}),
          })),
          jumps: stops.slice(1).map((v, i) => ({
            from: stops[i]! / 100,
            to: v / 100,
            label: `+${label(v - stops[i]!)}`,
          })),
        },
      }
    },
  }),
  defineUse({
    id: 'dec.add-sub.calliper',
    topic: 'dec.add-sub',
    years: [7, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('dec.add-sub.use.calliper.who'),
      said: t.say('dec.add-sub.use.calliper', {
        nominal: fixed(t, 25, 1, 2),
        tol: fixed(t, 5, 100, 2),
        lo: fixed(t, 2495, 100, 2),
        hi: fixed(t, 2505, 100, 2),
        m: fixed(t, 2497, 100, 2),
      }),
      scene: {
        type: 'number-line',
        min: 24.9,
        max: 25.1,
        tick: 0.01,
        labelEvery: 5,
        marks: [
          { at: 24.95, tone: 'b' },
          { at: 25.05, tone: 'b' },
          { at: 24.97, tone: 'a' },
        ],
      },
      model: {
        variable: 'm',
        label: t.say('dec.add-sub.use.calliper.slider'),
        min: 24.9,
        max: 25.1,
        step: 0.01,
        start: 24.97,
        lines: [
          { label: t.say('dec.add-sub.use.calliper.diff'), expr: 'm - 25', unit: 'mm', digits: 2 },
        ],
      },
    }),
  }),
]
