/**
 * Theory to look at for vec.lines (PLAN.md section 12): the line in parametric form, the four
 * positions of two lines, the plane in coordinate form (normal vector, three points), the
 * line–plane intersection, the distance (Hesse normal form) and the angle, and the words of
 * section 9.
 */
import { defineSummary } from '@openmathesis/pack-sdk'
import { INTERSECT_EXAMPLE } from './intersect.ts'
import { PLANE_EXAMPLE } from './plane.ts'
import { MEET_EXAMPLE } from './position.ts'

const K = 'vec.lines.summary'

export const summary = defineSummary({
  topic: 'vec.lines',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-line`) },
    {
      kind: 'rule',
      said: t.say(`${K}.line`),
      math: 'g\\colon\\ \\vec{x} = \\vec{a} + t \\cdot \\vec{v}, \\qquad \\vec{v} = \\overrightarrow{AB} = \\vec{b} - \\vec{a}',
    },
    { kind: 'heading', said: t.say(`${K}.h-position`) },
    { kind: 'text', said: t.say(`${K}.position`) },
    {
      kind: 'example',
      generator: 'vec.line.position.basic',
      level: 2,
      seed: 'summary',
      data: MEET_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-plane`) },
    {
      kind: 'rule',
      said: t.say(`${K}.plane`),
      math: 'E\\colon\\ ax + by + cz = d, \\qquad \\vec{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC}, \\qquad d = \\vec{n} \\cdot \\vec{a}',
    },
    {
      kind: 'example',
      generator: 'vec.plane.basic',
      level: 4,
      seed: 'summary',
      data: PLANE_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-intersect`) },
    {
      kind: 'example',
      generator: 'vec.plane.intersect.basic',
      level: 1,
      seed: 'summary',
      data: INTERSECT_EXAMPLE,
    },
    {
      kind: 'rule',
      said: t.say(`${K}.distance`),
      math: '\\operatorname{d}(P, E) = \\frac{|ax_0 + by_0 + cz_0 - d|}{\\sqrt{a^2 + b^2 + c^2}}, \\qquad \\sin\\varphi = \\frac{|\\vec{n} \\cdot \\vec{v}|}{|\\vec{n}| \\cdot |\\vec{v}|}',
    },
    {
      kind: 'words',
      items: ['line', 'support', 'direction', 'skew', 'plane', 'normal', 'intercept', 'hesse'].map(
        (w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        }),
      ),
    },
  ],
})
