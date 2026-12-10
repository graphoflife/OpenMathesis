/** Theory to look at for nl.numbers (theory.md sections 1, 5 and 9). */
import { defineSummary } from '@openmathesis/pack-sdk'
import { sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const S = 'nl.numbers.summary'

/** Dutch word, German meaning (theory.md section 9). */
const WORDS = [
  ['het getal', 'getal'],
  ['het cijfer', 'cijfer'],
  ['hoeveel', 'hoeveel'],
  ['tellen', 'tellen'],
  ['de euro', 'euro'],
] as const

export const summary = defineSummary({
  topic: 'nl.numbers',
  blocks: (t) => [
    { kind: 'heading', said: sayNl(t, `${S}.h-to20`) },
    {
      kind: 'text',
      said: sayNl(t, `${S}.to20`, {
        cognates: t.foreign(NL, 'vier, vijf, zes, zeven, acht'),
        new: t.foreign(NL, 'nul, een, twee, drie, negen, tien, elf, twaalf'),
      }),
    },
    {
      kind: 'rule',
      said: sayNl(t, `${S}.traps`, {
        traps: t.foreign(NL, 'dertien, veertien, achttien, twintig'),
      }),
    },
    { kind: 'text', said: sayNl(t, `${S}.een`) },
    { kind: 'heading', said: sayNl(t, `${S}.h-to1000`) },
    {
      kind: 'rule',
      said: sayNl(t, `${S}.unit-first`, { example: t.foreign(NL, 'vijfentwintig') }),
    },
    {
      kind: 'text',
      said: sayNl(t, `${S}.tens`, {
        tens: t.foreign(
          NL,
          'twintig, dertig, veertig, vijftig, zestig, zeventig, tachtig, negentig',
        ),
      }),
    },
    {
      kind: 'text',
      said: sayNl(t, `${S}.diaeresis`, { example: t.foreign(NL, 'tweeëntwintig, drieënveertig') }),
    },
    {
      kind: 'example',
      generator: 'nl.numbers.to1000.basic',
      level: 2,
      seed: 'summary',
      data: { form: 'write', n: 87 },
    },
    {
      kind: 'text',
      said: sayNl(t, `${S}.hundreds`, { example: t.foreign(NL, 'driehonderdvijfenzestig') }),
    },
    { kind: 'heading', said: sayNl(t, `${S}.h-words`) },
    {
      kind: 'words',
      items: WORDS.map(([dutch, key]) => ({
        word: t.foreign(NL, dutch),
        meaning: sayNl(t, `${S}.w-${key}`),
      })),
    },
  ],
})
