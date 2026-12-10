/** Theory to look at for nl.te (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.te.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** Words of theory.md section 9 with their German meaning. */
const WORDS: readonly (readonly [string, string])[] = [
  ['om … te', 'um … zu'],
  ['zonder te', 'ohne zu'],
  ['in plaats van te', 'anstatt zu'],
  ['door te', 'indem'],
  ['proberen, vergeten, hopen', 'versuchen, vergessen, hoffen'],
  ['hoeven te, durven te', 'brauchen zu, sich trauen zu'],
  ['lijken te', 'scheinen zu'],
  ['zitten, staan, liggen, lopen', 'sitzen, stehen, liegen, herumgehen'],
]

export const summary = defineSummary({
  topic: 'nl.te',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-omte`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.omte`,
        dutch(t, {
          om: 'om',
          te: 'te',
          ex1: 'Ik ga naar huis om te slapen.',
          ex2: 'Het is leuk om samen te koken.',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.separable`,
        dutch(t, {
          te: 'te',
          ex1: 'Ik probeer vroeg op te staan.',
          ex2: 'Ik leer Nederlands om in Utrecht te kunnen werken.',
          ex3: 'Ik moet werken.',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.teonly`,
        dutch(t, {
          te: 'te',
          ex1: 'Je hoeft niet te komen.',
          ex2: 'Hij vertrekt zonder te groeten.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.te.omte.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-positional`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.positional`,
        dutch(t, {
          te: 'te',
          ex1: 'Hij zit te lezen.',
          ex2: 'Zij staat te koken.',
          ex3: 'Wat zit je te doen?',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.te.positional.basic', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([nlWord, de]) => ({
        word: t.foreign(NL, nlWord),
        meaning: { text: de, spoken: de },
      })),
    },
  ],
})
