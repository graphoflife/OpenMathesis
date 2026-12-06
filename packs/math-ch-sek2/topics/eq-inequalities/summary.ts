/**
 * Theory to look at for inequalities (PLAN.md section 12): what a solution
 * set is, the one extra rule, the check, then quadratic inequalities with the
 * parabola, the pure case and the special cases, in the order of theory.md.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { PARABOLA_EXAMPLE, SEVEN_EXAMPLE } from './lessons.ts'
import { polyExpr } from './quadratic.ts'
import { bd, outside, relLatex, relSaid, setSaid, x } from './sets.ts'

const K = 'eq.inequalities.summary'

export const summary = defineSummary({
  topic: 'eq.inequalities',
  blocks: (t) => {
    const minus2x = E.mul(E.num(-2), x)
    const sq = E.pow(x, 2)
    return [
      { kind: 'heading', said: t.say(`${K}.h-linear`) },
      {
        kind: 'text',
        said: t.say(`${K}.what`, {
          ineq: relSaid(t, [E.add(E.mul(E.num(3), x), E.num(-5)), 'lt', E.num(7)]),
          sol: relSaid(t, [x, 'lt', E.num(4)]),
          x,
        }),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.reverse`),
        math: `${relLatex(t, [minus2x, 'ge', E.num(-6)])} \\;\\Rightarrow\\; ${relLatex(t, [x, 'le', E.num(3)])}`,
      },
      { kind: 'text', said: t.say(`${K}.strict`) },
      {
        kind: 'example',
        generator: 'eq.ineq.linear.basic',
        level: 1,
        seed: 'summary',
        data: SEVEN_EXAMPLE,
      },
      { kind: 'text', said: t.say(`${K}.special`, { x }) },
      { kind: 'heading', said: t.say(`${K}.h-quadratic`) },
      {
        kind: 'rule',
        said: t.say(`${K}.parabola`),
        math: `${relLatex(t, [polyExpr(1, -1, -6), 'lt', E.num(0)])} \\;\\Rightarrow\\; ${relLatex(t, [E.num(-2), 'lt', x, 'lt', E.num(3)])}`,
      },
      {
        kind: 'example',
        generator: 'eq.ineq.quadratic.basic',
        level: 2,
        seed: 'summary',
        data: PARABOLA_EXAMPLE,
      },
      {
        kind: 'rule',
        said: t.say(`${K}.pure`, {
          ineq: relSaid(t, [sq, 'ge', E.num(9)]),
          set: setSaid(t, outside(bd(-3), bd(3), false)),
        }),
        math: `${relLatex(t, [sq, 'lt', E.num(9)])} \\;\\Rightarrow\\; ${relLatex(t, [E.num(-3), 'lt', x, 'lt', E.num(3)])}`,
      },
      { kind: 'text', said: t.say(`${K}.no-zeros`, { x }) },
      { kind: 'text', said: t.say(`${K}.divide-x`, { x }) },
      {
        kind: 'words',
        items: ['inequality', 'solution-set', 'boundary', 'reverse', 'or'].map((w) => ({
          word: t.say(`${K}.word.${w}`),
          meaning: t.say(`${K}.word.${w}.meaning`),
        })),
      },
    ]
  },
})
