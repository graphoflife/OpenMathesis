/**
 * Counting money (`qty.money.count20`, `qty.money.count100`; theory.md sections 3 and 5):
 * values, not pieces, counted from the largest piece on.
 *
 * count20: franc coins to 10 Fr. → coins and the 10 Fr. note to 20 Fr. → which purse holds
 * more (choice) → which money is exactly 13 Fr. (choice of three pictured sets).
 * count100: whole francs to 100 Fr. → rappen coins to 1 Fr. → what is missing to 1 Fr. or
 * 10 Fr. → francs and rappen ("3 Fr. 45 Rp.", compound answer) → with more than 100 Rp.
 */
import type { Rng } from '@openmathesis/core'
import { rat } from '@openmathesis/core'
import {
  defineGenerator,
  moneyInput,
  unitInput,
  type InputSpec,
  type LevelDef,
  localized,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  frRpUnits,
  francs,
  frRp,
  isNote,
  largestFirst,
  notesAsOne,
  purse,
  rappen,
  runningTotals,
  sum,
  say,
} from './common.ts'
import { makePieces } from './pieces.ts'

const COINS_FR = [500, 200, 100]
const COINS_NOTE_FR = [1000, 500, 200, 100]
const UP_TO_100_FR = [5000, 2000, 1000, 500, 200, 100]
const COINS_RP = [50, 20, 10, 5]

const ORDINALS = ['first', 'second', 'third'] as const

const allOf = (pieces: readonly number[], values: readonly number[]) =>
  pieces.every((p) => values.includes(p))

// count20 ------------------------------------------------------------------------------

/**
 * `count`: how much money is in the picture. `compare`: two purses, which holds more
 * (options: the first, the second, both the same). `lay`: which of three sets is
 * exactly `target`. Values in rappen.
 */
export type Count20Data =
  | { readonly form: 'count'; readonly pieces: readonly number[] }
  | { readonly form: 'compare'; readonly purses: readonly (readonly number[])[] }
  | {
      readonly form: 'lay'
      readonly target: number
      readonly sets: readonly (readonly number[])[]
    }

interface Count20Level extends LevelDef {
  readonly stage: 'coins' | 'notes' | 'compare' | 'lay'
}

const COUNT20_LEVELS: readonly Count20Level[] = [
  {
    b: -1.2,
    stage: 'coins',
    names: localized(
      'Frankenmünzen bis 10 Fr.',
      'Pièces en francs jusqu’à 10 fr.',
      'Monete in franchi fino a 10 fr.',
      'Franc coins to 10 Fr.',
      'Munaidas da francs fin 10 fr.',
    ),
  },
  {
    b: -0.4,
    stage: 'notes',
    names: localized(
      'Münzen und Noten bis 20 Fr.',
      'Pièces et billets jusqu’à 20 fr.',
      'Monete e banconote fino a 20 fr.',
      'Coins and notes to 20 Fr.',
      'Munaidas e bancnotas fin 20 fr.',
    ),
  },
  {
    b: 0.4,
    stage: 'compare',
    names: localized(
      'Wo ist mehr Geld?',
      'Où y a-t-il plus d’argent ?',
      'Dove ci sono più soldi?',
      'Which purse holds more?',
      'Nua èn dapli daners?',
    ),
  },
  {
    b: 1.1,
    stage: 'lay',
    names: localized(
      'Einen Betrag legen',
      'Former une somme',
      'Formare un importo',
      'Laying an amount',
      'Furmar ina summa',
    ),
  },
]

/** A purse of 2–6 pieces worth `francs` francs: few large pieces or many small ones. */
function purseOf(rng: Rng, value: number, small: boolean): number[] {
  if (small) return makePieces(rng, value, value / 100 <= 12 ? [200, 100] : COINS_FR, 2, 6)
  return makePieces(rng, value, COINS_NOTE_FR, 2, 4)
}

/** Which purse holds more: 0, 1, or 2 for the same. */
function richer(purses: readonly (readonly number[])[]) {
  const [a, b] = purses.map(sum) as [number, number]
  return a > b ? 0 : b > a ? 1 : 2
}

/** The three sets for "lay T": T itself, T with the note counted as 1 Fr., and a near miss. */
function laySets(rng: Rng, target: number): number[][] {
  const right = makePieces(rng, target, rng.chance(0.5) ? COINS_NOTE_FR : COINS_FR, 3, 6)
  const noteAsOne = [1000, ...makePieces(rng, target - 100, COINS_FR, 2, 5)]
  const miss = [...right]
  const i = miss.findIndex((p) => p === 100 || p === 200)
  const j = i >= 0 ? i : miss.findIndex((p) => p === 500)
  miss[j] = miss[j] === 100 ? 200 : miss[j] === 200 ? 100 : 200
  return rng.shuffle([right, rng.shuffle(noteAsOne), miss])
}

export const qtyMoneyCount20Generator = defineGenerator({
  id: 'qty.money.count20.basic',
  skill: 'qty.money.count20',
  levels: COUNT20_LEVELS,
  generate(level, rng): Count20Data {
    switch (level.stage) {
      case 'coins':
        return { form: 'count', pieces: makePieces(rng, 100 * rng.int(3, 10), COINS_FR, 2, 4) }
      case 'notes': {
        const amount = 100 * rng.int(11, 20)
        return { form: 'count', pieces: makePieces(rng, amount, COINS_NOTE_FR, 2, 6) }
      }
      case 'compare': {
        const more = 100 * rng.int(6, 20)
        const less = rng.chance(0.2) ? more : 100 * rng.int(4, more / 100 - 1)
        const purses = [purseOf(rng, more, false), purseOf(rng, less, true)]
        return { form: 'compare', purses: rng.chance(0.5) ? purses : purses.reverse() }
      }
      case 'lay': {
        const target = 100 * rng.int(11, 20)
        return { form: 'lay', target, sets: laySets(rng, target) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form === 'count') {
      const total = sum(d.pieces)
      if (level.stage === 'coins') {
        if (
          !allOf(d.pieces, COINS_FR) ||
          total > 1000 ||
          d.pieces.length < 2 ||
          d.pieces.length > 4
        )
          problems.push('2–4 franc coins, at most 10 Fr.')
      } else if (
        level.stage !== 'notes' ||
        !allOf(d.pieces, COINS_NOTE_FR) ||
        total <= 1000 ||
        total > 2000 ||
        d.pieces.length > 6
      ) {
        problems.push('coins and 10 Fr. notes, 11–20 Fr., at most 6 pieces')
      }
    } else if (d.form === 'compare') {
      if (level.stage !== 'compare') problems.push('form')
      if (
        d.purses.length !== 2 ||
        d.purses.some((p) => !allOf(p, COINS_NOTE_FR) || sum(p) > 2000 || p.length > 6)
      )
        problems.push('two purses to 20 Fr.')
    } else {
      if (level.stage !== 'lay') problems.push('form')
      if (d.sets.length !== 3 || d.sets.filter((s) => sum(s) === d.target).length !== 1)
        problems.push('exactly one of three sets is the amount')
      if (d.sets.some((s) => !allOf(s, COINS_NOTE_FR) || s.length > 6))
        problems.push('coins and 10 Fr. notes, at most 6 pieces')
    }
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'count':
        return { kind: 'number', value: rat(sum(d.pieces), 100) }
      case 'compare':
        return { kind: 'choice', count: 3, correct: richer(d.purses) }
      case 'lay':
        return { kind: 'choice', count: 3, correct: d.sets.findIndex((s) => sum(s) === d.target) }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'count': {
        const total = sum(d.pieces)
        return distinctBugs(numberValue(rat(total, 100)), [
          { tag: 'qty.money.count20.pieces-counted', answer: numberValue(d.pieces.length) },
          d.pieces.some(isNote)
            ? {
                tag: 'qty.money.count20.note-as-one',
                answer: numberValue(rat(notesAsOne(d.pieces), 100)),
              }
            : undefined,
        ])
      }
      case 'compare': {
        const [a, b] = d.purses as [readonly number[], readonly number[]]
        const morePieces = a.length > b.length ? 0 : b.length > a.length ? 1 : undefined
        return distinctBugs({ kind: 'choice', index: richer(d.purses) }, [
          morePieces === undefined
            ? undefined
            : {
                tag: 'qty.money.count20.pieces-counted',
                answer: { kind: 'choice', index: morePieces },
              },
        ])
      }
      case 'lay': {
        const correct = d.sets.findIndex((s) => sum(s) === d.target)
        const index = d.sets.findIndex(
          (s) => s.some(isNote) && notesAsOne(s) === d.target && sum(s) !== d.target,
        )
        return distinctBugs({ kind: 'choice', index: correct }, [
          index < 0
            ? undefined
            : { tag: 'qty.money.count20.note-as-one', answer: { kind: 'choice', index } },
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'count':
        return {
          ...say(t, 'qty.money.count.prompt'),
          scenes: [purse(d.pieces, true)],
          input: moneyInput(t, 'digits'),
        }
      case 'compare':
        return {
          ...say(t, 'qty.money.count20.prompt.compare'),
          scenes: d.purses.map((p) => purse(p)),
          input: {
            kind: 'choice',
            options: [
              t.msg('qty.money.count20.option.first-purse'),
              t.msg('qty.money.count20.option.second-purse'),
              t.msg('qty.money.count20.option.same'),
            ],
          },
        }
      case 'lay':
        return {
          ...say(t, 'qty.money.count20.prompt.lay', { amount: t.money(d.target) }),
          scenes: d.sets.map((s) => purse(s)),
          input: {
            kind: 'choice',
            options: ORDINALS.map((o) => t.msg(`qty.money.count20.option.${o}`)),
          },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'count':
        return countSteps(t, d.pieces)
      case 'compare': {
        const steps: Step[] = d.purses.map((p, i) => ({
          ...say(t, `qty.money.count20.step.purse-${ORDINALS[i] ?? 'first'}`, {
            list: runningTotals(t, p, 100),
            total: t.money(sum(p)),
          }),
          scene: purse(largestFirst(p)),
        }))
        const [a, b] = d.purses.map(sum) as [number, number]
        steps.push(
          a === b
            ? say(t, 'qty.money.count20.step.same', { total: t.money(a) })
            : say(t, 'qty.money.count20.step.more', {
                more: t.money(Math.max(a, b)),
                less: t.money(Math.min(a, b)),
              }),
        )
        return steps
      }
      case 'lay': {
        const steps: Step[] = d.sets.map((s, i) =>
          say(t, `qty.money.count20.step.set-${ORDINALS[i] ?? 'first'}`, {
            list: runningTotals(t, s, 100),
            total: t.money(sum(s)),
          }),
        )
        const correct = d.sets.findIndex((s) => sum(s) === d.target)
        steps.push(
          say(t, `qty.money.count20.step.only-${ORDINALS[correct] ?? 'first'}`, {
            amount: t.money(d.target),
          }),
        )
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'count':
        return countHints(t, d.pieces)
      case 'compare':
        return [say(t, 'qty.money.count20.hint.values'), say(t, 'qty.money.count20.hint.each')]
      case 'lay':
        return [
          say(t, 'qty.money.count20.hint.values'),
          say(t, 'qty.money.count20.hint.each-set', { amount: t.money(d.target) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'qty.money.count20.pieces-counted':
        return d.form === 'count'
          ? say(t, 'qty.money.count20.feedback.pieces', { n: d.pieces.length })
          : say(t, 'qty.money.count20.feedback.pieces-compare')
      case 'qty.money.count20.note-as-one':
        return say(t, 'qty.money.count20.feedback.note')
      default:
        return undefined
    }
  },
})

/** "Start with the largest piece and count on: 10, 15, 17." Then the total. */
function countSteps(t: Toolkit, pieces: readonly number[]): Step[] {
  const fr = pieces.filter((p) => p >= 100)
  const rpPieces = pieces.filter((p) => p < 100)
  const total = sum(pieces)
  if (rpPieces.length === 0) {
    return [
      {
        ...say(t, 'qty.money.count.step.largest', { list: runningTotals(t, fr, 100) }),
        scene: purse(largestFirst(pieces)),
      },
      say(t, 'qty.money.count.step.total', { total: t.money(total) }),
    ]
  }
  if (fr.length === 0) {
    return [
      {
        ...say(t, 'qty.money.count.step.largest-rp', { list: runningTotals(t, rpPieces, 1) }),
        scene: purse(largestFirst(pieces)),
      },
      say(t, 'qty.money.count.step.total', { total: t.unit('rp', total) }),
    ]
  }
  const r = sum(rpPieces)
  const steps: Step[] = [
    {
      ...say(t, 'qty.money.count.step.francs', {
        list: runningTotals(t, fr, 100),
        total: t.money(sum(fr)),
      }),
      scene: purse(largestFirst(pieces)),
    },
    say(t, 'qty.money.count.step.rappen', {
      list: runningTotals(t, rpPieces, 1),
      total: t.unit('rp', r),
    }),
  ]
  if (r >= 100) {
    steps.push(
      say(t, 'qty.money.count.step.bundle', {
        rappen: t.unit('rp', r),
        split: frRp(t, r),
      }),
    )
  }
  steps.push(say(t, 'qty.money.count.step.together', { total: frRp(t, total) }))
  return steps
}

function countHints(t: Toolkit, pieces: readonly number[]): Said[] {
  const first = largestFirst(pieces)[0] ?? 0
  const largest = first < 100 ? t.unit('rp', first) : t.money(first)
  if (pieces.some((p) => p < 100) && pieces.some((p) => p >= 100)) {
    return [say(t, 'qty.money.count.hint.francs-first'), say(t, 'qty.money.count.hint.rappen-then')]
  }
  return [
    pieces.some(isNote)
      ? say(t, 'qty.money.count.hint.note-first')
      : say(t, 'qty.money.count.hint.largest'),
    say(t, 'qty.money.count.hint.start', { largest }),
  ]
}

// count100 -----------------------------------------------------------------------------

/**
 * `count`: how much money is in the picture, answered in francs (`fr`), in rappen (`rp`)
 * or as francs and rappen (`frrp`, two boxes). `missing`: what is missing from the
 * pieces to `goal` (100 Rp. or 10 Fr.).
 */
export type Count100Data =
  | {
      readonly form: 'count'
      readonly unit: 'fr' | 'rp' | 'frrp'
      readonly pieces: readonly number[]
    }
  | { readonly form: 'missing'; readonly goal: number; readonly pieces: readonly number[] }

interface Count100Level extends LevelDef {
  readonly stage: 'francs' | 'rappen' | 'missing' | 'mixed' | 'bundle'
}

const COUNT100_LEVELS: readonly Count100Level[] = [
  {
    b: -1.2,
    stage: 'francs',
    names: localized(
      'Ganze Franken bis 100 Fr.',
      'Francs entiers jusqu’à 100 fr.',
      'Franchi interi fino a 100 fr.',
      'Whole francs to 100 Fr.',
      'Francs entirs fin 100 fr.',
    ),
  },
  {
    b: -0.5,
    stage: 'rappen',
    names: localized(
      'Rappen bis 1 Fr.',
      'Centimes jusqu’à 1 fr.',
      'Centesimi fino a 1 fr.',
      'Rappen to 1 Fr.',
      'Raps fin 1 fr.',
    ),
  },
  {
    b: 0.2,
    stage: 'missing',
    names: localized(
      'Was fehlt bis 1 Fr. oder 10 Fr.?',
      'Combien manque-t-il jusqu’à 1 fr. ou 10 fr. ?',
      'Quanto manca a 1 fr. o 10 fr.?',
      'What is missing to 1 Fr. or 10 Fr.?',
      'Quant manca fin 1 fr. u 10 fr.?',
    ),
  },
  {
    b: 0.8,
    stage: 'mixed',
    names: localized(
      'Franken und Rappen',
      'Francs et centimes',
      'Franchi e centesimi',
      'Francs and rappen',
      'Francs e raps',
    ),
  },
  {
    b: 1.3,
    stage: 'bundle',
    names: localized(
      '100 Rappen sind 1 Franken',
      '100 centimes font 1 franc',
      '100 centesimi fanno 1 franco',
      '100 rappen make 1 franc',
      '100 raps fan 1 franc',
    ),
  },
]

const halfFrancs = (pieces: readonly number[]) => pieces.filter((p) => p === 50).length

const compoundOf = (amount: number) =>
  ({ kind: 'compound', values: [francs(amount), rappen(amount)] }) as const

export const qtyMoneyCount100Generator = defineGenerator({
  id: 'qty.money.count100.basic',
  skill: 'qty.money.count100',
  levels: COUNT100_LEVELS,
  generate(level, rng): Count100Data {
    switch (level.stage) {
      case 'francs':
        return {
          form: 'count',
          unit: 'fr',
          pieces: makePieces(rng, 100 * rng.int(21, 100), UP_TO_100_FR, 3, 7),
        }
      case 'rappen':
        return {
          form: 'count',
          unit: 'rp',
          pieces: makePieces(rng, 5 * rng.int(5, 20), COINS_RP, 2, 6),
        }
      case 'missing':
        return rng.chance(0.5)
          ? {
              form: 'missing',
              goal: 100,
              pieces: makePieces(rng, 5 * rng.int(3, 19), COINS_RP, 2, 5),
            }
          : {
              form: 'missing',
              goal: 1000,
              pieces: makePieces(rng, 100 * rng.int(3, 9), COINS_FR, 2, 4),
            }
      case 'mixed':
      case 'bundle': {
        const bundle = level.stage === 'bundle'
        const fr = makePieces(
          rng,
          100 * rng.int(1, bundle ? 15 : 9),
          bundle ? COINS_NOTE_FR : COINS_FR,
          1,
          3,
        )
        const rpPieces = makePieces(
          rng,
          bundle ? 5 * rng.int(21, 39) : 5 * rng.int(1, 19),
          COINS_RP,
          bundle ? 3 : 1,
          bundle ? 6 : 4,
        )
        return { form: 'count', unit: 'frrp', pieces: rng.shuffle([...fr, ...rpPieces]) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const total = sum(d.pieces)
    const fr = d.pieces.filter((p) => p >= 100)
    const rpSum = sum(d.pieces.filter((p) => p < 100))
    switch (level.stage) {
      case 'francs':
        if (d.form !== 'count' || d.unit !== 'fr') problems.push('form')
        if (!allOf(d.pieces, UP_TO_100_FR) || total < 2100 || total > 10000 || d.pieces.length > 7)
          problems.push('whole francs 21–100 Fr., at most 7 pieces')
        break
      case 'rappen':
        if (d.form !== 'count' || d.unit !== 'rp') problems.push('form')
        if (!allOf(d.pieces, COINS_RP) || total > 100 || d.pieces.length < 2 || d.pieces.length > 6)
          problems.push('2–6 rappen coins, at most 1 Fr.')
        break
      case 'missing':
        if (d.form !== 'missing') problems.push('form')
        else if (
          !(d.goal === 100 && allOf(d.pieces, COINS_RP)) &&
          !(d.goal === 1000 && allOf(d.pieces, COINS_FR))
        )
          problems.push('rappen to 1 Fr. or francs to 10 Fr.')
        if (total >= (d.form === 'missing' ? d.goal : 0)) problems.push('something is missing')
        break
      case 'mixed':
      case 'bundle':
        if (d.form !== 'count' || d.unit !== 'frrp') problems.push('form')
        if (fr.length === 0 || rpSum === 0 || d.pieces.length > 9)
          problems.push('francs and rappen')
        if (level.stage === 'mixed' && (rpSum >= 100 || sum(fr) > 900))
          problems.push('below 100 Rp.')
        if (level.stage === 'bundle' && (rpSum <= 100 || total > 2000))
          problems.push('100 Rp. or more')
        break
    }
    return problems
  },
  answer(d) {
    const total = sum(d.pieces)
    if (d.form === 'missing')
      return { kind: 'number', value: rat(d.goal - total, d.goal === 100 ? 1 : 100) }
    switch (d.unit) {
      case 'fr':
        return { kind: 'number', value: rat(total, 100) }
      case 'rp':
        return { kind: 'number', value: rat(total) }
      case 'frrp':
        return {
          kind: 'compound',
          parts: [
            { value: francs(total), unit: 'Fr.' },
            { value: rappen(total), unit: 'Rp.' },
          ],
        }
    }
  },
  bugs(d) {
    const total = sum(d.pieces)
    if (d.form === 'missing') return []
    const half = halfFrancs(d.pieces)
    switch (d.unit) {
      case 'fr':
        return distinctBugs(numberValue(rat(total, 100)), [
          { tag: 'qty.money.count20.pieces-counted', answer: numberValue(d.pieces.length) },
          {
            tag: 'qty.money.count20.note-as-one',
            answer: numberValue(rat(notesAsOne(d.pieces), 100)),
          },
        ])
      case 'rp':
        return distinctBugs(numberValue(total), [
          { tag: 'qty.money.count20.pieces-counted', answer: numberValue(d.pieces.length) },
          half > 0
            ? {
                tag: 'qty.money.count100.half-franc-as-one',
                answer: numberValue(total + 50 * half),
              }
            : undefined,
        ])
      case 'frrp':
        return distinctBugs(compoundOf(total), [
          {
            tag: 'qty.money.count100.rappen-as-francs',
            answer: { kind: 'compound', values: [francs(total) + rappen(total), 0] },
          },
          half > 0
            ? { tag: 'qty.money.count100.half-franc-as-one', answer: compoundOf(total + 50 * half) }
            : undefined,
        ])
    }
  },
  render(d, t) {
    if (d.form === 'missing') {
      return {
        ...say(t, 'qty.money.count100.prompt.missing', {
          goal: d.goal === 100 ? t.money(100) : t.money(1000),
        }),
        scenes: [purse(d.pieces)],
        input: d.goal === 100 ? unitInput(t, 'rp', 'digits') : moneyInput(t, 'digits'),
      }
    }
    const input: InputSpec =
      d.unit === 'fr'
        ? moneyInput(t, 'digits')
        : d.unit === 'rp'
          ? unitInput(t, 'rp', 'digits')
          : { kind: 'compound', units: [...frRpUnits(t)] }
    return {
      ...say(t, d.unit === 'frrp' ? 'qty.money.count100.prompt.frrp' : 'qty.money.count.prompt'),
      scenes: [purse(d.pieces, true)],
      input,
    }
  },
  explain(d, t) {
    if (d.form === 'count') return countSteps(t, d.pieces)
    const have = sum(d.pieces)
    const amount = (x: number) => (d.goal === 100 ? t.unit('rp', x) : t.money(x))
    return [
      {
        ...say(t, 'qty.money.count100.step.have', {
          list: runningTotals(t, d.pieces, d.goal === 100 ? 1 : 100),
          total: amount(have),
        }),
        scene: purse(largestFirst(d.pieces)),
      },
      say(t, 'qty.money.count100.step.up', {
        have: amount(have),
        goal: amount(d.goal),
        missing: amount(d.goal - have),
      }),
    ]
  },
  hints(d, t) {
    if (d.form === 'count') return countHints(t, d.pieces)
    const have = sum(d.pieces)
    return [
      say(t, 'qty.money.count100.hint.have'),
      say(t, 'qty.money.count100.hint.up', {
        have: d.goal === 100 ? t.unit('rp', have) : t.money(have),
        goal: d.goal === 100 ? t.money(100) : t.money(1000),
      }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'qty.money.count20.pieces-counted':
        return say(t, 'qty.money.count20.feedback.pieces', { n: d.pieces.length })
      case 'qty.money.count20.note-as-one':
        return say(t, 'qty.money.count20.feedback.note')
      case 'qty.money.count100.half-franc-as-one':
        return say(t, 'qty.money.count100.feedback.half-franc')
      case 'qty.money.count100.rappen-as-francs':
        return say(t, 'qty.money.count100.feedback.rappen-as-francs')
      default:
        return undefined
    }
  },
})
