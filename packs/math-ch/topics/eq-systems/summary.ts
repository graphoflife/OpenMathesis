/**
 * Theory to look at for systems of equations (PLAN.md section 12): what a
 * solution is, the three methods, putting back and checking, word problems.
 */
import { E, rat } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { SystemData } from './generator.ts'
import { MULTIPLY_EXAMPLE } from './lessons.ts'
import { X, Y, lineEq, pairLatex, stdEq, type Line } from './system.ts'

/** Section 7: 45 people, adults 18 Fr., children 8 Fr., 560 Fr. in all. */
const TICKETS_EXAMPLE: SystemData = {
  form: 'word',
  ctx: 'tickets',
  one: { t: 'std', a: 1, b: 1, c: 45 },
  two: { t: 'std', a: 18, b: 8, c: 560 },
  ask: 'x',
}

/** Lines with labels in front, one under the other. */
function rows(t: Toolkit, lines: readonly (readonly [string, Line])[]): string {
  const row = ([label, l]: readonly [string, Line]) => {
    const e = lineEq(l)
    return `${label}\\quad & ${t.latex(e.left)} = ${t.latex(e.right)}`
  }
  return `\\begin{array}{ll}${lines.map(row).join('\\\\')}\\end{array}`
}

const std = (a: number, b: number, c: number): Line => ({ t: 'std', a, b, c })
const I = '\\text{I}'
const II = '\\text{II}'

export const summary = defineSummary({
  topic: 'eq.systems',
  blocks: (t) => {
    const times = t.notation.times === '×' ? '\\times' : '\\cdot'
    const letter = t.msg('eq.system.set.letter')
    return [
      { kind: 'heading', said: t.say('eq.system.summary.heading.system') },
      {
        kind: 'rule',
        said: t.say('eq.system.summary.system'),
        math: `${rows(t, [
          [I, std(2, 3, 19)],
          [II, std(1, -1, 2)],
        ])}\\qquad ${letter} = \\{${pairLatex(t, [rat(5), rat(3)])}\\}`,
      },
      { kind: 'heading', said: t.say('eq.system.summary.heading.methods') },
      {
        kind: 'rule',
        said: t.say('eq.system.summary.substitute'),
        math: `${t.latex(E.eq(X, E.add(Y, E.num(2))))}\\quad\\Rightarrow\\quad ${t.latex(
          E.eq(E.add(E.mul(E.num(2), E.group(E.add(Y, E.num(2)))), E.mul(E.num(3), Y)), E.num(19)),
        )}`,
      },
      {
        kind: 'rule',
        said: t.say('eq.system.summary.equate'),
        math: `${t.latex(E.add(E.mul(E.num(2), X), E.num(-1)))} = ${t.latex(
          E.add(E.neg(X), E.num(8)),
        )}`,
      },
      {
        kind: 'rule',
        said: t.say('eq.system.summary.addition'),
        math: rows(t, [
          [I, std(2, 3, 19)],
          [`${II} ${times} 3`, std(3, -3, 6)],
          [`${I} + ${II}`, { t: 'std', a: 5, b: 0, c: 25 }],
        ]),
      },
      {
        kind: 'example',
        generator: 'eq.system.basic',
        level: 3,
        seed: 'summary',
        data: MULTIPLY_EXAMPLE,
      },
      { kind: 'text', said: t.say('eq.system.summary.check') },
      { kind: 'heading', said: t.say('eq.system.summary.heading.word') },
      {
        kind: 'text',
        said: t.say('eq.system.summary.word', { x: X, y: Y, one: stdEq({ a: 1, b: 1, c: 45 }) }),
      },
      {
        kind: 'example',
        generator: 'eq.system.basic',
        level: 5,
        seed: 'summary',
        data: TICKETS_EXAMPLE,
      },
      {
        kind: 'words',
        items: ['system', 'pair', 'substitute', 'equate', 'addition', 'eliminate'].map((w) => ({
          word: t.say(`eq.system.summary.word.${w}`),
          meaning: t.say(`eq.system.summary.word.${w}.meaning`),
        })),
      },
    ]
  },
})
