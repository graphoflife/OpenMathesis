/**
 * Subtracting across ten (`num.sub20.cross`, theory.md sections 5, 7 and 8 D):
 * down to ten and on (13 − 5: 13 − 3 = 10, 10 − 2 = 8), counting up for close
 * numbers (13 − 8: 8 → 10 → 13), and the missing numbers of the top level.
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  localized,
  NBSP,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { frame, jumpsVia10, jumpLabel, marksVia10, rechenstrich } from './common.ts'
import { boxed, type Add20Data, type BondData } from './generators.ts'

/**
 * m − s = d with m from 11 to 18 and s, d from 3 to 9 (no doubles, no 2:
 * theory.md section 7). `missing` names the number the student finds; `up`
 * marks close numbers, explained by counting up.
 */
export interface Sub20CrossData {
  readonly m: number
  readonly s: number
  readonly missing: 'diff' | 'sub' | 'min'
  readonly up: boolean
}

/** The facts m − s with s, d in 3–9, s ≠ d and crossing ten (30 facts). */
const FACTS: readonly { readonly m: number; readonly s: number }[] = Array.from(
  { length: 7 },
  (_, i) => i + 3,
).flatMap((s) =>
  Array.from({ length: 7 }, (_, j) => j + 3)
    .filter((d) => d !== s && s + d >= 11)
    .map((d) => ({ m: s + d, s })),
)

interface Sub20CrossLevel extends LevelDef {
  readonly stage: 'eleven' | 'any' | 'close' | 'missing'
}

const LEVELS: readonly Sub20CrossLevel[] = [
  {
    b: -1,
    stage: 'eleven',
    names: localized(
      'Von 11 und 12',
      'À partir de 11 et 12',
      'Da 11 e 12',
      'From 11 and 12',
      'Da 11 e 12',
    ),
  },
  {
    b: -0.3,
    stage: 'any',
    names: localized(
      'Alle Aufgaben',
      'Tous les calculs',
      'Tutti i calcoli',
      'All facts',
      'Tut ils quints',
    ),
  },
  {
    b: 0.4,
    stage: 'close',
    names: localized(
      'Nahe Zahlen: ergänzen',
      `Nombres proches${NBSP}: compléter`,
      'Numeri vicini: completare',
      'Close numbers: count up',
      'Dumbers vischins: cumplettar',
    ),
  },
  {
    b: 1,
    stage: 'missing',
    names: localized(
      'Fehlende Zahl',
      'Nombre manquant',
      'Numero mancante',
      'Missing number',
      'Dumber mancant',
    ),
  },
]

function inStage(f: { m: number; s: number }, stage: Sub20CrossLevel['stage']): boolean {
  const d = f.m - f.s
  switch (stage) {
    case 'eleven':
      return f.m <= 12
    case 'close':
      return f.s >= 7 && d <= 6
    default:
      return true
  }
}

const diffOf = (d: Sub20CrossData) => d.m - d.s
const answerOf = (d: Sub20CrossData) =>
  d.missing === 'sub' ? d.s : d.missing === 'min' ? d.m : d.m - d.s

export const sub20CrossGenerator = defineGenerator({
  id: 'num.sub20.cross.basic',
  skill: 'num.sub20.cross',
  levels: LEVELS,
  generate(level, rng): Sub20CrossData {
    const pool = FACTS.filter((f) => inStage(f, level.stage))
    // Minuend first, so the minuends spread evenly (17 exists only as 17 − 8, 17 − 9).
    const m = rng.pick([...new Set(pool.map((f) => f.m))])
    const s = rng.pick(pool.filter((f) => f.m === m)).s
    const missing = level.stage === 'missing' ? (rng.chance(0.5) ? 'sub' : 'min') : 'diff'
    return { m, s, missing, up: level.stage === 'close' }
  },
  check(d, level) {
    const problems: string[] = []
    if (!FACTS.some((f) => f.m === d.m && f.s === d.s) || !inStage(d, level.stage))
      problems.push('fact not in the level')
    if ((level.stage === 'missing') !== (d.missing !== 'diff')) problems.push('missing number')
    if (d.up !== (level.stage === 'close')) problems.push('counting up only for close numbers')
    return problems
  },
  // The missing-number forms ask for the same fact.
  fact: (d) => `${d.m}-${d.s}`,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const x = answerOf(d)
    const diff = diffOf(d)
    switch (d.missing) {
      case 'diff':
        return distinctBugs(numberValue(x), [
          {
            tag: 'num.sub20.cross.smaller-from-larger',
            answer: numberValue(10 + (d.s - (d.m - 10))),
          },
          { tag: 'num.addsub10.count-includes-start', answer: numberValue(x + 1) },
          { tag: 'num.addsub10.adds-in-subtraction', answer: numberValue(d.m + d.s) },
        ])
      case 'sub':
        return distinctBugs(numberValue(x), [
          { tag: 'num.missing20.subtrahend-added', answer: numberValue(d.m + diff) },
          { tag: 'num.missing20.counts-both-ends', answer: numberValue(x + 1) },
        ])
      case 'min':
        return distinctBugs(numberValue(x), [
          { tag: 'num.missing20.minuend-subtracted', answer: numberValue(Math.abs(diff - d.s)) },
        ])
    }
  },
  render(d, t) {
    const diff = diffOf(d)
    if (d.missing === 'sub') {
      return {
        ...t.say('num.sub20.cross.prompt.missing-sub', {
          eq: boxed(t, [d.m, '-', null, '=', diff]),
          m: d.m,
          d: diff,
        }),
        scenes: [
          rechenstrich(
            [
              { at: d.m, tone: 'a' },
              { at: diff, tone: 'a' },
            ],
            [{ from: d.m, to: diff, label: '?' }],
            true,
          ),
        ],
        input: { kind: 'number' },
      }
    }
    if (d.missing === 'min') {
      return {
        ...t.say('num.sub20.cross.prompt.missing-min', {
          eq: boxed(t, [null, '-', d.s, '=', diff]),
          s: d.s,
          d: diff,
        }),
        scenes: [
          rechenstrich(
            [
              { at: d.m, tone: 'a', label: '?' },
              { at: diff, tone: 'a' },
            ],
            [{ from: d.m, to: diff, label: jumpLabel(-d.s) }],
            true,
          ),
        ],
        input: { kind: 'number' },
      }
    }
    const scene = d.up
      ? rechenstrich(
          [
            { at: d.s, tone: 'a' },
            { at: d.m, tone: 'a' },
          ],
          [],
        )
      : frame([[d.m, 'a']], d.s)
    return {
      ...t.say('common.calculate', { expr: E.sub(E.num(d.m), E.num(d.s)) }),
      scenes: [scene],
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const diff = diffOf(d)
    const u = d.m - 10
    const result = E.eq(E.sub(E.num(d.m), E.num(d.s)), E.num(diff))
    if (d.missing === 'min') {
      const sum: Add20Data = { a: diff, b: d.s, missing: 'sum' }
      return [
        t.say('num.sub20.cross.step.before', { s: d.s, d: diff }),
        {
          ...t.say('num.sub20.cross.step.add-back', {
            eq: E.eq(E.add(E.num(diff), E.num(d.s)), E.num(d.m)),
            result,
          }),
          scene: frame([
            [diff, 'a'],
            [d.s, 'b'],
          ]),
          uses: 'num.add20.cross',
          sub: { skill: 'num.add20.cross', generator: 'num.add20.cross.basic', data: sum },
        },
      ]
    }
    if (d.missing === 'sub' || d.up) {
      // Counting up from the smaller number to m, through 10.
      const from = d.missing === 'sub' ? diff : d.s
      const fill = 10 - from
      const first: Step =
        d.missing === 'sub'
          ? t.say('num.sub20.cross.step.reverse', {
              eq: boxed(t, [diff, '+', null, '=', d.m]),
              d: diff,
              m: d.m,
            })
          : t.say('num.sub20.cross.step.close', { s: d.s, m: d.m })
      const fillData: BondData = { whole: 10, part: from }
      return [
        { ...first, scene: rechenstrich(marksVia10(from, d.m), jumpsVia10(from, d.m)) },
        {
          ...t.say('num.add20.cross.step.up-to-ten', {
            known: from,
            fill,
            eq: E.eq(E.add(E.num(from), E.num(fill)), E.num(10)),
          }),
          uses: 'num.bonds10',
          sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: fillData },
        },
        t.say('num.add20.cross.step.up-to-sum', {
          sum: d.m,
          rest: u,
          eq: E.eq(E.add(E.num(10), E.num(u)), E.num(d.m)),
        }),
        t.say('num.add20.cross.step.together', {
          eq: E.eq(E.add(E.num(fill), E.num(u)), E.num(answerOf(d))),
          result,
        }),
      ]
    }
    // Down to ten and on.
    const rest = d.s - u
    const split: BondData = { whole: d.s, part: u }
    const partner: BondData = { whole: 10, part: rest }
    return [
      {
        ...t.say('num.add20.cross.step.split', { small: d.s, fill: u, rest }),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: split },
      },
      {
        ...t.say('num.sub20.cross.step.to-ten', {
          u,
          eq: E.eq(E.sub(E.num(d.m), E.num(u)), E.num(10)),
        }),
        scene: frame([[d.m, 'a']], u),
      },
      {
        ...t.say('num.sub20.cross.step.from-ten', {
          rest,
          eq: E.eq(E.sub(E.num(10), E.num(rest)), E.num(diff)),
          result,
        }),
        scene: frame([[d.m, 'a']], d.s),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: partner },
      },
    ]
  },
  hints(d, t) {
    const diff = diffOf(d)
    const u = d.m - 10
    switch (d.missing) {
      case 'min':
        return [
          t.say('num.sub20.cross.hint.before'),
          t.say('num.sub20.cross.hint.add-back', { s: d.s, d: diff }),
        ]
      case 'sub':
        return [
          t.say('num.sub20.cross.hint.reverse', { d: diff, m: d.m }),
          t.say('num.add20.cross.hint.count-up-rest', { known: diff, fill: 10 - diff, sum: d.m }),
        ]
      case 'diff':
        return d.up
          ? [
              t.say('num.sub20.cross.hint.close', { s: d.s, m: d.m }),
              t.say('num.add20.cross.hint.count-up-rest', {
                known: d.s,
                fill: 10 - d.s,
                sum: d.m,
              }),
            ]
          : [
              t.say('num.sub20.cross.hint.ten'),
              t.say('num.sub20.cross.hint.to-ten', {
                eq: E.eq(E.sub(E.num(d.m), E.num(u)), E.num(10)),
                s: d.s,
              }),
            ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.sub20.cross.smaller-from-larger':
        return t.say('num.sub20.cross.feedback.smaller-from-larger', { m: d.m, u: d.m - 10 })
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-back')
      case 'num.addsub10.adds-in-subtraction':
        return t.say('num.addsub10.feedback.adds', { b: d.s })
      case 'num.missing20.subtrahend-added':
        return t.say('num.missing20.feedback.subtrahend-added', { a: d.m })
      case 'num.missing20.counts-both-ends':
        return t.say('num.missing20.feedback.counts-both-ends')
      case 'num.missing20.minuend-subtracted':
        return t.say('num.missing20.feedback.minuend-subtracted', { b: d.s, c: diffOf(d) })
      default:
        return undefined
    }
  },
})
