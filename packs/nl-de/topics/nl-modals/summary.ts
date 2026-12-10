/** Theory to look at for nl.modals (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { MODALS } from './data.ts'
import { NL } from '../../src/dutch.ts'

const K = 'nl.modals.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries({ ...COMMON, ...words }).map(([k, w]) => [k, t.foreign(NL, w)]))

/** Dutch words the German texts name. */
const COMMON: Record<string, string> = {
  ik: 'ik',
  hij: 'hij',
  jij: 'jij',
  u: 'u',
  je: 'je',
  kunnen: 'kunnen',
  moeten: 'moeten',
  willen: 'willen',
  mogen: 'mogen',
  zullen: 'zullen',
  gaan: 'gaan',
}

export const summary = defineSummary({
  topic: 'nl.modals',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-forms`) },
    {
      kind: 'words',
      items: MODALS.map((m) => ({
        word: t.foreign(NL, `${m.inf}: ik ${m.sg}, jij ${m.jij[0]!}, wij ${m.inf}`),
        meaning: { text: m.german.inf, spoken: m.german.inf },
      })),
    },
    {
      kind: 'rule',
      said: t.say(
        `${K}.forms`,
        dutch(t, {
          ikKan: 'ik kan',
          hijKan: 'hij kan',
          jijKunt: 'jij kunt',
          jijWilt: 'jij wilt',
          jijZult: 'jij zult',
          kunJe: 'kun je',
          kuntU: 'kunt u',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.mogen`,
        dutch(t, {
          mogen: 'mogen',
          magIk: 'Mag ik?',
          houden: 'houden van',
          lekker: 'lekker vinden',
          zullen: 'zullen',
          zalIk: 'Zal ik je helpen?',
          zullenWe: 'Zullen we gaan?',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.modals.forms.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-sentence`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.sentence`,
        dutch(t, { te: 'te', ex1: 'Ik wil morgen fietsen.', ex2: 'Morgen wil ik fietsen.' }),
      ),
    },
    { kind: 'example', generator: 'nl.modals.sentence.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-future`, dutch(t, {})) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.future`,
        dutch(t, {
          gaan: 'gaan',
          worden: 'worden',
          ex1: 'Ik ga morgen koken.',
          ex2: 'Het gaat regenen.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.modals.future.basic', level: 2, seed: 'summary' },
  ],
})
