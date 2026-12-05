/**
 * Theory to look at for linear equations (PLAN.md section 12): equation and
 * solution, trying and undoing, the balance and the bar notation, brackets,
 * fractions and word problems, in the teaching order of theory.md.
 */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { bPart, eqOf, nPart, opLatex, sideExpr, xPart, type Op, type Sides } from './equation.ts'
import { lcdOf, multiplied } from './fractions.ts'
import { BALANCE_EXAMPLE, CAMP_EXAMPLE, THIRDS_QUARTERS } from './lessons.ts'

const x = E.v('x')

/** Lines of the written solution with the operation after the bar. */
function barLines(t: Toolkit, lines: readonly (readonly [Sides, Op | undefined])[]): string {
  const rows = lines.map(([s, op]) => {
    const e = eqOf(s)
    const after = op ? opLatex(op, t) : undefined
    return `${t.latex(e.left)} &= ${t.latex(e.right)}${after ? ` &&\\vert\\; ${after}` : ''}`
  })
  return `\\begin{aligned}${rows.join('\\\\')}\\end{aligned}`
}

const sides = (l: Sides['l'], r: Sides['r']): Sides => ({ l, r })

export const summary = defineSummary({
  topic: 'eq.linear',
  blocks: (t) => {
    const L = lcdOf(THIRDS_QUARTERS)
    const minus = bPart(-1, -2)
    return [
      { kind: 'heading', said: t.say('eq.summary.heading.equation') },
      { kind: 'text', said: t.say('eq.summary.equation', { x }) },
      {
        kind: 'rule',
        said: t.say('eq.summary.try', { x }),
        math: `${t.latex(E.eq(E.add(E.mul(E.num(3), x), E.num(4)), E.num(25)))}:\\quad ${t.latex(
          E.eq(E.sub(E.num(25), E.num(4)), E.num(21)),
        )},\\quad ${t.latex(E.eq(E.divide(E.num(21), E.num(3)), E.num(7)))}`,
      },
      { kind: 'heading', said: t.say('eq.summary.heading.transform') },
      {
        kind: 'rule',
        said: t.say('eq.summary.balance', { x }),
        math: barLines(t, [
          [BALANCE_EXAMPLE, { kind: 'sub', x: true, n: 2 }],
          [sides([xPart(3), nPart(3)], [nPart(21)]), { kind: 'sub', x: false, n: 3 }],
          [sides([xPart(3)], [nPart(18)]), { kind: 'div', n: 3 }],
          [sides([xPart(1)], [nPart(6)]), undefined],
        ]),
      },
      {
        kind: 'picture',
        scene: {
          type: 'balance-scale',
          variable: 'x',
          left: { x: 5, units: 3 },
          right: { x: 2, units: 21 },
        },
        said: t.say('eq.summary.balance-picture'),
      },
      {
        kind: 'rule',
        said: t.say('eq.summary.brackets'),
        math: t.latex(E.eq(sideExpr([minus]), E.add(E.neg(x), E.num(2)))),
      },
      {
        kind: 'rule',
        said: t.say('eq.summary.fractions'),
        math: barLines(t, [
          [THIRDS_QUARTERS, { kind: 'mul', n: L }],
          [multiplied(THIRDS_QUARTERS, L), undefined],
        ]),
      },
      {
        kind: 'example',
        generator: 'eq.brackets.basic',
        level: 2,
        seed: 'summary',
      },
      { kind: 'heading', said: t.say('eq.summary.heading.word') },
      { kind: 'text', said: t.say('eq.summary.word', { x }) },
      {
        kind: 'example',
        generator: 'eq.word.basic',
        level: 1,
        seed: 'summary',
        data: CAMP_EXAMPLE,
      },
      {
        kind: 'words',
        items: ['equation', 'solution', 'check', 'transformation', 'lcd', 'set-up'].map((w) => ({
          word: t.say(`eq.summary.word.${w}`),
          meaning: t.say(`eq.summary.word.${w}.meaning`),
        })),
      },
    ]
  },
})
