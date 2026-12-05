/** Theory to look at for qty.mass-capacity (PLAN.md section 12, theory.md sections 1, 5 and 9). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { QtyData } from './generators.ts'
import { BASE, unitTable, unitText, type Unit } from './quantity.ts'

const K = 'qty.mass-capacity.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`qty.mass-capacity.word.${key}`),
  meaning: t.say(`qty.mass-capacity.word.${key}.meaning`),
})

/** "1\,\text{t} = 1000\,\text{kg}" for a chain of units. */
function chain(t: Toolkit, units: readonly Unit[], f: number): string {
  const parts: string[] = []
  for (let i = 0; i + 1 < units.length; i++)
    parts.push(
      `1\\,\\text{${unitText(t, units[i]!)}} = ${t.num(f)}\\,\\text{${unitText(t, units[i + 1]!)}}`,
    )
  return parts.join(' \\qquad ')
}

export const summary = defineSummary({
  topic: 'qty.mass-capacity',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-mass`) },
    { kind: 'rule', said: t.say(`${K}.mass-rule`), math: chain(t, ['t', 'kg', 'g', 'mg'], 1000) },
    {
      kind: 'picture',
      scene: unitTable(t, 'kg', 'g', 2 * BASE.kg + 50 * BASE.g)!,
      said: t.say(`${K}.mass-picture`),
    },
    { kind: 'heading', said: t.say(`${K}.h-capacity`) },
    {
      kind: 'rule',
      said: t.say(`${K}.capacity-rule`),
      math: chain(t, ['l', 'dl', 'cl', 'ml'], 10),
    },
    {
      kind: 'picture',
      scene: unitTable(t, 'l', 'ml', 1250)!,
      said: t.say(`${K}.capacity-picture`),
    },
    { kind: 'text', said: t.say(`${K}.direction`) },
    { kind: 'heading', said: t.say(`${K}.h-decimal`) },
    { kind: 'text', said: t.say(`${K}.decimal`) },
    {
      kind: 'example',
      generator: 'qty.units.decimal.basic',
      level: 2,
      seed: 'summary',
      data: {
        form: 'mixed',
        base: 3 * BASE.l + 4 * BASE.dl,
        big: 'l',
        small: 'dl',
        to: 'l',
      } satisfies QtyData,
    },
    { kind: 'text', said: t.say(`${K}.benchmarks`) },
    {
      kind: 'words',
      items: [
        word(t, 'mass'),
        word(t, 'scale'),
        word(t, 'kilo'),
        word(t, 'milli'),
        word(t, 'capacity'),
        word(t, 'decilitre'),
      ],
    },
  ],
})
