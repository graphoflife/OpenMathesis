/** Theory to look at for nl.negation (PLAN.md section 12): both skills, in teaching order. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.negation.summary'

const MORE: readonly (readonly [string, string])[] = [
  ['nee', 'nein'],
  ['nooit', 'nie'],
  ['niets', 'nichts'],
  ['niemand', 'niemand'],
  ['nog niet', 'noch nicht'],
  ['niet meer', 'nicht mehr'],
  ['ook niet', 'auch nicht'],
]

export const summary = defineSummary({
  topic: 'nl.negation',
  blocks: (t) => {
    const nl = (s: string) => t.foreign(NL, s)
    return [
      { kind: 'heading', said: t.say(`${K}.h-choice`) },
      { kind: 'rule', said: t.say(`${K}.choice`, { geen: nl('geen'), niet: nl('niet') }) },
      {
        kind: 'text',
        said: t.say(`${K}.choice-test`, {
          geen: nl('geen'),
          ex1: nl('Ik eet geen brood'),
          ex2: nl('Ik eet de appel niet'),
        }),
      },
      { kind: 'example', generator: 'nl.negation.choice.basic', level: 2, seed: 'summary' },
      { kind: 'heading', said: t.say(`${K}.h-position`) },
      {
        kind: 'rule',
        said: t.say(`${K}.position`, {
          ex1: nl('Ik ga morgen niet.'),
          ex2: nl('Ik ben niet moe. Ik woon niet in Utrecht.'),
        }),
      },
      { kind: 'example', generator: 'nl.negation.position.basic', level: 2, seed: 'summary' },
      { kind: 'text', said: t.say(`${K}.words-note`) },
      {
        kind: 'words',
        items: MORE.map(([dutch, german]) => ({
          word: nl(dutch),
          meaning: { text: german, spoken: german },
        })),
      },
    ]
  },
})
