/**
 * Theory to look at for num.large-numbers (PLAN.md section 12): groups of
 * three, ordering on a zoomed line, calculating in a unit, millions and
 * billions.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { ADDSUB_GENERATOR, type AddSubData } from './addsub.ts'
import { PLACE6_GENERATOR, type Place6Data } from './place.ts'
import { tableScene } from './shared.ts'

const K = 'num.large-numbers.summary'

const HEARD_205030: Place6Data = { form: 'heard', n: 205_030 }
/** Section 5: 70'000 − 2'500 with crossing. */
const SUB_70000: AddSubData = { form: 'calc', a: 70_000, b: 2_500, op: '−', story: 'none' }

export const summary = defineSummary({
  topic: 'num.large-numbers',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-groups`) },
    {
      kind: 'rule',
      said: t.say(`${K}.groups`),
      math: t.latex(E.num(205_030)),
    },
    {
      kind: 'picture',
      scene: tableScene(205_030, 5),
      said: t.say(`${K}.table`, { a: 205, b: '030' }),
    },
    { kind: 'example', generator: PLACE6_GENERATOR, level: 2, seed: 'summary', data: HEARD_205030 },
    {
      kind: 'text',
      said: t.say(`${K}.million`, { eq: E.eq(E.mul(E.num(1000), E.num(1000)), E.num(1_000_000)) }),
    },
    { kind: 'heading', said: t.say(`${K}.h-order`) },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: 300_000,
        max: 400_000,
        tick: 10_000,
        labelEvery: 5,
        marks: [{ at: 370_000, tone: 'c' }],
      },
      said: t.say(`${K}.zoom`, { tick: 10_000, n: 370_000 }),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.compare`),
      math: `${t.latex(E.num(98_500))} < ${t.latex(E.num(102_000))}`,
    },
    { kind: 'heading', said: t.say(`${K}.h-calc`) },
    {
      kind: 'rule',
      said: t.say(`${K}.unit`, {
        a: 34_000,
        b: 5_600,
        as: 340,
        bs: 56,
        eq: E.eq(E.add(E.num(340), E.num(56)), E.num(396)),
      }),
      math: t.latex(E.eq(E.add(E.num(34_000), E.num(5_600)), E.num(39_600))),
    },
    { kind: 'example', generator: ADDSUB_GENERATOR, level: 2, seed: 'summary', data: SUB_70000 },
    { kind: 'heading', said: t.say(`${K}.h-billion`) },
    {
      kind: 'rule',
      said: t.say(`${K}.billion`, {
        amount: t.say('num.large.amount', { k: 2.5, unit: 'mio' }),
        v: 2_500_000,
      }),
      math: t.latex(E.eq(E.mul(E.num(1000), E.num(1_000_000)), E.num(1_000_000_000))),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.group`), meaning: t.say(`${K}.meaning.group`) },
        {
          word: t.say(`${K}.word.units`),
          meaning: t.say(`${K}.meaning.units`, { mio: 1_000_000, mrd: 1_000_000_000 }),
        },
        {
          word: t.say(`${K}.word.round`),
          meaning: t.say(`${K}.meaning.round`, { n: 34_560, prev: 34_000, next: 35_000 }),
        },
        {
          word: t.say(`${K}.word.false-friend`),
          meaning: t.say(`${K}.meaning.false-friend`),
        },
      ],
    },
  ],
})
