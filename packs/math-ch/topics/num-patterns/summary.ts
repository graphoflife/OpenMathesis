import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { stepLabel } from './shared.ts'
import { triangleScene } from './triangles.ts'
import { wallScene } from './walls.ts'

const n = (x: number) => E.num(x)

const TERMS = [3, 8, 13, 18, 23]

/** Theory to look at: walls, sequences, triangles and Päckchen, in teaching order. */
export const summary = defineSummary({
  topic: 'num.patterns',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.patterns.summary.walls') },
    {
      kind: 'picture',
      scene: wallScene([3, 5, 4], () => true),
      said: t.say('num.patterns.summary.wall-rule'),
    },
    { kind: 'text', said: t.say('num.patterns.summary.knobel') },
    { kind: 'heading', said: t.say('num.patterns.summary.sequences') },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: 3,
        max: 23,
        tick: 1,
        labelEvery: 1,
        empty: true,
        marks: TERMS.map((at) => ({ at, tone: 'a' as const })),
        jumps: TERMS.slice(1).map((to, i) => ({ from: TERMS[i]!, to, label: stepLabel(5) })),
      },
      said: t.say('num.patterns.summary.jumps'),
    },
    { kind: 'heading', said: t.say('num.patterns.summary.triangles') },
    {
      kind: 'picture',
      scene: triangleScene([5, 3, 4], () => true),
      said: t.say('num.patterns.summary.triangle-rule'),
    },
    { kind: 'heading', said: t.say('num.patterns.summary.operative') },
    {
      kind: 'rule',
      said: t.say('num.patterns.summary.line-to-line'),
      math: `\\begin{aligned} ${[5, 6, 7]
        .map((y) => `${t.latex(E.add(n(7), n(y)))} &= ${t.latex(n(7 + y))}`)
        .join(' \\\\ ')} \\end{aligned}`,
    },
    { kind: 'example', generator: 'num.walls.basic', level: 1, seed: 'summary' },
    {
      kind: 'words',
      items: (['wall', 'sequence', 'triangle', 'operative', 'odd'] as const).map((w) => ({
        word: t.say(`num.patterns.summary.word.${w}`),
        meaning: t.say(`num.patterns.summary.meaning.${w}`),
      })),
    },
  ],
})
