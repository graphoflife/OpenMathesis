import { E, rat, toRappen } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { EXAMPLE } from './lessons.ts'
import { decLatex, decSaid, decTable, shortMoney, type Dec } from './numbers.ts'

const word = (t: Toolkit, key: string, x?: Dec) => ({
  word: t.say(`dec.add-sub.word.${key}`),
  meaning: t.say(`dec.add-sub.word.${key}.meaning`, x ? { x: decSaid(t, x) } : {}),
})

const d = (m: number, p: number): Dec => ({ m, p })

export const summary = defineSummary({
  topic: 'dec.add-sub',
  blocks: (t) => [
    { kind: 'heading', said: t.say('dec.add-sub.summary.places') },
    {
      kind: 'rule',
      said: t.say('dec.add-sub.summary.places-rule'),
      math: t.latex(E.eq(E.num(rat(345, 100)), E.add(E.num(3), fracExpr(4, 10), fracExpr(5, 100)))),
    },
    {
      kind: 'picture',
      scene: decTable(d(305, 2)),
      said: t.say('dec.add-sub.summary.zero', {
        x: decSaid(t, d(305, 2)),
        y: decSaid(t, d(35, 1)),
      }),
    },
    { kind: 'heading', said: t.say('dec.add-sub.summary.compare') },
    {
      kind: 'rule',
      said: t.say('dec.add-sub.summary.compare-rule'),
      math: `${decLatex(t, d(5, 1))} = ${decLatex(t, d(50, 2))} > ${decLatex(t, d(45, 2))}`,
    },
    { kind: 'heading', said: t.say('dec.add-sub.summary.addsub') },
    {
      kind: 'rule',
      said: t.say('dec.add-sub.summary.addsub-rule'),
      math: `${decLatex(t, d(345, 2))} + ${decLatex(t, d(270, 2))} = ${decLatex(t, d(615, 2))}`,
    },
    { kind: 'example', generator: 'dec.addsub.basic', level: 2, seed: 'summary', data: EXAMPLE },
    {
      kind: 'text',
      said: t.say('dec.add-sub.summary.estimate', {
        est: {
          text: `$${decLatex(t, d(345, 2))} + ${decLatex(t, d(27, 1))} \\approx 3 + 3 = 6$`,
          spoken: t.say('dec.add-sub.summary.estimate-spoken', {
            sum: E.add(E.num(rat(345, 100)), E.num(rat(27, 10))),
            rough: E.eq(E.add(E.num(3), E.num(3)), E.num(6)),
          }).spoken,
        },
        wrong: E.num(rat(372, 100)),
      }),
    },
    {
      kind: 'text',
      said: t.say('dec.add-sub.summary.money', {
        short: shortMoney(t, rat(27, 10)),
        long: t.money(toRappen(rat(27, 10))),
        price: t.money(toRappen(rat(365, 100))),
        paid: t.money(toRappen(rat(10))),
        change: t.money(toRappen(rat(635, 100))),
      }),
    },
    {
      kind: 'words',
      items: [
        word(t, 'decimal', d(345, 2)),
        word(t, 'place-value', d(345, 2)),
        word(t, 'tenth'),
        word(t, 'carry'),
        word(t, 'estimate'),
      ],
    },
  ],
})
