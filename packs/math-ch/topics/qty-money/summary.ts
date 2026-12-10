/** Theory to look at for qty.money: coins and notes, counting, francs and rappen, change. */
import { defineSummary, moneyArgs } from '@openmathesis/pack-sdk'
import { countUpLine } from './change.ts'
import { frRpUnits, purse } from './common.ts'
import { placeTable } from './convert.ts'

const K = 'qty.money.summary'

export const summary = defineSummary({
  topic: 'qty.money',
  blocks: (t) => {
    const [fr, rp] = frRpUnits(t)
    return [
      { kind: 'heading', said: t.say(`${K}.h-coins`) },
      { kind: 'picture', scene: purse([5, 10, 20, 50, 100, 200, 500]), said: t.say(`${K}.coins`) },
      {
        kind: 'picture',
        scene: purse([1000, 2000, 5000, 10000, 20000, 100000]),
        said: t.say(`${K}.notes`),
      },
      { kind: 'heading', said: t.say(`${K}.h-count`) },
      { kind: 'picture', scene: purse([1000, 500, 200, 100]), said: t.say(`${K}.count`) },
      { kind: 'heading', said: t.say(`${K}.h-convert`) },
      {
        kind: 'rule',
        said: t.say(`${K}.hundred`),
        math: `1\\ \\text{${fr}} = 100\\ \\text{${rp}}`,
      },
      {
        kind: 'picture',
        scene: placeTable(t, 305),
        said: t.say(`${K}.table`, moneyArgs(t, [305])),
      },
      { kind: 'heading', said: t.say(`${K}.h-change`) },
      { kind: 'picture', scene: countUpLine(t, 340, 1000), said: t.say(`${K}.change`) },
      {
        kind: 'example',
        generator: 'qty.money.change.basic',
        level: 2,
        seed: 'summary',
        data: { paid: 1000, prices: [120, 240], items: ['gipfeli', 'bus'] },
      },
      {
        kind: 'words',
        items: (['coin', 'note', 'change', 'count-up'] as const).map((w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.meaning.${w}`),
        })),
      },
    ]
  },
})
